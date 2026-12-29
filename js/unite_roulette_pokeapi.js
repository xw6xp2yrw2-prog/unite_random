'use strict';

// 抽選対象は登録順に表示する。id は PokéAPI の画像取得に使う。
// role にはバトルスタイルの名前から「型」を省いて記録する。
// comment に「地雷」または「MUR」を指定すると、確定時に対応する MP3 を再生する。
const pokemonData = {
  'ピカチュウ': { id: 25, role: 'アタック' },
  'リザードン': { id: 6, role: 'バランス' },
  'カビゴン': { id: 143, role: 'ディフェンス' },
  'イワパレス': { id: 558, role: 'ディフェンス' },
  'ゲッコウガ': { id: 658, role: 'アタック', comment: '地雷' },
  'ルカリオ': { id: 448, role: 'バランス' },
  'フシギバナ': { id: 3, role: 'アタック' },
  'ファイアロー': { id: 663, role: 'スピード' },
  'ワタシラガ': { id: 830, role: 'サポート' },
  'バリヤード': { id: 122, role: 'サポート' },
  'ゼラオラ': { id: 807, role: 'スピード' },
  'エースバーン': { id: 815, role: 'アタック' },
  'ゲンガー': { id: 94, role: 'スピード' },
  'アローラキュウコン': { id: 10104, role: 'アタック', comment: '地雷' },
  'カイリキー': { id: 68, role: 'バランス' },
  'ウッウ': { id: 845, role: 'アタック' },
  'プクリン': { id: 40, role: 'サポート' },
  'ヤドラン': { id: 80, role: 'ディフェンス' },
  'アブソル': { id: 359, role: 'スピード' },
  'ガブリアス': { id: 445, role: 'バランス' },
  'サーナイト': { id: 282, role: 'アタック', comment: '地雷' },
  'ハピナス': { id: 242, role: 'サポート' },
  'カメックス': { id: 9, role: 'ディフェンス' },
  'マンムー': { id: 473, role: 'ディフェンス' },
  'ニンフィア': { id: 700, role: 'アタック' },
  'ヨクバリス': { id: 820, role: 'ディフェンス', comment: '地雷' },
  'ジュナイパー': { id: 724, role: 'アタック', comment: '地雷' },
  'アマージョ': { id: 763, role: 'バランス', comment: '地雷' },
  'カイリュー': { id: 149, role: 'バランス' },
  'オーロット': { id: 709, role: 'ディフェンス' },
  'ギルガルド': { id: 681, role: 'バランス' },
  'フーパ': { id: 720, role: 'サポート' },
  'ジュラルドン': { id: 884, role: 'アタック' },
  'マリルリ': { id: 184, role: 'バランス', comment: '地雷' },
  'エーフィ': { id: 196, role: 'アタック' },
  'マフォクシー': { id: 655, role: 'アタック', comment: '地雷' },
  'グレイシア': { id: 471, role: 'アタック' },
  'マッシブーン': { id: 794, role: 'バランス' },
  'バンギラス': { id: 248, role: 'バランス', comment: '地雷' },
  'ミュウ': { id: 151, role: 'アタック' },
  'ドードリオ': { id: 85, role: 'スピード' },
  'ハッサム': { id: 212, role: 'バランス' },
  'ピクシー': { id: 36, role: 'サポート' },
  'ゾロアーク': { id: 571, role: 'スピード' },
  'ヤミラミ': { id: 302, role: 'サポート', comment: '地雷' },
  'ウーラオス': { id: 892, role: 'バランス', comment: '地雷' },
  'ドラパルト': { id: 887, role: 'アタック', comment: '地雷' },
  'キュワワー': { id: 764, role: 'サポート', comment: '地雷' },
  'ザシアン': { id: 888, role: 'バランス', comment: '地雷' },
  'ヌメルゴン': { id: 706, role: 'ディフェンス', comment: '地雷' },
  'ラプラス': { id: 131, role: 'ディフェンス', comment: '地雷' },
  'シャンデラ': { id: 609, role: 'アタック', comment: '地雷' },
  'ブラッキー': { id: 197, role: 'ディフェンス' },
  'リーフィア': { id: 470, role: 'スピード' },
  'インテレオン': { id: 818, role: 'アタック' },
  'ミュウツーX': { id: 10043, role: 'バランス' },
  'ミュウツーY': { id: 10044, role: 'アタック' },
  'バシャーモ': { id: 257, role: 'バランス' },
  'ミミッキュ': { id: 778, role: 'バランス' },
  'マスカーニャ': { id: 908, role: 'スピード' },
  'メタグロス': { id: 376, role: 'バランス' },
  'ギャラドス': { id: 130, role: 'バランス' },
  'ミライドン': { id: 1008, role: 'アタック' },
  'タイレーツ': { id: 870, role: 'バランス', comment: '地雷' },
  'ソウブレイズ': { id: 937, role: 'バランス' },
  'ホウオウ': { id: 250, role: 'ディフェンス', comment: '地雷' },
  'グレンアルマ': { id: 936, role: 'アタック' },
  'ダークライ': { id: 491, role: 'スピード' },
  'コダック': { id: 54, role: 'サポート' },
  'デカヌチャン': { id: 959, role: 'バランス', comment: '地雷' },
  'ガラルギャロップ': { id: 10163, role: 'スピード' },
  'スイクン': { id: 245, role: 'バランス' },
  'アローラライチュウ': { id: 10100, role: 'アタック' },
  'マホイップ': { id: 869, role: 'サポート' },
  'ラティオス': { id: 381, role: 'アタック', comment: '地雷' },
  'ラティアス': { id: 380, role: 'サポート', comment: '地雷' },
  'パーモット': { id: 923, role: 'バランス' },
  'エンペルト': { id: 395, role: 'バランス', comment: 'MUR' },
  'メガルカリオ': { id: 10059, role: 'バランス' },
  'メガリザードンX': { id: 10034, role: 'バランス' },
  'ダダリン': { id: 781, role: 'バランス' },
  'シャワーズ': { id: 134, role: 'ディフェンス' },
  'メガギャラドス': { id: 10041, role: 'バランス' },
  'メガリザードンY': { id: 10035, role: 'バランス' },
  'ニャース': { id: 52, role: 'スピード' },
  'ネギガナイト': { id: 865, role: 'バランス' },
  'サンダー': { id: 145, role: 'アタック' },
  'ファイヤー': { id: 146, role: 'バランス' },
  'フリーザー': { id: 144, role: 'ディフェンス', comment: '地雷' },
  'バクフーン': { id: 157, role: 'アタック' },
  'オーダイル': { id: 160, role: 'バランス' },
  'メガニウム': { id: 154, role: 'サポート' },
  'ラウドボーン': { id: 911, role: 'アタック' },
  'ウェーニバル': { id: 914, role: 'バランス' },
  'イベルタル': { id: 717, role: 'アタック' },
  'パルキア': { id: 484, role: 'バランス' },
  'レシラム': { id: 643, role: 'アタック' },
  'ソルガレオ': { id: 791, role: 'バランス' },
  'モルペコ': { id: 877, role: 'スピード' },
  'ストリンダー': { id: 849, role: 'アタック' },
  'サンダース': { id: 135, role: 'スピード' },
  'ブースター': { id: 136, role: 'バランス' }
};
const pokemon = Object.keys(pokemonData);

