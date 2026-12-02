import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { Profile } from '../js/core/profile.js';
import { createRankedSession, eloDelta, kdScore, matchDifficulty, rankedChange, rankOf, signRankedResult, verifyRankedResult } from '../js/core/ranked.js';
import { spectatorVisibility } from '../js/replay/spectator.js';
import worker, { Room } from '../relay/src/index.js';

assert.equal(eloDelta(1000, 1000, 1), 16);
assert.equal(eloDelta(1000, 1000, 0), -16);
assert.equal(eloDelta(1400, 1000, 1), 3);
assert.equal(eloDelta(1400, 1000, 0), -29);
assert.equal(eloDelta(1000, 1000, 1, { kd: 1 }), 24);                 // a big K/D: a win x1.5
assert.equal(eloDelta(1000, 1000, 0, { kd: 1 }), -8);                 //               a loss x0.5
assert.equal(eloDelta(1000, 1000, 1, { kd: 0 }), 8);                  // a poor K/D: a win x0.5
assert.equal(eloDelta(1000, 1000, 0, { kd: 0 }), -24);                //              a loss x1.5
assert.equal(eloDelta(1000, 1000, 1, { bots: 6 }), 24);                 // 6 bots: a win x1.5
assert.equal(eloDelta(1000, 1000, 0, { bots: 6 }), -11);                //         a loss / 1.5
assert.equal(eloDelta(1000, 1000, 1, { bots: 1 }), 11);                 // 1 bot: a win x0.67
assert.equal(eloDelta(1000, 1000, 0, { bots: 1 }), -24);                //        a loss / 0.67
assert.equal(eloDelta(1000, 3000, 1, { kd: 1, bots: 6 }), 72);
assert.equal(eloDelta(1000, 1000, 1, { solo: true }), 20);              // solo: a win x1.25
assert.equal(eloDelta(1000, 1000, 0, { solo: true }), -16);             //       a loss unchanged
assert.equal(eloDelta(1000, 3000, 1, { kd: 1, bots: 6, solo: true }), 90);   // the most possible        // the most: x1.5 K/D, x1.5 bots
assert.equal(kdScore(2, 2), 0.5);                                       // K/D 1
assert.equal(kdScore(3, 1), 0.75);                                      // K/D 3
assert.equal(kdScore(4, 0), 0.8);                                       // no deaths counts as 1
assert.equal(kdScore(0, 5), 0);
// skill-based matchmaking: nearest bot level to your rating, nudged by the last 10 results (newest first)
const games = (w, l) => [...Array(w).fill({ outcome: 'win' }), ...Array(l).fill({ outcome: 'loss' })];
const level = (r, h) => matchDifficulty(r, h).difficulty;
assert.equal(level(1000), 'normal');
assert.equal(level(1000, games(5, 5)), 'normal');
assert.equal(level(1000, games(10, 0)), 'hard');                       // winning too much: harder bots
assert.equal(level(1000, games(0, 10)), 'easy');                       // losing too much: easier bots
assert.equal(level(1000, [...games(0, 10), ...games(20, 0)]), 'easy'); // only the last 10 count
assert.deepEqual(matchDifficulty(1000), { difficulty: 'normal', edge: 0, vs: 1050 });
assert.deepEqual(matchDifficulty(1150), { difficulty: 'normal', edge: 1, vs: 1150 });      // between levels: a step harder than Normal
assert.deepEqual(matchDifficulty(1400), { difficulty: 'terminator', edge: -1, vs: 1400 });  // a step easier than Terminator
assert.deepEqual(matchDifficulty(700), { difficulty: 'easy', edge: -1, vs: 750 });          // under Easy
assert.deepEqual(matchDifficulty(500), { difficulty: 'easy', edge: -2, vs: 650 });          // capped
assert.deepEqual(matchDifficulty(800), { difficulty: 'easy', edge: 0, vs: 850 });
assert.deepEqual(matchDifficulty(1500), { difficulty: 'terminator', edge: 0, vs: 1500 });
assert.deepEqual(matchDifficulty(1700), { difficulty: 'terminator', edge: 2, vs: 1700 });   // Diamond: past Terminator
assert.deepEqual(matchDifficulty(1700, games(0, 10)), { difficulty: 'terminator', edge: 0, vs: 1500 });   // a Diamond on a losing run
assert.deepEqual(matchDifficulty(2500), { difficulty: 'terminator', edge: 3, vs: 1800 });   // capped
assert.equal(rankOf(1500), 'Emerald');
assert.equal(rankOf(1650), 'Diamond');
assert.equal(rankOf(1800), 'Champion');

const host = await createRankedSession([[1, 'A', 1000], [2, 'B', 1000]]);
host.rounds = 2;
host.left.add(1);
const packet = await signRankedResult(host, 'A');
const result = await verifyRankedResult(host.ticket, packet);
assert.ok(result);
assert.equal(rankedChange(host.ticket, result, 1).outcome, 'loss');
assert.equal(rankedChange(host.ticket, { ...result, rounds: 1 }, 1), null);
assert.equal(rankedChange(host.ticket, { ...result, early: true }, 1), null);
assert.equal(await verifyRankedResult(host.ticket, { ...packet, result: { ...result, winner: 'B' } }), null);

