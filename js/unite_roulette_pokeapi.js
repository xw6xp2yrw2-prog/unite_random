'use strict';

// 抽選対象は登録順に表示する。id は PokéAPI の画像取得に使う。
// 専用の決定音を鳴らすポケモンには、同じ行に comment: '地雷' を付ける。
const pokemonData = {
  'ピカチュウ': { id: 25 },
  'リザードン': { id: 6 },
  'カビゴン': { id: 143 },
  'イワパレス': { id: 558 },
  'ゲッコウガ': { id: 658 },
  'ルカリオ': { id: 448 },
  'フシギバナ': { id: 3 },
  'ファイアロー': { id: 663 },
  'ワタシラガ': { id: 830 },
  'バリヤード': { id: 122 },
  'ゼラオラ': { id: 807 },
  'エースバーン': { id: 815 },
  'ゲンガー': { id: 94 },
  'アローラキュウコン': { id: 10104, comment: '地雷' },
  'カイリキー': { id: 68 },
  'ウッウ': { id: 845 },
  'プクリン': { id: 40 },
  'ヤドラン': { id: 80 },
  'アブソル': { id: 359 },
  'ガブリアス': { id: 445 },
  'サーナイト': { id: 282, comment: '地雷' },
  'ハピナス': { id: 242 },
  'カメックス': { id: 9 },
  'マンムー': { id: 473 },
  'ニンフィア': { id: 700 },
  'ヨクバリス': { id: 820 },
  'ジュナイパー': { id: 724 },
  'アマージョ': { id: 763 },
  'カイリュー': { id: 149 },
  'オーロット': { id: 709 },
  'ギルガルド': { id: 681 },
  'フーパ': { id: 720 },
  'ジュラルドン': { id: 884 },
  'マリルリ': { id: 184, comment: '地雷' },
  'エーフィ': { id: 196 },
  'マフォクシー': { id: 655, comment: '地雷' },
  'グレイシア': { id: 471 },
  'マッシブーン': { id: 794 },
  'バンギラス': { id: 248, comment: '地雷' },
  'ミュウ': { id: 151 },
  'ドードリオ': { id: 85 },
  'ハッサム': { id: 212 },
  'ピクシー': { id: 36 },
  'ゾロアーク': { id: 571 },
  'ヤミラミ': { id: 302, comment: '地雷' },
  'ウーラオス': { id: 892 },
  'ドラパルト': { id: 887, comment: '地雷' },
  'キュワワー': { id: 764 },
  'ザシアン': { id: 888 },
  'ヌメルゴン': { id: 706, comment: '地雷' },
  'ラプラス': { id: 131 },
  'シャンデラ': { id: 609, comment: '地雷' },
  'ブラッキー': { id: 197 },
  'リーフィア': { id: 470 },
  'インテレオン': { id: 818 },
  'ミュウツーX': { id: 10043 },
  'ミュウツーY': { id: 10044 },
  'バシャーモ': { id: 257 },
  'ミミッキュ': { id: 778 },
  'マスカーニャ': { id: 908 },
  'メタグロス': { id: 376 },
  'ギャラドス': { id: 130 },
  'ミライドン': { id: 1008 },
  'タイレーツ': { id: 870 },
  'ソウブレイズ': { id: 937 },
  'ホウオウ': { id: 250, comment: '地雷' },
  'グレンアルマ': { id: 936 },
  'ダークライ': { id: 491 },
  'コダック': { id: 54 },
  'デカヌチャン': { id: 959, comment: '地雷' },
  'ガラルギャロップ': { id: 10163 },
  'スイクン': { id: 245 },
  'アローラライチュウ': { id: 10100 },
  'マホイップ': { id: 869 },
  'ラティオス': { id: 381, comment: '地雷' },
  'ラティアス': { id: 380, comment: '地雷' },
  'パーモット': { id: 923 },
  'エンペルト': { id: 395 },
  'メガルカリオ': { id: 10059 },
  'メガリザードンX': { id: 10034 },
  'ダダリン': { id: 781 },
  'シャワーズ': { id: 134 },
  'メガギャラドス': { id: 10041 },
  'メガリザードンY': { id: 10035 },
  'ニャース': { id: 52 },
  'ネギガナイト': { id: 865 },
  'サンダー': { id: 145 },
  'ファイヤー': { id: 146 },
  'フリーザー': { id: 144 ,comment: '地雷'},
  'バクフーン': { id: 157 },
  'オーダイル': { id: 160 },
  'メガニウム': { id: 154 },
  'ラウドボーン': { id: 911 },
  'ウェーニバル': { id: 914 },
  'イベルタル': { id: 717 },
  'パルキア': { id: 484 },
  'レシラム': { id: 643 },
  'ソルガレオ': { id: 791 },
  'モルペコ': { id: 877 },
  'ストリンダー': { id: 849 },
  'サンダース': { id: 135 },
  'ブースター': { id: 136 }
};
const pokemon = Object.keys(pokemonData);

const byId = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// 初期表示の総数・確率・一覧は、抽選に使う同じデータから作る。
function renderRoster() {
  byId('badge').textContent = `全 ${pokemon.length} 体`;
  byId('odds').textContent = `各ポケモンの確率 ${(100 / pokemon.length).toFixed(2)}%`;
  byId('rosterTitle').textContent = `抽選対象一覧（${pokemon.length}体）`;

  const roster = byId('roster');
  for (const name of pokemon) {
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
const jiraiSound = window.Audio ? new window.Audio('dededon.mp3') : null;
if (jiraiSound) jiraiSound.volume = masterVolume;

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
    jiraiSound?.pause();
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

// 「地雷」のときは通常の決定音を MP3 に切り替え、連続で選ばれても先頭から鳴らす。
async function playResult(name) {
  if (!soundEnabled) return;

  if (pokemonData[name].comment === '地雷' && jiraiSound) {
    try {
      jiraiSound.currentTime = 0;
      await jiraiSound.play();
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

// 毎回すべてのポケモンから等確率で選ぶため、同じ結果が続くこともある。
function randomPick() {
  return pokemon[Math.floor(Math.random() * pokemon.length)];
}

// 画像の取得を待たずに結果と履歴を更新し、次の抽選を受け付ける。
function finish(result) {
  playResult(result);
  byId('name').textContent = result;
  showPokemonArt(result);
  byId('status').textContent = `抽選結果：${result}`;
  byId('display').classList.remove('rolling');
  byId('display').classList.add('picked');
  addToHistory(result);

  byId('draw').disabled = false;
  byId('draw').textContent = 'もう一度抽選';
}

function draw() {
  const button = byId('draw');
  if (button.disabled) return;
  jiraiSound?.pause();

  // 結果は演出の開始前に決める。途中で表示する名前は結果に影響しない。
  const audioReady = prepareAudio();
  const result = randomPick();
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

// HTML の解析後に一覧と空の履歴を表示し、各ボタンの操作を受け付ける。
renderRoster();
renderHistory();
byId('draw').addEventListener('click', draw);
byId('clear').addEventListener('click', clearHistory);
byId('sound').addEventListener('click', toggleSound);
