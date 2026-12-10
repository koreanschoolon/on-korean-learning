for (const question of document.querySelectorAll('.practice-question')) {
  const choices = question.querySelectorAll('button[data-correct]');
  const feedback = question.querySelector('.feedback');
  const answerKey = question.querySelector('.answer-key');

  for (const choice of choices) {
    choice.addEventListener('click', () => {
      const correct = choice.dataset.correct === 'true';
      for (const button of choices) {
        button.setAttribute('aria-pressed', String(button === choice));
      }
      feedback.textContent = correct ? '正解です。' : 'もう一度選んでみましょう。';
      answerKey.hidden = !correct;
    });
  }
}