const storage = { getItem: () => null, setItem() {} };
const profile = new Profile(storage);
assert.equal(profile.applyRanked(rankedChange(host.ticket, result, 1)).delta, -16);
assert.equal(profile.applyRanked(rankedChange(host.ticket, result, 1)), null);
for (let i = 1; i <= 22; i++) profile.applyRanked({ id: i.toString(16).padStart(32, '0'), outcome: 'win', delta: 10 });
const imported = new Profile(storage);
imported.loadCode(profile.saveCode());
assert.equal(imported.rating, profile.rating);
assert.deepEqual(imported.rankedHistory, profile.rankedHistory);
assert.equal(imported.rankedHistory.length, 20);
imported.loadCode('RRS1-AR4AAAAAAAAACAAAAQAQiAJAAAAAgAIAAAAAAEAA____I________wEAAAAKACa0');
assert.equal(imported.rating, 1000);
assert.equal(imported.points, 30);
assert.deepEqual(imported.rankedHistory, []);

const actors = [
  {id:1, team:'A', alive:true, x:0, y:0, z:0, yaw:0},
  {id:2, team:'B', alive:true, x:0, y:0, z:-5},
  {id:3, team:'B', alive:true, x:0, y:0, z:5},
  {id:4, team:'B', alive:true, x:0, y:0, z:-8},
];
assert.deepEqual([...spectatorVisibility(actors, 'A', {sight: (_, point) => point[2] !== -8})], [1, 2]);

const rooms = new Map();
const env = { ROOMS: { idFromName: name => name, get: name => {
  if (!rooms.has(name)) {
    const db = new DatabaseSync(':memory:');
    const sql = { exec(query, ...args) {
      const statement = db.prepare(query);
      if (query.startsWith('SELECT')) return { toArray: () => statement.all(...args), one: () => statement.get(...args) };
      statement.run(...args);
    }};
    const room = new Room({ storage: {sql} }, env);
    rooms.set(name, { room, fetch: (input, init) => room.fetch(new Request(input, init)), sql });
  }
  return rooms.get(name);
} } };
const dir = env.ROOMS.get('ranked-1');
const listing = {average:1000, low:900, high:1100, players:2, capacity:6, map:'ranch'};
const write = (lease, data) => dir.fetch('https://relay.internal/directory', {method:'PUT', body:JSON.stringify({code:'ABCD',lease,listing:data})});
assert.equal((await write('old', listing)).status, 204);
assert.equal((await write('new', listing)).status, 204);
assert.equal((await write('old', null)).status, 204);
const read = async () => (await worker.fetch(new Request('https://relay.test/ranked'), env)).json();
assert.deepEqual(await read(), [{code:'ABCD',...listing}]);
assert.equal((await write('new', {...listing, average:1200})).status, 400);
assert.equal((await worker.fetch(new Request('https://relay.test/directory',{method:'PUT'}), env)).status, 404);
dir.sql.exec('UPDATE ranked SET expires = 0');
assert.deepEqual(await read(), []);
const relayRoom = env.ROOMS.get('ABCD').room;
const receiptUrl = 'https://relay.test/ranked-result/ABCD/' + host.ticket.id;
const receipt = () => worker.fetch(new Request(receiptUrl), env);
const ws = { deserializeAttachment: () => ({role:'host', code:'ABCD', lease:'new'}) };
assert.equal((await receipt()).status, 404);
await relayRoom.webSocketMessage(ws, JSON.stringify({rankReceipt:packet}));
assert.deepEqual(await verifyRankedResult(host.ticket, await (await receipt()).json()), result);
assert.equal((await worker.fetch(new Request(receiptUrl, {method:'PUT'}), env)).status, 404);
dir.sql.exec('UPDATE ranked_receipts SET expires = 0');
assert.equal((await receipt()).status, 404);
// Admin board edits: token-checked in the worker, kept when the player syncs again, cleared with null.
env.ADMIN_TOKEN = 'test-admin-secret';
const post = (path, body) => worker.fetch(new Request('https://relay.test' + path, { method: 'POST', body: JSON.stringify(body) }), env);
const acct = await (await post('/account', { op: 'create', name: 'Sam', pin: '1234', code: profile.saveCode() })).json();
const stats = { rating: 1100, kills: 5, skins: 3, points: 40, games: 2, minutes: 9 };
assert.equal((await post('/world?by=rating', { name: 'Sam', token: acct.token, ...stats })).status, 200);
assert.equal((await post('/admin/board', { token: 'wrong', name: 'Sam', stat: 'rating', value: 1500 })).status, 403);
assert.equal((await post('/admin/board', { token: env.ADMIN_TOKEN, name: 'Sam', stat: 'nope', value: 1 })).status, 400);
assert.equal((await post('/admin/board', { token: env.ADMIN_TOKEN, name: 'Sam', stat: 'rating', value: 9999 })).status, 400);
assert.equal((await post('/admin/board', { token: env.ADMIN_TOKEN, name: 'Nobody', stat: 'rating', value: 1 })).status, 404);
assert.equal((await (await post('/admin/board', { token: env.ADMIN_TOKEN, name: 'Sam', stat: 'rating', value: 1500 })).json()).rating, 1500);
const boardTop = async () => (await (await post('/world?by=rating', { name: 'Sam', token: acct.token, ...stats })).json()).top[0];
assert.equal((await boardTop()).value, 1500);                          // their next sync keeps the edit
await post('/admin/board', { token: env.ADMIN_TOKEN, name: 'Sam', stat: 'rating', value: null });
assert.equal((await boardTop()).value, 1100);                          // cleared: their own number again
delete env.ADMIN_TOKEN;
assert.equal((await post('/admin/board', { token: '', name: 'Sam', stat: 'rating', value: 1 })).status, 404);   // no secret: no route
console.log('Ranked Elo, signed results, profile history, spectator visibility, relay directory, and receipt checks passed');