const byId = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// ロールを指定していないときは「すべて」として全員を抽選対象にする。
const selectedRoles = new Set();
let candidates = pokemon;

function setupRoleFilter() {
  const roles = new Set(pokemon.map((name) => pokemonData[name].role));
  const options = byId('roleOptions');

  for (const role of ['', ...roles]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.value = role;
    button.textContent = role || 'すべて';
    button.setAttribute('aria-pressed', String(role === ''));
    button.addEventListener('click', () => toggleRole(role));
    options.append(button);
  }
}

function toggleRole(role) {
  if (byId('roleFilter').disabled) return;

  if (role === '') {
    if (selectedRoles.size === 0) return;
    selectedRoles.clear();
  } else if (selectedRoles.has(role)) {
    selectedRoles.delete(role);
  } else {
    selectedRoles.add(role);
  }

  const showAll = selectedRoles.size === 0;
  for (const button of byId('roleOptions').children) {
    const active = button.value === '' ? showAll : selectedRoles.has(button.value);
    button.setAttribute('aria-pressed', String(active));
  }

  candidates = showAll
    ? pokemon
    : pokemon.filter((name) => selectedRoles.has(pokemonData[name].role));
  renderRoster();

  // 前の結果は履歴に残し、表示と読み込み中の画像をリセットする。
  stopResultSound();
  resetArt();
  byId('display').classList.remove('picked');
  byId('name').textContent = '???';
  byId('status').textContent = '抽選準備完了';
  byId('draw').textContent = 'ランダム抽選';
}

