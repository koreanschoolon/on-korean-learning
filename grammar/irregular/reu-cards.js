const lessons = [
  {
    "prompt": "昨日、友達と歌を歌いました。",
    "answers": [
      "어제 친구와 노래를 불렀어요",
      "친구와 어제 노래를 불렀어요",
      "어제 노래를 친구와 불렀어요"
    ],
    "extra": {
      "불러요": "現在形です。昨日の出来事には過去形を使います。",
      "부렀어요": "부 に ㄹ が加わり、불렀어요 になります。"
    }
  },
  {
    "prompt": "この言葉の意味がよく分かりません。",
    "answers": [
      "이 단어의 뜻을 잘 몰라요"
    ],
    "extra": {
      "모라요": "모 に ㄹ が加わります。",
      "몰랐어요": "過去のことを表す形です。"
    }
  },
  {
    "prompt": "バスより地下鉄のほうが速いです。",
    "answers": [
      "버스보다 지하철이 빨라요",
      "지하철이 버스보다 빨라요"
    ],
    "extra": {
      "빠라요": "빠 に ㄹ が必要です。",
      "빨랐어요": "これは「速かったです」という形です。"
    }
  },
  {
    "prompt": "誕生日プレゼントを選びました。",
    "answers": [
      "생일 선물을 골랐어요"
    ],
    "extra": {
      "골라요": "これは「選びます」という形です。",
      "고랐어요": "고 に ㄹ を加えます。"
    }
  },
  {
    "prompt": "道が分からなくて、尋ねてみました。",
    "answers": [
      "길을 몰라서 물어봤어요"
    ],
    "extra": {
      "모르고": "ここでは「分からないので」という理由を表す -아서 を使います。",
      "모르아서": "모르다 と -아서 を合わせると 몰라서 です。"
    }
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
