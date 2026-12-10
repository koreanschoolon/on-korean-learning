const hours = document.getElementById('hours');
const minutes = document.getElementById('minutes');
const clockFace = document.getElementById('clock-face');
const showTime = document.getElementById('show-time');
const randomTime = document.getElementById('random-time');
const answer = document.getElementById('time-answer');
const timeReading = document.getElementById('time-reading');
const halfReading = document.getElementById('half-reading');
const halfTime = document.getElementById('half-time');
const speakTime = document.getElementById('speak-time');
const speakHalf = document.getElementById('speak-half');
const speechStatus = document.getElementById('speech-status');

const speech = window.speechSynthesis;
const noSpeech = 'この端末では韓国語の音声を再生できませんでした。上の読み方をご確認ください。';
let currentUtterance = null;
let speechStartTimer;

const hourWords = ['한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열', '열한', '열두'];
const digitWords = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];

function readingFor(hour, minute) {
  const hourText = `${hourWords[hour - 1]} 시`;
  if (minute === 0) return hourText;

  const tens = Math.floor(minute / 10);
  const ones = minute % 10;
  const tensText = tens === 0 ? '' : (tens === 1 ? '십' : `${digitWords[tens]}십`);
  return `${hourText} ${tensText}${digitWords[ones]} 분`;
}

function setAnswerVisible(visible) {
  if (!visible) stopSpeech();
  answer.hidden = !visible;
  showTime.textContent = visible ? '読み方を隠す' : '読み方を見る';
  showTime.setAttribute('aria-expanded', String(visible));
}

function stopSpeech() {
  const wasActive = currentUtterance !== null;
  currentUtterance = null;
  window.clearTimeout(speechStartTimer);
  if (wasActive) speech.cancel();
  speechStatus.textContent = '';
}

function playReading(text) {
  stopSpeech();
  if (!speech || typeof window.SpeechSynthesisUtterance !== 'function') {
    speechStatus.textContent = noSpeech;
    return;
  }

  const voices = speech.getVoices();
  const koreanVoices = voices.filter(voice => /^ko(?:[-_]|$)/i.test(voice.lang));
  if (voices.length && !koreanVoices.length) {
    speechStatus.textContent = noSpeech;
    return;
  }

  const utterance = new window.SpeechSynthesisUtterance(text);
  utterance.lang = 'ko-KR';
  utterance.rate = .85;
  const voice = koreanVoices.find(voice => voice.localService) ?? koreanVoices[0];
  if (voice) utterance.voice = voice;

  currentUtterance = utterance;
  speechStatus.textContent = '音声を準備しています…';
  utterance.onstart = () => {
    if (currentUtterance !== utterance) return;
    window.clearTimeout(speechStartTimer);
    speechStatus.textContent = '再生中です。';
  };
  function finish(message) {
    if (currentUtterance === utterance) {
      currentUtterance = null;
      window.clearTimeout(speechStartTimer);
      speechStatus.textContent = message;
    }
  }
  utterance.onend = () => finish('');
  utterance.onerror = () => finish(noSpeech);
  speechStartTimer = window.setTimeout(() => {
    if (currentUtterance !== utterance) return;
    stopSpeech();
    speechStatus.textContent = noSpeech;
  }, 7000);
  try {
    speech.speak(utterance);
  } catch {
    finish(noSpeech);
  }
}

function updateClock() {
  const hour = Number(hours.value);
  const minute = Number(minutes.value);
  clockFace.textContent = `${hour}:${String(minute).padStart(2, '0')}`;
  timeReading.textContent = readingFor(hour, minute);
  halfReading.hidden = minute !== 30;
  speakHalf.hidden = minute !== 30;
  halfTime.textContent = `${hourWords[hour - 1]} 시 반`;
  setAnswerVisible(false);
}

for (let hour = 1; hour <= 12; hour++) {
  hours.add(new Option(String(hour), String(hour)));
}
for (let minute = 0; minute < 60; minute++) {
  minutes.add(new Option(String(minute).padStart(2, '0'), String(minute)));
}

hours.value = '3';
minutes.value = '30';
updateClock();

hours.addEventListener('change', updateClock);
minutes.addEventListener('change', updateClock);
showTime.addEventListener('click', () => setAnswerVisible(answer.hidden));
speakTime.addEventListener('click', () => playReading(timeReading.textContent));
speakHalf.addEventListener('click', () => playReading(halfTime.textContent));
window.addEventListener('pagehide', stopSpeech);
randomTime.addEventListener('click', () => {
  const current = (Number(hours.value) - 1) * 60 + Number(minutes.value);
  const next = (current + 1 + Math.floor(Math.random() * 719)) % 720;
  hours.value = String(Math.floor(next / 60) + 1);
  minutes.value = String(next % 60);
  updateClock();
});
