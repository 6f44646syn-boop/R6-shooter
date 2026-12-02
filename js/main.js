import { track as trackLoad } from './ui/busy.js?v=7321c22-mx6rb0kk';
import { loadPackArt } from './render/pack-art.js?v=7321c22-mx6rb0kk';
import { loadPackAnims } from './scene/weapon-anims.js?v=7321c22-mx6rb0kk';
import { packMats } from './render/pack-materials.js?v=7321c22-mx6rb0kk';
import { loadSkinSheets } from './render/skins2.js?v=7321c22-mx6rb0kk';
import { connectAudioPack } from './audio/pack-bridge.js?v=7321c22-mx6rb0kk';
import { initBombUtility, utilityFor } from './balance/bomb-utility.js?v=7321c22-mx6rb0kk';
import { createAcoustics } from './audio/acoustics.js?v=7321c22-mx6rb0kk';
import { createControls, attachRawInput } from './ui/m7-raw-input.js?v=7321c22-mx6rb0kk';
import { mountControls, mountFirstLaunch } from './ui/m7-menu.js?v=7321c22-mx6rb0kk';
// Recoil Range entry point: wires input, camera, scene, HUD and the frame loop together.
import * as THREE from '../vendor/three/three.module.min.js?v=7321c22-mx6rb0kk';
import { Look, PITCH_LIMIT } from './core/look.js?v=7321c22-mx6rb0kk';
import { Player } from './core/player.js?v=7321c22-mx6rb0kk';
import { PointerLock } from './core/pointer-lock.js?v=7321c22-mx6rb0kk';
import { loadSettings, saveSettings, DISTANCES, DEFAULTS } from './core/settings.js?v=7321c22-mx6rb0kk';
import { degPerCount, horizontalFovDeg, zoomedFovDeg, focalRatio, sensToCm360 } from './core/sensitivity.js?v=7321c22-mx6rb0kk';
import { Weapon } from './core/weapon.js?v=7321c22-mx6rb0kk';
import { RecoilEngine } from './core/recoil.js?v=7321c22-mx6rb0kk';
import { Spread } from './core/spread.js?v=7321c22-mx6rb0kk';
import { loadGameData } from './core/guns.js?v=7321c22-mx6rb0kk';
import { initLoadout, effectiveGun, sanitize, slotIn, baseOf, SLOTS as ATTACH_SLOTS, allowed as attachAllowed, measuredCode, describe as describeAttach, hint as attachHint } from './core/loadout.js?v=7321c22-mx6rb0kk';
import { randomSeed } from './core/prng.js?v=7321c22-mx6rb0kk';
import { Range, EYE_HEIGHT } from './scene/range.js?v=7321c22-mx6rb0kk';
import { RING_STEP } from './scene/range-tex.js?v=7321c22-mx6rb0kk';
import { Gamepad, padPanel } from './ui/gamepad.js?v=7321c22-mx6rb0kk';
import { buildKeysPanel, buildKey } from './ui/build-keys.js?v=7321c22-mx6rb0kk';
import { WeaponRig, setUltraTexSize, skinName, setSkinResolver, setHiResSkins, setSkinsOff, setCharmResolver } from './scene/viewmodel.js?v=7321c22-mx6rb0kk';
import { LensPost } from './render/lens-post.js?v=7321c22-mx6rb0kk';
import { warmScene, warmBudget } from './render/warm.js?v=7321c22-mx6rb0kk';
import { addMatch, matches as pastMatches, totals as matchTotals, gamesPlayed } from './core/history.js?v=7321c22-mx6rb0kk';
import { addXp, matchXp, XP, checkIn, seasonState, rewardOf, rewardText, TIERS, XP_PER_TIER } from './core/season.js?v=7321c22-mx6rb0kk';
import { submit as submitBests, bests as myBests, BOARD } from './core/bests.js?v=7321c22-mx6rb0kk';
import { PAD_ASSIST, nearestAim, assistLook } from './core/pad-assist.js?v=7321c22-mx6rb0kk';
import { record as recordChallenge, matchStats, challengesFor, progressOf, isPaid, SKIN_CHALLENGES } from './core/challenges.js?v=7321c22-mx6rb0kk';
import { reticleTextures } from './ui/reticle-tex.js?v=7321c22-mx6rb0kk';
import { DOT_POINTS } from './scene/dots.js?v=7321c22-mx6rb0kk';
import { Voices } from './audio/voice.js?v=7321c22-mx6rb0kk';
import { ModeGame } from './modes/game.js?v=7321c22-mx6rb0kk';
import { Sfx } from './audio/sfx.js?v=7321c22-mx6rb0kk';
import { Captions } from './ui/captions.js?v=7321c22-mx6rb0kk';
import { DebugHud } from './ui/debug-hud.js?v=7321c22-mx6rb0kk';
import { buildHitboxes, syncFighterBoxes, RayTrail } from './scene/range-debug.js?v=7321c22-mx6rb0kk';
import { mountDev } from './ui/dev.js?v=7321c22-mx6rb0kk';
import { drawCrosshair } from './ui/crosshair.js?v=7321c22-mx6rb0kk';
import { Hud } from './ui/hud.js?v=7321c22-mx6rb0kk';
import { MagPlot } from './ui/plot.js?v=7321c22-mx6rb0kk';
import { SettingsUI } from './ui/settings-ui.js?v=7321c22-mx6rb0kk';
import { sensKeys, zoomKey } from './core/optics.js?v=7321c22-mx6rb0kk';

// Sens table rows: the magnifications listed in data/sens.json plus any used by a sight.
function sensRows(catalogue, sens) {
  const keys = new Set([...sens.magnifications.map((m) => m.key), ...sensKeys(catalogue)]);
  return [...keys].sort((a, b) => parseFloat(a) - parseFloat(b));
}
import { RETICLE_COLORS, drawScope, drawBackdrop } from './ui/scope.js?v=7321c22-mx6rb0kk';
import { Battle } from './battle/battle.js?v=7321c22-mx6rb0kk';
import { setOutlineColors } from './battle/fighter.js?v=7321c22-mx6rb0kk';
import { initCore, coreLoaded } from './wasm/core.js?v=7321c22-mx6rb0kk';
import { createJoinRequest, acceptJoin } from './net/link.js?v=7321c22-mx6rb0kk';
import { hostRelay, joinRelay, relayUrl, setRelayUrl, pingRelay, cleanCode, rankedGames, rankedReceipt, worldBoard, cloudAccount } from './net/relay.js?v=7321c22-mx6rb0kk';
import { Profile, WIN_POINTS } from './core/profile.js?v=7321c22-mx6rb0kk';
import { skinFits, skinById, CATALOGUE } from './core/skins.js?v=7321c22-mx6rb0kk';
import { currentAccount, dropAccounts } from './core/accounts.js?v=7321c22-mx6rb0kk';
import { CHARMS } from './core/charms.js?v=7321c22-mx6rb0kk';
import { gunDamage } from './battle/fighter.js?v=7321c22-mx6rb0kk';
import { PackUI } from './ui/packs.js?v=7321c22-mx6rb0kk';
import { HDPack, SkinPack } from './render/hd-pack.js?v=7321c22-mx6rb0kk';
import { effectiveGraphics, needsPack, maxMode } from './render/quality.js?v=7321c22-mx6rb0kk';
import { GraphicsUI } from './ui/graphics-ui.js?v=7321c22-mx6rb0kk';
import { PerfHud } from './ui/perf-hud.js?v=7321c22-mx6rb0kk';
import { WorldPost } from './render/world-post.js?v=7321c22-mx6rb0kk';
import { rankIconSvg } from './ui/rank-icon.js?v=7321c22-mx6rb0kk';
import { Touch } from './ui/touch.js?v=7321c22-mx6rb0kk';
import { onPortal } from './core/portal.js?v=7321c22-mx6rb0kk';
import { cg, ready as cgReady } from './core/crazygames.js?v=7321c22-mx6rb0kk';
import { rankOf, rankTitle, rankedSummary, ratingOf, rankedChange, validRankedTicket, verifyRankedResult, matchDifficulty, botRankedChange } from './core/ranked.js?v=7321c22-mx6rb0kk';

const DEG = Math.PI / 180;
const $ = (id) => document.getElementById(id);


// Gameplay events for GA4 (G-RJ1EPYESJC): index.html's tag (GTM-PC93L65R) is a Google tag, which reads gtag() events.
const track = (event, params) => window.gtag?.('event', event, params);

/* ---------- iframe check: Google Sites' sandbox blocks pointer lock and fullscreen ---------- */
// Inside a frame we lead with "Open in a full tab". Some frames do allow mouse capture, so
// "Play here" boots the game in place; if capture is refused, the menu says so.
// The game data and the Rust core (wasm) load together; the range still works without the core.
cgReady.then(() => cg.loadingStart());   // CrazyGames: loading ends with the boot screen (end of boot)
if (new URLSearchParams(location.search).has('film')) import('./ui/film.js?v=7321c22-mx6rb0kk');   // ?film: F9 records the CrazyGames preview videos
if (onPortal) document.documentElement.classList.add('portal');   // css: no account sign-in on a portal (progress saves in the browser)
const loadAll = () => Promise.all([loadGameData(), initCore().catch((e) => { console.error(e); return null; })]).then(([d]) => d);
let embedded = false;
try { embedded = window.self !== window.top; } catch (e) { embedded = true; }
if (embedded && !onPortal) {   // (a portal allows mouse capture and rejects off-site links: boot straight in)
  $('menu').hidden = true;
  $('boot-screen').style.display = 'none';      // (shown again once 'Play here' starts loading)
  $('embedded').hidden = false;
  $('open-tab').href = location.href;
  $('open-tab').addEventListener('click', () => track('embed_open_tab'));
  $('play-here').addEventListener('click', () => {
    track('embed_play_here');
    $('embedded').hidden = true;
    $('boot-screen').style.display = 'grid';
    $('menu').hidden = false;
    trackLoad(loadAll(), 'Loading the game').then((d) => trackLoad(boot(d), 'Loading the game')).catch(e => { $('boot-screen')?.remove(); $('data-errors').hidden = false; $('data-errors').textContent = e.message; });
  }, { once: true });
} else {
  trackLoad(loadAll(), 'Loading the game').then((d) => trackLoad(boot(d), 'Loading the game')).catch(e => { $('boot-screen')?.remove(); $('data-errors').hidden = false; $('data-errors').textContent = e.message; });
}

// Easter egg: a player named iconicmussle736 starts with his own Siege settings (once per account;
// he can change them after). Hip 5 / 6, FOV 85, volume 100, and his per-magnification aimed sliders.
// Siege's aimed sliders are linear: multiplier = k * slider / zoom, with k from your own calibrated
// 1.0x value in data/sens.json (the same k fits its 2.5x value). Brightness, toggles and the rest of
// his file have nothing to set in this game.
const ICONIC = 'iconicmussle736', ICONIC_KEY = 'recoilRange.iconic.v1';
const ICONIC_ADS = { '1.0x': 25, '1.5x': 50, '2.0x': 50, '2.5x': 40, '3.0x': 50, '3.5x': 50, '4.0x': 51, '5.0x': 52, '8.0x': 52, '12.0x': 52 };   // (3.5x: Siege's 3x slider)
function iconicSettings(settings, sens) {
  try { if (String(JSON.parse(localStorage.getItem('recoilRange.cloud.v1'))?.name || currentAccount()).toLowerCase() !== ICONIC || localStorage.getItem(ICONIC_KEY)) return; } catch { return; }   // (the account's name)
  const k = sens.ads['1.0x'] / sens.magnifications.find((m) => m.key === '1.0x').slider;
  Object.assign(settings, { sensH: 5, sensV: 6, cm360: sensToCm360(settings.dpi, 5), fov: 85, volume: 1, adsSens: 'game',
    opticOverrides: Object.fromEntries(Object.entries(ICONIC_ADS).map(([key, slider]) => [key, +(k * slider / parseFloat(key)).toFixed(4)])) });
  saveSettings(settings);
  try { localStorage.setItem(ICONIC_KEY, '1'); } catch { /* applied for this visit */ }
}