// 対象数・確率・一覧には実際に抽選する候補を使う。
function renderRoster() {
  const count = candidates.length;
  byId('badge').textContent = `対象 ${count} 体`;
  byId('odds').textContent = `各ポケモンの確率 ${(100 / count).toFixed(2)}%`;
  byId('rosterTitle').textContent = `抽選対象一覧（${count}体）`;

  const roster = byId('roster');
  roster.replaceChildren();
  for (const name of candidates) {
    const item = document.createElement('span');
    item.textContent = name;
    roster.append(item);
  }
}

// 抽選履歴はページを開いている間だけ保持する。
const historyLimit = 10;
const drawHistory = [];

function renderHistory() {
  const historyList = byId('history');
  historyList.replaceChildren();
  byId('clear').disabled = drawHistory.length === 0;

  if (drawHistory.length === 0) {
    const empty = document.createElement('span');
    empty.className = 'empty';
    empty.textContent = 'まだ抽選されていません。';
    historyList.append(empty);
    return;
  }

  for (const name of drawHistory) {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = name;
    historyList.append(chip);
  }
}

function addToHistory(result) {
  drawHistory.unshift(result);
  if (drawHistory.length > historyLimit) drawHistory.pop();
  renderHistory();
}

function clearHistory() {
  drawHistory.length = 0;
  renderHistory();
}

// 通常の効果音は Web Audio API で合成し、専用の決定音は HTML と同じ場所から読み込む。
const masterVolume = 0.16;
const resultSounds = new Map([
  ['地雷', loadResultSound('dededon.mp3')],
  ['MUR', loadResultSound('MUR「ﾎﾟｯﾁｬﾏ･･･」.mp3', 2)],
]);

function loadResultSound(file, volumeScale = 1) {
  if (!window.Audio) return null;
  const sound = new window.Audio(file);
  sound.volume = Math.min(1, masterVolume * volumeScale);
  return sound;
}

// 再抽選・ロール変更・消音のときは、前の決定音を止める。
function stopResultSound() {
  for (const sound of resultSounds.values()) sound?.pause();
}

let soundEnabled = true;
let audioContext = null;
let audioMaster = null;

// ブラウザの自動再生制限に合わせ、ボタン操作時に音声を初期化・再開する。
function prepareAudio() {
  if (!soundEnabled) return;

  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;

    if (!audioContext) {
      audioContext = new Audio();
      audioMaster = audioContext.createGain();
      audioMaster.gain.value = masterVolume;
      audioMaster.connect(audioContext.destination);
    }

    if (audioContext.state === 'suspended') {
      return audioContext.resume().catch(() => {});
    }
  } catch {
    // 音声の初期化に失敗した場合は無音で続行する。
  }
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  const button = byId('sound');
  button.setAttribute('aria-pressed', String(soundEnabled));
  button.textContent = soundEnabled ? '🔊 効果音 ON' : '🔇 効果音 OFF';

  if (soundEnabled) {
    prepareAudio();
  } else {
    stopResultSound();
  }
  if (audioMaster) audioMaster.gain.value = soundEnabled ? masterVolume : 0;
}

