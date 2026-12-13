/*
 * 메뉴 추천 기능
 * 2단계: 고른 조건에 딱 맞는 음식 중에서 랜덤으로 하나를 추천해요.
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

  // 음식이 한 조건과 맞는지 확인 (with, price는 배열이라 includes로 확인)
  function matches(food, key, value) {
    const v = food[key];
    return Array.isArray(v) ? v.includes(value) : v === value;
  }

  // 4가지 조건에 모두 맞는 음식만 골라요
  function findCandidates() {
    return FOODS.filter(function (food) {
      return QUESTIONS.every(function (q) {
        return matches(food, q.key, selected[q.key]);
      });
    });
  }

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

  // ===== 결과 화면 =====
  const result = el('div', 'rec-result');
  result.hidden = true;

  function showResult(list) {
    result.innerHTML = '';
    if (list.length === 0) {
      result.appendChild(el('p', 'rec-note', '😢 조건에 딱 맞는 메뉴가 없어요. 조건을 바꿔보세요!'));
    } else {
      const food = list[Math.floor(Math.random() * list.length)];
      result.appendChild(el('p', 'rec-result-label', '오늘의 추천 메뉴는...'));
      const card = el('div', 'food-card big pop');
      card.appendChild(el('div', 'food-emoji', food.emoji));
      card.appendChild(el('div', 'food-name', food.name));
      card.appendChild(el('div', 'food-tags', food.cuisine + ' · ' + food.type + ' · ' + food.with.join('/')));
      result.appendChild(card);
    }

    const buttons = el('div', 'rec-buttons');
    const reset = el('button', 'sub-btn', '조건 다시 고르기');
    reset.type = 'button';
    reset.addEventListener('click', function () {
      result.hidden = true;
      form.hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    buttons.appendChild(reset);
    result.appendChild(buttons);
  }

  submit.addEventListener('click', function () {
    form.hidden = true;
    result.hidden = false;
    showResult(findCandidates());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  app.appendChild(form);
  app.appendChild(result);
})();