/*
 * 메뉴 추천 기능
 * 1단계: 4가지 질문 버튼을 만들고, 고른 조건을 화면에 보여줘요.
 */
(function () {
  // 질문 목록: key는 foods.js의 속성 이름과 같아요.
  const QUESTIONS = [
    {
      key: 'cuisine',
      title: '어떤 종류가 끌려요?',
      options: [
        { value: '한식', label: '🍚 한식' },
        { value: '중식', label: '🥟 중식' },
        { value: '일식', label: '🍣 일식' },
        { value: '양식', label: '🍝 양식' },
      ],
    },
    {
      key: 'type',
      title: '밥, 면, 국물 중에 뭐가 좋아요?',
      options: [
        { value: '밥', label: '🍚 밥' },
        { value: '면', label: '🍜 면' },
        { value: '국물', label: '🥣 국물' },
      ],
    },
    {
      key: 'with',
      title: '누구랑 먹어요?',
      options: [
        { value: '혼밥', label: '🙋 혼밥' },
        { value: '친목', label: '👫 친목' },
        { value: '데이트', label: '💑 데이트' },
      ],
    },
    {
      key: 'price',
      title: '지갑 사정은요?',
      options: [
        { value: 1, label: '🪙 만원 이하' },
        { value: 2, label: '💵 만원 ~ 만오천원' },
        { value: 3, label: '💰 만오천원 이상' },
      ],
    },
  ];

  const app = document.getElementById('recommend-app');
  if (!app) return;

  const selected = {}; // 사용자가 고른 값 { cuisine: '한식', ... }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // ===== 질문 화면 =====
  const form = el('div', 'rec-form');
  QUESTIONS.forEach(function (q, i) {
    const box = el('div', 'rec-question');
    box.appendChild(el('h3', 'rec-question-title', (i + 1) + '. ' + q.title));
    const group = el('div', 'option-group');
    q.options.forEach(function (opt) {
      const btn = el('button', 'option-btn', opt.label);
      btn.type = 'button';
      btn.addEventListener('click', function () {
        selected[q.key] = opt.value;
        group.querySelectorAll('.option-btn').forEach(function (b) { b.classList.remove('selected'); });
        btn.classList.add('selected');
        updateSubmit();
      });
      group.appendChild(btn);
    });
    box.appendChild(group);
    form.appendChild(box);
  });

  const submit = el('button', 'main-btn', '🎲 메뉴 추천 받기');
  submit.type = 'button';
  submit.disabled = true;
  form.appendChild(submit);

  function updateSubmit() {
    const done = QUESTIONS.every(function (q) { return selected[q.key] !== undefined; });
    submit.disabled = !done;
    submit.textContent = done ? '🎲 메뉴 추천 받기' : '4가지를 모두 골라주세요';
  }
  updateSubmit();

  // 아직 추천은 안 하고, 고른 조건만 보여줘요 (다음 단계에서 추천 기능 추가)
  const preview = el('p', 'rec-note');
  submit.addEventListener('click', function () {
    preview.textContent = '고른 조건: ' + selected.cuisine + ' / ' + selected.type + ' / ' +
      selected.with + ' / 가격대 ' + selected.price;
  });

  app.appendChild(form);
  app.appendChild(preview);
})();