// 1音ごとに音量を立ち上げて減衰させ、再生後に接続を解除する。
function tone(frequency, delay = 0, duration = 0.12, type = 'sine', level = 0.25) {
  if (!soundEnabled || !audioMaster || audioContext?.state !== 'running') return;

  const start = audioContext.currentTime + delay;
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  envelope.gain.setValueAtTime(0.001, start);
  envelope.gain.exponentialRampToValueAtTime(level, start + 0.008);
  envelope.gain.exponentialRampToValueAtTime(0.001, start + duration);

  oscillator.connect(envelope);
  envelope.connect(audioMaster);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
  oscillator.onended = () => {
    oscillator.disconnect();
    envelope.disconnect();
  };
}

// 抽選開始、名前の切り替え、結果確定の各タイミングで鳴らす音。
function playStart() {
  tone(440, 0, 0.10, 'triangle');
  tone(659.25, 0.07, 0.12, 'triangle');
}

function playTick(step) {
  tone(420 + step * 16, 0, 0.045, 'triangle', 0.15);
}

// 専用の決定音があれば、連続で選ばれた場合も先頭から鳴らす。
async function playResult(name) {
  if (!soundEnabled) return;

  const sound = resultSounds.get(pokemonData[name].comment);
  if (sound) {
    try {
      sound.currentTime = 0;
      await sound.play();
      return;
    } catch (error) {
      // 消音や次の抽選で中断した場合は無音のままにし、読み込み失敗時は通常音を使う。
      if (error.name === 'AbortError') return;
    }
  }

  const notes = [523.25, 659.25, 783.99, 1046.50];
  notes.forEach((note, i) => tone(note, i * 0.085, 0.24, 'triangle', 0.24));
  [523.25, 659.25, 783.99].forEach((note) => tone(note, 0.34, 0.48, 'sine', 0.13));
}


// 画像取得は結果の確定後に行い、一度表示できた URL を ID ごとに記録する。
const imageCache = new Map();
const apiBase = 'https://pokeapi.co/api/v2/pokemon/';
const spriteBase = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';
let imageVersion = 0;
let activeRequest = null;

// 前の通信を中止し、読み込み中だった画像が新しい結果を上書きするのを防ぐ。
function resetArt(message = '', symbol = '?') {
  imageVersion++;
  if (activeRequest) activeRequest.abort();
  activeRequest = null;

  const art = byId('pokemonArt');
  art.hidden = true;
  art.removeAttribute('src');
  art.alt = '';
  byId('artPlaceholder').hidden = false;
  byId('artPlaceholder').textContent = symbol;
  byId('artNote').textContent = message;
  return imageVersion;
}

// 画像を表示する前に読み込みを試し、5秒以内に応答がなければ次の候補に進む。
function loadImage(url) {
  return new Promise((resolve, reject) => {
    const probe = new Image();
    const timeout = setTimeout(() => {
      probe.onload = probe.onerror = null;
      reject(new Error('Image timeout'));
    }, 5000);

    probe.onload = () => {
      clearTimeout(timeout);
      resolve(url);
    };
    probe.onerror = () => {
      clearTimeout(timeout);
      reject(new Error('Image unavailable'));
    };
    probe.src = url;
  });
}

