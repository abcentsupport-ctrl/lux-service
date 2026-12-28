(() => {
  const groups = [
    ['Ремонт и ТО', '05', [
      'Компьютерная диагностика', 'Ремонт ходовой', 'Ремонт бензиновых двигателей',
      'Ремонт выхлопных систем', 'Ремонт МКПП', 'Обслуживание кондиционеров',
      'Замена масла', 'Замена колодок', 'Подбор автомобиля перед покупкой',
      'Запчасти, масла и спецжидкости'
    ]],
    ['Кузовной ремонт', '01', [
      'Покраска', 'Полировка кузова', 'Ремонт вмятин', 'Сварка'
    ]],
    ['Шиномонтаж', '10', [
      'Ремонт порезов шин', 'Развал-схождение', 'Аренда колёс',
      'Шины и диски', 'Выкуп и продажа шин б/у'
    ]],
    ['Автомойка', '15', [
      'Комплексная мойка от 800 ₽', 'Бесконтактная мойка', 'Химчистка салона',
      'Мойка двигателя', 'Мойка грузовиков', 'Детейлинг'
    ]]
  ];
  const cards = document.getElementById('cards');
  cards.innerHTML = groups.map(([title, photo, items], i) => `
    <h3 class="service-heading">
      <button type="button" class="service-toggle" aria-expanded="false" aria-controls="group-${i}">
        <img src="assets/${photo}.jpg" width="${photo === '10' ? 960 : 1440}" height="${[1920,1920,1280,1080][i]}" alt="" loading="lazy">
        <span id="title-${i}">${title}</span>
        <span class="service-action"><span>Узнать</span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m4 7 6 6 6-6"/></svg>
        </span>
      </button>
    </h3>
    <div class="service-panel" id="group-${i}" role="region" aria-labelledby="title-${i}" inert>
      <div><ul>${items.map(item => `<li>${item}</li>`).join('')}</ul></div>
    </div>`).join('');

  const buttons = cards.querySelectorAll('.service-toggle');
  let pendingScroll;
  for (const button of buttons) {
    button.addEventListener('click', () => {
      clearTimeout(pendingScroll);
      const previous = cards.querySelector('[aria-expanded="true"]');
      if (previous !== button && matchMedia('(max-width: 900px)').matches) {
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        pendingScroll = setTimeout(() => {
          button.scrollIntoView({block: 'start', behavior: reduced ? 'instant' : 'smooth'});
        }, reduced ? 0 : 370);
      }
      for (const current of buttons) {
        const open = current === button && current.getAttribute('aria-expanded') === 'false';
        current.setAttribute('aria-expanded', String(open));
        current.querySelector('.service-action span').textContent = open ? 'Скрыть' : 'Узнать';
        document.getElementById(current.getAttribute('aria-controls')).inert = !open;
      }
    });
  }
})();