async function boot(data) {
  const [controls, acoustics] = await Promise.all([createControls(), createAcoustics(), initBombUtility(), initLoadout()]);
  // Controller: buttons fire the same actions as keys; in menus it moves the focus (js/ui/gamepad.js).
  const pad = new Gamepad(); let padT = 0;
  // The layer a controller moves through: an open dialog or pop-up, the armory, or the menu.
  const padLayer = () => document.querySelector('dialog[open]') || [...document.querySelectorAll('.pk-modal')].find((m) => !m.hidden) || ($('armory').hidden ? $('menu') : $('armory'));
  const padFocusables = () => [...padLayer().querySelectorAll('button, select, input, summary, [tabindex="0"]')].filter((e) => !e.disabled && e.offsetParent !== null && e.tabIndex >= 0 && !(e.tagName !== 'SUMMARY' && e.closest('details:not([open])')));   // (not what a closed panel hides)
  // The enemy nearest your controller aim in a battle or match (for aim assist), or null.
  function padAim() {
    const g = cur(), A = PAD_ASSIST[fair.padAssist];
    if (!A || !g?.active || g.paused || g.over || g.viewOnly) return null;
    const battleGame = g === battle, h = battleGame ? g.humans[0] : g.h, me = battleGame ? h?.f : g.me;
    if (!h || !me?.alive) return null;
    const e = h.camera.position, eye = [e.x, e.y, e.z];
    const foes = battleGame ? g.fighters.filter((f) => f.alive && f !== me && f.team !== me.team).map((f) => [f.x, f.y + (f.crouch ? 0.85 : 1.25), f.z])
      : g.m.actors.filter((a) => a.alive && a.team !== me.team).map((a) => [a.x, (a.y || 0) + 1.2, a.z]);
    const sight = battleGame ? (a, b) => g.arena.sightLine(a, b) : (a, b) => g.m.map.sight(a, b);
    return nearestAim(eye, h.look.yaw + (h.offset?.[0] || 0), h.look.pitch + (h.offset?.[1] || 0), foes, A.cone, sight);
  }
  const padHooks = {
    get playing() { return (lock.locked || testMode) && $('menu').hidden && $('armory').hidden && !document.querySelector('dialog[open]'); },
    get royale() { return !!(battle?.active && battle.royale); },
    get building() { return !!(battle?.active && battle.royale?.preview); },
    onAction: (id, down) => {
      if (id.startsWith('build:')) { if (battle?.royale) { if (down) battle.royale.piece = id.slice(6); battle.mouseButton(0, down); } return; }   // instant build: pick the piece and place it
      controls.onAction(id, down);
    },
    look: (degX, degY) => { [degX, degY] = assistLook(PAD_ASSIST[fair.padAssist], degX, degY, padAim()); const dpc = baseDpc(); lookBy(degX / dpc, degY / dpc); },
    start() { if (padHooks.playing) { if (lock.locked) lock.exit(); else lock.onChange(false); } else if (flow.inGame && !$('menu').hidden) startLock(); },
    menuMove(dir, sideways) {
      const a = document.activeElement;
      if (sideways && a?.tagName === 'SELECT') { a.selectedIndex = Math.max(0, Math.min(a.options.length - 1, a.selectedIndex + dir)); a.dispatchEvent(new Event('change', { bubbles: true })); return; }
      if (sideways && a?.type === 'range') { a.value = Number(a.value) + dir * Number(a.step || 1); a.dispatchEvent(new Event('input', { bubbles: true })); a.dispatchEvent(new Event('change', { bubbles: true })); return; }
      const list = padFocusables();
      if (!list.length) return;
      const i = list.indexOf(a);
      list[i < 0 ? 0 : (i + dir + list.length) % list.length].focus();
    },
    menuPress() {
      const a = document.activeElement;
      if (!a || a === document.body || !padLayer().contains(a)) { padFocusables()[0]?.focus(); return; }
      if (a.tagName !== 'SELECT') a.click();          // lists change with left / right
    },
    menuBack() {
      const layer = padLayer();
      if (layer === $('menu') && flow.page === 'pause') { startLock(); return; }
      const back = layer === $('armory') ? $('arm-back') : layer.matches('.pk-modal') ? [...layer.querySelectorAll('button')].filter((b) => b.offsetParent).at(-1)
        : layer.querySelector('.page:not([hidden]) .nav button, .page:not([hidden]) .back-btn');
      back?.click();
    },
  };
  const touch = new Touch(padHooks);   // phones and tablets: on-screen stick and buttons, through the controller's hooks (js/ui/touch.js)
  // Phones and tablets play like a trackpad (no recoil, aim and crouch toggles), so the first-launch question is skipped
  if (touch.phone && (controls.profile !== 'trackpad' || !controls.selected)) { controls.setProfile('trackpad'); controls.selected = true; controls.save(); }
  if (dropAccounts(ICONIC)) { location.reload(); return; }   // (once per browser: the old iconicmussle736 accounts go; the next player takes over)
  const settings = loadSettings();
  iconicSettings(settings, data.sens);
  const canvas = $('view');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: settings.antialias, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); // devicePixelRatio capped at 1
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.05, 100);
  camera.rotation.order = 'YXZ'; // yaw around world Y first, then pitch: standard FPS camera
  camera.position.set(0, EYE_HEIGHT, 0);
  const player = new Player();
  scene.add(camera);             // so the viewmodel (a camera child) renders

  let timeScale = 1, virt = 0, lastReal = 0;   // game clock (see clockNow)
  const range = new Range(scene);
  const dbg = { hitboxes: buildHitboxes(), rays: new RayTrail() };   // dev-mode overlays, hidden until switched on
  range.dummy.add(dbg.hitboxes); scene.add(dbg.rays.obj);
  range.setDistance(settings.distance);
  range.holes.setSize(settings.holeSizeCm / 100);
  renderer.info.autoReset = false; // several passes per frame; reset once per frame
  // Your skins and points (localStorage + save code). The gun model asks it which skin a slot wears.
  const flow = { page: null, prev: 'mode', mode: 'range', armoryFrom: 'setup', setupFromPause: false, settingsOnly: false,
    _inGame: false, get inGame() { return this._inGame; },
    set inGame(v) { if (v && !this._inGame) track('game_start', { game_mode: this.mode }); this._inGame = v; } };   // out of a game -> in: a new game started
  const profile = new Profile();
  // A ranked match against bots is marked while it runs; the result clears it. Still marked at the next load: the tab
  // was closed or reloaded mid-match, which is a loss (as leaving is), at an average K/D.
  const RANKED_LIVE = 'recoilRange.rankedLive';
  const markRankedLive = (vs) => { try { localStorage.setItem(RANKED_LIVE, JSON.stringify({ vs })); } catch { /* storage blocked: no penalty */ } };
  const clearRankedLive = () => { try { localStorage.removeItem(RANKED_LIVE); } catch { /* storage blocked */ } };
  try {
    const live = JSON.parse(localStorage.getItem(RANKED_LIVE) || 'null');
    clearRankedLive();
    const entry = live && profile.applyRanked(botRankedChange(profile.rating, Number.isFinite(live.vs) ? live.vs : 1050, 'loss'));
    if (entry) setTimeout(() => flashNotice('Ranked: you left your last match (tab closed or reloaded), so it counts as a loss (' + entry.delta + ' Elo).', 7000), 1500);
  } catch { /* storage blocked or bad JSON: nothing to apply */ }
  // a skin challenge finished in this browser whose skin you do not have (an older save code loaded since): yours again
  for (const c of SKIN_CHALLENGES) if (isPaid(c) && !profile.has(c.skin)) profile.grant({ skin: c.skin });
  var packsUi = null;      // the Skins & packs panel (created further down; var: readable before then)
  let skinOverride = null;   // { slot, id }: a one-off render of a skin (pack reveal)
  // Your skin on the gun in a slot (what other players see), or null.
  const equippedSkin = (slot) => { const id = profile.equippedFor(slot); return id !== null && skinFits(id, slot) ? id : null; };
  setCharmResolver(() => profile.charm);
  setSkinResolver((slot) => {
    if (skinOverride && skinOverride.slot === slot) return skinOverride.id;
    const id = profile.equippedFor(slot); return id !== null && skinFits(id, slot) ? id : null;
  });
  const rig = new WeaponRig(renderer);
  // Graphics quality: high swaps the range to textured PBR with shadows and tone mapping, and
  // the gun to textured PBR lit by the same sky. Standard is the original fast look.
  // High and Ultra need the Enhanced Graphics pack; without it they run as Standard.
  const gfx = () => effectiveGraphics(settings);
  const gunShading = () => (gfx() === 'low' ? 'fast' : gfx() === 'standard' ? settings.weaponShading : gfx());
  // Software rendering in the tests cannot bake 4096 maps quickly; real graphics cards can.
  if (new URLSearchParams(location.search).has('test')) { Range.ULTRA_TEX = 512; setUltraTexSize(512); }
  function applyGraphics() {
    range.setGraphics(gfx(), renderer);
    document.documentElement.dataset.gfx = gfx();   // (CSS: no blur on Low)
    if (range.env) rig.setHighEnv(range.env);
    rig.setShading(gunShading(), gfx());
    setHiResSkins(settings.hiResSkins);     // the callers rebuild the gun
    setSkinsOff(settings.minimal);          // Minimal mode: no weapon skins
  }
  applyGraphics();
  const post = new LensPost(renderer, { samples: settings.antialias && renderer.capabilities.isWebGL2 ? 4 : 0 });
  // World post-processing (High / Ultra: ambient occlusion, TAA, sharpening; any level:
  // upscaling when the world is drawn below the screen's resolution).
  const worldPost = new WorldPost(renderer);
  post.world = worldPost;
  function applyPost(worldScale) {
    const g = gfx(), enhanced = g === 'high' || g === 'ultra', webgl2 = renderer.capabilities.isWebGL2;
    // High: a map with the pack's baked sky light needs no screen-space occlusion (cheaper)
    const baked = g === 'high' && packMats.lightActive && cur() && cur().active;
    // Max: SSAO on top of the baked light, and its own passes (bloom, shafts, reflections, fog, grading)
    const max = enhanced && maxMode.on;
    const o = { ao: enhanced && (settings.ao || max) && !(baked && !max), taa: enhanced && settings.taa, sharpen: settings.sharpen, scale: worldScale, max };
    worldPost.set(o);
    // Low / Standard: only when upscaling (it costs a full-screen pass, which a school PC
    // feels); High / Ultra: whenever one of its effects is on.
    worldPost.on = webgl2 && !testNoPost && (worldScale < 0.999 ? g !== 'low' : enhanced && (o.ao || o.taa || o.sharpen > 0 || max));
  }
  let testNoPost = false;
  const dots = range.dots;
  const sfx = new Sfx(acoustics);
  { const captions = new Captions(document.getElementById('app')); sfx.onCue = (kind, source, camera, gain, ally) => captions.add(kind, source, camera, gain, ally); }   // (volume under 20%: sounds on screen)
  rig.onInspect = () => {};   // (no inspect sounds: gunshots are the only game sounds)
  const audioPack = connectAudioPack(HDPack, sfx);
  sfx.spatialAudio = settings.spatialAudio;
  // Game sounds: gunshots only (a setting); bot voices are separate. Everything else is silent.
  for (const k of ['knife', 'zap', 'wire', 'crack', 'jam', 'radio', 'click', 'reload', 'weaponSwitch', 'vault', 'step']) sfx[k] = () => null;
  { const shot = sfx.shot.bind(sfx); sfx.shot = (...a) => (settings.gunshots ? shot(...a) : null); }
  const voices = new Voices();
  sfx.setVolume(settings.volume);

  const look = new Look();
  const debug = new DebugHud($('debug'));
  debug.setVisible(settings.debugHud);
  const perf = new PerfHud($('app'), renderer);
  perf.setVisible(settings.fpsCounter);
  const perfInfo = { w: 0, h: 0, scale: 1, calls: 0, tris: 0, target: 60, hz: 0 };
  const hud = new Hud($);
  const plot = new MagPlot($('plot'));
  const weapon = new Weapon();
  weapon.reloadSpeed = settings.reloadSpeed;
  setOutlineColors(settings.outlineEnemy, settings.outlineTeam);   // Settings > Accessibility
  document.documentElement.classList.toggle('og', settings.ogColors);
  const recoil = new RecoilEngine();
  recoil.aimScale = settings.aimRecoil;
  // Tests check the measured spray and exact hit spots: they start with hip spread off and
  // hip recoil at 1x (setHip turns them back on for the hip-fire tests).
  if (new URLSearchParams(location.search).has('test')) { settings.hipSpread = false; settings.hipRecoil = 1; settings.autoReload = false; settings.oneXRecoil = 1; }
  recoil.hipScale = settings.hipRecoil;
  const spread = new Spread();
  const spreadOff = [0, 0];
  recoil.aimSmooth = settings.aimSmooth;
  // Ranked and online matches read these settings from the game's fixed values, whatever you chose; sensitivity, FOV, crosshair and mouse vs trackpad stay yours.
  const FAIR = { aimRecoil: DEFAULTS.aimRecoil, hipRecoil: DEFAULTS.hipRecoil, hipSpread: DEFAULTS.hipSpread, aimSmooth: DEFAULTS.aimSmooth, reloadSpeed: DEFAULTS.reloadSpeed, aimAssist: 0, oneXRecoil: 1, padAssist: 'off', minimap: false, fixedSeed: '', botShadows: true, minimal: false };
  if (new URLSearchParams(location.search).has('test')) { FAIR.hipSpread = false; FAIR.hipRecoil = 1; }   // tests start with exact shots (see above)
  let fairOn = false;
  const fair = new Proxy(settings, { get: (t, k) => (fairOn && k in FAIR ? FAIR[k] : t[k]) });
  const params = new URLSearchParams(location.search);
  const testMode = params.has('test');
  const catalogue = data.catalogue;
  let settingsUI = null; // created further down
  let graphicsUI = null;  // the Graphics screen (further down)

  if (data.errors.length || data.warnings.length) {
    const el = $('data-errors');
    el.textContent = (data.errors.length ? 'Gun data problems (see the browser console):\n' + data.errors.join('\n') : '') +
      (data.warnings.length ? (data.errors.length ? '\n' : '') + 'Warnings:\n' + data.warnings.join('\n') : '');
    el.hidden = false;
  }
  if (!data.guns.length) {
    $('start-btn').disabled = true;
    $('start-btn').textContent = 'No valid guns';
    return;
  }

  const state = {
    ads: false, fovH: 90, fovV: settings.fov,
    shots: 0, hits: 0, headshots: 0, score: 0,
    gun: null, gunIndex: 0, seed: 0,
    optic: null,   // selected sight (resolved catalogue entry)
    adsP: 0,       // ADS blend progress, linear 0 = hip, 1 = fully aimed
    adsE: 0,       // eased ADS blend (drives FOV, sensitivity and the weapon raise)
    adsFov: 83,    // vertical FOV when fully aimed with this sight
  };
  const offset = [0, 0];     // current recoil offset [yaw, pitch] for the camera
  const bulletOff = [0, 0];  // recoil offset of the bullet being fired

  // ADS multiplier for a magnification key ("2.5x"): browser override from Settings, else
  // data/sens.json, else a placeholder of the 1.0x value divided by the zoom.
  function opticMultiplier(key) {
    const o = settings.opticOverrides[key];
    if (o !== undefined) return o;
    const f = data.sens.ads[key];
    if (f !== undefined) return f;
    return key === '1.0x' ? 1 : opticMultiplier('1.0x') / parseFloat(key);
  }
  function isPlaceholder(key) {
    return settings.opticOverrides[key] === undefined && data.sens.ads[key] === undefined;
  }

  // Shots of the current magazine relative to the aim point, for the plot.
  const mag = { xy: new Float64Array(2 * 1000), n: 0, shots: 0, hits: 0 };

  // Sensitivity: hip = base deg/count * gun hip multiplier;
  //              ADS = base deg/count * optic multiplier * gun ADS multiplier.
  function baseDpc() { return degPerCount(settings.dpi, settings.cm360); }
  // Sensitivity follows the FOV (data/sens.json model): the multiplier moves from hip to the
  // aimed value by exactly as much as the FOV has moved (in tan-space). Fully aimed, it is
  // the aimed multiplier from adsCm360; at hip it is the hip multiplier.
  function fovProgress() {
    const tHip = Math.tan(settings.fov * DEG / 2), tAds = Math.tan(state.adsFov * DEG / 2);
    if (Math.abs(tHip - tAds) < 1e-9) return state.adsE;
    return Math.min(1, Math.max(0, (tHip - Math.tan(state.fovV * DEG / 2)) / (tHip - tAds)));
  }
  // Two models (Settings > Aimed sensitivity):
  //  focal: focal-length scaling. Sensitivity = hip x focalRatio(current FOV), recomputed every
  //         frame from the FOV actually on screen, so it eases in lockstep with the zoom and a
  //         given mouse movement moves the view the same distance on screen at the crosshair
  //         (monitor distance 0%), hip or fully aimed. The gun's own multipliers still apply.
  //  game:  your game's aimed multipliers (sens.json adsCm360), blended by the FOV progress.
  function currentDpc() {
    const g = state.gun;
    if (settings.adsSens === 'focal') {
      const gm = g.hipMultiplier + (g.adsMultiplier - g.hipMultiplier) * fovProgress();
      return baseDpc() * gm * focalRatio(state.fovV, settings.fov, settings.mdm);
    }
    const hip = g.hipMultiplier, ads = opticMultiplier(state.optic.sensKey) * g.adsMultiplier;
    return baseDpc() * (hip + (ads - hip) * fovProgress());
  }
  // Aimed multiplier for a sight (fully aimed), for the Settings readout.
  function aimedMultiplier(optic) {
    if (settings.adsSens === 'focal') return focalRatio(adsVFov(optic), settings.fov, settings.mdm) * state.gun.adsMultiplier;
    return opticMultiplier(optic.sensKey) * state.gun.adsMultiplier;
  }

  // Fixed seed from settings or ?seed=, otherwise a new random seed per magazine.
  function magazineSeed() {
    const forced = params.get('seed') ?? settings.fixedSeed;
    return forced !== '' && forced !== null && Number.isFinite(Number(forced)) ? Number(forced) >>> 0 : randomSeed();
  }
  function newMagazine() {
    state.seed = magazineSeed();
    recoil.newMagazine(state.seed);
  }

  function selectGun(index) {
    dev?.note('gun', String(index));
    if (index < 0 || index >= data.guns.length) return;
    const gun = effectiveGun(data.guns[index], savedAttach(data.guns[index]));   // this player's attachments
    if (state.gun && baseOf(state.gun) !== baseOf(gun)) sfx.weaponSwitch();
    state.gun = gun;
    state.gunIndex = index;
    weapon.setGun(gun);
    recoil.setGun(gun);
    newMagazine();
    mag.n = mag.shots = mag.hits = 0;
    renderLoadout();
    if (packsUi) packsUi.refresh();
    if (typeof refreshArmory === 'function' && !$('armory').hidden) refreshArmory();
    setOptic(savedOptic(gun), false);
    if (settings.gunIndex !== index) { settings.gunIndex = index; saveSettings(settings); }
  }
  hud.setDistance(range.distance);

  /* ---------- attachments (Milestone 8, js/core/loadout.js) ---------- */
  // Saved per gun ("attach:<gun id>", four digits). No saved code = the measured loadout.
  function savedAttach(gun) {
    let c = null;
    try { c = localStorage.getItem('attach:' + gun.id); } catch (e) { c = null; }
    return sanitize(gun, c);
  }
  const attachMap = () => Object.fromEntries(data.guns.map((g) => [g.id, savedAttach(g)]));
  // Change one slot of the current gun: the new effective gun takes over (full magazine).
  function setAttach(slot, id) {
    const base = baseOf(state.gun), code = savedAttach(base).split('');
    code[slot] = String(id);
    const c = sanitize(base, code.join(''));
    try { localStorage.setItem('attach:' + base.id, c); } catch (e) { /* ignore */ }
    selectGun(state.gunIndex);
    if (battle && battle.active && flow.armoryFrom === 'pause') battle.changeGun(state.gun);
  }
  // Armory: one row of choices per slot; the dot marks what the gun's spray was measured with.
  function renderAttach() {
    const base = baseOf(state.gun), code = savedAttach(base), meas = measuredCode(base);
    const rows = ATTACH_SLOTS.map((sl, s) => {
      const row = document.createElement('div'); row.className = 'attach-slot';
      const lab = document.createElement('span'); lab.textContent = sl.name;
      const opts = document.createElement('div'); opts.className = 'attach-opts'; opts.setAttribute('role', 'group'); opts.setAttribute('aria-label', sl.name);
      sl.options.forEach((name, id) => {
        if (!attachAllowed(base, s, id)) return;
        const b = document.createElement('button'); b.type = 'button'; b.textContent = name;
        b.dataset.slot = s; b.dataset.id = id;
        b.setAttribute('aria-pressed', String(Number(code[s]) === id));
        if (Number(meas[s]) === id) b.dataset.measured = '';
        b.title = (attachHint(s, id) || 'Nothing fitted') + (Number(meas[s]) === id ? ' (as measured)' : '');
        b.addEventListener('click', () => setAttach(s, id));
        opts.append(b);
      });
      row.append(lab, opts);
      return row;
    });
    $('attach-rows').replaceChildren(...rows);
    const fx = describeAttach(base, code).map((d) => { const e = document.createElement('span'); e.className = d.better ? 'good' : 'bad'; e.textContent = d.label + ' ' + d.value; return e; });
    $('attach-fx').replaceChildren(...fx);
    $('attach-note').textContent = code === meas ? 'As measured: the spray is exactly the recorded one.' : 'Compared with the measured loadout (\u2022). The magazine plot and spray change to match.';
  }

  /* ---------- sights ---------- */
  // The chosen sight is saved per slot ("scope:<gun id>"). A saved id that the gun no longer
  // allows falls back to the gun's defaultOptic.
  function savedOptic(gun) {
    if (!gun) return null;                  // (Battle Royale: a pickaxe, no sight)
    let id = null;
    try { id = localStorage.getItem('scope:' + gun.id); } catch (e) { id = null; }
    return gun.optics.includes(id) ? id : gun.defaultOptic;
  }
  function setOptic(id, save = true) {
    const gun = state.gun;
    if (!gun.optics.includes(id)) return;
    state.optic = catalogue.byId.get(id);
    if (save) { try { localStorage.setItem('scope:' + gun.id, id); } catch (e) { /* ignore */ } }
    recoil.setScale((gun.opticRecoilScale[id] || 1) * (state.optic.zoom <= 1 ? settings.oneXRecoil : 1)); // sprayPath is only scaled when the data says so
    rig.setGun(gun, state.gunIndex, state.optic);
    hud.setGun(gun, state.gunIndex, state.optic.label, skinName(state.gunIndex));
    renderSightRow();
    if (!$('armory').hidden) refreshArmory();
    updateFov();
    if (settingsUI) settingsUI.refreshDerived();
  }
  function cycleOptic(d) {
    const l = state.gun.optics;
    setOptic(l[(l.indexOf(state.optic.id) + d + l.length) % l.length]);
  }

  // "Sight" row in the loadout panel: the slot's allowed sights, grouped, with previews.
  const sightRow = $('sight-row');
  let sightRowFor = '';
  const sightButtons = new Map();
  function renderSightRow(force) {
    const gun = state.gun;
    const color = RETICLE_COLORS[settings.reticleColor];
    if (force || sightRowFor !== gun.id + color) {
      sightRowFor = gun.id + color;
      sightRow.textContent = '';
      sightButtons.clear();
      for (const [gid, grp] of Object.entries(catalogue.groups)) {
        const ids = gun.optics.filter((id) => catalogue.byId.get(id).group === gid);
        if (!ids.length) continue;
        const box = document.createElement('div');
        box.className = 'sight-group';
        const h = document.createElement('h3');
        h.textContent = grp.label + ' \u00b7 ' + grp.zoom.toFixed(1) + 'x';
        const list = document.createElement('div');
        list.className = 'sight-list';
        for (const id of ids) {
          const o = catalogue.byId.get(id);
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'sight';
          const cv = document.createElement('canvas');
          cv.width = 128; cv.height = 72;
          const g = cv.getContext('2d');
          drawBackdrop(g, 128, 72);
          // Zoom the preview so the housing fills the tile (same drawing code, just magnified).
          const hs = o.housing, k = Math.min(3, 0.8 / Math.max(hs.h + 2 * hs.bezel, (hs.w + 2 * hs.bezel) * 72 / 128));
          g.setTransform(k, 0, 0, k, 64 * (1 - k), 36 * (1 - k));
          drawScope(g, 128, 72, o, color);
          g.setTransform(1, 0, 0, 1, 0, 0);
          const label = document.createElement('span');
          label.textContent = o.label;
          b.append(cv, label);
          b.addEventListener('click', () => setOptic(id));
          list.append(b);
          sightButtons.set(id, b);
        }
        box.append(h, list);
        sightRow.append(box);
      }
    }
    for (const [id, b] of sightButtons) b.setAttribute('aria-pressed', String(id === state.optic.id));
    $('sight-note').textContent = (gun.opticsVerified ? '' : 'Sight list not yet checked in game. ') + '[ and ] switch sights while not aiming.';
  }

  // F4 sight gallery: every sight rendered by the real pipeline (3D sight + lens pass) at
  // 1920x1080 in three states: hip, fully aimed, and mid-recoil (kicked back, view punched up,
  // muzzle flash on the lens). Then shrunk into the grid.
  function setRenderSize(w, h) {
    renderW = w; renderH = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    post.setSize(w, h);
    rig.setAspect(w / h, h);
    updateFov();
  }
  function toggleGallery(show) {
    const el = $('gallery');
    const open = show !== undefined ? show : el.hidden;
    el.hidden = !open;
    if (!open) return;
    const grid = $('gallery-grid');
    grid.textContent = '';
    const saved = { optic: state.optic, ads: state.ads, adsP: state.adsP, adsE: state.adsE, lastShotT, frameT,
      rx: camera.rotation.x, ry: camera.rotation.y };
    setRenderSize(1920, 1080);
    const modes = [['hip', 'Hip'], ['ads', 'Aimed'], ['recoil', 'Mid-recoil']];
    for (const o of catalogue.optics) {
      const fig = document.createElement('figure');
      const row = document.createElement('div');
      row.className = 'gal-row';
      for (const [mode, label] of modes) {
        state.optic = o;
        rig.setGun(state.gun, state.gunIndex, o);
        state.ads = mode !== 'hip';
        state.adsP = state.adsE = mode === 'hip' ? 0 : 1;
        updateFov();
        rig.sx = rig.sy = rig.vx = rig.vy = rig.vz = rig.vp = 0;
        rig.kz = mode === 'recoil' ? 0.009 : 0;
        rig.kp = mode === 'recoil' ? 0.02 : 0;
        camera.rotation.set(mode === 'recoil' ? 1.5 * DEG : 0, 0, 0);
        frameT = 10; lastShotT = mode === 'recoil' ? 10 - 0.02 : -1;
        rig.drawT = 1; rig.reloadP = -1;
        rig.update(0, state.adsE, 0);
        renderFrame();
        const box = document.createElement('div');
        const cv = document.createElement('canvas');
        cv.width = 480; cv.height = 270;
        cv.getContext('2d').drawImage(renderer.domElement, 0, 0, 480, 270);
        const cap = document.createElement('span');
        cap.textContent = label;
        box.append(cv, cap);
        row.append(box);
      }
      const title = document.createElement('figcaption');
      title.textContent = o.id + ' · ' + o.label + ' · ' + o.zoom.toFixed(1) + 'x · ' + catalogue.groups[o.group].label +
        ' · aimed vFOV ' + adsVFov(o).toFixed(1) + '°';
      fig.append(title, row);
      grid.append(fig);
    }
    Object.assign(state, { optic: saved.optic, ads: saved.ads, adsP: saved.adsP, adsE: saved.adsE });
    lastShotT = saved.lastShotT; frameT = saved.frameT;
    camera.rotation.x = saved.rx; camera.rotation.y = saved.ry;
    rig.setGun(state.gun, state.gunIndex, state.optic);
    resize();
  }
  $('gallery-close').addEventListener('click', () => toggleGallery(false));

  /* ---------- pointer lock ---------- */
  const notice = $('notice');
  const lock = new PointerLock(canvas, {
    onChange(locked) {
      canvas.style.cursor = locked && lock.frame ? 'none' : '';
      cg.gameplay(locked);   // CrazyGames: playing while the mouse is captured; menus, pauses and end screens release it
      if (locked) {
        $('menu').hidden = true; closeArmory(); $('lock-hint').hidden = true;
        $('start-btn').textContent = 'Resume';
        if (cur() && cur().active) cur().resume(clockNow());
        return;
      }
      controls.release();
      // Mouse released (Esc): the pause menu (or the end screen of a battle).
      if (cur() && cur().active) cur().pause();
      else { weapon.releaseTrigger(); setAds(false); player.releaseKeys(); player.crouched = false; }
      settingsUI.refresh();
      if ($('armory').hidden && $('home').hidden) { showPage(flow.inGame ? 'pause' : 'mode'); $('menu').hidden = !!(cur() && cur().active && cur().over); }   // (on Home, e.g. back to the lobby: nothing to open)
    },
    onRetry() {
      // Usually Chrome refusing a re-lock straight after Esc. Stay quiet; the next click retries.
      const h = $('lock-hint');
      h.textContent = embedded
        ? 'Click again to resume. If the mouse never locks, this frame blocks mouse capture: open the page in its own tab.'
        : 'Click again to resume.';
      h.hidden = false;
    },
    onUnsupported() {
      const h = $('lock-hint');
      h.textContent = 'This browser cannot capture the mouse (Pointer Lock is unavailable).';
      h.hidden = false;
    },
  });

  async function startLock() {
    sfx.unlock();
    void audioPack.sync();
    if (touch.recent() && !onPortal && !document.fullscreenElement) { document.documentElement.requestFullscreen?.().then(() => screen.orientation?.lock?.('landscape')).catch(() => {}); }   // phones: the whole screen, sideways (a portal provides its own)
    let ok = pad.recent() || touch.recent() ? lock.holdVirtual() : await lock.request();   // a controller or a touch screen needs no mouse capture
    // Google Sites' frame has no allow-pointer-lock: play anyway, aiming with the free mouse.
    // shortcut: turning stops when the cursor leaves the frame; a wider embed on the Sites page helps.
    if (!ok && embedded) { $('lock-hint').hidden = true; ok = lock.holdVirtual(true); }
    if (ok) {
      notice.textContent = 'Raw input unavailable: Windows pointer settings may affect aim.';
      notice.hidden = lock.raw;
    }
  }
  $('start-btn').addEventListener('click', startLock);
  // Clicking the game resumes it (not on the mode / weapon screens).
  // (not once the match is over: the shot that wins ends with a click on the game, and Play again needs the cursor)
  canvas.addEventListener('click', () => { if (!lock.locked && flow.inGame && $('armory').hidden && !(cur()?.active && cur().over)) startLock(); });

  /* ---------- mouse look: every event, straight to yaw/pitch ---------- */
  document.addEventListener('mousemove', (e) => { if (lock.locked && (!lock.virtual || lock.frame)) lookBy(e.movementX, e.movementY); });
  // Mouse counts (or the controller's right stick turned into counts) to yaw / pitch.
  function lookBy(mx, my) {
    const ads = cur()?.active ? cur().h?.ads || cur().humans?.[0]?.ads : state.ads;
    const [dx,dy] = controls.look(mx,my,ads);
    if (cur() && cur().active) { cur().mouseMove(dx, dy); return; }
    // Siege-style: vertical sensitivity scales pitch; aim assist may slow the aim near a target.
    const dpc = currentDpc() * assistSlow;
    if (look.apply(dx, dy, dpc, dpc * settings.sensV / settings.sensH) && state.adsP > 0) {
      // Scope sway: the housing lags behind the turn (degrees -> screen pixels).
      const pxPerDeg = window.innerHeight / state.fovV;
      rig.nudge(dx * dpc * pxPerDeg, dy * dpc * pxPerDeg);
    }
  }

  function handleMouseDown(e) {
    if (!lock.locked && !testMode) return;
    if (cur() && cur().active) { if (e.button >= 3) e.preventDefault(); cur().mouseButton(e.button, true); return; }
    if (e.button === 0) {
      if (weapon.ammo === 0 && !weapon.reloading) sfx.click();
      weapon.pressTrigger(e.timeStamp / 1000);
    } else if (e.button === 2) setAds(true);
    else if (e.button === 3) { e.preventDefault(); player.leanL = true; }   // mouse back button: lean left
    else if (e.button === 4) { e.preventDefault(); player.leanR = true; }   // mouse forward button: lean right
  }
  function handleMouseUp(e) {
    if (cur() && cur().active) { cur().mouseButton(e.button, false); return; }
    if (e.button === 0) weapon.releaseTrigger(true);
    else if (e.button === 2) setAds(false);
    else if (e.button === 3) { e.preventDefault(); player.leanL = false; }
    else if (e.button === 4) { e.preventDefault(); player.leanR = false; }
  }
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  // Ease-out both ways: aiming in, e = 1 - (1 - p)^3; aiming out, e = p^3 on the way back
  // (fast first, slow landing at hip). Switching direction mid-way remaps p so e is continuous.
  // Snappy: an ease-out curve (fast start, heavy visual change on frame one, quick settle)
  // drives the zoom, gun raise, lens effects and crosshair fade, in both directions. Going
  // in e = 1 - (1 - p)^3; going out e = p^3 on the way back. Switching direction half way
  // remaps p so nothing jumps.
  const easeOut = (x) => 1 - (1 - x) * (1 - x) * (1 - x);
  function adsEase(p, aimingIn) { return aimingIn ? easeOut(p) : 1 - easeOut(1 - p); }
  function setAds(on) {
    if (state.ads === on) return;
    const e = state.adsE;
    state.ads = on;
    if (on) rig.cancelInspect();
    state.adsP = on ? 1 - Math.cbrt(1 - e) : Math.cbrt(e);
    updateFov();
  }

  /* ---------- keys ---------- */
  function handleKeyUp(e) {
    const c = e.code;
    if (cur() && cur().active) { if (cur().key(c, false)) e.preventDefault(); return; }
    if (c === 'KeyW' || c === 'KeyA' || c === 'KeyS' || c === 'KeyD') player.keys[c[3].toLowerCase()] = false;
    else if (c === 'ShiftLeft' || c === 'ShiftRight') player.sprint = false;
    else if (c === 'KeyQ') player.leanL = false;
    else if (c === 'KeyE') player.leanR = false;
    else if (c === 'Space') { player.crouched = false; hud.setDistance(range.distance, targetLabel()); }
  }
  window.addEventListener('blur', () => { player.releaseKeys(); player.crouched = false; if(cur()?.active) cur().pause(); });
  function handleKeyDown(e) {
    if (e.repeat && e.code !== 'KeyR') return;
    const c = e.code;
    if (c === 'Escape' && lock.virtual) { lock.exit(); return; }       // controller play has no capture for Esc to end
    if (c === 'F4') { e.preventDefault(); toggleGallery(); return; }
    if (c === 'Escape' && !$('gallery').hidden) { toggleGallery(false); return; }
    if (c === 'Escape' && !$('armory').hidden) { $('arm-back').click(); return; }
    if (c === 'Escape' && flow.page === 'setup' && !lock.locked && !document.querySelector('dialog[open]') && !$('menu').hidden) { $('menu-x').click(); return; }   // Esc closes a game's settings, like the ×
    if (c === 'F3') {
      e.preventDefault();
      settings.debugHud = !settings.debugHud;
      debug.setVisible(settings.debugHud);
      saveSettings(settings);
      settingsUI.refresh();
      return;
    }
    if (!lock.locked && !testMode) return;
    if ((c === 'Enter' || c === 'NumpadEnter') && lobbyOpen() && net.role === 'host') { startBattle(true); return; }
    if (cur() && cur().active) { if (cur().key(c, true)) e.preventDefault(); return; }
    if (c === 'KeyW' || c === 'KeyA' || c === 'KeyS' || c === 'KeyD') { player.keys[c[3].toLowerCase()] = true; return; }
    if (c === 'ShiftLeft' || c === 'ShiftRight') { player.sprint = true; return; }
    if (c === 'KeyQ') { player.leanL = true; return; }   // hold to lean left
    if (c === 'KeyE') { player.leanR = true; return; }   // hold to lean right
    // Hold Space to crouch (released in keyup).
    if (c === 'Space') { e.preventDefault(); player.crouched = true; hud.setDistance(range.distance, targetLabel()); return; }
    if (c === 'KeyX') { player.reset(); return; }
    if (c === 'KeyZ' && settings.debugHud) look.reset();
    else if (c === 'KeyR') { if (weapon.startReload(clockNow())) { finishMagazine(); sfx.reload(); } }
    else if (c === 'KeyC') clearRange();
    else if (c === 'KeyI' && !state.ads) rig.inspect();
    else if ((c === 'BracketLeft' || c === 'BracketRight') && !state.ads) cycleOptic(c === 'BracketLeft' ? -1 : 1);
    else if (c === 'KeyM') {
      // Cycle: dummy -> paper -> red dots (still) -> red dots (moving) -> dummy
      if (settings.targetMode === 'dummy') settings.targetMode = 'paper';
      else if (settings.targetMode === 'paper') { settings.targetMode = 'dots'; settings.dotMoving = false; }
      else if (!settings.dotMoving) settings.dotMoving = true;
      else settings.targetMode = 'dummy';
      saveSettings(settings); applyTarget(); settingsUI.refresh();
    }
    else if (/^Digit[0-9]$/.test(c)) selectGun((Number(c.slice(5)) + 9) % 10); // 1->0 ... 0->9
    else if (c === 'Minus' || c === 'NumpadSubtract' || c === 'Equal' || c === 'NumpadAdd') {
      const i = DISTANCES.indexOf(range.distance) + (c === 'Equal' || c === 'NumpadAdd' ? 1 : -1);
      if (i >= 0 && i < DISTANCES.length) setDistance(DISTANCES[i]);
    }
  }
  const actionKeys = {forward:'KeyW',back:'KeyS',left:'KeyA',right:'KeyD',sprint:'ShiftLeft',crouch:'Space',leanLeft:'KeyQ',leanRight:'KeyE',ability:'OperatorAbility',interact:'Interact',reload:'KeyR',vault:'KeyC',grenade:'KeyG',knife:'KeyK',inspect:'KeyI',scoreboard:'Tab',recall:'KeyV',droneZap:'DroneZap',underbarrel:'KeyB',reset:'KeyX',target:'KeyM',zero:'KeyZ'};
  // A Mac sends Caps Lock's key-up only on the next press: a tap there is a press and release (no grenade camera).
  if (/Mac/.test(navigator.platform)) document.addEventListener('keydown', (e) => { if (e.code === 'CapsLock' && !e.repeat) setTimeout(() => controls.onAction('grenade', false), 0); });
  controls.onAction = (id,down) => {
    const event = {code:actionKeys[id],button:id==='fire'?0:2,timeStamp:performance.now(),preventDefault(){}};
    if(id==='fire'||id==='ads') (down?handleMouseDown:handleMouseUp)(event);
    else (down?handleKeyDown:handleKeyUp)(event);
  };
  // Only these fixed browser/debug/range shortcuts bypass the binding table.
  function lobbyOpen() { return !!(battle?.active && battle.opts?.lobby && cur() === battle); }   // the online lobby (nobody can be hurt) is open
  const auxiliary = /^(Enter|NumpadEnter|F3|F4|Escape|BracketLeft|BracketRight|Digit[0-9]|Minus|Equal|NumpadAdd|NumpadSubtract)$/;
  // Battle Royale piece keys go first (capture phase), so they win over the key's usual binding.
  for (const [type, down] of [['keydown', true], ['keyup', false]]) window.addEventListener(type, (e) => {
    if (!padHooks.playing || e.target.closest?.('input,select,textarea')) return;
    if (buildKey(e, down, settings, battle)) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  attachRawInput(controls,{enabled:()=>!document.querySelector('dialog[open]') && (lock.locked || testMode && $('menu').hidden && $('armory').hidden),onAux:(e,down)=>{if(auxiliary.test(e.code))(down?handleKeyDown:handleKeyUp)(e);}});
  document.addEventListener('keydown',e=>{if(!lock.locked && !$('menu').hidden && !document.querySelector('dialog[open]') && !e.target.closest('input,select,textarea') && /^(F3|F4|Escape)$/.test(e.code))handleKeyDown(e);});

  function setDistance(d) {
    range.setDistance(d);
    settings.distance = d;
    hud.setDistance(d, targetLabel());
    saveSettings(settings);
  }

  // Loadout grid in the menu: one button per slot (keys 1-9, 0).
  const loadoutEl = $('loadout');
  const slotButtons = data.guns.map((g, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'slot';
    b.setAttribute('role', 'listitem');
    const add = (cls, text) => { const s = document.createElement('span'); s.className = cls; s.textContent = text; b.append(s); };
    add('slot-key', i < 10 ? String((i + 1) % 10) : '-');
    add('slot-name', g.name);
    add('slot-meta', (g.side ? g.side + ' \u00b7 ' : '') + g.model + ' \u00b7 ' + g.rpm + ' rpm \u00b7 ' + g.magSize + ' rnd \u00b7 ' + g.optics.length + ' sights');
    if (g.damage !== null) add('slot-meta', 'damage ' + g.damage);
    if (g.placeholder) add('slot-ph', 'PLACEHOLDER RECOIL');
    else add('slot-ph measured', 'MEASURED SPRAY' + (g.placeholderFields.length ? ' \u00b7 ' + g.placeholderFields.length + ' placeholder values' : ''));
    b.title = g.placeholder ? 'Invented test pattern' : 'Spray measured at ' + g.measuredAtVFov + '\u00b0 vertical FOV.' +
      (g.placeholderFields.length ? ' Still placeholders: ' + g.placeholderFields.join(', ') + '.' : '');
    b.addEventListener('click', () => { selectGun(i); settingsUI.refresh(); });
    loadoutEl.append(b);
    return b;
  });
  function renderLoadout() {
    slotButtons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === state.gunIndex)));
  }

  function targetLabel() {
    const m = settings.targetMode;
    const t = m === 'dummy' ? 'dummy' : m === 'paper' ? 'paper target' : settings.dotCount + ' red dot' + (settings.dotCount > 1 ? 's' : '') + (settings.dotMoving ? ', moving' : '');
    range.setBoardLabel(t, m);
    return (player.crouched ? 'crouched \u00b7 ' : '') + t;
  }
  // Show the dummy or lay out the red dots (new random spots each time, or ?seed= for tests).
  let dotSeed = 1;
  function applyTarget() {
    const dotsMode = settings.targetMode === 'dots';
    range.dummy.visible = settings.targetMode === 'dummy';
    range.paper.visible = settings.targetMode === 'paper';
    dots.setVisible(dotsMode);
    if (dotsMode) {
      dotSeed = params.get('seed') !== null ? Number(params.get('seed')) >>> 0 : randomSeed();
      dots.configure({ count: settings.dotCount, radius: settings.dotSizeCm / 200, moving: settings.dotMoving, speed: settings.dotSpeed }, clockNow(), dotSeed);
    }
    mag.n = mag.shots = mag.hits = 0; // don't mix target types in one plot
    hud.setDistance(range.distance, targetLabel());
  }

  // C or the Clear button: every bullet hole and all shot data (counters, score, headshots,
  // the magazine plot and the recorded shot positions). The spray restarts at bullet 1.
  // Dev overlay: where this shot started, which way it went and where it landed (all in world metres).
  const _tv = new THREE.Vector3();
  function traceShot(yaw, pitch, kind) {
    const y = yaw * DEG, p = pitch * DEG, cp = Math.cos(p);
    const o = [player.ex, player.ey, player.ez], d = [Math.sin(y) * cp, Math.sin(p), -Math.cos(y) * cp];
    const e = kind ? [hit.p[0], hit.p[1], hit.p[2] - range.distance] : [o[0] + d[0] * 30, o[1] + d[1] * 30, o[2] + d[2] * 30];
    const u = rig.current && rig.current.userData, m = o.slice();
    if (u && u.flash) {   // the muzzle as it appears on screen: same pixel, 0.6 m along that ray from the camera
      u.flash.getWorldPosition(_tv); rig.camera.updateMatrixWorld(); _tv.project(rig.camera); _tv.z = 0.5; _tv.unproject(camera);
      _tv.sub(camera.position).normalize().multiplyScalar(0.6).add(camera.position); m[0] = _tv.x; m[1] = _tv.y; m[2] = _tv.z;
    }
    dbg.rays.add(m, o, e);
  }
  function clearRange() {
    dbg.rays.clear();
    range.holes.clear();
    state.shots = state.hits = state.headshots = state.score = 0;
    mag.n = mag.shots = mag.hits = 0;
    shotPtsN = 0;
    recoil.shotIndex = 0;
    $('hud-plot').hidden = true;
  }
  $('clear-btn').addEventListener('click', () => { clearRange(); flashNotice('Cleared all bullet holes and shot data.'); });
  let noticeTimer = 0;
  function flashNotice(text, ms = 2500) {
    dev?.note('notice', text);
    const n = $('menu-note');
    n.textContent = text;
    n.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { n.hidden = true; }, ms);
  }

  /* ---------- firing ---------- */
  const hit = { kind: null, zone: null, planeOk: false, plane: [0, 0], p: [0, 0, 0], n: [0, 0, 1] };
  // Every shot's crossing of the target plane, relative to the aim point (for tests).
  const shotPts = new Float64Array(2 * 2000);
  let shotPtsN = 0;
  function fireShot(t) {
    // The bullet leaves through the crosshair: aim + the recoil offset at the shot time.
    recoil.aimed = state.ads;
    recoil.off = controls.profile === 'trackpad';
    recoil.fire(t, bulletOff, look.pitch);
    // Hip fire: plus a random spread (fades out as you aim; aimed fire is exactly the spray).
    if (settings.hipSpread && !state.ads && !recoil.off) spread.shot(t, state.gun, player.speed > 0.5, player.crouched, state.adsE, Math.random, spreadOff);
    else spreadOff[0] = spreadOff[1] = 0;
    const yaw = look.yaw + bulletOff[0] + spreadOff[0];
    const pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, look.pitch + bulletOff[1] + spreadOff[1]));
    state.shots++;
    mag.shots++;
    const kind = range.raycast(yaw, pitch, hit, player.ex, player.ey, player.ez);
    if (dbg.rays.obj.visible) traceShot(yaw, pitch, kind);
    // Spent casing: ejected to the right, landing a little in front of you.
    range.addCasing(Math.max(-1.6, Math.min(1.6, player.x + 0.25 + Math.random() * 0.6)), Math.min(-0.1, player.z - 0.1 - Math.random() * 0.45));
    let onTarget = false, dotHit = -1;
    if (hit.planeOk) {
      // Plot coordinates: where the bullet crosses the target plane, relative to the aim
      // point (the dummy's head centre), or to the nearest red dot in dots mode.
      let tx = hit.plane[0], ty = hit.plane[1];
      if (shotPtsN < shotPts.length / 2) { shotPts[shotPtsN * 2] = tx; shotPts[shotPtsN * 2 + 1] = ty; shotPtsN++; }
      if (dots.visible) {
        const py = ty + EYE_HEIGHT;
        dotHit = dots.hitTest(tx, py, t);
        let best = -1, bd = Infinity;
        for (let i = 0; i < dots.count; i++) {
          const d = Math.hypot(tx - dots.xAt(i, t), py - dots.y[i]);
          if (d < bd) { bd = d; best = i; }
        }
        const ref = dotHit >= 0 ? dotHit : best;
        tx -= dots.xAt(ref, t); ty = py - dots.y[ref];
        if (dotHit >= 0) { onTarget = true; state.score += DOT_POINTS; dots.pop(dotHit, t); }
      } else if (kind === 'dummy') {
        onTarget = true;
        if (hit.zone === 'head') { state.headshots++; rangeTally.heads++; }
      } else if (kind === 'paper') {
        // Ring score: 10 inside the first ring, 1 in the tenth, 0 on the card outside them.
        onTarget = true;
        const ring = Math.ceil(Math.hypot(tx, ty) / RING_STEP);
        state.score += ring >= 1 && ring <= 10 ? 11 - ring : (ring === 0 ? 10 : 0);
      }
      if (mag.n < mag.xy.length / 2) { mag.xy[mag.n * 2] = tx; mag.xy[mag.n * 2 + 1] = ty; mag.n++; }
    }
    if (onTarget) { state.hits++; mag.hits++; rangeTally.hits++; }
    // A popped dot stops the bullet; anything else leaves a hole where it landed.
    if (kind && dotHit < 0) range.holes.add(hit.p[0], hit.p[1], hit.p[2], hit.n[0], hit.n[1], hit.n[2]);
    if (!testMode) sfx.shot(state.gun.tone);
    rig.kick();
    lastShotT = t;   // muzzle flash on the lens
  }

  // Called when a magazine runs dry or a reload starts: draw that magazine's plot.
  // Range hits for the challenges, counted per magazine (not a storage write per shot).
  const rangeTally = { hits: 0, heads: 0 };
  function flushRange() {
    if (!rangeTally.hits && !rangeTally.heads) return;
    payChallenges(recordChallenge('range', { ...rangeTally }));
    giveXp(rangeTally.hits * XP.hit);
    rangeTally.hits = rangeTally.heads = 0;
  }
  // Season XP: tiers reached pay out at once (a notice per tier).
  function giveXp(n) {
    for (const { tier, reward } of addXp(n, profile)) flashNotice('Season tier ' + tier + ' reached: ' + rewardText(reward), 4500);
    renderSeason();
  }
  function noteRecords(beaten) { if (beaten.length) flashNotice('New personal best: ' + beaten.join(', '), 4000); }
  // A reward as a picture: a coin with its points, the charm in its own colour, the season skin's art.
  function rewardIcon(r) {
    const d = document.createElement('div'), pic = document.createElement('i'), name = document.createElement('span');
    d.className = 'reward';
    if (r.skin !== undefined) {
      const def = skinById(r.skin); d.classList.add('reward-skin');
      if (def?.art) { const img = document.createElement('img'); img.src = def.art; img.alt = ''; img.loading = 'lazy'; pic.append(img); }
      name.textContent = def ? def.name : 'Season skin';
    } else if (r.charm !== undefined) {
      const c = CHARMS[r.charm]; d.classList.add('reward-charm');
      pic.style.setProperty('--charm', '#' + c.color.toString(16).padStart(6, '0'));
      name.textContent = c.name + ' charm';
    } else {
      d.classList.add('reward-points'); pic.textContent = String(r.points); name.textContent = r.points + ' points';
    }
    d.append(pic, name);
    return d;
  }
  function renderSeason() {
    const S0 = seasonState(), fill0 = document.createElement('i'), bar0 = document.createElement('div');
    fill0.style.width = (100 * S0.into / XP_PER_TIER).toFixed(1) + '%'; bar0.className = 'season-bar'; bar0.append(fill0);
    const strip = document.createElement('div'); strip.className = 'reward-strip';     // the next rewards, as pictures
    for (let n = S0.tier + 1; n <= Math.min(TIERS, S0.tier + 4); n++) { const r = rewardIcon(rewardOf(n, S0.id)); r.dataset.tier = String(n); strip.append(r); }
    $('h-pass').replaceChildren(Object.assign(document.createElement('b'), { textContent: 'Season pass · tier ' + S0.tier + ' / ' + TIERS }), bar0,
      S0.tier < TIERS ? strip : Object.assign(document.createElement('span'), { className: 'small', textContent: 'Season complete' }));
    $('h-xp').textContent = 'Tier ' + S0.tier + ' · ' + S0.xp + ' XP';
    $('season-tiers').replaceChildren(...Array.from({ length: TIERS }, (_, i) => {
      const li = document.createElement('li'); li.className = i < S0.tier ? 'got' : i === S0.tier ? 'next' : '';
      li.append(Object.assign(document.createElement('b'), { textContent: String(i + 1) }), rewardIcon(rewardOf(i + 1, S0.id)));
      return li;
    }));
    const box = $('season'); if (!box) return;
    const S = seasonState(), next = S.tier < TIERS ? rewardOf(S.tier + 1, S.id) : null, days = Math.max(1, Math.ceil((S.ends - Date.now()) / 86400000));
    box.innerHTML = '';
    const head = document.createElement('div'); head.className = 'season-head';
    head.textContent = 'Season ' + S.number + ' · tier ' + S.tier + ' / ' + TIERS + ' · ends in ' + days + ' day' + (days > 1 ? 's' : '') + (S.streak ? ' · login streak ' + S.streak + ' day' + (S.streak > 1 ? 's' : '') : '');
    const bar = document.createElement('div'); bar.className = 'season-bar';
    const fill = document.createElement('i'); fill.style.width = (100 * S.into / XP_PER_TIER).toFixed(1) + '%'; bar.append(fill);
    const note = document.createElement('span'); note.className = 'small';
    note.textContent = next ? S.into + ' / ' + XP_PER_TIER + ' XP · next: ' + rewardText(next) + (S.tier + 1 === TIERS ? '' : ' · tier ' + TIERS + ': ' + rewardText(rewardOf(TIERS, S.id))) : 'Season complete. A new one starts in ' + days + ' days.';
    box.append(head, bar, note);
  }
  const earnedQueue = [];     // skin challenges finished: their reveal waits until you are out of play (see the frame loop)
  function payChallenges(done) {
    for (const c of done) {
      if (c.skin !== undefined) { profile.grant({ skin: c.skin }); giveXp(XP.weekly); earnedQueue.push(c); flashNotice('Skin challenge done: ' + c.text + ' · ' + c.skinName + ' unlocked', 5000); continue; }
      profile.addPoints(c.points); giveXp(c.period === 'daily' ? XP.daily : XP.weekly); flashNotice('Challenge done: ' + c.modeName + ', ' + c.text + ' · +' + c.points + ' points', 4000);
    }
    if (done.length) renderChallenges();
  }
  function renderChallenges() {
    const box = $('challenges'); if (!box) return;
    const all = challengesFor(), rows = [];
    for (let i = 0; i < all.length; i += 2) {
      const cell = (c) => { const p = progressOf(c), done = isPaid(c);
        const d = document.createElement('div'); d.className = 'ch-cell' + (done ? ' done' : '');
        const t = document.createElement('span'); t.textContent = (c.period === 'daily' ? 'Today: ' : 'This week: ') + c.text + (done ? ' ✓' : ' · ' + p + ' / ' + c.goal) + ' (+' + c.points + ')';
        const bar = document.createElement('i'); bar.style.width = (100 * p / c.goal).toFixed(0) + '%';
        d.append(t, bar); return d; };
      const r = document.createElement('div'); r.className = 'ch-row';
      const n = document.createElement('b'); n.textContent = all[i].modeName;
      r.append(n, cell(all[i]), cell(all[i + 1])); rows.push(r);
    }
    $('h-challenges').replaceChildren(...rows.map((r) => r.cloneNode(true)));
    // the skin challenges (never reset), under the daily and weekly ones on the challenges page
    const skinRow = document.createElement('div'); skinRow.className = 'ch-row ch-skins';
    const sh = document.createElement('b'); sh.textContent = 'Skin challenges';
    skinRow.append(sh, ...SKIN_CHALLENGES.map((c) => { const p = progressOf(c), done = isPaid(c) || profile.has(c.skin);
      const d = document.createElement('div'); d.className = 'ch-cell' + (done ? ' done' : '');
      const t = document.createElement('span'); t.textContent = c.text + (done ? ' ✓' : ' · ' + p + ' / ' + c.goal) + ' (' + c.skinName + ' skin)';
      const bar = document.createElement('i'); bar.style.width = (done ? 100 : 100 * p / c.goal).toFixed(0) + '%';
      d.append(t, bar); return d; }));
    box.replaceChildren(...rows, skinRow);
  }
  function finishMagazine() {
    flushRange();
    if (mag.shots === 0) return;
    noteRecords(submitBests({ range: mag.hits }));
    plot.draw(mag.xy, mag.n, mag.shots, mag.hits, state.gun.name + ' \u00b7 ' + state.optic.id, range.distance, dots.visible ? dots.radius : 0, range.paper.visible ? RING_STEP : 0);
    $('hud-plot').hidden = false;
    mag.n = mag.shots = mag.hits = 0;
  }

  /* ---------- resize / FOV ---------- */
  let renderW = 0, renderH = 0;
  // Dynamic resolution (render resolution on Auto): when frames take too long the picture is
  // drawn at a lower resolution, and sharpened back up when there is time to spare.
  let dynScale = 1, dynSum = 0, dynN = 0, dynFast = 0;
  // The target is the frame-rate setting, capped at the screen's refresh rate (measured from
  // the fastest frames: a 60 Hz screen never shows more than 60).
  let refreshHz = 0;
  const fastest = [];
  function fpsGoal() { return Math.min(settings.fpsTarget, refreshHz || 60); }
  let slowFor = 0, slowDismissed = false;
  const LEVELS = ['low', 'standard', 'high', 'ultra'], LEVEL_NAME = { low: 'Low', standard: 'Standard', high: 'High', ultra: 'Ultra' };
  function offerLower(fps) {
    const next = LEVELS[Math.max(0, LEVELS.indexOf(gfx()) - 1)];
    $('slow-text').textContent = 'The game ran at about ' + fps + ' fps. ';
    $('slow-lower').textContent = 'Switch to ' + LEVEL_NAME[next] + ' graphics';
    $('slow-lower').dataset.level = next;
    $('slow-offer').hidden = false;
  }
  $('slow-lower').addEventListener('click', () => {
    settings.graphics = $('slow-lower').dataset.level; saveSettings(settings);
    graphicsChanged(); if (cur() && cur().active) cur().refreshGraphics();
    settingsUI?.refresh(); $('slow-offer').hidden = true; slowFor = 0;
  });
  $('slow-keep').addEventListener('click', () => { slowDismissed = true; $('slow-offer').hidden = true; });   // (asked once a visit)
  function watchResolution(dtMs) {
    if (dtMs > 2 && dtMs < 100) {
      fastest.push(dtMs);
      if (fastest.length >= 120) { fastest.sort((a, b) => a - b); const hz = 1000 / fastest[12]; refreshHz = Math.max(refreshHz * 0.8, [60, 75, 90, 120, 144, 165, 240, 360].reduce((b, v) => (Math.abs(v - hz) < Math.abs(b - hz) ? v : b), 60)); fastest.length = 0; }
    }
    if (settings.renderScale || testMode || document.hidden || dtMs > 250) return;
    dynSum += dtMs; dynN++;
    if (dynSum < 1500) return;
    const avg = dynSum / dynN, budget = 1000 / fpsGoal();
    dynSum = 0; dynN = 0;
    // Still slow at the lowest resolution for 10 s: offer lower graphics (in the menu: the mouse is captured in play).
    slowFor = avg > budget * 1.6 && dynScale <= 0.61 && gfx() !== 'low' ? slowFor + 1.5 : 0;
    if (slowFor >= 10 && !slowDismissed) offerLower(Math.round(1000 / avg));
    let next = dynScale;
    if (avg > budget * 1.25) { next = Math.max(0.6, dynScale * (avg > budget * 1.8 ? 0.8 : 0.9)); dynFast = 0; }
    else if (avg < budget * 0.93 && dynScale < 1) { if (++dynFast >= 2) { next = Math.min(1, dynScale * 1.1); dynFast = 0; } }
    else dynFast = 0;
    if (Math.abs(next - dynScale) > 0.01) { dynScale = next; resize(); }
  }
  function resize() {
    // Auto: the screen's own sharpness (devicePixelRatio, 1x to 2x). Above 1 = supersampling.
    // Ultra (graphics card) supersamples at least 150% on Auto so the fine detail resolves.
    // Low draws at plain 100% even on a high-DPI screen.
    const auto = settings.minimal ? 0.85 : gfx() === 'low' ? 1 : Math.min(2, Math.max(gfx() === 'ultra' ? 1.5 : 1, window.devicePixelRatio || 1));
    let s = settings.renderScale || dynScale * auto, worldScale = 1;
    // Below 100% (the setting, or dynamic resolution) with WebGL 2: the screen stays at full
    // resolution and only the world is drawn smaller, then upscaled and sharpened, so the
    // gun, sight and HUD stay crisp.
    if (renderer.capabilities.isWebGL2 && gfx() !== 'low' && !testNoPost) {
      const base = settings.renderScale >= 1 ? settings.renderScale : settings.renderScale > 0 ? 1 : auto;
      worldScale = settings.renderScale > 0 && settings.renderScale < 1 ? settings.renderScale : settings.renderScale ? 1 : dynScale;
      s = base;
    }
    applyPost(worldScale);
    renderW = Math.max(1, Math.round(window.innerWidth * s));
    renderH = Math.max(1, Math.round(window.innerHeight * s));
    renderer.setSize(renderW, renderH, false);
    camera.aspect = renderW / renderH;
    post.setSize(renderW, renderH);
    rig.setAspect(renderW / renderH, renderH);
    updateFov();
  }
  // Aimed vertical FOV = hip FOV * data/sens.json model.adsVFovMultipliers[magnification]
  // (1.0x 0.9, 2.5x 0.42). A magnification without a value uses 2 * atan(tan(hip / 2) / zoom).
  // The FOV eases between hip and aimed in tan-space.
  function adsVFov(optic) {
    const m = data.sens.model.adsVFovMultipliers[zoomKey(optic.zoom)];
    return m !== undefined ? settings.fov * m : zoomedFovDeg(settings.fov, optic.zoom);
  }
  // The FOV setting is VERTICAL (like the game's slider), so the vertical angle is fixed and
  // the horizontal one follows the window's aspect ratio. Zoom divides tan() of either one.
  function updateFov() {
    if (!state.gun || !state.optic) return;
    state.adsFov = adsVFov(state.optic);
    const tHip = Math.tan(settings.fov * DEG / 2), tAds = Math.tan(state.adsFov * DEG / 2);
    state.fovV = 2 * Math.atan(tHip + (tAds - tHip) * state.adsE) / DEG;
    state.fovH = horizontalFovDeg(state.fovV, camera.aspect);
    camera.fov = state.fovV;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  selectGun(Math.min(settings.gunIndex, data.guns.length - 1));
  resize();
  drawCrosshair($('crosshair'), settings.crosshair);

  /* ---------- settings panel ---------- */
  settingsUI = new SettingsUI($('settings-root'), {
    settings, controls, guns: data.guns, sensKeys: sensRows(catalogue, data.sens), sensFile: data.sens.ads, aimedMultiplier,
    gameSliders: Object.fromEntries(data.sens.magnifications.map((m) => [m.key, m.slider])), gameSens: data.sens.game, opticMultiplier, isPlaceholder,
    getState: () => state,
    openGraphics: () => graphicsUI && graphicsUI.open(),
    onChange(key) {
      const all = key === 'all';
      if (all || key === 'scale') resize();
      if (all || key === 'fov') updateFov();
      if (all || key === 'crosshair') { drawCrosshair($('crosshair'), settings.crosshair); xhGap = -1; }
      if (all || key === 'holes') range.holes.setSize(settings.holeSizeCm / 100);
      if (all || key === 'reload') weapon.reloadSpeed = settings.reloadSpeed;
      if (all || key === 'outlines') setOutlineColors(settings.outlineEnemy, settings.outlineTeam);
      if (all || key === 'og') document.documentElement.classList.toggle('og', settings.ogColors);
      if (all || key === 'shading' || key === 'graphics') {
        graphicsChanged();
        // High / Ultra picked without the Enhanced Graphics pack: offer the download.
        if (needsPack(settings.graphics) && !HDPack.ready && graphicsUI && !graphicsUI.isOpen && key === 'graphics') graphicsUI.open(settings.graphics);
        if (needsPack(settings.graphics) && HDPack.ready && !hdLoaded) loadHD();
      }
      if (all || key === 'perf') perf.setVisible(settings.fpsCounter);
      if (all || key === 'post') resize();
      // Battle in progress: after the range (which sets the shared gun shading), rebuild its view.
      if (cur() && cur().active && (all || key === 'shading' || key === 'graphics' || key === 'reticle')) cur().refreshGraphics();
      if (key === 'sens' || key === 'assist') { /* read live each mouse event */ }
      if (all || key === 'recoil') { recoil.aimScale = settings.aimRecoil; recoil.hipScale = settings.hipRecoil; recoil.aimSmooth = settings.aimSmooth; }
      if (all || key === 'volume' || key === 'audio') { sfx.setVolume(settings.volume); sfx.spatialAudio = settings.spatialAudio; }
      if (all || key === 'debug') debug.setVisible(settings.debugHud);
      if (all || key === 'gun') selectGun(Math.min(settings.gunIndex, data.guns.length - 1));
      if (all || key === 'distance') setDistance(settings.distance);
      if (all || key === 'target') applyTarget();
      if (all || key === 'reticle') renderSightRow(true);
      if (key === 'seed') newMagazine(); // takes effect from the current magazine
    },
  });

  /* ---------- skins & packs ---------- */
  const packs = new PackUI({
    root: $('packs-root'), app: $('app'), profile, renderer, sfx, guns: data.guns, shot: (id) => skinShot(id),
    gunIndex: () => state.gunIndex,
    onEquip(slot) {
      if (slot === state.gunIndex) { rig.setGun(state.gun, state.gunIndex, state.optic); hud.setGun(state.gun, state.gunIndex, state.optic.label, skinName(state.gunIndex)); }
      if (!$('armory').hidden) refreshArmory();
    },
    // Inspect the gun in your hands (skin and charm) from the Skins page, then back to the page.
    inspect() {
      if (cur()?.active) { flashNotice('Inspect from the Skins page works outside a match (press I in a match).'); return; }
      if (!rig.animations) { flashNotice('Turn on Weapon animations (Settings) to inspect.'); return; }
      rig.setGun(state.gun, state.gunIndex, state.optic);
      $('menu').hidden = true; menuInspect = true;
      rig.inspectT = -1; rig.inspect();
    },
  });
  let menuInspect = false;
  function endMenuInspect() { if (!menuInspect) return; menuInspect = false; rig.cancelInspect(); $('menu').hidden = false; showPage('packs'); }
  document.addEventListener('keydown', (e) => { if (menuInspect && e.code === 'Escape') { e.preventDefault(); endMenuInspect(); } }, true);
  canvas.addEventListener('mousedown', () => { if (menuInspect) endMenuInspect(); });

  packsUi = packs;
  packs.mountShop($('shop-root'));
  packs.mountSave($('save-root'));
  packs.mountBoard($('board-root'));
  // The account button (top of the menu): who is signed in, and the sign in / sign up page
  { const b = Object.assign(document.createElement('button'), { type: 'button', id: 'acct-btn', className: 'acct-name' }); b.addEventListener('click', () => $('go-signin').click()); $('acct-root').append(b); }
  var dev;   // (var: flashNotice and logMatch can run before this line)
  dev = mountDev($('acct-root'), {
    profile, settings, save: () => saveSettings(settings), locked: () => fairOn && !!cur()?.active && !cur().over, canvas: renderer.domElement, weapons: () => { const g = cur(), h = g === battle ? g?.humans?.[0] : g?.h; return [weapon, h?.weapon].filter(Boolean); }, cur: () => cur(), giveXp,
    tools: {
      get: () => ({ hitboxes: dbg.hitboxes.visible, rays: dbg.rays.obj.visible, scale: timeScale }),
      set(k, v) {
        if (k === 'hitboxes') dbg.hitboxes.visible = !!v;
        else if (k === 'rays') dbg.rays.obj.visible = !!v;
        else if (k === 'scale') { if (cur()?.active) throw new Error('slow-mo and pause only work on the range'); timeScale = v; }
      },
      step: () => { if (timeScale === 0) virt += 1 / 60; },   // one frame forward while paused
    },
    perf: () => { const I = renderer.info; return { gpuMs: perf.gpuMs, w: renderW, h: renderH, scale: settings.renderScale || dynScale, calls: I.render.calls, tris: I.render.triangles, geoms: I.memory.geometries, texs: I.memory.textures }; },
    gl: () => renderer.getContext(), refreshHz: () => refreshHz,
    audio: () => (sfx.ctx ? { state: sfx.ctx.state, base: sfx.ctx.baseLatency, out: sfx.ctx.outputLatency } : null),
    env: () => ({ build: import.meta.url.split('?v=')[1] || '', graphics: settings.graphics, effective: gfx(), hd: HDPack.ready, page: location.search }),
    state: () => {
      const g = cur(), f = g && g.humans && g.humans[0] && g.humans[0].f;
      return { where: g ? (g.constructor && g.constructor.name) : 'range', gun: state.gun && state.gun.id, ammo: weapon.ammo, ads: +state.adsP.toFixed(2), yaw: +look.yaw.toFixed(2), pitch: +look.pitch.toFixed(2), hp: f ? Math.round(f.health) : undefined, kills: f ? f.kills : undefined };
    },
  });
  { const ci = checkIn(profile); if (ci) setTimeout(() => flashNotice('Day ' + ci.streak + ' login streak: +' + ci.bonus + ' points' + (ci.streak < 6 ? ' (come back tomorrow for more)' : ''), 5000), 1200); }

  /* ---------- battle mode ---------- */
  var netInit = false;   // the network lobby below is ready (var: readable before its line)
  // Created on first use (it builds its own arena and weapon models).
  let battle = null;
  const bEl = (id) => $(id);
  {
    const B = settings.battle;
    if (B.opponent === 'p2') B.opponent = 'bots';          // split screen was removed
    bEl('b-bots').value = String(B.bots); bEl('b-mates').value = String(B.mates || 0); bEl('b-level').value = B.level; bEl('b-kills').value = String(B.kills); bEl('b-map').value = B.map; bEl('b-rmap').value = B.royaleMap || 'random'; bEl('b-rtime').value = B.royaleTime || 'dusk'; bEl('b-time').value = B.night ? 'night' : 'day'; bEl('b-weather').value = B.weather; bEl('b-fog').value = B.fog ? 'on' : 'off'; bEl('b-mist').value = B.noMist ? 'off' : 'on'; bEl('b-voices').value = B.voices === false ? 'off' : 'on'; bEl('b-rank').value = B.ranked ? 'on' : 'off'; bEl('b-ffa').value = B.ffa ? 'on' : 'off';
    const sync = () => {
      Object.assign(settings.battle, { bots: Number(bEl('b-bots').value), mates: Number(bEl('b-mates').value), level: bEl('b-level').value, kills: Number(bEl('b-kills').value), map: bEl('b-map').value, royaleMap: bEl('b-rmap').value, royaleTime: bEl('b-rtime').value, night: bEl('b-time').value === 'night', weather: bEl('b-weather').value, fog: bEl('b-fog').value === 'on', noMist: bEl('b-mist').value === 'off', voices: bEl('b-voices').value === 'on', ranked: bEl('b-rank').value === 'on', ffa: bEl('b-ffa').value === 'on' });
      saveSettings(settings);
      if (netInit) netUi();
    };
    for (const id of ['b-bots', 'b-mates', 'b-level', 'b-kills', 'b-map', 'b-rmap', 'b-rtime', 'b-time', 'b-weather', 'b-fog', 'b-mist', 'b-voices', 'b-rank', 'b-ffa']) bEl(id).addEventListener('change', sync);
    sync();
  }
  function battleDeps() {
    return {
      renderer, settings: fair, godMode: () => !!dev?.god(), controls, guns: data.guns, sfx, worldPost, onRanked: (c) => applyRankedChange(c), rating: () => profile.rating,
      opticFor: (g) => (g ? catalogue.byId.get(savedOptic(g)) : null),
      opticById: (id, g) => (g ? catalogue.byId.get(g.optics.includes(id) ? id : g.defaultOptic) : null), adsVFov, baseDpc, now: clockNow,
      slotOf: (g) => slotIn(data.guns, g), onEnd: (sum) => { lock.exit(); logMatch(battle, sum); }, hudRoot: $('app'),
      skinOf: (g) => equippedSkin(slotIn(data.guns, g)),
      voice: voices, onInspect: rig.onInspect,
      onPirateToken: () => profile.unlockBlackIce(),
      onNetLost: (msg) => { netReset(); backToLobby(msg + ' Back to the lobby.'); },
      onPoints: (kind, head) => (kind === 'kill' ? profile.addKill(head) : profile.addPoints(WIN_POINTS)),
    };
  }
  // The Rust core (collision, stairs, pathfinding) loads with the page; if a battle is asked
  // for before it has arrived, start as soon as it does.
  function needCore(then) {
    if (coreLoaded()) return false;
    flashNotice('Loading the game engine...');
    trackLoad(initCore(), 'Loading the game engine').then(then, (err) => flashNotice('Could not load the game engine (' + (err && err.message || err) + '). Press Ctrl+F5 to load the latest version.', 9000));
    return true;
  }
  // The black loading screen over a match's first frames, where shaders compile and guns get built (hitches nobody sees).
  function loadingCover() {
    const c = $('boot-screen'); if (!c) return;
    c.style.display = 'grid'; c.style.pointerEvents = 'none';   // clicks still reach the game
    const t0 = performance.now(), off = (n) => requestAnimationFrame(() => (n > 0 || performance.now() - t0 < 350 || coverHolds > 0 ? off(n - 1) : (c.style.display = 'none')));
    off(4);
  }
  // Enhanced pack: keep the loading screen up, the match paused, until its materials and props are
  // on the GPU (game.packReady), so their texture uploads never freeze play. On an Intel UHD at Max
  // they took 0.5-2 s each, ~30 s of freezes. Not in network matches (they run on for everyone);
  // 60 s at most.
  let coverHolds = 0;
  function holdCover(game, p, net) {
    if (net || !game?.active) return;
    const waits = [];
    if (!testMode) waits.push(new Promise((r) => setTimeout(r, 2000)));   // the loading screen stays up 2 s, the match waiting behind it
    if (p && HDPack.ready && needsPack(gfx())) { warmBudget.ms = 250; waits.push(Promise.race([p.catch(() => {}), new Promise((r) => setTimeout(r, 60000))])); }
    if (!waits.length) return;
    coverHolds++; loadingCover();
    const mine = !game.paused; if (mine) game.pause();
    Promise.all(waits).then(() => {
      if (--coverHolds === 0) warmBudget.ms = 6;
      if (mine && game.active && game.paused && $('menu').hidden) game.resume(clockNow());   // not if the player opened the pause menu meanwhile
    });
  }
  // A finished match into your history, once per match (a Battle Royale ends for you, then for everyone).
  function logMatch(game, sum) {
    if (!sum || !game || game._loggedFor === game.opts) return;
    game._loggedFor = game.opts;
    dev?.note('match-end', sum);
    track('match_end', { game_mode: sum.mode, result: sum.result });
    addMatch(sum);
    payChallenges(recordChallenge(sum.mode, matchStats(sum)));
    giveXp(matchXp(sum));
    const mv = game.mvp;
    noteRecords(submitBests({ kills: sum.kills, endless: sum.mode === 'endless' ? sum.kills : 0, longest: mv?.longest, double: mv && mv.double < 10 ? mv.double : 0 }));
    packsUi?.refresh();
  }
  // go: the host starts the match from the lobby (online, Deploy opens the lobby first: everyone in, nobody hurt).
  function startBattle(go = false) {
    if (go !== true) go = false;   // (also a click handler)
    if (needCore(() => startBattle(go))) return;
    const lobby = settings.battle.opponent === 'net' && flow.mode === 'net' && net.role === 'host' && !go;
    if (lobby && modeGame?.active) leaveMode();   // (Play again after a match: back to the lobby)
    dev?.note('match-start', 'battle ' + JSON.stringify(settings.battle));
    $('menu').classList.remove('over-home'); $('home').hidden = true;   // a match never plays under Home (and the menu stays as it is)
    loadingCover();
    controls.release();
    const netRoyale = !lobby && settings.battle.opponent === 'net' && net.role === 'host' && flow.mode === 'net' && netMode() === 'royale';   // (Battle Royale online)
    const netEndless = !lobby && settings.battle.opponent === 'net' && net.role === 'host' && flow.mode === 'net' && netMode() === 'endless';
    const royale = flow.mode === 'royale' || netRoyale, endless = flow.mode === 'endless' || netEndless, gungame = flow.mode === 'gungame';
    let B = (royale && !netRoyale) || (endless && !netEndless) || gungame ? { ...settings.battle, opponent: 'bots' } : settings.battle;
    if (B.ranked && !royale && !endless && !gungame && flow.mode !== 'ffa' && B.opponent === 'bots') {
      const sb = matchDifficulty(profile.rating, profile.rankedHistory);
      B = { ...B, ...RANKED_BATTLE, bots: RANKED_BATTLE.bots + sb.edge, level: sb.difficulty === 'normal' ? 'medium' : sb.difficulty, rankedVs: sb.vs };
    }
    if (!royale && !endless && B.opponent === 'bots' && B.bots < 1) { flashNotice('Choose at least one bot.'); return; }
    if (B.opponent === 'net') {
      if (net.role === 'client') { flashNotice('Only the host can start a network battle.'); return; }
      if (net.peers.some(peer => !peer.ready)) { flashNotice('Wait for everyone to finish joining.'); return; }
      if (!lobby && net.role === 'host' && !['battle', 'royale', 'endless'].includes(netMode())) {
        if (!net.peers.length) { flashNotice('Wait for at least one player to join first.'); return; }
        const mode = netMode(), ranked = mode === 'bomb' && $('net-ranked').checked;
        const peers = net.peers.map(e => ({ link: e.link, name: e.name, op: e.ops?.[mode], side: e.side,
          attach: e.attachMap, skin: e.skin, spectator: e.spectator, rating: e.rating }));
        net.hub?.ranked(null);
        startMode(mode, { ranked, net: { hostName: cg.username || 'Host', rating: profile.rating, peers } }).then(() => netUi());   // (leaves the lobby without telling the players: they go straight in)
        return;
      }
      if (net.role !== 'host' || (!lobby && !endless && !net.peers.length && B.bots < 1)) { flashNotice('Host a game and connect at least one player (or add bots) first.'); return; }
    }
    if (!battle) {
      battle = new Battle(battleDeps());
      battle.hud.again.addEventListener('click', () => { startBattle(); });
      battle.hud.leave.addEventListener('click', leaveBattleResults);
    }
    weapon.releaseTrigger(); setAds(false); player.releaseKeys();
    fairOn = (!!B.ranked && !royale && B.opponent === 'bots' && B.bots > 0 && !(B.mates > 0)) || B.opponent === 'net';
    try {
      battle.start({ lobby, ffa: !lobby && !royale && (flow.mode === 'ffa' || !!B.ffa), royale, royaleMap: B.royaleMap, royaleTime: B.royaleTime, endless, gungame, ranked: !!B.ranked && !royale && flow.mode !== 'ffa' && B.opponent === 'bots' && B.bots > 0 && !(B.mates > 0), rankedVs: B.rankedVs, opponent: B.opponent, bots: B.bots, mates: royale || B.opponent !== 'bots' ? 0 : B.mates, level: B.level, killsToWin: B.kills, map: B.map, night: B.night, weather: B.weather, fog: B.fog, noMist: !!B.noMist, p1Gun: state.gun, p2Gun: data.guns[Math.min(B.p2Gun, data.guns.length - 1)],
        hostName: cg.username || 'Host', spectators: B.opponent === 'net' ? net.peers.filter(e => e.spectator).map(e => e.link) : [],
        remotes: B.opponent === 'net' ? net.peers.filter(e => !e.spectator).map((e) => ({ link: e.link, name: e.name, gunIndex: e.gunIndex, attach: e.attach, skin: e.skin })) : [] });
    } catch (err) {
      // Usually a half-updated page (old files still cached): say so instead of doing nothing.
      console.error(err);
      if (battle) battle.stop();
      flashNotice('Could not start the battle (' + (err && err.message || err) + '). Press Ctrl+F5 to load the latest version.', 9000);
      return;
    }
    if (battle.opts.ranked) markRankedLive(battle.opts.rankedVs);
    $('hud').hidden = true;
    flow.inGame = true;
    $('pause-title').textContent = lobby ? 'Lobby: press Enter in game (or Start the match) when everyone is in' : royale ? 'Battle Royale paused' : 'Battle paused';
    if (royale && testMode) $('menu').hidden = true;
    if (!testMode) startLock();
    holdCover(battle, battle.arena?.packReady, B.opponent === 'net');
  }
  // The match modes (Team Deathmatch, Capture the Flag, Bomb) run in their own game.
  let modeGame = null;
  const MATCH_MODES = ['tdm', 'ctf', 'bomb'];
  const cur = () => (modeGame && modeGame.active ? modeGame : battle);
  function leaveMode() {
    controls.release();
    if (!modeGame || !modeGame.active) return;
    modeGame.stop();
    $('hud').hidden = false;
    $('pause-title').textContent = 'Paused';
    applyGraphics();
    rig.setGun(state.gun, state.gunIndex, state.optic);
    resize();
  }
  function leaveBattle(switching = false) {   // switching: the host's next match follows at once (the players are not sent back)
    controls.release();
    if (modeGame && modeGame.active) { leaveMode(); return; }
    if (!battle) return;
    battle.stop(switching === true);
    $('hud').hidden = false;
    $('pause-title').textContent = 'Paused';
    if (netInit) netUi();
    applyGraphics();
    rig.setGun(state.gun, state.gunIndex, state.optic);
    resize();
  }
  function leaveBattleResults() {
    const royale = !!battle?.royale;
    leaveBattle();
    if (royale) { flow.inGame = false; showPage('mode'); $('menu').hidden = false; }
    else startLock();   // the click is a gesture: capture the mouse again so the range is playable
  }
  $('battle-btn').addEventListener('click', startBattle);

  /* ---------- network lobby (join codes, no server) ---------- */
  let netVia = 'relay';
  try { if (localStorage.getItem('recoil-range-net-via') === 'lan') netVia = 'lan'; } catch (e) { /* storage blocked */ }
  const net = { role: null, peers: [], request: null, link: null, hub: null, busy: false };
  $('battle-setup').after($('net-panel'));   // the host / join panel (and its game code) shows for every online game, Bomb's settings too
  function netStatus(text, kind = '') { const e = $('net-status'); e.textContent = text; e.className = 'small ' + kind; if (kind === 'bad' && !$('home').hidden) toast(text); }   // (on Home the online panel is out of sight)
  function netUi() {
    const relay = netVia === 'relay';
    $('net-via-relay').setAttribute('aria-checked', String(relay));
    $('net-via-lan').setAttribute('aria-checked', String(!relay));
    $('net-via-relay').disabled = $('net-via-lan').disabled = !!net.role;
    $('net-host-box').hidden = relay || net.role !== 'host';
    $('net-join-box').hidden = relay || net.role !== 'client';
    $('relay-host-box').hidden = !relay || net.role !== 'host' || !net.hub;
    $('relay-join-box').hidden = !relay || net.role !== 'client' || !!net.link;
    $('relay-code').textContent = net.hub ? net.hub.code : '....';
    $('net-note-relay').hidden = $('relay-cfg').hidden = !relay;
    $('net-note-lan').hidden = relay;
    $('net-host').hidden = $('net-join').hidden = !!net.role;
    $('net-game-box').hidden = net.role !== 'host';
    $('net-reset').hidden = !net.role;
    $('net-watch-field').hidden = net.role !== 'client' || !!net.link;   // (asked when you join)
    $('net-ranked-browser').hidden = netMode() !== 'bomb';            // (ranked is Bomb only)
    $('net-watch').disabled = !!net.link || net.busy;
    $('net-rank-search').hidden = !relay || net.role === 'host' || !!net.link;
    $('net-rank-games').hidden = $('net-rank-search').hidden || !$('net-rank-games').children.length;
    rankedProfileUi();
    refreshRankedListing();
    if (!$('net-panel').hidden && rankPending.size) void refreshRankedReceipts();
    const names = net.peers.length ? net.peers.map(e => e.name + ' (' + (e.spectator ? 'spectator' : data.guns[e.gunIndex].name) + ')').join(', ') : 'none yet';
    $('net-players').textContent = names;
    $('relay-players').textContent = names;
    const waiting = settings.battle.opponent === 'net' && net.role === 'client';
    $('battle-btn').disabled = waiting && !(battle && battle.active);
    if (waiting && !(battle && battle.active)) $('battle-btn').textContent = net.link ? 'Waiting for the host to start' : 'Only the host starts the battle';
    choiceUi();
    renderParty();
  }
  const rankPendingKey = 'recoilRange.rankedPending.v1';
  const rankPending = new Map();
  const hostedReceipts = new Map();
  let rankRefreshAt = 0;
  function restoreRankedTickets() {
    try {
      const saved = JSON.parse(localStorage.getItem(rankPendingKey) || '[]');
      for (const pending of saved.slice(0, 20)) {
        if (pending.expires > Date.now() && validRankedTicket(pending.ticket)) rankPending.set(pending.ticket.id, pending);
      }
    } catch { /* missing or invalid local data */ }
  }
  function saveRankedTickets() {
    try { localStorage.setItem(rankPendingKey, JSON.stringify([...rankPending.values()].slice(-20))); } catch { /* storage blocked */ }
  }
  function rememberRankedTicket(client) {
    const { ticket, id, link } = client;
    if (!validRankedTicket(ticket) || !ticket.roster.some(([actorId]) => actorId === id)) return;
    rankPending.set(ticket.id, { ticket, id, code: link.code, base: link.code ? relayUrl() : null, expires: Date.now() + 86_400_000 });
    saveRankedTickets();
  }
  async function applyRankedPacket(packet) {
    const id = packet.result?.id, pending = rankPending.get(id);
    if (!pending) return;
    const result = await verifyRankedResult(pending.ticket, packet);
    if (!result || rankPending.get(id) !== pending) return;
    const here = modeGame?.rankedClient?.ticket.id === id;   // (your own K/D and team in that match, while it is still here)
    const label = applyRankedChange(rankedChange(pending.ticket, result, pending.id, here ? modeGame.kd() : 0.5, here && modeGame.solo()));
    rankPending.delete(id); saveRankedTickets();
    if (label && modeGame?.over && modeGame.rankedClient?.ticket.id === id) modeGame.hud.endNote.textContent += ' ' + label;
  }
  function applyRankedChange(change) {
    clearRankedLive();   // (a result came in: the match did not end by closing the tab)
    const entry = profile.applyRanked(change);
    if (!entry) return '';
    netUi();
    net.link?.send({ k: 'rankProfile', rating: profile.rating });
    const label = rankName() + ' · ' + profile.rating + ' Elo (' + (entry.delta > 0 ? '+' : '') + entry.delta + ')';
    netStatus(label, 'ok');
    for (const s of profile.claimRankSkins()) flashNotice('Rank reward: ' + s.rank + ' reached · ' + s.name + ' skin unlocked', 5000);
    return label;
  }
  async function refreshRankedReceipts() {
    if (Date.now() < rankRefreshAt) return;
    rankRefreshAt = Date.now() + 45_000;
    for (const [id, pending] of rankPending) {
      if (pending.expires <= Date.now()) { rankPending.delete(id); continue; }
      if (!pending.base || !pending.code) continue;
      try {
        const packet = await rankedReceipt(pending.base, pending.code, id);
        if (packet) await applyRankedPacket(packet);
      } catch { /* retry next time the lobby is opened */ }
    }
    saveRankedTickets();
  }
  restoreRankedTickets();
  function rankedProfileUi() {
    const crest = document.createElement('span');
    crest.className = 'rank-crest rank-icon';
    crest.innerHTML = rankIconSvg(profile.rating, world?.champ || 0);
    crest.setAttribute('aria-hidden', 'true');
    $('net-rank-info').replaceChildren(crest, rankName() + ' · ' + profile.rating + ' Elo · Stored on this profile');
    $('net-rank-history').replaceChildren(...profile.rankedHistory.map(entry => {
      const row = document.createElement('li');
      row.textContent = entry.outcome + ' · ' + (entry.delta > 0 ? '+' : '') + entry.delta + ' Elo';
      return row;
    }));
  }
  function refreshRankedListing() {
    if (!net.hub) return;
    const available = netMode() === 'bomb' && $('net-ranked').checked && !(cur()?.active && !cur().over && !lobbyOpen());
    const players = [profile.rating, ...net.peers.filter(peer => !peer.spectator).map(peer => peer.rating)];
    const capacity = Math.min(8, 2 * RANKED_MODE.teamSize);
    net.hub.ranked(available && net.peers.length < 7 && players.length < capacity ? { ...rankedSummary(players), players: players.length,
      capacity, map: rankedBombMap } : null);
  }
  function netReset() {
    if (net.hub || net.link) cg.leftRoom();
    if (net.hub) net.hub.close();             // first, so players hear "the host left" (not "removed")
    for (const e of net.peers) e.link.close();
    if (net.link) net.link.close();
    if (net.request) net.request.cancel();
    net.role = null; net.peers = []; net.request = null; net.link = null; net.hub = null; net.party = null; net.joinCode = '';
    for (const id of ['net-in-h', 'net-out-h', 'net-in-j', 'net-out-j']) $(id).value = '';
    $('net-reply-box').hidden = true;
    $('battle-btn').disabled = false;
    netUi();
  }
  const copy = async (id) => {
    const t = $(id);
    try { await navigator.clipboard.writeText(t.value); netStatus('Copied.', 'ok'); }
    catch (e) { t.select(); netStatus('Press Ctrl+C to copy the selected code.'); }
  };
  $('net-copy-h').addEventListener('click', () => copy('net-out-h'));
  $('net-copy-j').addEventListener('click', () => copy('net-out-j'));
  $('net-reset').addEventListener('click', async () => {
    const game = cur();
    if (game?.active && (game.net || game.netRole)) {
      if (game.rankedHost && !game.over) await game._finishRanked(game.me.team === 'A' ? 'B' : 'A', true);
      leaveBattle();
    }
    netReset(); netStatus('Disconnected.');
  });

  // Host: a player's link is open (direct or through the relay).
  function addPeer(link) {
    const entry = { link, name: 'Player ' + (net.peers.length + 2), gunIndex: 0, attach: null, skin: null };
    net.peers.push(entry);
    link.onmessage = (m) => {
      if (m.k === 'hello') {
        if (typeof m.name === 'string' && m.name.trim()) {   // their account name, numbered if someone in the party already has it
          const base = m.name.trim().slice(0, 14), taken = new Set([myName(), ...net.peers.filter((e) => e !== entry).map((e) => e.name)]);
          let name = base; for (let k = 2; taken.has(name); k++) name = base + ' ' + k;
          entry.name = name;
        }
        if (!entry.ready) {
          entry.ready = true;
          entry.spectator = m.spectator === true;
          entry.rating = ratingOf(m.rating);
          // in at once: the lobby or a running Battle / Endless (Battle Royale and the team matches: at the next lobby)
          if (!entry.spectator && battle?.active && cur() === battle) battle.join({ link, name: entry.name, gunIndex: Math.min(data.guns.length - 1, Math.max(0, m.gun | 0)), attach: typeof m.at === 'string' ? m.at.slice(0, 4) : null, skin: Number.isInteger(m.skin) ? m.skin : null });
        }
        entry.gunIndex = Math.min(data.guns.length - 1, Math.max(0, m.gun | 0)); entry.skin = Number.isInteger(m.skin) ? m.skin : null; entry.attach = typeof m.at === 'string' ? m.at.slice(0, 4) : null;
        // for the match modes: their operator per mode, Bomb side, and attachments per gun
        entry.ops = m.ops && typeof m.ops === 'object' ? Object.fromEntries(['tdm', 'ctf', 'bomb'].map((k) => [k, String(m.ops[k] || '').slice(0, 24)])) : {};
        entry.side = m.side === 'defend' ? 'defend' : m.side === 'attack' ? 'attack' : 'auto';
        entry.attachMap = m.atm && typeof m.atm === 'object' ? Object.fromEntries(Object.entries(m.atm).slice(0, 64).map(([k, v]) => [String(k).slice(0, 24), String(v).slice(0, 4)])) : null;
        if (Array.isArray(m.pendingRanked)) for (const id of m.pendingRanked.slice(0, 20)) {
          const packet = hostedReceipts.get(id);
          if (packet) link.send(packet);
        }
        sendParty(); netUi(); return;
      }
      if (m.k === 'rankProfile') { entry.rating = ratingOf(m.rating); netUi(); return; }
      if (modeGame && modeGame.active && modeGame.netRole === 'host') { modeGame.onNet(link, m); return; }
      if (battle && battle.active && battle.net) battle.onNet(link, m);
    };
    link.onclose = () => {
      const i = net.peers.indexOf(entry);
      if (i >= 0) net.peers.splice(i, 1);
      sendParty();
      if (modeGame && modeGame.active && modeGame.netRole === 'host') modeGame.onLinkClosed(link);
      else if (battle && battle.active && battle.net) battle.onLinkClosed(link);
      netUi(); netStatus(entry.name + ' disconnected.', 'bad');
    };
    netUi(); netStatus(entry.name + ' connected.', 'ok');
  }
  // The party: who is in the lobby. The host sends the list to everyone when someone joins or leaves.
  function partyNames() { return net.role === 'host' ? [myName() + ' (host)', ...net.peers.filter((e) => e.ready).map((e) => e.name + (e.spectator ? ' (watching)' : ''))] : net.party || []; }
  function sendParty() { const names = partyNames(); for (const e of net.peers) e.link.send({ k: 'party', names }); renderParty(); }
  function renderParty() {
    const client = net.role === 'client' && !!net.link, inLobby = !!net.role;
    $('h-party').hidden = !inLobby;
    for (const id of ['h-host', 'h-join']) $(id).hidden = inLobby;
    $('h-code-in').closest('label').hidden = inLobby; $('h-host').nextElementSibling.hidden = inLobby;
    $('h-party-code').textContent = net.hub ? net.hub.code : net.joinCode || '....';
    if (inLobby) $('h-party-list').replaceChildren(...(partyNames().length ? partyNames() : ['Connecting...']).map((n) => { const li = document.createElement('li'); li.textContent = n; return li; }));
    if (!$('home').hidden) $('h-code').hidden = !home.online && !inLobby;
    // not hosting: no match settings to change; Play joins the game, or picks your weapon until the host starts
    $('h-settings').hidden = $('h-pick').hidden = client;
    if (client) $('h-game').textContent = cur()?.active ? (lobbyOpen() ? 'Join the lobby' : 'Join the game') : 'Choose your weapon';
  }
  // The host ended the game or left: whatever you were in, back to Home (the lobby) with a notice.
  function backToLobby(msg) {
    if (lock.locked) lock.exit();
    leaveBattle(); closeArmory(); flow.inGame = false;
    showHome(); toast(msg);
  }
  function toast(text, ms = 5000) {
    const t = $('toast'); t.textContent = text; t.hidden = false;
    clearTimeout(toast.timer); toast.timer = setTimeout(() => { t.hidden = true; }, ms);
  }
  // Joiner: connected to the host.
  function joined(link) {
    net.request = null; net.link = link;
    link.send({ k: 'hello', name: myName(), gun: state.gunIndex, at: state.gun.attach || null, skin: equippedSkin(state.gunIndex), ops: modePrefs.op, side: modePrefs.side, atm: attachMap(), rating: profile.rating, spectator: $('net-watch').value === 'spectator', pendingRanked: [...rankPending.keys()].slice(-20) });
    link.onmessage = (m) => {
      if (m.k === 'mrankResult') { void applyRankedPacket(m); return; }
      if (m.k === 'party') { net.party = Array.isArray(m.names) ? m.names.slice(0, 16).map((n) => String(n).slice(0, 32)) : []; renderParty(); return; }
      if ((m.k === 'start' || m.k === 'mstart') && !lock.locked) toast(m.lobby ? 'You are in the lobby: click Join the lobby.' : 'The match has started: click Join.');   // (already playing: nothing to say)
      if (m.k === 'start') { startClientBattle(m); renderParty(); return; }
      if (m.k === 'mstart') { startClientMatch(m); renderParty(); return; }
      if (m.k === 'stopped') { if (cur() && cur().active) { if (battle?.active && battle.net?.role === 'client') battle.stop(true); backToLobby('The host ended the game. You are still in the party.'); } return; }
      if (modeGame && modeGame.active && modeGame.netRole === 'client') { modeGame.onNet(link, m); return; }
      if (battle && battle.active && battle.net) battle.onNet(link, m);
    };
    link.onclose = () => {
      if (modeGame && modeGame.active && modeGame.netRole === 'client') { netReset(); backToLobby('The host left or the connection dropped. Back to the lobby.'); return; }
      if (battle && battle.active && battle.net) battle.onLinkClosed(link);
      else { netReset(); backToLobby(link.closeReason || 'The host left. Back to the lobby.'); }
    };
    netUi(); netStatus('Connected. Waiting for the host to start the battle.', 'ok');
  }
  function setVia(v) {
    if (net.role) return;
    netVia = v;
    try { localStorage.setItem('recoil-range-net-via', v); } catch (e) { /* storage blocked */ }
    netStatus(''); netUi();
  }
  $('net-via-relay').addEventListener('click', () => setVia('relay'));
  $('net-via-lan').addEventListener('click', () => setVia('lan'));
  $('relay-url').value = relayUrl();
  $('relay-save').addEventListener('click', async () => {
    const u = $('relay-url').value.trim();
    setRelayUrl(u);
    if (!u) { netStatus('Relay address cleared.'); return; }
    netStatus('Testing the relay...');
    try { await pingRelay(u); netStatus('Relay server OK.', 'ok'); }
    catch (err) { netStatus(err.message && !/fetch/i.test(err.message) ? err.message : 'Could not reach that relay. Check the address, or the network may block it.', 'bad'); }
  });
  $('relay-copy').addEventListener('click', async () => {
    if (!net.hub) return;
    try { await navigator.clipboard.writeText(net.hub.code); netStatus('Copied.', 'ok'); } catch (e) { netStatus('Code: ' + net.hub.code); }
  });
  async function relayHost() {
    if (net.busy) return;
    net.busy = true; net.role = 'host'; netUi();
    netStatus('Opening a game on the relay...');
    try {
      const hub = await hostRelay(relayUrl());
      if (net.role !== 'host') { hub.close(); return; }
      net.hub = hub;
      hub.onjoin = (link) => addPeer(link);
      hub.onlost = (msg) => {
        if (battle && battle.active && battle.net) leaveBattle();
        netReset(); netStatus('Lost the relay: ' + msg, 'bad');
      };
      cg.room(hub.code);   // CrazyGames: friends can join or be invited into this game
      netUi(); netStatus('Game open. Players press "Join a game" and type the code.', 'ok');
    } catch (err) { net.role = null; netUi(); netStatus(err.message, 'bad'); }
    finally { net.busy = false; }
  }
  async function relayJoin() {
    const code = cleanCode($('relay-in').value);
    if (net.busy || net.link) return;
    net.busy = true;
    netStatus('Joining ' + code + '...');
    try {
      const link = await joinRelay(relayUrl(), code);
      if (net.role !== 'client') { link.close(); return; }
      joined(link);
      cg.room(code);
    } catch (err) { netStatus(err.message, 'bad'); }
    finally { net.busy = false; }
  }
  $('relay-connect').addEventListener('click', relayJoin);
  $('relay-in').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); relayJoin(); } });

  // Host
  $('net-host').addEventListener('click', () => {
    if (netVia === 'relay') { relayHost(); return; }
    net.role = 'host'; netUi(); netStatus('Ask each player to press "Join a game" and send you their join code.');
  });
  $('net-accept').addEventListener('click', async () => {
    const code = $('net-in-h').value.trim();
    if (!code) { netStatus('Paste a join code first.', 'bad'); return; }
    try {
      netStatus('Making the reply code...');
      const acc = await acceptJoin(code);
      $('net-out-h').value = acc.code;
      $('net-reply-box').hidden = false;
      $('net-in-h').value = '';
      netStatus('Send the reply code back. Waiting for them to connect...');
      acc.link.then((link) => {
        addPeer(link);
        $('net-reply-box').hidden = true;
      }).catch((err) => netStatus(err.message, 'bad'));
    } catch (err) { netStatus(err.message, 'bad'); }
  });

  // Joiner
  $('net-join').addEventListener('click', async () => {
    net.role = 'client'; netUi();
    if (netVia === 'relay') { netStatus('Type the game code from the host.'); $('relay-in').focus(); return; }
    try {
      netStatus('Making your join code...');
      net.request = await createJoinRequest();
      $('net-out-j').value = net.request.code;
      netStatus('Send the join code to the host, then paste their reply code below.');
    } catch (err) { netStatus(err.message, 'bad'); }
  });
  $('net-connect').addEventListener('click', async () => {
    if (!net.request) return;
    try {
      netStatus('Connecting...');
      joined(await net.request.finish($('net-in-j').value.trim()));
    } catch (err) { netStatus(err.message, 'bad'); }
  });
  netInit = true;
  netUi();
  // A network match (Team Deathmatch, Capture the Flag, Bomb) the host started.
  async function startClientMatch(m) {
    if (needCore(() => startClientMatch(m))) return;
    controls.release();
    if (battle && battle.active) leaveBattle(true);   // (from the lobby: straight into the match)
    ensureModeGame();
    weapon.releaseTrigger(); setAds(false); player.releaseKeys();
    fairOn = true;
    try { await trackLoad(modeGame.startClient(m, net.link), 'Joining the match'); }
    catch (err) { console.error(err); flashNotice('Could not join the match (' + (err && err.message || err) + '). Press Ctrl+F5 to load the latest version.', 9000); return; }
    $('hud').hidden = true;
    flow.inGame = true;
    modeGame.hud.again.hidden = true;
    netUi();
    $('pause-title').textContent = 'The match has started';
    $('start-btn').disabled = false;
    $('start-btn').textContent = m.spectator ? 'Watch the match' : 'Join the match';
    if (!lock.locked) { closeArmory(); leaveHome(); showPage('pause'); $('menu').hidden = false; }   // (off Home, onto the Join button)
  }
  function startClientBattle(m) {
    if (needCore(() => startClientBattle(m))) return;
    if (!battle) {
      battle = new Battle(battleDeps());
      battle.hud.again.addEventListener('click', () => { startBattle(); });
      battle.hud.leave.addEventListener('click', leaveBattleResults);
    }
    weapon.releaseTrigger(); setAds(false); player.releaseKeys();
    fairOn = true;
    battle.startClient(m, net.link);
    $('hud').hidden = true;
    flow.inGame = true;
    netUi();
    $('pause-title').textContent = m.lobby ? 'In the lobby: nobody can be hurt until the host starts' : 'The battle has started';
    $('start-btn').disabled = false;
    $('start-btn').textContent = m.spectator ? 'Watch the battle' : m.lobby ? 'Join the lobby' : 'Join the battle';
    if (!lock.locked) { closeArmory(); leaveHome(); showPage('pause'); $('menu').hidden = false; }   // (off Home, onto the Join button)
  }

  /* ---------- menu flow: mode -> settings -> weapon -> deploy ---------- */
  function showPage(name) {
    dev?.note('page', name);
    if (flow.page !== name && ['mode', 'pause', 'setup'].includes(flow.page)) flow.prev = flow.page;
    flow.page = name;
    $('menu-x').hidden = name === 'pause';
    for (const p of document.querySelectorAll('#menu .page')) p.hidden = p.id !== 'page-' + name;
    // steps: 1 controls, 2 graphics (a dialog), 3 settings, 4 packs, 5 mode (and its match options), 6 weapon / operator
    const step = flow.inGame && name !== 'controls' ? 0 : name === 'controls' ? 1 : name === 'setup' && flow.settingsOnly || name === 'quick' ? 3 : name === 'shop' ? 4 : name === 'mode' || name === 'setup' && !flow.setupFromPause ? 5 : name === 'ops' ? 6 : 0;
    $('pause-loadout').hidden = MATCH_MODES.includes(flow.mode) || flow.mode === 'royale';
    $('pause-go').hidden = $('pause-match').hidden = !(lobbyOpen() && net.role === 'host');
    $('clear-btn').hidden = flow.mode !== 'range';          // a range tool (and C is vault everywhere else)
    $('menu').querySelector('.steps').hidden = !step || name === 'mode';
    // Pick game has its own tabs; a game's own settings show nothing above them but a Back button
    const matchOptions = name === 'setup' && !flow.settingsOnly;
    $('menu').querySelector('[aria-label="Main menu"]').hidden = name === 'mode' || matchOptions;
    $('menu').querySelector('.menu-head').hidden = matchOptions;
    $('setup-back-top').hidden = true; $('setup-back').hidden = false;   // (Back bottom left, Next bottom right)
    for (const sp of $('menu').querySelectorAll('.steps button')) { sp.classList.toggle('on', Number(sp.dataset.step) === step); sp.classList.toggle('done', Number(sp.dataset.step) < step); }
    const names = { range: 'Shooting range', bots: 'Battle vs bots', ffa: 'Free for all', gungame: 'Gun Game', endless: 'Endless', royale: 'Battle Royale', net: { bomb: 'Bomb online', royale: 'Battle Royale online', endless: 'Endless online' }[netMode()] || 'Network battle', tdm: 'Team Deathmatch', ctf: 'Capture the Flag', bomb: 'Bomb' };
    $('menu-crumbs').textContent = name === 'mode' ? 'Choose a mode' : name === 'pause' ? names[flow.mode] + ' (paused)' :
      name === 'setup' ? (flow.settingsOnly ? 'Settings' : names[flow.mode] + ': match options') : name === 'ops' ? names[flow.mode] + ': operator' : name === 'packs' ? 'Skins' : name === 'shop' ? 'Packs' : name === 'quick' ? 'Quick setup' : name === 'season' ? 'Season pass' : name === 'stats' ? 'Player stats' : name === 'save' ? 'Save code' : name === 'board' ? 'Leaderboards' : name === 'signin' ? 'Account' : 'Controls';
    document.querySelectorAll('[aria-label="Main menu"] button').forEach(b=>b.setAttribute('aria-current', b.id === ({mode:'go-play',pause:'go-play',setup:flow.settingsOnly ? 'go-settings' : 'go-play',controls:'go-controls',packs:'go-packs',shop:'go-shop'}[name]) ? 'page' : 'false'));
    $('mini-points').textContent = '(' + profile.points + ' points)';
    $('pause-points').textContent = '(' + profile.points + ' points)';
    if (name === 'mode') { renderChallenges(); renderPresets(); filterGames(); }
    if (name === 'season') renderSeason();
    if (name === 'packs' || name === 'save') (name === 'packs' ? $('packs-save') : $('save-root')).append(packs.saveEl);   // (one save code box: on the Skins page and its own page)
    if (cloud?.box) (name === 'signin' ? $('signin-root') : packs.saveEl).append(cloud.box);   // (the online account: the Account page, else in the save code box)
    if (name === 'stats') { renderStats(); syncWorld(); }
    if (name === 'setup') $('preset-save-row').hidden = flow.settingsOnly || flow.mode === 'range' || flow.mode === 'net';
    if (name === 'setup') {
      $('range-setup').hidden = flow.mode !== 'range';
      $('battle-setup').hidden = flow.mode === 'range' || MATCH_MODES.includes(modeOf());
      royaleFields();
      $('b-kills-field').hidden ||= isEndless() || flow.mode === 'gungame';
      $('gungame-rules').hidden = flow.mode !== 'gungame';

      $('b-mates-field').hidden = flow.mode !== 'bots' || !!settings.battle.ranked;   // (ranked is you alone against the bots)
      $('b-rank-field').hidden = true;                   // (Ranked is its own card under Pick game)
      const rankedBattle = flow.mode === 'bots' && !!settings.battle.ranked;
      bEl('b-level').closest('.set-grid').classList.toggle('ranked-lock', rankedBattle); $('b-ranked-note').hidden = !rankedBattle;   // (ranked settings are fixed)
      $('royale-rules').hidden = flow.mode !== 'royale';
      $('modes-setup').hidden = !MATCH_MODES.includes(modeOf());
      if (MATCH_MODES.includes(modeOf())) modesUi();
      $('net-panel').hidden = flow.mode !== 'net';
      $('setup-title').textContent = flow.settingsOnly ? 'Settings' : names[flow.mode];
      selectSetupTab(flow.settingsOnly ? 1 : 0);
      $('setup-next').hidden = flow.settingsOnly;   // Settings: no Next, the x closes it
      if (flow.settingsOnly && graphicsUI && $('gfx').hidden) graphicsUI.mountInline(settingsUI.gfxPanel);   // Settings > Graphics
      $('setup-next').textContent = flow.settingsOnly ? (flow.inGame ? 'Done' : 'Next: packs') : flow.setupFromPause ? (lobbyOpen() ? 'Back to the lobby' : 'Back to the game') : flow.mode === 'royale' ? 'Deploy' : MATCH_MODES.includes(flow.mode) ? 'Next: choose your operator' : flow.mode === 'net' && ['royale', 'bomb'].includes(netMode()) ? (net.role === 'client' ? 'Ready' : 'Open the lobby') : 'Next: choose your weapon';
      $('setup-next').dataset.end = $('setup-next').textContent;
      if (netInit) netUi();
      choiceUi();
    }
  }
  // A game's settings, page by page with Back and Next (no drop-downs, no tabs): first the maps side by side,
  // each with its picture and a Weather button that opens the weather page for it; then who you face; then how
  // you win. On High and Ultra the weather choices are pictures taken in the game (data/menu/<setting>-<option>.webp).
  // The drop-downs stay (out of sight) and hold the values.
  var CHOICES = {             // (var: the network panel may draw before this line has run)
    'b-time': ['Day or night?', 'weather', true], 'b-weather': ['Do you want weather?', 'weather', true], 'b-fog': ['Do you want fog?', 'weather', true],
    'b-mist': ['Mist or no mist?', 'who'], 'b-ffa': ['Free for all?', 'who'], 'md-ffa': ['Free for all?', 'who'], 'b-bots': ['How many bots?', 'who'], 'b-rtime': ['What time of day?', 'who'], 'b-mates': ['Bots on your side?', 'who'], 'b-level': ['How good are the bots?', 'who'],
    'md-diff': ['How good are the bots?', 'who'], 'md-size': ['How big are the teams?', 'who'], 'b-voices': ['Should bots talk on the radio?', 'rules'],
    'b-kills': ['Kills to win?', 'rules'], 'md-len': ['How long is a match?', 'rules'], 'md-prep': ['Preparation time?', 'rules'],
    'md-ab': ['Operator abilities?', 'rules'], 'md-head': ['What does a headshot do?', 'rules'],
    'net-watch': ['Join as?', null], 'net-mode': ['Which game?', null], 'net-map': ['Which map?', null],
  };
  var CHOICE_PAGES = ['where', 'who', 'rules'];
  var choicePage = 'where';
  function isEndless() { return flow.mode === 'endless' || (flow.mode === 'net' && netMode() === 'endless'); }
  function isRoyale() { return flow.mode === 'royale' || (flow.mode === 'net' && netMode() === 'royale'); }
  // Battle Royale (offline and online) asks one thing: the bots' level. Its island, weather, size and win are fixed.
  function royaleFields() {
    const r = isRoyale();
    for (const id of ['b-map', 'b-time', 'b-weather', 'b-fog', 'b-voices', 'b-bots', 'b-kills']) $(id).closest('label').hidden = r;
    const e = isEndless();                                             // (Endless: the waves set the bots and there is no kill target)
    if (e) for (const id of ['b-bots', 'b-kills']) $(id).closest('label').hidden = true;
    $('b-level').closest('label').hidden = e; $('endless-rules').hidden = !e;
    const zero = $('b-bots').options[0]; zero.hidden = zero.disabled = flow.mode !== 'net';   // 0 bots: only online, where players fill the match
    if (zero.disabled && $('b-bots').value === '0') { $('b-bots').value = '1'; $('b-bots').dispatchEvent(new Event('change')); }
    $('b-rmap-field').hidden = !r;                                     // (which island)
    $('b-rtime-field').hidden = !r;                                    // (dusk, midday or night)
    // the Free for all switch: every game but Bomb and Battle Royale (the Free for all card is always on)
    $('b-ffa-field').hidden = !(['bots', 'gungame', 'endless'].includes(flow.mode) || (flow.mode === 'net' && ['battle', 'endless', 'tdm', 'ctf'].includes(netMode())));
    $('md-ffa-field').hidden = !['tdm', 'ctf'].includes(modeOf());
  }
  const weatherHere = () => !isRoyale() && (!!document.querySelector('#battle-setup:not([hidden]) #b-weather') || flow.mode === 'tdm' || flow.mode === 'ctf' || flow.mode === 'bomb');
  const mistPicked = () => { const id = mapSelect(); return !!id && $(id).value === (id === 'b-rmap' ? 'mistwood' : 'mist'); };
  const visibleField = (id) => { const f = $(id)?.closest('label'); if (f && ['b-time', 'b-weather', 'b-fog'].includes(id)) return weatherHere() ? f : null; if (id === 'b-mist') return mistPicked() ? f : null; return f && !f.hidden && !f.closest('[hidden]') && $(id).options.length ? f : null; };
  const mapSelect = () => ['b-map', 'md-map', 'b-rmap'].find((id) => visibleField(id));
  function choiceBox(id, question, pics, picture) {
    const sel = $(id), box = document.createElement('div'); box.id = id + '-choice'; box.className = 'choice' + (pics && picture ? ' pictures' : '');
    const opts = document.createElement('div'); opts.className = 'choice-opts'; opts.setAttribute('role', 'radiogroup'); opts.setAttribute('aria-label', question);
    for (const o of sel.options) {
      if (o.disabled) continue;
      const [main, sub] = o.textContent.split(/ \((.*)\)$/);
      const btn = document.createElement('button'); btn.type = 'button'; btn.setAttribute('role', 'radio'); btn.setAttribute('aria-checked', String(sel.value === o.value));
      if (pics && picture) { const img = document.createElement('img'); img.src = 'data/menu/' + id + '-' + o.value + '.webp'; img.alt = ''; img.loading = 'lazy'; btn.append(img); }
      btn.append(Object.assign(document.createElement('b'), { textContent: main }));
      if (sub) btn.append(Object.assign(document.createElement('small'), { textContent: sub }));
      btn.addEventListener('click', () => { sel.value = o.value; sel.dispatchEvent(new Event('change')); choiceUi(); });
      opts.append(btn);
    }
    box.append(Object.assign(document.createElement('h4'), { textContent: question }), opts);
    return box;
  }
  // The pages this game has (a page with nothing to set is skipped).
  function choicePages() {
    return CHOICE_PAGES.filter((k) => k === 'where' ? !!mapSelect() : Object.entries(CHOICES).some(([id, [, page]]) => page === k && visibleField(id)));
  }
  function choiceUi() {
    if (!CHOICES) return;
    const pics = ['high', 'ultra', 'max'].includes(settings.graphics);   // (the level picked, pack or not)
    let root = $('choice-root');
    if (!root) { root = document.createElement('div'); root.id = 'choice-root'; root.className = 'choice-root'; $('match-settings').prepend(root); }
    for (const id of [...Object.keys(CHOICES), 'b-map', 'md-map', 'b-rmap']) { const f = $(id)?.closest('label'); if (f) f.classList.add('as-cards'); $(id + '-choice')?.remove(); }
    // online choices stay where they are, as buttons
    for (const [id, [question, page]] of Object.entries(CHOICES)) if (!page && visibleField(id)) visibleField(id).after(choiceBox(id, question, pics, false));
    const pages = choicePages();
    root.hidden = !pages.length;
    if (!pages.length) return;
    if (choicePage !== 'weather' && !pages.includes(choicePage)) choicePage = pages[0];
    const page = document.createElement('section'); page.className = 'choice-page choice-' + choicePage;
    if (choicePage === 'where') {
      const id = mapSelect(), sel = $(id), weather = visibleField('b-weather');
      const cols = document.createElement('div'); cols.className = 'map-cols';
      for (const o of sel.options) {
        const col = document.createElement('div'); col.className = 'map-col'; col.setAttribute('aria-current', String(sel.value === o.value));
        const pick = () => { sel.value = o.value; sel.dispatchEvent(new Event('change')); };
        const name = document.createElement('button'); name.type = 'button'; name.className = 'map-name'; name.textContent = o.textContent.split(' (')[0];
        const pic = document.createElement('button'); pic.type = 'button'; pic.className = 'map-pic'; pic.setAttribute('aria-label', name.textContent);
        const img = document.createElement('img'); img.src = 'data/menu/' + id + '-' + o.value + '.webp'; img.alt = ''; img.loading = 'lazy'; pic.append(img);
        for (const x of [name, pic]) x.addEventListener('click', () => { pick(); choiceUi(); });
        col.append(name, pic);
        if (weather) {
          const w = document.createElement('button'); w.type = 'button'; w.className = 'map-weather';
          w.textContent = 'Weather' + (sel.value === o.value ? ': ' + $('b-weather').selectedOptions[0].textContent.split(' (')[0] : '');
          w.addEventListener('click', () => { pick(); choicePage = 'weather'; choiceUi(); });
          col.append(w);
        }
        cols.append(col);
      }
      page.append(cols);
    } else {
      if (choicePage === 'weather') page.append(Object.assign(document.createElement('h3'), { textContent: 'Weather · ' + $(mapSelect()).selectedOptions[0].textContent.split(' (')[0] }));
      for (const [id, [question, pg, picture]] of Object.entries(CHOICES)) if (pg === choicePage && visibleField(id)) page.append(choiceBox(id, question, pics, picture));
    }
    root.replaceChildren(page);
    const last = pages.indexOf(choicePage === 'weather' ? 'where' : choicePage) >= pages.length - 1;
    if (!flow.settingsOnly && !(flow.setupFromPause && !lobbyOpen())) $('setup-next').textContent = last ? $('setup-next').dataset.end || 'Next' : 'Next';
  }
  // Back and Next walk the pages first (the weather page goes back to the maps); at the ends they leave or start.
  function choiceAdvance() {
    if (flow.settingsOnly || (flow.setupFromPause && !lobbyOpen()) || $('choice-root')?.hidden !== false) return false;
    const pages = choicePages(), i = pages.indexOf(choicePage === 'weather' ? 'where' : choicePage);
    if (i < 0 || i >= pages.length - 1) return false;
    choicePage = pages[i + 1]; choiceUi(); $('page-setup').scrollTop = 0; return true;
  }
  function choiceBack() {
    if (flow.settingsOnly || (flow.setupFromPause && !lobbyOpen()) || $('choice-root')?.hidden !== false) return false;
    if (choicePage === 'weather') { choicePage = 'where'; choiceUi(); return true; }
    const pages = choicePages(), i = pages.indexOf(choicePage);
    if (i <= 0) return false;
    choicePage = pages[i - 1]; choiceUi(); return true;
  }
  function chooseMode(m) {
    if (cloud?.mustSignIn?.()) { $('go-signin').click(); toast('Sign in, create an account, or play as a guest.'); return; }
    choicePage = 'where';
    if (battle && battle.active) leaveBattle();
    controls.release();
    flow.mode = m; flow.inGame = false; flow.setupFromPause = false; flow.settingsOnly = false;
    if (modeGame && modeGame.active) leaveMode();
    if (m !== 'range' && m !== 'royale' && m !== 'endless' && m !== 'gungame' && !MATCH_MODES.includes(m)) settings.battle.opponent = m === 'ffa' ? 'bots' : m;
    saveSettings(settings);
    showPage('setup');
  }
  // Home: the game Play starts (picked under Pick game), offline or online, kept between visits.
  const HOME_KEY = 'recoilRange.home.v1', GAME_NAMES = { range: 'Shooting range', bots: 'Battle vs bots', ffa: 'Free for all', gungame: 'Gun Game', endless: 'Endless', royale: 'Battle Royale', net: 'Network battle', tdm: 'Team Deathmatch', ctf: 'Capture the Flag', bomb: 'Bomb' };
  let home = { mode: 'bots', ranked: false, online: false };
  try { Object.assign(home, JSON.parse(localStorage.getItem(HOME_KEY)) || {}); } catch { /* blocked: defaults */ }
  const saveHome = () => { try { localStorage.setItem(HOME_KEY, JSON.stringify(home)); } catch { /* kept for this visit */ } };
  // The Ranked cards switch ranked on, the others off (Battle vs bots and the matches against bots).
  function applyRanked(mode, on) {
    const el = mode === 'bots' ? $('b-rank') : MATCH_MODES.includes(mode) ? $('md-rank') : null;
    if (el && el.value !== (on ? 'on' : 'off')) { el.value = on ? 'on' : 'off'; el.dispatchEvent(new Event('change')); }
  }
  // Pick game: three tabs (Training, Ranked, Casual); online games only when Online is picked (the range is always there)
  let gameCat = home.ranked ? 'ranked' : home.mode === 'range' ? 'training' : 'casual';
  function filterGames() {
    for (const it of document.querySelectorAll('.mode-item')) it.hidden = it.dataset.cat !== gameCat || (gameCat !== 'training' && (it.dataset.online === '1') !== home.online);
    for (const t of document.querySelectorAll('.game-tabs [data-cat]')) t.setAttribute('aria-selected', String(t.dataset.cat === gameCat));
  }
  for (const t of document.querySelectorAll('.game-tabs [data-cat]')) t.addEventListener('click', () => { gameCat = t.dataset.cat; filterGames(); });
  $('game-home').addEventListener('click', () => showHome());
  function openGame(mode, ranked, net) {
    applyRanked(mode, ranked);
    if (mode === 'net' && $('net-mode').value !== (net || 'battle')) { $('net-mode').value = net || 'battle'; $('net-mode').dispatchEvent(new Event('change')); }   // (no game named: Network battle, not the last one used)
    chooseMode(mode);
    if (mode === 'net' && ranked) $('net-rank-search')?.scrollIntoView({ block: 'center' });
  }
  for (const b of document.querySelectorAll('.mode-card')) b.addEventListener('click', () => {
    home = { mode: b.dataset.mode, ranked: b.dataset.ranked === '1', online: b.closest('.mode-item')?.dataset.online === '1', net: b.dataset.net, title: b.querySelector('b').textContent };
    saveHome(); showHome();
  });
  for (const b of document.querySelectorAll('.mode-set')) b.addEventListener('click', () => openGame(b.dataset.mode, b.dataset.ranked === '1', b.dataset.net));
  // A random Epic, Black Ice or Legendary on its gun, turning behind the home screen; click it to inspect.
  // Low, Standard or Minimal: Home shows your gun flat, still and in its default skin (no grid).
  const homeFlat = () => settings.minimal || ['low', 'standard'].includes(gfx());
  function homeShowcase() {
    if (homeFlat()) {
      const gun = state.gun, slot = state.gunIndex;
      skinOverride = { slot, id: null };
      try { previewRig.setGun(gun, slot, state.optic); framePreview(); } finally { skinOverride = null; }
      $('h-skin-name').textContent = gun.name;
      return;
    }
    const pool = CATALOGUE.filter((d) => ['epic', 'blackice', 'legendary'].includes(d.rarity) && !d.photo);
    const def = pool[Math.floor(Math.random() * pool.length)];
    const slot = def.guns ? def.guns[0] : Math.floor(Math.random() * data.guns.length), gun = data.guns[slot];
    skinOverride = { slot, id: def.id };
    try { previewRig.setGun(gun, slot, catalogue.byId.get(savedOptic(gun))); framePreview(); } finally { skinOverride = null; }
    $('h-skin-name').textContent = def.name + ' · ' + gun.name;
  }
  function showHome() {
    controls.release();
    $('menu').classList.remove('over-home'); $('menu').hidden = true; $('title').hidden = true; $('home').hidden = false; $('hud').hidden = true;   // (the range's HUD would show through)
    $('h-name').textContent = cloud?.get()?.name || 'Not signed in';   // (your account name)
    $('h-online').textContent = home.online ? 'Online' : 'Offline';
    $('h-game').textContent = home.title || (home.ranked ? 'Ranked ' : '') + (GAME_NAMES[home.mode] || '');
    $('h-code').hidden = !home.online;
    renderParty();
    $('h-rank').replaceChildren(rankBadge());
    renderSeason(); renderChallenges(); homeShowcase();
  }
  // A rank as a small badge: its colour and first letter (Copper ... Diamond), from your rating.
  function rankBadge(rating = profile.rating) {
    const i = document.createElement('i');
    i.className = 'rank-badge rank-icon rank-' + rankOf(rating).toLowerCase(); i.title = rankName(rating) + ' · ' + rating;
    i.innerHTML = rankIconSvg(rating, world?.champ || 0);   // (its own drawing per rank, the division on it; Champions their world number)
    return i;
  }
  // Your rank's name; a Champion with a world number: "Champion #3" (as in Siege).
  function rankName(rating = profile.rating) { const r = rankOf(rating); return r === 'Champion' ? 'Champion' + (world?.champ ? ' #' + world.champ : '') : rankTitle(rating); }   // "Bronze 3", "Champion #7"
  /* ---------- world boards (on the relay): rating, kills, skins, points, games played ---------- */
  const WORLD_BOARDS = [['rating', 'Rank'], ['kills', 'Kills'], ['skins', 'Skins'], ['points', 'Points'], ['games', 'Games played'], ['minutes', 'Hours played']];

  const worldMe = () => ({ name: cloud?.get()?.name, token: cloud?.get()?.token, rating: profile.rating, kills: profile.kills, skins: profile.ownedCount, points: Math.min(profile.points, 0xffffffff), games: gamesPlayed(), minutes: Math.floor((playtime?.get() || 0) / 60) });
  // Send your numbers when they changed (else just read), then show the board.
  async function syncWorld(by = world.by) {
    if (testMode && !params.get('relay')) return;           // (tests never write to the real boards)
    const me = cloud?.get() ? worldMe() : null, key = JSON.stringify(me);   // (signed in: your numbers go on the boards; else just read them)
    try {
      const d = await worldBoard(relayUrl(), by, me && key !== world.sent ? me : null, me?.name);
      world.sent = !me || d.me?.value === me[by] ? key : ''; world.by = by; world.data = d; world.error = '';   // (not taken yet, e.g. too soon after the last: sent again next time)
      if (!world.sent) setTimeout(() => syncWorld(), 1000);
      if (by === 'rating') world.champ = rankOf(profile.rating) === 'Champion' ? d.me?.pos || 0 : 0;
    } catch (e) { world.error = e.message || 'The world boards are unavailable.'; if (e.status === 403) cloud.signedOut?.(); }
    if (flow.page === 'stats' && !$('menu').hidden) renderStats();
    if (!$('home').hidden) $('h-rank').replaceChildren(rankBadge());
  }
  function worldSection(el) {
    const box = el('section', 'world');
    const tabs = el('div', 'row seg world-tabs');
    for (const [k, label] of WORLD_BOARDS) {
      const b = el('button', 'seg-btn', label); b.type = 'button'; b.setAttribute('aria-pressed', String(world.by === k));
      b.addEventListener('click', () => { world.by = k; renderStats(); syncWorld(k); });
      tabs.append(b);
    }
    const d = world.data && world.data.by === world.by ? world.data : null, unit = WORLD_BOARDS.find(([k]) => k === world.by)[1];
    const you = el('p', 'small', world.error ? world.error : !d ? 'Loading...' : !cloud.get() ? 'Sign in to be on the world boards.' : d.me ? 'You are #' + d.me.pos + ' of ' + d.total + ' players (' + (world.by === 'minutes' ? (d.me.value / 60).toFixed(1) + ' h' : d.me.value) + ').' : 'You are not on the board yet.');
    const list = el('ol', 'stats-list world-list');
    const show = (v) => (world.by === 'minutes' ? (v / 60).toFixed(1) + ' h' : v);
    for (const r of d?.top || []) list.append(el('li', r.pos === d.me?.pos ? 'me' : '', '#' + r.pos + ' ' + r.name + ' · ' + show(r.value) + (world.by === 'rating' ? ' · ' + (rankOf(r.value) === 'Champion' ? 'Champion #' + r.pos : rankTitle(r.value)) : '')));
    box.append(el('h3', '', 'World leaderboards'), tabs, you, list, el('p', 'small', 'Signed-in players are on the boards, under their account name. ' + unit + ': the top 50.'));
    return box;
  }
  var world = { by: 'rating', data: null, sent: '', champ: 0, error: '' };   // (var: badges can draw before this line)
  /* ---------- online account: a name and PIN that hold your progress (in the Save code box) ---------- */
  function myName() { return cg.username || cloud?.get()?.name || 'Player'; }   // (your name in games with friends: your CrazyGames or account name)
  // Time played: seconds in a match or on the range (not in menus), for Player stats, the world boards and your account.
  var playtime = {
    KEY: 'recoilRange.playtime.v1',
    get() { try { return parseInt(localStorage.getItem(this.KEY), 10) || 0; } catch { return 0; } },
    set(n) { try { localStorage.setItem(this.KEY, String(Math.max(0, n | 0))); } catch { /* this visit only */ } },
  };
  { let n = 0; setInterval(() => { if (document.visibilityState === 'visible' && $('menu').hidden && $('home').hidden && $('title').hidden && $('armory').hidden) { n++; if (n >= 15) { playtime.set(playtime.get() + n); n = 0; } } }, 1000); }
  var cloud = {
    KEY: 'recoilRange.cloud.v1',
    get() { try { const c = JSON.parse(localStorage.getItem(this.KEY)); return c && typeof c.name === 'string' && typeof c.token === 'string' ? c : null; } catch { return null; } },
    set(c) { try { if (c) localStorage.setItem(this.KEY, JSON.stringify(c)); else localStorage.removeItem(this.KEY); } catch { /* this visit only */ } },
  };
  {
    const el = (tag, attrs = {}, ...kids) => { const e = Object.assign(document.createElement(tag), attrs); e.append(...kids); return e; };
    const box = cloud.box = el('div', { className: 'cloud' }), msg = el('p', { className: 'small', role: 'status' });
    packs.saveEl.append(box);
    const say = (t) => { msg.textContent = t; };
    // nothing played in this browser yet: signing in just loads the account (no question)
    let loading = false;                            // (loading another save: nothing of this browser's is sent meanwhile)
    // The account needs signing in again (e.g. after a reset): signed out here, the sign-in page opens
    cloud.signedOut = () => { if (!cloud.get()) return; cloud.set(null); render(); say('Please sign in again.'); if ($('title').hidden) $('go-signin').click(); toast('Please sign in again (your progress is safe).'); };
    // A new player (nothing played here) with no account signs in or creates one before playing.
    cloud.mustSignIn = () => !testMode && !onPortal && !cloud.guest && !cloud.get() && fresh();   // (portals allow no outside logins)
    const fresh = () => profile.ownedCount === 0 && profile.kills === 0 && gamesPlayed() === 0 && profile.rating === 1000;
    function load(r) { loading = true; playtime.set(Math.max(playtime.get(), r.secs || 0)); profile.loadCode(r.code); cloud.set({ name: r.name, token: r.token, at: r.at || 0 }); location.reload(); }
    function render(pending = null) {
      const c = cloud.get();
      $('t-signin').textContent = c ? 'Signed in: ' + c.name : 'Sign in';
      $('h-name').textContent = c ? c.name : 'Not signed in';
      $('acct-btn').textContent = c ? 'Signed in: ' + c.name : 'Sign in / Sign up';
      if (pending) {                                // signed in to an account with progress, and this browser has its own: which to keep
        box.replaceChildren(el('h4', { textContent: 'Signed in as ' + pending.name }),
          el('p', { className: 'small', textContent: 'This browser has its own progress. Load ' + pending.name + '\'s progress here (recommended), or replace ' + pending.name + '\'s online progress with this browser\'s.' }),
          el('div', { className: 'row' },
            el('button', { type: 'button', className: 'primary', textContent: 'Load ' + pending.name + '\'s progress', onclick: () => { try { load(pending); } catch (e) { say(e.message); } } }),
            el('button', { type: 'button', textContent: 'Replace it with this browser\'s', onclick: async () => { cloud.set({ name: pending.name, token: pending.token, at: pending.at || 0 }); await saveOnline(true); render(); } })), msg);
        return;
      }
      if (c) {
        const to = el('input', { type: 'text', maxLength: 16, value: c.name, placeholder: 'New name' }); to.setAttribute('aria-label', 'New name');
        const rename = el('form', { className: 'row', onsubmit: async (e) => {
          e.preventDefault();
          if (!to.value.trim() || to.value.trim() === c.name) { say('Type a new name.'); return; }
          say('Changing your name...');
          try { const r = await cloudAccount(relayUrl(), { op: 'rename', name: c.name, token: c.token, newName: to.value }); cloud.set({ ...cloud.get(), name: r.name }); render(); say('You are now ' + r.name + '.'); syncWorld(); }
          catch (er) { say(er.message); }
        } }, to, el('button', { type: 'submit', textContent: 'Change name' }));
        box.replaceChildren(el('h4', { textContent: 'Signed in as ' + c.name }), el('p', { className: 'small', textContent: 'Your progress saves online by itself, and loads when you start the game. On another PC, sign in with the same name and PIN: both stay signed in. You can change your name to any name nobody else has.' }),
          rename, el('div', { className: 'row' }, el('button', { type: 'button', textContent: 'Sign out', onclick: () => { cloud.set(null); say('Signed out (your progress stays in this browser).'); render(); } })), msg);
        return;
      }
      const name = el('input', { type: 'text', maxLength: 16, value: '', placeholder: 'Player name', autocomplete: 'username' }); name.setAttribute('aria-label', 'Player name');
      const pin = el('input', { type: 'password', inputMode: 'numeric', maxLength: 8, placeholder: 'PIN (optional)', autocomplete: 'current-password' }); pin.setAttribute('aria-label', 'PIN');
      // Sign in: an account that exists; Create account: a new name (with this browser's progress)
      const send = async (create) => {
        if (!name.value.trim()) { say('Type your player name.'); name.focus(); return; }
        if (!/^(\d{4,8})?$/.test(pin.value)) { say('The PIN is 4 to 8 digits, or leave it empty for none.'); pin.focus(); return; }
        for (const b of buttons) b.disabled = true; say(create ? 'Creating the account...' : 'Signing in...');
        try {
          const r = await cloudAccount(relayUrl(), { op: create ? 'create' : 'login', name: name.value, pin: pin.value, ...(create ? { code: profile.saveCode(), secs: playtime.get() } : {}) });
          if (r.created) { cloud.set({ name: r.name, token: r.token, at: r.at || 0 }); say('Account ' + r.name + ' created: your progress is saved online.'); setTimeout(() => location.reload(), 900); return; }   // (then the game, from the title)
          else if (fresh()) { say('Loading ' + r.name + '\'s progress...'); load(r); }
          else { say(''); render(r); }
        } catch (e) {
          say(e.status === 404 ? e.message + ' Check the name, or create the account.' : e.message);
        }
        finally { for (const b of buttons) b.disabled = false; }
      };
      const buttons = [el('button', { type: 'submit', className: 'primary', textContent: 'Sign in' }), el('button', { type: 'button', textContent: 'Create account', onclick: () => send(true) })];
      const form = el('form', { className: 'row', onsubmit: (e) => { e.preventDefault(); send(false); } }, name, pin, ...buttons);   // (Enter signs in)
      box.replaceChildren(el('h4', { textContent: 'Online account' }), el('p', { className: 'small', textContent: 'Sign in on any PC to play with your skins, points and rank. New here? Create an account: it claims the name (nobody else can use it) and saves the progress in this browser. The PIN is optional, but without one anyone who knows your name can sign in as you.' }), form,
        ...(cloud.mustSignIn() ? [el('div', { className: 'row' }, el('button', { type: 'button', textContent: 'Play as a guest', onclick: () => { cloud.guest = true; $('go-play').click(); } }), el('span', { className: 'small', textContent: 'Your progress stays in this browser. Create an account any time to keep it.' }))] : []), msg);
    }
    // keep the online copy up to date (a few seconds after any change, and when the game closes)
    let dirty = false;                              // changes here not saved online yet (closing never sends old progress over a newer save)
    async function saveOnline(now = false, closing = false) {
      const c = cloud.get(); if (!c || loading) return;
      dirty = false;
      try { const r = await cloudAccount(relayUrl(), { op: 'save', name: c.name, token: c.token, code: profile.saveCode(), secs: playtime.get() }, closing); cloud.set({ ...c, at: r.at || c.at }); if (now) say('Saved online as ' + c.name + '.'); }
      catch (e) { if (e.status === 403) cloud.signedOut(); }
    }
    { let t = 0; profile.onChange(() => { if (!cloud.get()) return; dirty = true; clearTimeout(t); t = setTimeout(saveOnline, 4000); }); }
    addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && cloud.get() && dirty) saveOnline(false, true); });
    // at start: if another PC saved newer progress, load it
    if (cloud.get() && !(testMode && !params.get('relay'))) {
      const c = cloud.get();
      cloudAccount(relayUrl(), { op: 'pull', name: c.name, token: c.token }).then((r) => {
        if ((r.at || 0) > (c.at || 0) && r.code && r.code !== profile.saveCode()) { load({ ...r, token: c.token }); }
        else { cloud.set({ ...c, at: Math.max(c.at || 0, r.at || 0) }); playtime.set(Math.max(playtime.get(), r.secs || 0)); }
      }, (e) => { if (e.status === 403) cloud.signedOut(); });
    }
    render();
  }
  { let t = 0; profile.onChange(() => { clearTimeout(t); t = setTimeout(() => { if (JSON.stringify(worldMe()) !== world.sent) syncWorld(); }, 3000); }); }
  setTimeout(() => syncWorld('rating'), 1500);   // your place (and Champion number) at start
  // Player stats: rank and rating, totals, personal bests, ranked history and recent matches.
  function renderStats() {
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
    const T = matchTotals(), S = seasonState(), rank = rankOf(profile.rating);
    const head = el('div', 'stats-head'); head.append(rankBadge(), Object.assign(el('div'), {}));
    head.lastChild.append(el('b', '', cloud?.get()?.name || 'Not signed in'), el('span', 'small', rankName() + ' · rating ' + profile.rating + ' · season tier ' + S.tier + ' / ' + TIERS));
    const tile = (label, value) => { const d = el('div', 'stat'); d.append(el('b', '', String(value)), el('span', 'small', label)); return d; };
    const grid = el('div', 'stats-grid');
    grid.append(tile('hours played', (playtime.get() / 3600).toFixed(1)), tile('matches (last 50)', T.matches), tile('wins', T.wins), tile('kills', T.kills), tile('deaths', T.deaths), tile('K/D', T.kd.toFixed(2)),
      tile('best gun', T.best || '-'), tile('battle kills, all time', profile.kills), tile('packs opened', profile.packs), tile('skins owned', profile.ownedCount), tile('points', profile.points));
    const B = myBests(), bestList = el('ul', 'stats-list');
    for (const b of BOARD) bestList.append(el('li', '', b.label + ': ' + (B[b.key] !== undefined ? B[b.key] + b.unit : '-')));
    const ranked = el('ul', 'stats-list');
    for (const r of profile.rankedHistory) ranked.append(el('li', r.outcome, r.outcome[0].toUpperCase() + r.outcome.slice(1) + ' · ' + (r.delta >= 0 ? '+' : '') + r.delta));
    if (!profile.rankedHistory.length) ranked.append(el('li', '', 'No ranked games yet: try a Ranked card under Pick game.'));
    const recent = el('ul', 'stats-list');
    for (const m of pastMatches().slice(0, 10)) recent.append(el('li', m.result, (GAME_NAMES[m.mode] || m.mode) + ' · ' + (m.result || '') + ' · ' + m.kills + ' kills, ' + m.deaths + ' deaths' + (m.gun ? ' · ' + m.gun : '') + ' · ' + new Date(m.at).toLocaleDateString()));
    if (!pastMatches().length) recent.append(el('li', '', 'No matches yet.'));
    $('stats-root').replaceChildren(head, grid, worldSection(el), el('h3', '', 'Personal bests'), bestList, el('h3', '', 'Ranked history'), ranked, el('h3', '', 'Recent matches'), recent);
  }
  $('h-rank').addEventListener('click', () => { overHome(); showPage('stats'); });
  // Online on Home: host (a game code for your friends) or join with one, over the relay
  function homeNet(join) {
    const code = $('h-code-in').value.trim().toUpperCase();
    if (join && !code) { $('h-code-in').focus(); return; }
    // Stay on Home: you go into the party (its code at the top); the online game is the one lined up (Network battle by default)
    if (home.mode !== 'net') { home = { mode: 'net', ranked: false, online: true, net: 'battle' }; saveHome(); }
    if ($('net-mode').value !== (home.net || 'battle')) { $('net-mode').value = home.net || 'battle'; $('net-mode').dispatchEvent(new Event('change')); }
    flow.mode = 'net'; settings.battle.opponent = 'net'; saveSettings(settings);
    $('net-via-relay').click();
    net.joinCode = join ? code : '';
    if (!join) $('net-host').click();
    else { $('net-join').click(); $('relay-in').value = code; $('relay-connect').click(); }
    showHome();
  }
  $('h-leave').addEventListener('click', () => { $('net-reset').click(); showHome(); });
  $('h-host').addEventListener('click', () => homeNet(false));
  $('h-join').addEventListener('click', () => homeNet(true));
  $('h-code-in').addEventListener('keydown', (e) => { if (e.key === 'Enter') homeNet(true); });
  const leaveHome = () => { $('menu').classList.remove('over-home'); $('home').hidden = true; $('menu').hidden = false; $('hud').hidden = !!(battle && battle.active); };
  // Home's menus open as a pop-up over Home (it shows through); anything that then hides the menu (a match, an inspect) hides Home too
  const overHome = () => { $('menu').classList.add('over-home'); $('menu').hidden = false; };
  new MutationObserver(() => { if ($('menu').hidden && $('menu').classList.contains('over-home')) { $('menu').classList.remove('over-home'); $('home').hidden = true; } }).observe($('menu'), { attributes: true, attributeFilter: ['hidden'] });
  for (const b of $('home').querySelectorAll('[data-go]')) b.addEventListener('click', () => { overHome(); $(b.dataset.go).click(); if (b.dataset.tab) controlsTab(+b.dataset.tab); });
  $('h-settings').addEventListener('click', () => { overHome(); openGame(home.mode, home.ranked, home.net); });   // the lined-up game's match options (Play skips them)
  $('h-board').addEventListener('click', () => { overHome(); showPage('board'); });   // your name on Home: the leaderboards
  $('go-save').addEventListener('click', () => { showHome(); overHome(); showPage('save'); });   // the save code: a pop-up over Home
  $('go-signin').addEventListener('click', () => { showHome(); overHome(); showPage('signin'); });   // the account: sign in or create one
  for (const b of $('home').querySelectorAll('[data-gfx]')) b.addEventListener('click', () => graphicsUI.open('', b.dataset.gfx));
  for (const id of ['h-prev', 'h-next']) $(id).addEventListener('click', () => {
    home = home.online ? { mode: 'bots', ranked: false, online: false } : { mode: 'net', ranked: false, online: true, net: 'battle' };
    saveHome(); showHome();
  });
  $('h-pick').addEventListener('click', () => { leaveHome(); showPage('mode'); });
  $('h-pass').addEventListener('click', () => { leaveHome(); showPage('season'); });
  $('h-skin').addEventListener('click', () => { if (previewRig.inspectT < 0 && !homeFlat()) previewRig.inspect(); });
  $('h-play').addEventListener('click', () => {
    if (net.role === 'client' && net.link) { leaveHome(); if (cur()?.active) { if (cur().hud) cur().hud.root.hidden = false; startLock(); } else openArmory('lobby'); return; }   // in someone's party: join their lobby or match, or pick a weapon until it opens
    leaveHome();
    openGame(home.mode, home.ranked, home.net);
    if (home.mode !== 'net') { while (choiceAdvance()); $('setup-next').click(); }   // (Play skips the settings pages)         // straight on with the game's saved settings
  });
  $('go-home').addEventListener('click', showHome);
  $('setup-back-top').addEventListener('click', () => $('setup-back').click());
  $('go-packs').addEventListener('click', () => showPage('packs'));
  for (const id of ['go-shop', 'pause-shop']) $(id).addEventListener('click', () => showPage('shop'));
  $('shop-skins').addEventListener('click', () => showPage('packs'));
  settingsUI.quick($('quick-root'));
  $('quick-all').addEventListener('click', () => $('go-settings').click());
  $('quick-back').addEventListener('click', () => { flow.wizard = true; graphicsUI.open(); });
  $('shop-back').addEventListener('click', () => (flow.inGame ? showPage('pause') : showHome()));
  $('go-controls').addEventListener('click', () => showPage('controls'));
  $('pause-packs').addEventListener('click', () => showPage('packs'));
  for (const b of document.querySelectorAll('.back-btn')) b.addEventListener('click', () => (flow.inGame ? showPage('pause') : showHome()));   // Back: Home (in a match: the pause menu)
  $('setup-back').addEventListener('click', () => { if (choiceBack()) return; if (flow.setupFromPause) showPage('pause'); else showHome(); });
  $('setup-next').addEventListener('click', () => {
    if (choiceAdvance()) return;
    if (flow.settingsOnly) { flow.settingsOnly = false; showPage(flow.inGame ? 'pause' : 'shop'); return; }
    if (flow.setupFromPause) { flow.setupFromPause = false; showPage('pause'); }
    else if (flow.mode === 'royale') startBattle();
    else if (MATCH_MODES.includes(flow.mode)) { showPage('ops'); renderOps(); }
    else if (flow.mode === 'net' && ['royale', 'bomb'].includes(netMode())) { flow.armoryFrom = 'setup'; $('menu').hidden = true; deploy(); }   // (online Battle Royale and Bomb: no weapon screen either)
    else openArmory('setup');   // the weapon screen (not Battle Royale: chests; nor TDM / CTF / Bomb: the operator screen)
  });
  const pauseSettings = (tab) => { flow.settingsOnly = true; flow.setupFromPause = true; showPage('setup'); selectSetupTab(1); $(`m7-settings-${tab}-tab`)?.click(); };
  $('pause-settings').addEventListener('click', () => pauseSettings(0));   // the real settings, on Sensitivity
  $('pause-graphics').addEventListener('click', () => pauseSettings(7));   // Settings > Graphics
  $('pause-loadout').addEventListener('click', () => openArmory('pause'));
  $('pause-go').addEventListener('click', () => startBattle(true));
  $('pause-match').addEventListener('click', () => { flow.settingsOnly = false; flow.setupFromPause = true; choicePage = 'where'; showPage('setup'); });   // (the lobby: the next match's settings, page by page)
  $('pause-quit').addEventListener('click', () => { if (cur() && cur().active) leaveBattle(); flow.inGame = false; $('lock-hint').hidden = true; showPage('mode'); });   // (nothing left to resume)

  /* ---------- match modes: settings and operator select ---------- */
  function mapsFor(m) { return m === 'bomb' ? ['ranch', 'embassy', 'workshop'] : ['containers', 'winter', 'casino', 'school', 'yard', 'mist']; }
  const pickOne = (list) => list[Math.floor(Math.random() * list.length)];
  // Ranked: everyone plays the same settings (no choices), against bots matched to their skill (matchDifficulty).
  // var: the listing can read it before this line runs at boot. Online it is one Bomb map a visit, so the listing matches the match.
  var rankedBombMap = rankedBombMap || pickOne(mapsFor('bomb'));
  const RANKED_MODE = { teamSize: 5, abilities: true, prepTime: 30, headshot: 'lethal' };   // (match length stays yours)
  const RANKED_BATTLE = { bots: 3, mates: 0, ffa: false,   // (kills to win stays yours)
    map: DEFAULTS.battle.map, night: false, weather: DEFAULTS.battle.weather, fog: false, noMist: true };   // (no fog or mist in ranked)
  const MODE_DEFAULTS = { map: { tdm: 'containers', ctf: 'yard', bomb: 'ranch' }, abilities: { tdm: false, ctf: false, bomb: true }, op: { tdm: 'glitch', ctf: 'dash', bomb: 'pace' }, difficulty: 'normal', teamSize: 5, minutes: 10, prepTime: 30, headshot: 'lethal', side: 'attack' };
  let modePrefs;
  try { modePrefs = { ...MODE_DEFAULTS, ...JSON.parse(localStorage.getItem('recoilRange.modes') || '{}') }; } catch (e) { modePrefs = { ...MODE_DEFAULTS }; }
  for (const k of ['map', 'abilities', 'op']) modePrefs[k] = { ...MODE_DEFAULTS[k], ...(modePrefs[k] || {}) };
  /* ---------- match presets: a saved lobby, started in one click ---------- */
  var presets = [];   // (var: the mode page can render before this line runs at boot)
  try { presets = JSON.parse(localStorage.getItem('recoilRange.presets') || '[]'); if (!Array.isArray(presets)) presets = []; } catch { presets = []; }
  const savePresets = () => { try { localStorage.setItem('recoilRange.presets', JSON.stringify(presets)); } catch { /* storage blocked */ } };
  const MODE_NAME = { bots: 'Battle vs bots', ffa: 'Free for all', gungame: 'Gun Game', endless: 'Endless', royale: 'Battle Royale', tdm: 'Team Deathmatch', ctf: 'Capture the Flag', bomb: 'Bomb' };
  $('preset-save').addEventListener('click', () => {
    const name = $('preset-name').value.trim() || MODE_NAME[flow.mode] + ' ' + (presets.length + 1);
    presets = presets.filter((p) => p.name !== name).concat({ name, mode: flow.mode, battle: { ...settings.battle }, prefs: JSON.parse(JSON.stringify(modePrefs)) }).slice(-8);
    savePresets(); $('preset-name').value = '';
    flashNotice('Preset "' + name + '" saved: start it from the mode page.');
  });
  function startPreset(p) {
    chooseMode(p.mode);
    Object.assign(settings.battle, p.battle); saveSettings(settings);
    if (MATCH_MODES.includes(p.mode)) { Object.assign(modePrefs, JSON.parse(JSON.stringify(p.prefs))); saveModePrefs(); return startMode(p.mode); }
    return startBattle();
  }
  function renderPresets() {
    const box = $('presets');
    if (!presets) return;
    box.replaceChildren(...presets.map((p, i) => {
      const b = document.createElement('div'); b.className = 'preset';
      const go = document.createElement('button'); go.type = 'button'; go.className = 'primary'; go.textContent = '▶ ' + p.name;
      go.title = MODE_NAME[p.mode] + (p.mode === 'bots' ? ' · ' + p.battle.bots + ' bots, ' + p.battle.level : '') + ' · ' + (MATCH_MODES.includes(p.mode) ? p.prefs.map[p.mode] : p.battle.map);
      go.addEventListener('click', () => startPreset(p));
      const del = document.createElement('button'); del.type = 'button'; del.textContent = '×'; del.setAttribute('aria-label', 'Delete preset ' + p.name);
      del.addEventListener('click', () => { presets.splice(i, 1); savePresets(); renderPresets(); });
      b.append(go, del); return b;
    }));
    if (presets.length) box.prepend(Object.assign(document.createElement('h3'), { className: 'ch-head', textContent: 'Your presets' }));
  }
  const saveModePrefs = () => { try { localStorage.setItem('recoilRange.modes', JSON.stringify(modePrefs)); } catch (e) { /* storage blocked */ } };
  const MAP_NAMES = { mist: 'The Mist (a new maze every match)',
    yard: 'Yard (60 x 40 m, two flanks and a mid lane)', containers: 'Container Yard (Battle map)', winter: 'Winter Cabin (Battle map)',
    casino: "Jesse's Casino (Battle map, two floors)", school: 'School Basement (Battle map)',
    ranch: 'Ranch (a house with a loft; site: master bedroom)', embassy: 'Embassy (two storeys round a courtyard; site: archives)', workshop: 'Workshop (offices, catwalk, corridor; site: garage)',
  };
  // Network lobby (host): which game to play online, and its map. Team size, bot level,
  // abilities and time come from that mode's own settings.
  var netModeVal = (() => { try { return localStorage.getItem('recoil-range-net-mode') || 'battle'; } catch (e) { return 'battle'; } })();
  function netMode() { return ['battle', 'royale', 'endless', 'tdm', 'ctf', 'bomb'].includes(netModeVal) ? netModeVal : 'battle'; }
  function netGameUi() {
    const m = netMode(), P = modePrefs;
    $('net-mode').value = m;
    $('net-ranked-field').hidden = m !== 'bomb';
    $('net-ranked-browser').hidden = m !== 'bomb';
    $('net-map-field').hidden = m === 'battle' || m === 'royale' || m === 'endless' || m === 'bomb';   // (Bomb: the map is the first of Bomb's questions above)
    if (flow.page === 'setup' && flow.mode === 'net') { royaleFields(); $('setup-title').textContent = { bomb: 'Bomb online', royale: 'Battle Royale online', endless: 'Endless online' }[m] || 'Network battle'; $('battle-setup').hidden = m === 'bomb'; $('modes-setup').hidden = m !== 'bomb'; if (m === 'bomb') modesUi(); }
    if (m !== 'battle' && m !== 'royale' && m !== 'endless') {
      const maps = mapsFor(m);
      $('net-map').replaceChildren(...maps.map((id) => { const o = document.createElement('option'); o.value = id; o.textContent = MAP_NAMES[id]; return o; }));
      $('net-map').value = maps.includes(P.map[m]) ? P.map[m] : maps[0];
    }
    $('net-game-note').textContent = m === 'battle' ? 'Everyone for themselves on the Battle map above.' :
      m === 'endless' ? 'Everyone together against waves of bots that never stop, on the map above. Every player brings 3 lives to a shared pool; anyone\'s kills bring the next wave.' :
      m === 'royale' ? 'Blacktide Island: everyone drops in, bots fill the rest of the 21 places. Loot chests, build, outlast the zone. Editing builds works offline only.' :
      m === 'bomb' && $('net-ranked').checked ? 'Ranked: fixed settings (5v5, ' + MAP_NAMES[rankedBombMap] + '), Elo from wins and your K/D. Find shows games near your rating; bots fill the empty places, so it can start with just you. The host confirms results.' :
      'Players join teams' + (m === 'bomb' ? ' (each on the side they chose in Bomb\'s setup, if there is room)' : '') + '; bots fill the empty places. Team size, bot level' + (m === 'bomb' ? ', preparation time' : ', time') + ' and abilities are the ones set for this mode in its own settings. Each player uses the operator they last picked for it.';
    choiceUi();
  }
  $('net-mode').addEventListener('change', () => { netModeVal = $('net-mode').value; try { localStorage.setItem('recoil-range-net-mode', netModeVal); } catch (e) { /* storage blocked */ } netGameUi(); refreshRankedListing(); });
  $('net-map').addEventListener('change', () => { modePrefs.map[netMode()] = $('net-map').value; saveModePrefs(); refreshRankedListing(); });
  $('net-ranked').addEventListener('change', () => { netGameUi(); refreshRankedListing(); });
  $('net-rank-search').addEventListener('click', async () => {
    const list = $('net-rank-games'), button = $('net-rank-search');
    button.disabled = true;
    try {
      // skill-based: only games whose average is within 250 of you, closest first
      const near = (g) => Math.abs(g.average - profile.rating);
      const games = (await rankedGames(relayUrl())).filter((g) => near(g) <= 250).sort((a, b) => near(a) - near(b));
      list.replaceChildren(...games.map(game => {
        const join = document.createElement('button');
        join.type = 'button';
        join.textContent = (MAP_NAMES[game.map]?.split(' (')[0] || game.map) + ' · ' + game.average + ' Elo (' + game.low + '–' + game.high + ') · ' + game.players + '/' + game.capacity;
        join.addEventListener('click', () => {
          if (net.link || net.busy || net.role === 'host') return;
          net.role = 'client'; $('relay-in').value = game.code; netUi(); void relayJoin();
        });
        return join;
      }));
      list.hidden = games.length === 0;
      if (!games.length) netStatus('No ranked Bomb games near your rating are open: host one.');
    } catch (error) { netStatus(error.message, 'bad'); }
    finally { button.disabled = false; }
  });
  netGameUi();
  // the match mode being set up: the picked one; online, Bomb asks Bomb's questions (other online games keep the lobby's own)
  function modeOf() { return flow.mode === 'net' && netMode() === 'bomb' ? 'bomb' : flow.mode; }
  function modesUi() {
    const m = modeOf(), P = modePrefs;
    const maps = mapsFor(m);
    $('md-map').replaceChildren(...maps.map((id) => { const o = document.createElement('option'); o.value = id; o.textContent = MAP_NAMES[id]; return o; }));
    $('md-map').value = maps.includes(P.map[m]) ? P.map[m] : maps[0];
    $('md-diff').value = P.difficulty; $('md-rank').value = P.ranked ? 'on' : 'off'; $('md-size').value = String(P.teamSize); $('md-ab').value = P.abilities[m] ? 'on' : 'off';
    $('md-len').value = String(P.minutes); $('md-head').value = P.headshot;
    $('md-len').closest('label').hidden = m === 'bomb';
    $('md-rank').closest('label').hidden = flow.mode === 'net';   // (online: the lobby's Ranked switch)
    $('md-prep').value = String(P.prepTime || 30); $('md-prep').closest('label').hidden = m !== 'bomb';
    $('md-note').textContent = m === 'tdm' ? 'First team to 40 kills, or the most kills when the time runs out. Respawn after 3 s. Tab: scoreboard.'
      : m === 'ctf' ? 'Take the enemy flag (walk over it) to your own stand while your flag is home. First to 3 captures; a tie after the time goes to the next capture. Tab: scoreboard.'
        : 'First to 4 rounds; sides swap after round 3. One life a round: ' + (P.prepTime || 30) + ' s to prepare (defenders reinforce walls and barricade with Interact, and lay barbed wire with the grenade action; attackers drone), ' + utilityFor('bomb').actionSeconds + ' s to plant (hold Interact for 5 s on the site). The bomb goes off after 40 s unless defused (hold Interact for 6 s).';
    const ranked = flow.mode === 'net' ? $('net-ranked').checked : !!P.ranked;
    $('md-map').closest('.set-grid').classList.toggle('ranked-lock', ranked);   // (ranked: only match length and kills to win stay yours)
    if (ranked) $('md-note').textContent = 'Ranked: you set the match length; the rest is fixed (5v5, random map, abilities on, lethal headshots; bots matched to you: fewer bots on your team when you are strong, fewer enemies when you are struggling). You are ' + rankName() + ' · ' + profile.rating + ' Elo; bots are picked to match your skill and recent wins, and your Elo moves with wins and your K/D. Leaving early is a loss.';
  }
  function readModes() {
    const m = modeOf(), P = modePrefs;
    P.map[m] = $('md-map').value; P.difficulty = $('md-diff').value; P.ranked = $('md-rank').value === 'on'; P.teamSize = Number($('md-size').value);
    P.abilities[m] = $('md-ab').value === 'on'; P.minutes = Number($('md-len').value); P.prepTime = Number($('md-prep').value) || 30; P.headshot = $('md-head').value;
    saveModePrefs();
  }
  for (const id of ['md-map', 'md-diff', 'md-rank', 'md-size', 'md-ab', 'md-len', 'md-prep', 'md-head']) $(id).addEventListener('change', readModes);
  $('md-rank').addEventListener('change', modesUi);
  // Free for all in Team Deathmatch or Capture the Flag: no teams, so it is the Free for all game (online: Network battle with free for all on)
  $('md-ffa').addEventListener('change', () => { if ($('md-ffa').value !== 'on') return; $('md-ffa').value = 'off'; openGame('ffa'); });
  bEl('b-ffa').addEventListener('change', () => { if (bEl('b-ffa').value === 'on' && flow.mode === 'net' && netMode() !== 'battle') { $('net-mode').value = 'battle'; $('net-mode').dispatchEvent(new Event('change')); } });
  let opsData = null, abilityData = null;
  async function renderOps() {
    if (!opsData) {
      try { [opsData, abilityData] = await Promise.all([fetch('data/ops.json').then((r) => r.json()), fetch('data/abilities.json').then((r) => r.json())]); }
      catch (e) { $('ops-note').textContent = 'Could not load the operators (' + e.message + '). Press Ctrl+F5.'; return; }
    }
    const m = flow.mode, P = modePrefs, bomb = m === 'bomb';
    $('ops-search').value = '';
    $('ops-side').hidden = !bomb;
    for (const b of document.querySelectorAll('#ops-side .seg-btn')) b.setAttribute('aria-checked', String(b.dataset.side === P.side));
    const allowed = bomb ? (P.side === 'attack' ? opsData.attackers : opsData.defenders) : [...opsData.attackers, ...opsData.defenders];
    if (!allowed.some((o) => o.id === P.op[m])) P.op[m] = allowed[0].id;
    const card = (op) => {
      const g = data.guns.find((x) => x.id === op.gun), ab = abilityData[op.ability] || {};
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'op-card' + (P.op[m] === op.id ? ' on' : '');
      if (bomb && !allowed.includes(op)) b.classList.add('other-side');
      const nm = document.createElement('b'); nm.textContent = op.name;
      const gn = document.createElement('span'); gn.className = 'small'; gn.textContent = (g ? g.name : op.gun) + ' · ' + (catalogue.byId.get(op.sight) || { label: op.sight }).label;
      const an = document.createElement('span'); an.className = 'op-ab'; an.textContent = ab.name || '';
      b.append(nm, gn, an);
      // in Bomb, picking an operator also picks that side
      b.addEventListener('click', () => { if (bomb) P.side = opsData.defenders.includes(op) ? 'defend' : 'attack'; P.op[m] = op.id; saveModePrefs(); renderOps(); });
      return b;
    };
    const group = (title, list) => { const g = document.createElement('div'); g.className = 'ops-group'; const h = document.createElement('h3'); h.textContent = title; const row = document.createElement('div'); row.className = 'ops-row'; row.append(...list.map(card)); g.append(h, row); return g; };
    $('ops-grid').replaceChildren(group('Attackers', opsData.attackers), group('Defenders', opsData.defenders));
    $('ops-note').textContent = (bomb ? 'Bomb: pick any operator; a defender puts you on defence, an attacker on attack. You are ' + (P.side === 'attack' ? 'attacking' : 'defending') + '. ' : 'Pick any operator. ') + 'Bots take the other places with random operators (no repeats in a team).' + (P.abilities[m] ? ' Abilities on: ' + controls.bindingLabel('ability') + ' uses yours.' : '');
  }
  for (const b of document.querySelectorAll('#ops-side .seg-btn')) b.addEventListener('click', () => { modePrefs.side = b.dataset.side; saveModePrefs(); renderOps(); });
  $('ops-back').addEventListener('click', () => showHome());
  $('ops-go').addEventListener('click', () => startMode());
  function ensureModeGame() {
    if (!modeGame) {
      modeGame = new ModeGame({
        onRanked: applyRankedChange,
        onRankedTicket: rememberRankedTicket,
        onRankedReceipt: packet => {
          hostedReceipts.set(packet.result.id, packet);
          if (hostedReceipts.size > 20) hostedReceipts.delete(hostedReceipts.keys().next().value);
          net.hub?.rankedReceipt(packet);
        },
        renderer, settings: fair, godMode: () => !!dev?.god(), controls, guns: data.guns, sfx, adsVFov, baseDpc, now: clockNow, slotOf: (g) => slotIn(data.guns, g), hudRoot: $('app'), worldPost,
        onEnd: (sum) => { lock.exit(); logMatch(modeGame, sum); }, onPoints: (kind, head) => (kind === 'kill' ? profile.addKill(head) : profile.addPoints(WIN_POINTS)),
        skinOf: (g) => equippedSkin(slotIn(data.guns, g)),
        opticById: (id, g) => (g ? catalogue.byId.get(g.optics.includes(id) ? id : g.defaultOptic) : null),
      });
      modeGame.hud.again.addEventListener('click', () => { if (modeGame.netRole === 'host') startBattle(); else startMode(); });
      modeGame.hud.leave.addEventListener('click', () => { const host = modeGame.netRole === 'host'; leaveMode(); flow.inGame = false; showPage(host || net.role ? 'setup' : 'mode'); $('menu').hidden = false; });
    }
  }
  // mode: tdm, ctf or bomb; extra.net: a network match hosted here ({ peers, hostName }).
  let modeStarting = false;
  async function startMode(mode = flow.mode, extra = {}) {
    if (modeStarting) return false;
    modeStarting = true;
    loadingCover();
    controls.release();
    const m = mode, P = modePrefs;
    if (battle && battle.active) leaveBattle(!!extra.net);
    ensureModeGame();
    modeGame.hud.again.hidden = false;
    weapon.releaseTrigger(); setAds(false); player.releaseKeys();
    dev?.note('match-start', m);
    $('menu').classList.remove('over-home'); $('home').hidden = true;
    fairOn = !!(extra.net || extra.ranked || P.ranked);
    try {
      const ranked = extra.net ? !!extra.ranked : !!P.ranked;
      const sb = ranked && matchDifficulty(profile.rating, profile.rankedHistory);
      const fixed = ranked ? { ...RANKED_MODE, map: extra.net ? rankedBombMap : pickOne(mapsFor(m).filter((id) => id !== 'mist')), difficulty: sb.difficulty, minutes: P.minutes, noMist: true,   // (no Mist map or mist in ranked)
        ...(extra.net ? {} : { edge: sb.edge, rankedVs: sb.vs }) }
        : { map: P.map[m], difficulty: P.difficulty, teamSize: P.teamSize, abilities: !!P.abilities[m], minutes: P.minutes, prepTime: P.prepTime, headshot: P.headshot };
      await trackLoad(modeGame.start({ mode: m, ...fixed, op: P.op[m], side: P.side, botRanked: !!P.ranked && !extra.net, botRating: profile.rating, attach: attachMap(), seed: testMode ? P.seed : undefined, noMist: fixed.noMist ?? !!settings.battle.noMist, ...extra }), 'Loading the match');
    } catch (err) {
      console.error(err);
      flashNotice('Could not start the match (' + (err && err.message || err) + '). Press Ctrl+F5 to load the latest version.', 9000);
      return false;
    } finally { modeStarting = false; }
    if (modeGame.opts.botRanked) markRankedLive(modeGame.opts.rankedVs);
    $('hud').hidden = true;
    flow.inGame = true;
    $('pause-title').textContent = 'Match paused';
    if (!testMode) startLock(); else $('menu').hidden = true;
    holdCover(modeGame, modeGame.arena ? modeGame.arena.packReady : modeGame.packReady, !!(extra.net || modeGame.netRole));
    return true;
  }

  // Weapon select: sights (left), the gun turning slowly in 3D (middle), skins (right).
  const previewRig = new WeaponRig(renderer);
  previewRig.noHands = true;
  previewRig.applyLights();
  previewRig.scene.background = new THREE.Color(0x0d1b33);   // (Star Atlas navy, behind Home and the weapon select)
  // Studio lights for the preview (on top of the rig's own; the cheap matcap shading ignores them).
  const pvKey = new THREE.DirectionalLight(0xffffff, 2.4); pvKey.position.set(0.6, 1.2, 1.6);
  const pvRim = new THREE.DirectionalLight(0x9fc4ff, 1.4); pvRim.position.set(-1.2, 0.6, -1);
  previewRig.scene.add(pvKey, pvRim);
  const previewPivot = new THREE.Group();
  previewRig.scene.add(previewPivot);
  previewPivot.add(previewRig.root);
  // Home only: a floor and a back wall of grid lines behind the gun, for depth (they stay still while it turns)
  const homeGrid = new THREE.Group();
  // a room: floor, back wall and two side walls (no bright centre lines)
  for (const [x, y, z, rx, rz] of [[0, -0.26, -1, 0, 0], [0, 0.9, -2.2, Math.PI / 2, 0], [-0.95, 0.9, -1, 0, Math.PI / 2], [0.95, 0.9, -1, 0, Math.PI / 2]]) {
    const g = new THREE.GridHelper(6, 20, 0x3f72a8, 0x2f5585);   // (centre lines only a little brighter)
    g.material.transparent = true; g.material.opacity = 0.75; g.material.depthWrite = false;
    g.position.set(x, y, z); g.rotation.set(rx, 0, rz); homeGrid.add(g);
  }
  homeGrid.rotation.set(0.22, 0.6, 0);   // turned and tipped: the room's corners and floor read in perspective
  previewRig.scene.add(homeGrid);
  previewRig.scene.fog = new THREE.Fog(0x0d1b33, 1.6, 6);   // (the grid fades into the navy)
  const previewCam = new THREE.PerspectiveCamera(28, 16 / 9, 0.05, 20);
  previewCam.position.set(0, 0.04, 1.25);
  function refreshArmory() {
    const g = state.gun;
    $('arm-name').textContent = g.name;
    $('arm-info').textContent = g.rpm + ' rpm · ' + g.magSize + ' rounds · ' + state.optic.label + (skinName(state.gunIndex) ? ' · ' + skinName(state.gunIndex) : '');
    previewRig.setGun(g, state.gunIndex, state.optic);
    framePreview();
    renderArmStats(g);
    packs.renderArmorySkins($('arm-skins'), state.gunIndex);
    renderAttach();
    $('arm-skins-note').textContent = 'Skins you own that fit the ' + g.name + '. Get more from packs (Skins & packs).';
    $('arm-deploy').textContent = flow.armoryFrom === 'lobby' ? 'Ready' : flow.armoryFrom === 'pause' ? 'Back to the game' : flow.mode === 'range' ? 'Deploy to the range' : flow.mode === 'net' ? (net.role === 'client' ? 'Ready' : 'Open the lobby') : 'Deploy to battle';
  }
  // Weapon select: fire rate, magazine and damage as bars against the strongest gun of each.
  function renderArmStats(g) {
    const rows = [['Fire rate', (x) => x.rpm, ' rpm'], ['Magazine', (x) => x.magSize, ' rounds'], ['Damage', (x) => gunDamage(x), ' a hit']];
    $('arm-stats').replaceChildren(...rows.flatMap(([label, val, unit]) => {
      const top = Math.max(...data.guns.map(val)), v = val(g);
      const dd = document.createElement('dd'), bar = document.createElement('i'), num = document.createElement('span');
      bar.style.setProperty('--k', String(Math.max(0.04, v / top))); num.textContent = Math.round(v) + unit;
      dd.append(bar, num);
      return [Object.assign(document.createElement('dt'), { textContent: label }), dd];
    }));
  }
  // Weapon select tabs on the right: Sight, Attachments, Skins (one at a time).
  for (const t of document.querySelectorAll('[data-arm-tab]')) t.addEventListener('click', () => {
    for (const x of document.querySelectorAll('[data-arm-tab]')) x.setAttribute('aria-selected', String(x === t));
    for (const panel of document.querySelectorAll('[data-arm-panel]')) panel.hidden = panel.dataset.armPanel !== t.dataset.armTab;
  });
  // Centre the preview model on the turning pivot (measured unrotated) and frame it.
  function framePreview() {
    previewRig.root.position.set(0, 0, 0);
    previewRig.root.quaternion.identity();
    previewPivot.rotation.set(0, 0, 0);
    previewPivot.updateMatrixWorld(true);
    // Visible parts only (the hidden muzzle flash would pull the centre forward).
    const box = new THREE.Box3();
    previewRig.current.traverseVisible((o) => { if (o.isMesh) box.union(new THREE.Box3().setFromObject(o)); });
    const c = box.getCenter(new THREE.Vector3());
    previewRig.root.position.copy(c).negate();
    const size = box.getSize(new THREE.Vector3());
    previewCam.position.set(0, 0.02, Math.max(0.7, Math.max(size.z, size.y * 2.2) * 2.5));
    previewCam.lookAt(0, 0, 0);
  }
  // A showcase picture of a skin on a gun (pack reveal).
  const SHOT_W = 768, SHOT_H = 432;
  // o (tests, showcase): { zoom (closer), yaw (turn), w (picture width) }.
  function skinShot(id, o = {}) {
    const def = skinById(id);
    if (!def) return '';
    const slot = skinFits(id, state.gunIndex) ? state.gunIndex : (def.guns ? def.guns[0] : state.gunIndex);
    const gun = data.guns[slot];
    skinOverride = { slot, id };
    try {
      previewRig.setGun(gun, slot, catalogue.byId.get(savedOptic(gun)));
      framePreview();
      if (o.zoom) previewCam.position.multiplyScalar(1 / o.zoom);
      previewPivot.rotation.set(0.14, -Math.PI / 2 + 0.38 + (o.yaw || 0), 0);
      previewRig.animateSkins(0, 0);
      // Draw on the game canvas and copy it straight away (as the sight gallery does): same
      // colours and tone mapping as the game. The next frame redraws the screen as usual.
      const r = renderer;
      r.setRenderTarget(null); r.setScissorTest(false); r.setViewport(0, 0, renderW, renderH); r.autoClear = true;
      const a = previewCam.aspect;
      previewCam.aspect = renderW / renderH; previewCam.updateProjectionMatrix();
      r.render(previewRig.scene, previewCam);
      r.autoClear = false;
      previewCam.aspect = a; previewCam.updateProjectionMatrix();
      // Crop the middle 16:9 of the frame where the gun is.
      const cw = Math.min(renderW, renderH * 16 / 9) * 0.6, ch = cw * 9 / 16;
      const ow = o.w || SHOT_W, oh = Math.round(ow * 9 / 16);
      const out = document.createElement('canvas'); out.width = ow; out.height = oh;
      out.getContext('2d').drawImage(r.domElement, (renderW - cw) / 2, (renderH - ch) / 2, cw, ch, 0, 0, ow, oh);
      return out.toDataURL();
    } catch (e) { console.error(e); return ''; }
    finally {
      skinOverride = null;
      if (!$('armory').hidden) refreshArmory();
    }
  }
  function openArmory(from) {
    controls.release();
    flow.armoryFrom = from;
    $('menu').hidden = true;
    $('armory').hidden = false;
    $('hud').hidden = true;
    if (battle && battle.hud) battle.hud.root.hidden = true;
    refreshArmory();
  }
  function closeArmory() {
    if ($('armory').hidden) return;
    $('armory').hidden = true;
    const inBattle = !!(battle && battle.active);
    $('hud').hidden = inBattle;
    if (battle && battle.hud) battle.hud.root.hidden = !inBattle;
  }
  $('arm-prev').addEventListener('click', () => selectGun((state.gunIndex + data.guns.length - 1) % data.guns.length));
  $('arm-next').addEventListener('click', () => selectGun((state.gunIndex + 1) % data.guns.length));
  $('arm-back').addEventListener('click', () => { closeArmory(); if (flow.armoryFrom === 'pause') { $('menu').hidden = false; showPage('pause'); } else showHome(); });
  $('arm-deploy').addEventListener('click', deploy);
  function deploy() {
    if (flow.armoryFrom === 'lobby') { closeArmory(); showHome(); return; }   // (the host starts; Play then joins)
    const fromPause = flow.armoryFrom === 'pause';
    closeArmory();
    if (fromPause) {
      // Changed weapon mid-game: in battle you respawn with it right away.
      if (battle && battle.active) battle.changeGun(state.gun);
      startLock();
      return;
    }
    if (flow.mode === 'range') {
      flow.inGame = true;
      $('pause-title').textContent = 'Paused';
      startLock();
    } else if (flow.mode === 'net' && net.role === 'client' && cur()?.active) {
      flow.inGame = true; if (cur().hud) cur().hud.root.hidden = false; startLock();
    } else if (flow.mode === 'net' && net.role === 'client') {
      flow.inGame = false;
      showPage('pause'); $('menu').hidden = false;
      $('pause-title').textContent = net.link ? 'Waiting for the host to open the lobby...' : 'Connect to a host first (Settings).';
      $('start-btn').disabled = true;
      $('start-btn').textContent = 'Waiting for the host';
      if (net.link) net.link.send({ k: 'hello', gun: state.gunIndex, at: state.gun.attach || null, skin: equippedSkin(state.gunIndex) });
    } else {
      startBattle();
      if (!(battle && battle.active)) { $('menu').hidden = false; showPage('setup'); }
    }
  }
  // Minimal: menus show a still picture of the gun, drawn again only when the gun or screen changes.
  let previewStill = '';
  function renderPreview(t) {
    const r = renderer;
    if (settings.minimal) {
      const key = [previewRig.current?.uuid, state.gunIndex, state.optic?.id, skinName(state.gunIndex), renderW, renderH, $('home').hidden, $('armory').hidden].join('|');
      if (key === previewStill) return;
      previewStill = key;
    } else previewStill = '';
    r.setRenderTarget(null); r.setScissorTest(false); r.setViewport(0, 0, renderW, renderH); r.autoClear = true;
    const a = renderW / renderH;
    if (previewCam.aspect !== a) { previewCam.aspect = a; previewCam.updateProjectionMatrix(); }
    const onHome = !$('home').hidden;   // (Home: angled to match the grid room)
    const flat = (onHome && homeFlat()) || settings.minimal;
    if (flat) previewPivot.rotation.set(0, -Math.PI / 2, 0);   // (flat side view, still)
    else previewPivot.rotation.set(onHome ? 0.22 : 0.12, -Math.PI / 2 + (onHome ? 0.35 + Math.PI : 0) + Math.sin(t * 0.45) * (onHome ? 0.3 : 0.55), 0);   // right side towards you, turning slowly
    homeGrid.visible = onHome && !flat;
    if (homeGrid.visible && settings.graphics === 'max') previewPivot.rotation.y = t * 0.6;   // (Max: the gun spins all the way round)
    const dt = Math.min(0.1, Math.max(0, t - (renderPreview.last ?? t))); renderPreview.last = t;
    if (previewRig.inspectT >= 0) { previewRig.inspectT += dt / (previewRig.current?.userData.inspectFx?.seconds ?? 3.2); if (previewRig.inspectT >= 1) previewRig.inspectT = -1; }   // (Home: click the skin)
    previewRig.animateSkins(t, 1);
    r.render(previewRig.scene, previewCam);
    r.autoClear = false;
  }
  const controlsTab = mountControls($('controls-root'), controls, padPanel(pad), buildKeysPanel(settings, () => saveSettings(settings)));
  // First launch walks through the steps in order: controls, graphics, settings, then a mode and a weapon.
  // First launch: after the title, two questions (mouse or trackpad, then graphics), then Home. (Tests skip the title and the graphics question unless ?wizard.)
  let firstRun = !controls.selected;
  function firstLaunch() {
    firstRun = false;
    mountFirstLaunch(controls, (g) => {
      if (!g) return;
      settings.graphics = g; saveSettings(settings); applyGraphics(); rig.setGun(state.gun, state.gunIndex, state.optic);
      showHome();
    }, !testMode || params.has('wizard'));
  }
  if (testMode && !params.has('title')) firstLaunch();
  // The setup page shows either a mode's match options or every setting, never both.
  function selectSetupTab(i) { $('match-settings').hidden = i !== 0; $('all-settings').hidden = i !== 1; }
  $('go-graphics').addEventListener('click', () => graphicsUI.open());
  $('menu-x').addEventListener('click', () => (flow.inGame ? showPage('pause') : showHome()));   // close: Home (in a match: the pause menu)
  for (const b of $('menu').querySelectorAll('.steps button')) b.addEventListener('click', () => {
    const n = Number(b.dataset.step);
    if (n === 1) showPage('controls');
    else if (n === 2) graphicsUI.open();
    else if (n === 3) $('go-settings').click();
    else if (n === 4) showPage('shop');
    else if (n === 5) showPage('mode');
    else if (flow.page !== 'ops') { if (flow.page !== 'setup' || flow.settingsOnly) chooseMode(flow.mode || 'range'); $('setup-next').click(); }
  });
  $('go-settings').addEventListener('click', () => { flow.settingsOnly = true; flow.setupFromPause = flow.inGame; showPage('setup'); selectSetupTab(1); });
  $('go-play').addEventListener('click', () => showPage(flow.inGame ? 'pause' : 'mode'));
  const opSearch = $('ops-search');
  opSearch.addEventListener('input', () => { for (const card of $('ops-grid').querySelectorAll('.op-card')) card.hidden = !card.textContent.toLowerCase().includes(opSearch.value.toLowerCase()); });
  const weaponSearch = $('weapon-search');
  weaponSearch.addEventListener('input', () => { for (const card of slotButtons) card.hidden = !card.textContent.toLowerCase().includes(weaponSearch.value.toLowerCase()); });
  showPage('mode');
  // The start menu: the game's title over a slideshow of the Legendaries; Play (or Enter) opens the menu.
  const TITLE_ART = [['storm-kiln', 'Storm Kiln'], ['forgeheart', 'Forgeheart'], ['midnight-orrery', 'Midnight Orrery'], ['jade-coil', 'Jade Coil'], ['velvet-ante', 'Velvet Ante'], ['opal-overture', 'Opal Overture']];
  let titleTimer = 0, titleI = 0;
  function titleSlide() {
    const imgs = $('title').querySelectorAll('.t-art'), [file, name] = TITLE_ART[titleI++ % TITLE_ART.length], img = imgs[titleI % 2];
    img.onload = () => { for (const x of imgs) x.classList.toggle('on', x === img); $('t-feature').textContent = name; };
    img.src = 'data/title/' + file + '.webp';
  }
  function showTitle() {
    $('t-points').textContent = profile.points; $('t-rating').textContent = profile.rating; $('t-skins').textContent = profile.ownedCount;
    $('title').hidden = false; titleSlide(); clearInterval(titleTimer); if (!settings.minimal) titleTimer = setInterval(titleSlide, 6000);   // (Minimal: a still title)
    $('title').querySelector('.t-play').focus();
  }
  function hideTitle(go) {
    $('title').hidden = true; clearInterval(titleTimer);
    if (cloud?.mustSignIn?.()) { $('go-signin').click(); toast('Sign in, create an account, or play as a guest.'); return; }   // (new players: an account first)
    if (firstRun && go !== 'go-signin') { firstLaunch(); return; }   // (Sign in first: the setup comes with Play)
    if (go === 'go-play' && flow.page !== 'quick') showHome();
    else if (go && flow.page !== 'quick') $(go).click();
  }
  for (const b of $('title').querySelectorAll('[data-go]')) b.addEventListener('click', () => hideTitle(b.dataset.go));
  addEventListener('keydown', (e) => { if (!$('title').hidden && e.key === 'Enter' && !(e.target.closest?.('#title button') && e.target.dataset.go !== 'go-play')) { e.preventDefault(); hideTitle('go-play'); } });
  $('pause-quit').addEventListener('click', () => { if (!testMode) showTitle(); });
  if ((!testMode || params.has('title')) && !flow.wizard) showTitle();      // (the first launch goes straight to its setup)

  /* ---------- frame loop ---------- */
  // In ?test mode the clock is driven by the test script (window.__range.step), so firing and
  // recoil can be checked deterministically without real time or pointer lock.
  let manualClock = false, manualT = 0;
  // Game time. It equals real time unless dev mode slows or pauses the range (timeScale), which only ever applies on the range.
  function clockNow() {
    const real = manualClock ? manualT : performance.now() / 1000;
    if (!lastReal) { virt = real; lastReal = real; }
    virt += (real - lastReal) * timeScale; lastReal = real;
    return virt;
  }

  const info = {
    look, dpc: 0, ads: false, raw: false, fovH: 0, fovV: 0, recoilYaw: 0, recoilPitch: 0,
    shotIndex: 0, seed: '-', optic: '-', zoom: 1, sensKey: '-', adsFov: 0, adsCm360: 0, lens: '-', renderW: 0, renderH: 0, calls: 0, tris: 0,
  };
  let prevT = clockNow();

  function update(t) {
    if (menuInspect && rig.inspectT < 0) endMenuInspect();   // the inspect ended: back to the Skins page
    // a skin challenge was finished: show its reveal once you are out of play (not in a match, mouse free, nothing else open)
    if (earnedQueue.length && packsUi && !lock.locked && !cur()?.active && packsUi.modal.hidden && $('title').hidden) { const c = earnedQueue.shift(); packsUi.earned(c.skin, c.text); }
    if (cur() && cur().active) { prevT = t; cur().update(t); return; }
    const dt = Math.min(0.1, Math.max(0, t - prevT));
    prevT = t;
    const ammoBefore = weapon.ammo;
    const ev = weapon.update(t, fireShot);
    if (weapon.ammo === 0 && ammoBefore > 0) finishMagazine();
    if (ev === 'reloaded') { sfx.reload(); newMagazine(); }
    // Auto reload: an empty magazine reloads by itself.
    if (settings.autoReload && weapon.ammo === 0 && !weapon.reloading && weapon.startReload(t)) sfx.reload();

    // View = aim + recoil offset (view punch), so the crosshair visibly climbs.
    recoil.offsetAt(t, offset);
    if (recoil.settleStop(t, look)) offset[0] = offset[1] = 0;   // pulled below the spray's start: no drag down
    // Recoil settle: the offset returns to the aim at the gun's recovery rate. With no rate
    // (degPerSecond 0) the recoil that is left becomes part of the aim instead.
    const gr = state.gun.recovery;
    if (gr.degPerSecond === 0 && (offset[0] !== 0 || offset[1] !== 0) &&
        t - recoil.lastShot > Math.max(state.gun.resetSeconds, recoil.easeDur)) {
      look.setAngles(look.yaw + offset[0], look.pitch + offset[1]);
      recoil.clearOffset();
      offset[0] = offset[1] = 0;
    }
    const pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, look.pitch + offset[1]));
    camera.rotation.y = -(look.yaw + offset[0]) * DEG;   // three.js: positive Y rotation turns left
    camera.rotation.x = pitch * DEG;
    // Movement: WASD in a small box behind the firing line, Space crouches.
    player.update(dt, look.yaw, state.ads);
    camera.position.set(player.ex, player.ey, player.ez);
    camera.rotation.z = -player.roll * DEG;   // lean tilt (positive roll = leaning right)
    sfx.observeSteps([{id:0,x:player.x,y:0,z:player.z,crouch:+player.crouched,alive:true,team:'range'}], camera, null, t, null, 0);
    aimAssist(dt, t);
    dots.update(t);

    // ADS blend: linear progress adsP, eased out in both directions into adsE.
    const target = state.ads ? 1 : 0;
    if (state.adsP !== target) {
      const step = dt / adsTime();
      state.adsP = target ? Math.min(1, state.adsP + step) : Math.max(0, state.adsP - step);
      state.adsE = adsEase(state.adsP, state.ads);
      updateFov();
    }
    // Weapon raise and springs; hip-fire keeps the crosshair, aiming uses the sight.
    const aimed = state.adsE >= 0.5;
    // Crosshair fades out over the first part of the raise instead of switching off.
    const xo = 1 - smooth(0, 0.45, state.adsE);
    // The crosshair opens up with the hip-fire spread (so you can see the cone).
    const cone = settings.hipSpread && controls.profile !== 'trackpad' ? spread.cone(t, state.gun, player.speed > 0.5, player.crouched, state.adsE) : 0;
    const gapPx = Math.round(cone * (window.innerHeight / state.fovV) * 0.6);
    if (gapPx !== xhGap) { xhGap = gapPx; drawCrosshair(crosshairEl, { ...settings.crosshair, gap: settings.crosshair.gap + gapPx }); }
    if (xo !== crossOpacity) { crossOpacity = xo; crosshairEl.style.opacity = xo.toFixed(3); }
    // Gentle walking bob on the weapon (none when still or fully aimed).
    walkPhase += dt * 9 * Math.min(1, player.speed / 3);
    rig.bobY = Math.sin(walkPhase) * 0.004 * Math.min(1, player.speed / 3) * (1 - 0.8 * state.adsE);
    rig.animations = settings.animations;
    rig.reloadP = weapon.reloading ? weapon.reloadProgress : -1;
    rig.reloadEmpty = !!weapon.reloadEmpty;
    rig.sprinting = player.sprinting;
    rig.update(dt, state.adsE, t);
    rig.root.visible = settings.showViewmodel || state.adsE > 0;
    if (crosshairEl.hidden !== (xo === 0)) crosshairEl.hidden = xo === 0;
    frameT = t;
    hud.setAmmo(weapon.ammo, state.gun.magSize, weapon.reloading);
    hud.setStats(state.shots, state.hits, state.headshots, dots.visible || range.paper.visible ? state.score : -1);
    reloadBar(weapon.reloading ? weapon.reloadProgress : -1);
  }

  // ADS ease time: gun.adsSeconds scaled into the model's 120-180 ms range, shortened by the
  // sight's adsSpeedBonus. (0.35 s guns: 158 ms magnified, 150 ms 1x, 143 ms iron.)
  function adsTime() {
    const [lo, hi] = data.sens.model.adsEaseSeconds;
    return Math.min(hi, Math.max(lo, state.gun.adsSeconds * 0.45 / (1 + state.optic.adsSpeedBonus)));
  }
  const crosshairEl = $('crosshair');
  let crossOpacity = 1;
  let xhGap = -1;
  let walkPhase = 0;

  const reloadEl = $('reload-bar'), reloadFill = reloadEl.firstElementChild;
  let reloadShown = -2;
  function reloadBar(p) {
    const q = p < 0 ? -1 : Math.round(p * 50) / 50;
    if (q === reloadShown) return;
    reloadShown = q;
    reloadEl.hidden = q < 0;
    if (q >= 0) reloadFill.style.width = (q * 100) + '%';
  }

  // Ring of CPU frame costs (update + render submit), read by the frame-time test.
  const cpuMs = new Float32Array(600);
  let cpuIdx = 0, prevFrameMs = 0;

  /* ---------- aim assist (Settings, 0 = off) ---------- */
  // Near a target (the dummy's head or chest, or a red dot), the aim is pulled gently towards
  // it and the mouse slows down a little. Both fade out with distance from the target and
  // scale with the slider; at 0 nothing happens. Frame-rate independent.
  let assistSlow = 1;
  const ASSIST_RADIUS = 2.5;   // degrees from the target where assist starts at 100%
  function aimAssist(dt, t) {
    assistSlow = 1;
    const s = controls.e.mc_assist_allowed(+(flow.mode === 'range'), +(flow.mode === 'net')) ? settings.aimAssist : 0;
    if (!(s > 0) || !lock.locked && !testMode) return;
    const R = ASSIST_RADIUS * (0.4 + 0.6 * s);
    const vy = look.yaw + offset[0], vp = look.pitch + offset[1];
    const ez = player.ez + range.distance;
    let best = null, bd = R;
    const consider = (x, y) => {
      const dx = x - player.ex, dy = y - player.ey;
      const ty = Math.atan2(dx, ez) / DEG, tp = Math.atan2(dy, Math.hypot(dx, ez)) / DEG;
      let ey = ty - vy; ey -= 360 * Math.round(ey / 360);
      const ep = tp - vp, d = Math.hypot(ey, ep);
      if (d < bd) { bd = d; best = [ey, ep]; }
    };
    if (dots.visible) for (let i = 0; i < dots.count; i++) consider(dots.xAt(i, t), dots.y[i]);
    else { consider(0, 1.6); consider(0, 1.15); }
    if (!best) return;
    const near = 1 - bd / R;                         // 1 on the target, 0 at the edge
    const pull = 1 - Math.exp(-dt * 2.5 * s * near); // slight: even at 100% only a nudge
    look.setAngles(look.yaw + best[0] * pull, look.pitch + best[1] * pull);
    assistSlow = 1 - 0.25 * s * near;
  }

  /* ---------- rendering: world + weapon, lens pass only while aiming ---------- */
  let lastShotT = -1, frameT = 0;
  const lensOff = { x: 0, y: 0, scale: 1 };
  const lensP = { cx: 0, cy: 0, hw: 0, hh: 0, corner: 0, round: true, mag: false, strength: 0, glareX: 0, glareY: 0,
    gunHalfW: 0, flash: 0, tint: [1, 1, 1], ret: null, retHalf: 1, retOn: 0, retX: 0, retY: 0, quality: 3 };
  const smooth = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
  // Lens quality: setting, or auto (starts at 3 and steps down when frames are slow).
  let autoLevel = 3, qAcc = 0, qN = 0, qT0 = 0;
  // Low graphics: always the cheapest lens path (darkening and reticle only).
  function lensQuality() { return gfx() === 'low' ? 0 : settings.lensQuality === 'auto' ? autoLevel : Number(settings.lensQuality); }
  // Auto quality drop: average frame time over 20 ms for 2 s while aiming -> one level down.
  // Also steps down when aiming is clearly slower than hip-fire on this machine: the average
  // aimed frame is over 25% longer than the recent hip-fire average and misses ~58 fps.
  let hipMs = 0;
  let noLensDebug = false;   // test hook: aim without the lens pass, to measure its cost
  function watchQuality(nowMs, frameMs) {
    if (state.adsP <= 0 && frameMs > 0 && frameMs < 200) hipMs = hipMs ? hipMs + (frameMs - hipMs) * 0.05 : frameMs;
    if (settings.lensQuality !== 'auto' || state.adsP <= 0 || autoLevel === 0) { qAcc = qN = 0; qT0 = nowMs; return; }
    if (qN === 0) qT0 = nowMs;   // start a new 2 s window
    qAcc += frameMs; qN++;
    if (nowMs - qT0 >= 2000) {
      const avg = qN ? qAcc / qN : 0;
      if (avg > 20 || (hipMs > 0 && avg > hipMs * 1.25 && avg > 1000 / 58)) autoLevel--;
      qAcc = qN = 0; qT0 = nowMs;
    }
  }
  let rangeShadowSig = '', rangeShadowAge = 0;
  function renderFrame() {
    if (!$('armory').hidden || !$('home').hidden) { renderPreview(clockNow()); return; }
    if (cur() && cur().active) { if (!coverHolds) cur().render(); return; }   // (held loading screen: the GPU is busy with the pack's uploads)
    renderer.info.reset();
    // The range's shadow casters stand still: redraw the shadow maps only when one moves or
    // changes (target, distance, graphics), and twice a second as a backstop. Same picture.
    const ss = range.wallGroup.position.z + '|' + range.dummy.visible + '|' + range.paper.visible + '|' + gfx() + '|' + !!range.key.shadow.map + '|' + !!range.spot.shadow.map;
    renderer.shadowMap.autoUpdate = false;
    if (ss !== rangeShadowSig || ++rangeShadowAge >= 30) { rangeShadowSig = ss; rangeShadowAge = 0; renderer.shadowMap.needsUpdate = true; }
    if (state.adsP <= 0 || noLensDebug) { post.render(scene, camera, rig.scene, rig.camera, null); return; }
    const o = state.optic, hs = o.housing, H = renderH;
    rig.lensOffset(lensOff);
    const k = lensOff.scale;
    lensP.cx = renderW / 2 + lensOff.x;
    lensP.cy = renderH / 2 + lensOff.y;
    lensP.hw = hs.w / 2 * H * k;
    lensP.hh = hs.h / 2 * H * k;
    lensP.corner = (hs.radius || 0) * H * k;
    lensP.round = hs.shape === 'round';
    lensP.mag = o.zoom > 1;
    lensP.strength = smooth(0.15, 1, state.adsE);   // lens look fades in with the raise
    lensP.glareX = Math.sin(look.yaw * DEG * 2) * 0.08 * H;
    lensP.glareY = Math.sin(look.pitch * DEG * 3) * 0.08 * H;
    lensP.gunHalfW = lensP.hw * 0.75;
    lensP.flash = Math.max(0, 1 - (frameT - lastShotT) / 0.06);
    lensP.tint = lensP.mag ? [0.93, 1.0, 0.96] : [1, 1, 1];
    lensP.ret = reticleTextures(o, RETICLE_COLORS[settings.reticleColor], H);
    // Reticle is drawn at its full aimed size from the first frame, so the aim point is clearly
    // marked through the whole raise.
    lensP.retHalf = lensP.ret.half * (H / 1080);
    // Reticle: at full strength from the first frame of aiming, at the exact screen centre,
    // whatever the gun model is doing. Until the sight's glass arrives it is not masked by it.
    lensP.retOn = state.ads ? 1 : smooth(0.5, 1, state.adsE);
    lensP.retX = renderW / 2; lensP.retY = renderH / 2;
    lensP.quality = lensQuality();
    post.render(scene, camera, rig.scene, rig.camera, lensP);
  }

  function frame(nowMs) {
    requestAnimationFrame(frame);
    if (timeScale !== 1 && cur()?.active) timeScale = 1;   // slow-mo and pause are range-only
    const g = cur();
    if (g && (dbg.hitboxes.visible || dbg.fb)) {   // hit-shape outlines on bots and other players (off in ranked and online matches)
      const list = g === battle ? g.fighters : g.fig ? [...g.fig.values()] : [];
      dbg.fb = dbg.hitboxes.visible && !fairOn;
      syncFighterBoxes(list, dbg.fb, g === battle ? g.humans[0]?.f : g.fig?.get(g.me?.id));
    }
    pad.poll(Math.min(0.05, (nowMs - (padT || nowMs)) / 1000), padHooks); padT = nowMs; touch.frame();
    const c0 = performance.now();
    if (!manualClock) update(clockNow());
    const updMs = performance.now() - c0;
    perf.beginGpu();
    renderFrame();
    perf.endGpu();
    if (prevFrameMs) { watchQuality(nowMs, nowMs - prevFrameMs); watchResolution(nowMs - prevFrameMs); }
    cpuMs[cpuIdx++ % cpuMs.length] = performance.now() - c0;
    if (prevFrameMs) { dev?.frame(nowMs - prevFrameMs, performance.now() - c0, updMs); debug.recordFrame(nowMs - prevFrameMs); perf.record(nowMs - prevFrameMs, performance.now() - c0, updMs, nowMs); }
    prevFrameMs = nowMs;
    if (perf.visible) {
      perfInfo.w = renderW; perfInfo.h = renderH; perfInfo.scale = settings.renderScale || dynScale;
      perfInfo.calls = renderer.info.render.calls; perfInfo.tris = renderer.info.render.triangles;
      perfInfo.target = fpsGoal(); perfInfo.hz = refreshHz;
      perf.update(nowMs, perfInfo);
    }
    if (debug.visible) {
      info.dpc = currentDpc(); info.ads = state.ads; info.raw = lock.raw;
      info.fovH = state.fovH; info.fovV = state.fovV;
      info.recoilYaw = offset[0]; info.recoilPitch = offset[1];
      info.shotIndex = recoil.shotIndex; info.seed = state.seed;
      info.optic = state.optic.id; info.zoom = state.optic.zoom; info.sensKey = state.optic.sensKey;
      info.adsFov = state.adsFov;
      info.adsCm360 = settings.cm360 / (opticMultiplier(state.optic.sensKey) * state.gun.adsMultiplier);
      info.lens = state.adsP > 0 ? 'on, quality ' + lensQuality() + (settings.lensQuality === 'auto' ? ' (auto)' : '') : 'off (hip)';
      info.renderW = renderW; info.renderH = renderH;
      info.calls = renderer.info.render.calls; info.tris = renderer.info.render.triangles;
      debug.update(nowMs, info);
    }
  }
  requestAnimationFrame(frame);
  applyTarget();

  /* ---------- graphics screen and the Enhanced Graphics pack ---------- */
  function graphicsChanged() {
    applyGraphics();
    rig.rebuild();
    rig.setGun(state.gun, state.gunIndex, state.optic);
    hud.setGun(state.gun, state.gunIndex, state.optic.label, skinName(state.gunIndex));
    resize();
  }
  let hdLoaded = false;
  // Pack models into memory (only when High / Ultra is on), then rebuild what shows them.
  async function loadHD() {
    if (!HDPack.ready) return;
    await trackLoad(Promise.all([HDPack.loadGuns(), loadPackArt(), loadPackAnims(), loadSkinSheets()]), 'Loading the graphics pack');
    hdLoaded = true;
    graphicsChanged();
    if (cur() && cur().active) cur().refreshGraphics();
  }
  HDPack.onChange(() => { if (!HDPack.ready && hdLoaded) { hdLoaded = false; graphicsChanged(); if (cur() && cur().active) cur().refreshGraphics(); } });
  graphicsUI = new GraphicsUI($('app'), {
    settings,
    onClose: () => { if (flow.wizard) { flow.wizard = false; showPage('quick'); } else if (!flow.inGame) showHome(); },     // (the x: back to Home outside a match)
    commit: (key) => { settingsUI.commit(key); settingsUI.refresh(); },
    onPackReady: async () => { if (needsPack(settings.graphics)) await loadHD(); else graphicsChanged(); },
  });
  HDPack.init().then(() => { if (HDPack.ready && needsPack(settings.graphics)) loadHD(); else if (needsPack(settings.graphics)) graphicsChanged(); });
  // The Weapon Skins pack: guns rebuilt when it is installed or removed.
  let skinPackOn = false;
  SkinPack.onChange(() => { if (SkinPack.ready !== skinPackOn) { skinPackOn = SkinPack.ready; graphicsChanged(); if (cur() && cur().active) cur().refreshGraphics(); } });
  SkinPack.init();

  warmScene(renderer, scene);   // the range's materials, hidden ones too, compiled under the boot screen
  requestAnimationFrame(() => requestAnimationFrame(() => { $('boot-screen').style.display = 'none'; }));   // everything is built and painted: the black loading screen gives way to the menu
  // CrazyGames: an invite (on load, or accepted while playing) joins that game; Instant Multiplayer hosts one at once
  cgReady.then(() => {
    cg.loadingStop();
    const join = (code) => { if (net.role) $('net-reset').click(); $('h-code-in').value = code; homeNet(true); };
    cg.onJoin(join);
    if (cg.inviteCode) join(cg.inviteCode);
    else if (cg.instant) homeNet(false);
  });
  /* ---------- test hooks (only with ?test in the URL) ---------- */
  if (testMode) {
    window.__range = {
      ready: true,
      controls,
      audio: sfx,
      guns: data.guns,
      // Attachments (Milestone 8): set the current gun's code, read the effective gun.
      attach(code) { const b = baseOf(state.gun); try { localStorage.setItem('attach:' + b.id, sanitize(b, code)); } catch (e) { /* ignore */ } selectGun(state.gunIndex); return state.gun.attach || measuredCode(b); },
      gunNow: () => { const g = state.gun; return { id: g.id, attach: g.attach || null, base: !g.base, magSize: g.magSize, reloadSeconds: g.reloadSeconds, adsSeconds: g.adsSeconds, damage: g.damage, flash: g.flash ?? 1, suppressed: !!g.suppressed, last: g.sprayPath[g.sprayPath.length - 1] }; },
      openArmory: () => openArmory('setup'),
      reloadFrom(empty) { if (empty) weapon.ammo = 0; else weapon.ammo = Math.max(1, weapon.ammo - 5); return weapon.startReload(clockNow()); },
      packClip: () => { const u = rig.current && rig.current.userData; return { split: !!(u && u.support), hand: u && u.support ? u.support.position.toArray() : null, mag: u ? [...u.mag.position.toArray(), u.mag.rotation.x, u.mag.visible] : null, bolt: u ? u.bolt.position.z - u.boltZ : 0, clip: rig._reloadClip ? (rig._reloadClip.bolt ? 'empty' : 'tactical') : null }; },
      manual(on) { manualClock = on; manualT = performance.now() / 1000; prevT = manualT; },
      // Advance the manual clock in fixed frame steps, running the game update each step.
      step(seconds, fps = 60) {
        const dt = 1 / fps;
        const n = Math.round(seconds * fps);
        for (let i = 0; i < n; i++) { manualT += dt; update(manualT); }
      },
      selectGun, setDistance, clear: clearRange, setOptic, cycleOptic, toggleGallery,
      galleryCount: () => $('gallery-grid').children.length,
      sightRowCount: () => sightButtons.size,
      overlayVisible: () => state.adsP > 0,
      lensQuality, setAutoLevel(l) { autoLevel = l; }, renderFrame,
      setLensQuality(q) { settings.lensQuality = q; },
      toneMapping: () => renderer.toneMapping,
      _range: range,
      shadowCasters: () => (range.key.castShadow ? range.key.shadow.map ? 1 : 0 : 0),
      setGraphics(g) { settings.graphics = g; applyGraphics(); rig.setGun(state.gun, state.gunIndex, state.optic); },
      // The Enhanced Graphics pack (High / Ultra): install from the test server, load, rebuild.
      hdInstall: async () => { const ok = await HDPack.install(); if (ok) await loadHD(); return { ok, state: HDPack.state, error: HDPack.error, guns: hdLoaded }; },
      hdRemove: () => HDPack.remove(),
      skinInstall: async () => ({ ok: await SkinPack.install(), state: SkinPack.state, error: SkinPack.error }),
      skinRemove: () => SkinPack.remove(),
      audioPackState: () => ({ unlocked: !!sfx.ctx, clips: sfx.samplePack?.clipCount || 0 }),
      audioPackSync: () => { sfx.unlock(); return audioPack.sync(); },
      hdState: () => ({ state: HDPack.state, installed: HDPack.installed && HDPack.installed.version, ready: HDPack.ready, loaded: hdLoaded, effective: gfx() }),
      graphicsUI: () => graphicsUI, perfHud: () => perf, fpsGoal, refreshHz: () => refreshHz,
      rigHD: () => !!(rig.current && rig.current.userData.hd),
      worldPost: () => ({ on: worldPost.active, ...worldPost.o }),
      setPost(o) { Object.assign(settings, o); resize(); return { on: worldPost.active, ...worldPost.o }; },
      noPost(on) { testNoPost = on; resize(); },
      showAO(on) { worldPost.showAO = on; },
      setAnimations(on) { settings.animations = on; },
      profile: () => profile, packs: () => packs, settings,
      rigObj: () => rig,
      skinShot: (id, o) => skinShot(id, o),
      shotDebug: () => ({ renderW, renderH, cw: canvas.width, ch: canvas.height, cam: previewCam.position.toArray(), fov: previewCam.fov, aspect: previewCam.aspect, root: previewRig.root.position.toArray(), box: (() => { const b = new THREE.Box3().setFromObject(previewRig.current); return [b.min.toArray(), b.max.toArray()]; })() }),
      battleStart(o = {}, lobby = false) { Object.assign(settings.battle, o); startBattle(!lobby); return !!(battle && battle.active); },   // (online: lobby true opens the lobby, else straight into the match)
      battleLeave: () => leaveBattle(),
      slowOffer: (fps) => offerLower(fps),
      padAim: () => padAim(),
      renderer: () => renderer,
      modeStart: async (mode, o = {}) => { flow.mode = mode; Object.assign(modePrefs, o); return startMode(); },
      modePrefs: (o = {}) => Object.assign(modePrefs, o),
      netGame: (mode) => { netModeVal = mode; netGameUi(); return netMode(); },
      modeGame: () => modeGame,
      battleKey: (c, d) => !!(battle && battle.key(c, d)),
      battle: () => battle,
      battleState: () => battle && ({ active: battle.active, over: battle.over, score: { ...battle.teamScore },
        fighters: battle.fighters.map((f) => ({ name: f.name, team: f.team, x: f.x, z: f.z, yaw: f.yaw, health: f.health, alive: f.alive, kills: f.kills, deaths: f.deaths, crouch: f.crouch })),
        holes: battle.arena.holes.count, calls: renderer.info.render.calls }),
      inspectAt(p) { rig.inspectHold = p; if (p < 0) rig.inspectT = -1; },
      setUltraTex(n) { Range.ULTRA_TEX = n; setUltraTexSize(n); },
      rig: () => ({ drawT: rig.drawT, magY: rig.current.userData.mag.position.y, magVisible: rig.current.userData.mag.visible,
        flash: rig.current.userData.flash.visible, brass: rig.brass.filter((b) => b.visible).length, boltZ: rig.boltZ,
        skinKey: (() => { let k = ''; rig.current.traverse((o) => { k ||= o.material?.userData?.skinKey || ''; }); return k; })() }),
      setHipMs(ms) { hipMs = ms; },
      noLens(on) { noLensDebug = on; },
      move(keys) { Object.assign(player.keys, keys); },
      crouch(on) { player.crouched = on; },
      setSprint(on) { player.sprint = on; },
      lean: () => ({ ex: player.ex, ey: player.ey, ez: player.ez, roll: player.roll, lean: player.lean }),
      player: () => ({ x: player.x, z: player.z, eye: player.eye, crouched: player.crouched, speed: player.speed }),
      setSetting(k, v) { settings[k] = v; },
      setHip(on, scale) { settings.hipSpread = on; settings.hipRecoil = scale; recoil.hipScale = scale; spread.reset(); },
      spreadCone: () => spread.cone(manualT, state.gun, player.speed > 0.5, player.crouched, state.adsE),
      setAimSmooth(on) { settings.aimSmooth = on; recoil.aimSmooth = on; },
      qualityTick(nowMs, frameMs) { watchQuality(nowMs, frameMs); },
      setTarget(mode, o = {}) { settings.targetMode = mode; Object.assign(settings, o); applyTarget(); },
      dots: () => ({ count: dots.count, radius: dots.radius, x: Array.from({ length: dots.count }, (_, i) => dots.xAt(i, manualClock ? manualT : clockNow())), y: Array.from(dots.y.subarray(0, dots.count)) }),
      dotX: (i, t) => dots.xAt(i, t),
      shotPoints() { const o = []; for (let i = 0; i < shotPtsN; i++) o.push([shotPts[i * 2], shotPts[i * 2 + 1]]); return o; },
      clearShotPoints() { shotPtsN = 0; },
      dummyVisible: () => range.dummy.visible,
      paperVisible: () => range.paper.visible,
      setAim(yaw, pitch) { look.setAngles(yaw, pitch); },
      applyCounts(dx, dy) { const d = currentDpc(); return look.apply(dx, dy, d, d * settings.sensV / settings.sensH); },
      setAds,
      dpc: currentDpc,
      look: () => ({ yaw: look.yaw, pitch: look.pitch, unwrappedYaw: look.unwrappedYaw, countsX: look.countsX, discarded: look.discarded }),
      trigger(down) { if (down) weapon.pressTrigger(clockNow()); else weapon.releaseTrigger(true); },
      reload() { if (weapon.startReload(clockNow())) finishMagazine(); },
      holes() {
        const h = range.holes, out = [];
        const start = h.count < 300 ? 0 : h.next;
        for (let i = 0; i < h.count; i++) { const k = (start + i) % 300; out.push([h.data[k * 6], h.data[k * 6 + 1], h.data[k * 6 + 2]]); }
        return out;
      },
      state: () => ({ ammo: weapon.ammo, shots: state.shots, hits: state.hits, headshots: state.headshots, score: state.score, viewPitch: look.pitch + offset[1], viewYaw: look.yaw + offset[0], reloading: weapon.reloading, seed: state.seed, gun: state.gun.id,
        shotIndex: recoil.shotIndex, offset: [offset[0], offset[1]], distance: range.distance, fovH: state.fovH, fovV: state.fovV,
        optic: state.optic.id, zoom: state.optic.zoom, sensKey: state.optic.sensKey, adsP: state.adsP, adsE: state.adsE, adsFov: state.adsFov, fovV: state.fovV,
        adsTime: adsTime(), dpc: currentDpc(), placeholderSens: isPlaceholder(state.optic.sensKey) }),
      offsetAt(t) { return recoil.offsetAt(t, [0, 0]); },
      now: () => manualT,
      cpuFrameMs: () => Array.from(cpuMs.subarray(0, Math.min(cpuIdx, cpuMs.length))),
      lensParams: () => ({ retOn: lensP.retOn, retX: lensP.retX, retY: lensP.retY, w: renderW, h: renderH, strength: lensP.strength, camX: camera.position.x, camY: camera.position.y, camZ: camera.position.z }),
      renderInfo: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, w: renderW, h: renderH }),
    };
  }
}