// PokéAPI から公式イラスト、HOME 画像、通常の画像の順に候補を取得する。
async function fetchImageUrls(id) {
  const controller = new AbortController();
  activeRequest = controller;
  const timeout = setTimeout(() => controller.abort(), 3500);

  try {
    const response = await fetch(`${apiBase}${id}/`, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const { sprites } = await response.json();
    return [
      sprites?.other?.['official-artwork']?.front_default,
      sprites?.other?.home?.front_default,
      sprites?.front_default,
    ];
  } catch {
    // API が応答しない場合でも、ID から組み立てた画像 URL を試せる。
    return [];
  } finally {
    clearTimeout(timeout);
    if (activeRequest === controller) activeRequest = null;
  }
}

async function showPokemonArt(name) {
  const version = resetArt('画像取得中…', '✦');
  const { id } = pokemonData[name];
  const urls = imageCache.has(id) ? [imageCache.get(id)] : await fetchImageUrls(id);

  // キャッシュや API の画像が使えないときは、同じ ID の配信先を直接試す。
  urls.push(
    `${spriteBase}other/official-artwork/${id}.png`,
    `${spriteBase}other/home/${id}.png`,
    `${spriteBase}${id}.png`,
  );

  for (const url of new Set(urls.filter(Boolean))) {
    if (version !== imageVersion) return;
    try {
      await loadImage(url);
    } catch {
      continue;
    }

    // 読み込みを待つ間に次の抽選が始まったら、この画像は表示しない。
    if (version !== imageVersion) return;
    imageCache.set(id, url);
    const art = byId('pokemonArt');
    art.alt = `${name}の画像`;
    art.src = url;
    art.hidden = false;
    byId('artPlaceholder').hidden = true;
    byId('artNote').textContent = '';
    return;
  }

  if (version === imageVersion) {
    byId('artNote').textContent = '画像を取得できませんでした';
  }
}

// ロールを複数選んだ場合も、対象のポケモン1体ごとに同じ確率で抽選する。
function randomPick() {
  return candidates[Math.floor(Math.random() * candidates.length)];
}

// 画像の取得を待たずに結果と履歴を更新し、次の抽選を受け付ける。
function finish(result) {
  playResult(result);
  byId('name').textContent = result;
  showPokemonArt(result);
  byId('status').textContent = `抽選結果：${result}（${pokemonData[result].role}）`;
  byId('display').classList.remove('rolling');
  byId('display').classList.add('picked');
  addToHistory(result);

  byId('roleFilter').disabled = false;
  byId('draw').disabled = false;
  byId('draw').textContent = 'もう一度抽選';
}

function draw() {
  const button = byId('draw');
  if (button.disabled) return;
  stopResultSound();

  // 結果は演出の開始前に決める。途中で表示する名前は結果に影響しない。
  const audioReady = prepareAudio();
  const result = randomPick();
  byId('roleFilter').disabled = true;
  button.disabled = true;
  button.textContent = '抽選中…';
  byId('display').classList.remove('picked');
  byId('display').classList.add('rolling');
  byId('status').textContent = '抽選中';
  resetArt('', '✦');

  // 端末で動きを抑える設定が有効なら、名前の切り替えを省略する。
  if (reducedMotion.matches) {
    if (audioReady) {
      audioReady.then(() => finish(result));
    } else {
      finish(result);
    }
    return;
  }

  if (audioReady) {
    audioReady.then(playStart);
  } else {
    playStart();
  }

  // 15回の切り替えで徐々に間隔を広げ、最後に確定済みの結果を表示する。
  let step = 0;
  function animate() {
    if (step >= 15) {
      finish(result);
      return;
    }

    byId('name').textContent = randomPick();
    step++;
    playTick(step);
    setTimeout(animate, 45 + step * 7);
  }

  animate();
}

// HTML の解析後にロール選択、対象一覧、履歴を初期化する。
setupRoleFilter();
renderRoster();
renderHistory();
byId('draw').addEventListener('click', draw);
byId('clear').addEventListener('click', clearHistory);
byId('sound').addEventListener('click', toggleSound);
