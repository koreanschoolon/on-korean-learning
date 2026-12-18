const lessons = [
  {
    prompt: '私はポッドキャストを聞きます。',
    answers: ['저는 팟캐스트를 들어요', '팟캐스트를 저는 들어요'],
    extra: {'듣어요':'듣다 は -어요 の前で 들- に変わります。', '들었어요':'들었어요 は正しい過去形です。ここでは普段の習慣を現在形で言いましょう。'}
  },
  {
    prompt: '昨日、駅まで歩きました。',
    answers: ['어제 역까지 걸었어요', '역까지 어제 걸었어요'],
    extra: {'걷었어요':'걷다 は -었어요 の前で 걸- に変わります。', '걸어요':'걸어요 は現在形です。「昨日歩きました」に合う過去形を選びましょう。'}
  },
  {
    prompt: '道が分からない人に「先生に尋ねてみてください」と勧めましょう。',
    answers: ['선생님께 물어 보세요'],
    extra: {'묻어':'「尋ねる」の 묻다 は -어 の前で 물- に変わります。', '봤어요':'봤어요 は過去形です。ここでは相手に勧める表現を使います。'}
  },
  {
    prompt: '曲を紹介しましょう。「私がよく聞く歌です。」',
    answers: ['제가 자주 듣는 노래예요', '자주 제가 듣는 노래예요'],
    extra: {'드는':'「聞く」の 듣다 に -는 を付けるときは ㄷ を残します。', '들은':'들은 は「聞いた」という過去の形です。ここではよく聞く歌を紹介します。'}
  },
  {
    prompt: '友達の言葉を信じます。',
    answers: ['친구의 말을 믿어요'],
    extra: {'밀어요':'밀어요 は「押します」。믿다 は母音の前でも ㄷ のままです。', '믿었어요':'믿었어요 は正しい過去形です。ここでは現在形を選びましょう。'}
  }
];

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function buildExercise(lesson, number) {
  const article = document.createElement('article');
  article.innerHTML = '<h3></h3><div class="tiles" role="group" aria-label="カード"></div><div class="tiles sentence" role="group" aria-label="作った文"></div><button type="button" class="check">答えを確認</button><p role="status"></p>';
  article.querySelector('h3').textContent = number + '. ' + lesson.prompt;
  const [pool, sentence] = article.querySelectorAll('.tiles');
  const status = article.querySelector('[role="status"]');
  const words = lesson.answers[0].split(' ');
  for (const word of shuffled([...words, ...Object.keys(lesson.extra)])) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.lang = 'ko';
    tile.textContent = word;
    tile.onclick = () => {
      (tile.parentNode === pool ? sentence : pool).append(tile);
      tile.focus();
      status.textContent = '';
    };
    pool.append(tile);
  }
  article.querySelector('.check').onclick = () => {
    const chosen = Array.from(sentence.children, tile => tile.textContent);
    const unsuitable = chosen.find(word => word in lesson.extra);
    if (lesson.answers.includes(chosen.join(' '))) {
      status.textContent = '正解です。声に出して読んでみましょう。';
    } else if (unsuitable) {
      status.textContent = lesson.extra[unsuitable];
    } else if (chosen.length < words.length) {
      status.textContent = '文の続きに使うカードを選んでください。';
    } else {
      status.textContent = 'この練習での自然な語順を確認しましょう。例：' + lesson.answers[0] + '。';
    }
  };
  return article;
}
lessons.forEach((lesson, index) => document.getElementById('cards').append(buildExercise(lesson, index + 1)));
