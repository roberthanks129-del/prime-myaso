// Логика витрины и корзины мясной лавки «Прайм Мясо»
document.addEventListener('DOMContentLoaded', () => {
  const PRODUCTS = [
    {
      id: 'beef-ribeye',
      category: 'beef',
      name: 'Рибай стейк из мраморной говядины',
      desc: 'Сочный срез с равномерным жировым мрамором. Идеален для стейков на чугунной сковороде или гриле.',
      price: 1890,
      image: 'images/beef.webp',
      weights: [0.5, 1.0, 1.5, 2.0],
      selectedWeight: 1.0
    },
    {
      id: 'beef-tenderloin',
      category: 'beef',
      name: 'Вырезка говяжья охлаждённая',
      desc: 'Самая нежная постная часть без жил и пленок. Подходит для медальонов, карпаччо и детского меню.',
      price: 1950,
      image: 'images/beef.webp',
      weights: [0.5, 1.0, 1.5, 2.0],
      selectedWeight: 1.0
    },
    {
      id: 'pork-neck',
      category: 'pork',
      name: 'Свиная шея отборная',
      desc: 'Мягкое мясо с тонкими прожилками. Лучший выбор для домашнего запекания целым куском и сочного шашлыка.',
      price: 590,
      image: 'images/pork.webp',
      weights: [1.0, 1.5, 2.0, 3.0],
      selectedWeight: 1.0
    },
    {
      id: 'pork-ribs',
      category: 'pork',
      name: 'Свиные ребра мясные барбекю',
      desc: 'Мясные ленты ребер с небольшой жировой прослойкой. Отлично глазируются и томятся до тающего состояния.',
      price: 490,
      image: 'images/pork.webp',
      weights: [1.0, 1.5, 2.0],
      selectedWeight: 1.0
    },
    {
      id: 'lamb-rack',
      category: 'lamb',
      name: 'Каре ягненка на косточке',
      desc: 'Молодая дагестанская баранина без специфического запаха. Нежнейшие ребрышки для праздничного стола.',
      price: 1650,
      image: 'images/lamb.webp',
      weights: [0.8, 1.2, 1.5],
      selectedWeight: 0.8
    },
    {
      id: 'lamb-shoulder',
      category: 'lamb',
      name: 'Лопатка баранья для плова',
      desc: 'Ароматное мясо на кости для настоящего ферганского плова, шурпы и томления в казане с овощами.',
      price: 980,
      image: 'images/lamb.webp',
      weights: [1.0, 1.5, 2.0],
      selectedWeight: 1.0
    },
    {
      id: 'mince-home',
      category: 'mince',
      name: 'Фарш домашний (говядина + свинина)',
      desc: 'Свежий помол из цельного мяса (70% говядина, 30% свинина). Никаких жил, хрящей и растительного белка.',
      price: 620,
      image: 'images/minced.webp',
      weights: [0.5, 1.0, 1.5, 2.0],
      selectedWeight: 1.0
    },
    {
      id: 'mince-beef',
      category: 'mince',
      name: 'Фарш из отборной говядины',
      desc: 'Чистый говяжий фарш среднего помола для бургеров, пасты болоньезе и мясных тефтелей.',
      price: 790,
      image: 'images/minced.webp',
      weights: [0.5, 1.0, 1.5, 2.0],
      selectedWeight: 1.0
    },
    {
      id: 'shashlik-pork',
      category: 'grill',
      name: 'Шашлык из свиной шеи в травах',
      desc: 'Маринованный в свежем репчатом луке, кавказских травах и черном перце. Без уксуса и красителей.',
      price: 690,
      image: 'images/shashlik.webp',
      weights: [1.0, 1.5, 2.0, 3.0],
      selectedWeight: 1.5
    },
    {
      id: 'shashlik-kebab',
      category: 'grill',
      name: 'Люля-кебаб из баранины (полуфабрикат)',
      desc: 'Рубленое мясо с курдюком, репчатым луком и свежей кинзой. Готово к насадке на шампуры или гриль.',
      price: 890,
      image: 'images/shashlik.webp',
      weights: [0.8, 1.2, 1.6],
      selectedWeight: 0.8
    },
    {
      id: 'poultry-chicken',
      category: 'poultry',
      name: 'Фермерский цыпленок зернового откорма',
      desc: 'Охлаждённая птица свободного выгула с тонкой кожей и плотным волокном для наваристого бульона или табака.',
      price: 390,
      image: 'images/poultry.webp',
      weights: [1.2, 1.5, 1.8],
      selectedWeight: 1.5
    },
    {
      id: 'poultry-turkey',
      category: 'poultry',
      name: 'Филе бедра индейки охлаждённое',
      desc: 'Диетическое сочное красное мясо индейки для стейков, тушения и полезного детского рациона.',
      price: 540,
      image: 'images/poultry.webp',
      weights: [1.0, 1.5, 2.0],
      selectedWeight: 1.0
    }
  ];

  let cart = [];
  let currentCategory = 'all';

  const productGrid = document.getElementById('productGrid');
  const cartBar = document.getElementById('floatingCartBar');
  const cartItemsCount = document.getElementById('cartBarCount');
  const cartSum = document.getElementById('cartBarSum');
  const openCartBtn = document.getElementById('openCartModalBtn');
  const headerCartCount = document.getElementById('headerCartCount');
  const modalBackdrop = document.getElementById('orderModalBackdrop');
  const modalClose = document.getElementById('modalCloseBtn');
  const modalItemsList = document.getElementById('modalItemsList');
  const modalTotalSum = document.getElementById('modalTotalSum');
  const deliveryStatusText = document.getElementById('deliveryStatusText');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');
  const sendTelegramBtn = document.getElementById('sendTelegramBtn');

  // Отрисовка товаров каталога (пакетная вставка в DOM)
  function renderCatalog() {
    if (!productGrid) return;

    const filtered = currentCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter(p => p.category === currentCategory);

    const cardsHtml = filtered.map(p => {
      const weightChips = p.weights.map(w => `
        <button type="button" class="weight-chip ${w === p.selectedWeight ? 'selected' : ''}" data-id="${p.id}" data-weight="${w}">
          ${w} кг
        </button>
      `).join('');

      const totalItemPrice = Math.round(p.price * p.selectedWeight);

      return `
        <article class="product-card">
          <div class="card-thumb-wrap">
            <img src="${p.image}" alt="${p.name}" class="card-img" loading="lazy" decoding="async" width="400" height="275">
            <span class="card-category-tag">${getCategoryName(p.category)}</span>
          </div>
          <div class="card-body">
            <h3 class="card-title">${p.name}</h3>
            <p class="card-desc">${p.desc}</p>
            <div class="weight-selector">
              <span class="weight-label">Вес:</span>
              ${weightChips}
            </div>
            <div class="card-foot">
              <div class="price-box">
                <span class="price-main">${totalItemPrice} ₽</span>
                <span class="price-sub">${p.price} ₽ за 1 кг</span>
              </div>
              <button type="button" class="btn-add" data-add-id="${p.id}">В корзину</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    productGrid.innerHTML = cardsHtml;

    // Обработчики клика на чипсы веса
    productGrid.querySelectorAll('.weight-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const weight = parseFloat(e.currentTarget.getAttribute('data-weight'));
        const product = PRODUCTS.find(p => p.id === id);
        if (product) {
          product.selectedWeight = weight;
          renderCatalog();
        }
      });
    });

    // Обработчик добавления в корзину
    productGrid.querySelectorAll('[data-add-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-add-id');
        addToCart(id);
      });
    });
  }

  function getCategoryName(cat) {
    const map = {
      beef: 'Говядина',
      pork: 'Свинина',
      lamb: 'Баранина',
      mince: 'Фарш',
      grill: 'Гриль и шашлык',
      poultry: 'Птица'
    };
    return map[cat] || 'Мясо';
  }

  // Фильтрация по табам
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      currentCategory = e.currentTarget.getAttribute('data-category');
      renderCatalog();
    });
  });

  // Добавление в корзину
  function addToCart(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(c => c.id === id && c.weight === product.selectedWeight);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        pricePerKg: product.price,
        weight: product.selectedWeight,
        quantity: 1
      });
    }

    updateCart();
  }

  // Удаление позиции
  function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
  }

  // Обновление состояния корзины
  function updateCart() {
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const totalSum = cart.reduce((acc, item) => acc + Math.round(item.pricePerKg * item.weight * item.quantity), 0);

    if (headerCartCount) headerCartCount.textContent = totalCount;
    if (cartItemsCount) cartItemsCount.textContent = `${totalCount} поз.`;
    if (cartSum) cartSum.textContent = `${totalSum} ₽`;

    if (totalCount > 0) {
      cartBar.classList.add('visible');
    } else {
      cartBar.classList.remove('visible');
    }

    renderModalCart(totalSum);
  }

  function renderModalCart(totalSum) {
    if (!modalItemsList) return;

    if (cart.length === 0) {
      modalItemsList.innerHTML = '<div style="color: var(--color-muted); padding: 8px;">Корзина пока пуста. Выберите мясо на витрине.</div>';
      if (modalTotalSum) modalTotalSum.textContent = '0 ₽';
      if (deliveryStatusText) deliveryStatusText.textContent = 'Минимальный заказ от 1000 ₽ по Павшинской пойме';
      return;
    }

    modalItemsList.innerHTML = cart.map((item, idx) => {
      const sum = Math.round(item.pricePerKg * item.weight * item.quantity);
      return `
        <div class="modal-item-row">
          <div>
            <strong>${item.name}</strong><br>
            <span style="color: var(--color-muted);">${item.weight} кг × ${item.quantity} шт. (${item.pricePerKg} ₽/кг)</span>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <strong>${sum} ₽</strong>
            <button type="button" class="item-delete-btn" data-remove="${idx}">✕</button>
          </div>
        </div>
      `;
    }).join('');

    modalItemsList.querySelectorAll('[data-remove]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.getAttribute('data-remove'), 10);
        removeFromCart(idx);
      });
    });

    if (modalTotalSum) modalTotalSum.textContent = `${totalSum} ₽`;

    if (deliveryStatusText) {
      if (totalSum >= 1000) {
        deliveryStatusText.textContent = 'Бесплатная доставка по Павшинской пойме активна';
      } else {
        const diff = 1000 - totalSum;
        deliveryStatusText.textContent = `До бесплатной доставки по Пойме осталось добавить товаров на ${diff} ₽`;
      }
    }
  }

  // Открытие/закрытие модального окна
  function openModal() {
    if (modalBackdrop) modalBackdrop.classList.add('active');
  }

  function closeModal() {
    if (modalBackdrop) modalBackdrop.classList.remove('active');
  }

  if (openCartBtn) openCartBtn.addEventListener('click', openModal);
  const headerCartBtn = document.getElementById('headerCartBtn');
  if (headerCartBtn) headerCartBtn.addEventListener('click', openModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  // Формирование текста заказа
  function buildOrderText() {
    const name = (document.getElementById('orderName')?.value || 'Клиент').trim();
    const phone = (document.getElementById('orderPhone')?.value || '').trim();
    const address = (document.getElementById('orderAddress')?.value || '').trim();
    const comment = (document.getElementById('orderComment')?.value || '').trim();

    let text = `Здравствуйте! Хочу сделать заказ в лавке «Прайм Мясо» (Подмосковный б-р, 1):\n\n`;

    if (cart.length > 0) {
      text += `Выбранные позиции:\n`;
      let total = 0;
      cart.forEach((item, i) => {
        const sum = Math.round(item.pricePerKg * item.weight * item.quantity);
        total += sum;
        text += `${i + 1}. ${item.name} — ${item.weight} кг × ${item.quantity} шт. (${sum} ₽)\n`;
      });
      text += `\nИтого: ${total} ₽\n\n`;
    } else {
      text += `(Позиции уточню в сообщении)\n\n`;
    }

    text += `Данные для доставки:\n`;
    text += `Имя: ${name}\n`;
    if (phone) text += `Телефон: ${phone}\n`;
    text += `Адрес в Павшинской пойме: ${address || 'Подмосковный бульвар / уточню'}\n`;
    if (comment) text += `Пожелания к разделке: ${comment}\n`;

    return text;
  }

  // Отправка в WhatsApp
  if (sendWhatsAppBtn) {
    sendWhatsAppBtn.addEventListener('click', () => {
      const msg = buildOrderText();
      const phoneNum = '79255401288';
      const url = `https://wa.me/${phoneNum}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  // Отправка в Telegram
  if (sendTelegramBtn) {
    sendTelegramBtn.addEventListener('click', () => {
      const msg = buildOrderText();
      const botName = 'prime_myaso_bot';
      const url = `https://t.me/${botName}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  // Инициализация
  renderCatalog();
  updateCart();
});
