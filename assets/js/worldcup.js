/*
 * 음식 이상형 월드컵
 * FOODS(foods.js)에서 랜덤으로 후보를 뽑아 두 개씩 대결시키고, 마지막 1등을 보여줘요.
 */
(function () {
  const app = document.getElementById('worldcup-app');
  if (!app) return;

  const SIZES = [8, 16, 32].filter(function (n) { return n <= FOODS.length; });

  let thisRound = []; // 이번 라운드에 남은 음식들
  let nextRound = []; // 이긴 음식들 (다음 라운드로 올라감)
  let matchIndex = 0; // 이번 라운드에서 몇 번째 대결인지

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // 배열을 무작위로 섞어요 (Fisher–Yates 셔플)
  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function roundName(count) {
    return count === 2 ? '🏆 결승' : count + '강';
  }

  // ===== 시작 화면 =====
  function showStart() {
    app.innerHTML = '';
    const box = el('div', 'wc-start');
    box.appendChild(el('div', 'wc-trophy', '🏆'));
    box.appendChild(el('p', 'wc-desc', '두 음식 중 더 먹고 싶은 쪽을 고르세요.\n마지막까지 살아남은 음식이 오늘의 메뉴!'));
    box.appendChild(el('p', 'rec-others', '총 ' + FOODS.length + '개 음식 중에서 랜덤으로 뽑아요'));
    box.appendChild(el('h3', 'rec-question-title', '몇 강으로 할까요?'));

    const group = el('div', 'option-group');
    SIZES.forEach(function (size) {
      const btn = el('button', 'option-btn', size + '강');
      btn.type = 'button';
      btn.addEventListener('click', function () { start(size); });
      group.appendChild(btn);
    });
    box.appendChild(group);
    app.appendChild(box);
  }

  function start(size) {
    thisRound = shuffle(FOODS).slice(0, size);
    nextRound = [];
    matchIndex = 0;
    showMatch();
  }

  // ===== 대결 화면 =====
  function showMatch() {
    app.innerHTML = '';
    const total = thisRound.length / 2;
    const left = thisRound[matchIndex * 2];
    const right = thisRound[matchIndex * 2 + 1];

    const header = el('div', 'wc-header');
    header.appendChild(el('span', 'wc-round', roundName(thisRound.length)));
    if (total > 1) header.appendChild(el('span', 'wc-progress', (matchIndex + 1) + ' / ' + total));
    app.appendChild(header);

    const bar = el('div', 'wc-bar');
    const fill = el('div', 'wc-bar-fill');
    fill.style.width = (matchIndex / total) * 100 + '%';
    bar.appendChild(fill);
    app.appendChild(bar);

    const arena = el('div', 'wc-arena');
    arena.appendChild(makeChoice(left));
    arena.appendChild(el('div', 'wc-vs', 'VS'));
    arena.appendChild(makeChoice(right));
    app.appendChild(arena);
  }

  function makeChoice(food) {
    const card = el('button', 'food-card choice');
    card.type = 'button';
    card.appendChild(el('div', 'food-emoji', food.emoji));
    card.appendChild(el('div', 'food-name', food.name));
    card.appendChild(el('div', 'food-tags', food.cuisine + ' · ' + food.type));
    card.addEventListener('click', function () { choose(food); });
    return card;
  }

  function choose(winner) {
    nextRound.push(winner);
    matchIndex++;

    if (matchIndex * 2 < thisRound.length) {
      showMatch(); // 이번 라운드 대결이 아직 남음
    } else if (nextRound.length === 1) {
      showWinner(nextRound[0]); // 결승 끝
    } else {
      thisRound = shuffle(nextRound); // 다음 라운드로
      nextRound = [];
      matchIndex = 0;
      showMatch();
    }
  }

  // ===== 우승 화면 =====
  function showWinner(food) {
    app.innerHTML = '';
    const box = el('div', 'wc-winner');
    box.appendChild(el('p', 'rec-result-label', '🎉 오늘의 우승 메뉴 🎉'));
    const card = el('div', 'food-card big pop winner');
    card.appendChild(el('div', 'food-emoji', food.emoji));
    card.appendChild(el('div', 'food-name', food.name));
    card.appendChild(el('div', 'food-tags', food.cuisine + ' · ' + food.type));
    box.appendChild(card);
    box.appendChild(el('p', 'rec-note', '오늘은 ' + food.name + ' 먹으러 가요!'));

    const buttons = el('div', 'rec-buttons');
    const again = el('button', 'main-btn', '🔄 다시 하기');
    again.type = 'button';
    again.addEventListener('click', showStart);
    buttons.appendChild(again);
    box.appendChild(buttons);
    app.appendChild(box);
    celebrate();
  }

  // 우승 축하 꽃가루 (오픈소스 라이브러리 canvas-confetti 사용)
  function celebrate() {
    if (typeof confetti !== 'function') return; // 라이브러리를 못 불러와도 기능은 그대로 동작
    confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
    setTimeout(function () {
      confetti({ particleCount: 80, angle: 60, spread: 60, origin: { x: 0 } });
      confetti({ particleCount: 80, angle: 120, spread: 60, origin: { x: 1 } });
    }, 300);
  }

  showStart();
})();