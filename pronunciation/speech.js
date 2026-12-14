const speech = window.speechSynthesis;
const unavailable = '韓国語の音声を再生できません。発音表示をご覧ください。';
let latestRequest = 0;

for (const button of document.querySelectorAll('[data-say]')) {
  button.addEventListener('click', () => {
    const status = button.closest('.answer-key, .model, section').querySelector('[data-speech-status]');
    const request = ++latestRequest;

    for (const message of document.querySelectorAll('[data-speech-status]')) {
      message.textContent = '';
    }
    if (!speech || typeof window.SpeechSynthesisUtterance !== 'function') {
      status.textContent = unavailable;
      return;
    }

    speech.cancel();
    const voices = speech.getVoices();
    const korean = voices.filter(voice => /^ko(?:[-_]|$)/i.test(voice.lang));
    if (voices.length && !korean.length) {
      status.textContent = unavailable;
      return;
    }
    const utterance = new SpeechSynthesisUtterance(button.dataset.say);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.9;
    const voice = korean.find(option => option.localService) ?? korean[0];
    if (voice) utterance.voice = voice;
    utterance.onerror = () => {
      if (request === latestRequest) status.textContent = unavailable;
    };
    try {
      speech.speak(utterance);
    } catch {
      status.textContent = unavailable;
    }
  });
}
window.addEventListener('pagehide', () => {
  latestRequest++;
  speech?.cancel();
});
