// Maliaño Doner Kebab Pizzería - Web Application Logic
document.addEventListener('DOMContentLoaded', () => {
  // --- MENU DATA ---
  const menuData = [
    // KEBAB & DÜRUM
    {
      id: 'kebab-1',
      name: 'Döner Kebab Clásico en Pan Turco',
      category: 'kebab',
      price: 5.50,
      image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80',
      description: 'Pan turco de pita horneado a diario, relleno de carne asada al corte fino, lechuga fresca, tomate, cebolla, col y salsa casera a elegir.',
      rating: 4.9,
      tags: ['halal', 'popular'],
      customizable: true,
      options: {
        meats: ['Pollo marinato', 'Ternera especiada', 'Mixto (Pollo y Ternera)'],
        sauces: ['Salsa blanca de yogur y ajo', 'Salsa roja picante turca', 'Salsa Barbacoa', 'Salsa Mayonesa'],
        extras: [
          { name: 'Queso Feta tradicional', price: 0.80 },
          { name: 'Doble de carne', price: 1.80 },
          { name: 'Queso Gouda fundido', price: 0.80 },
          { name: 'Jalapeños picantes', price: 0.60 },
          { name: 'Cebolla crujiente frita', price: 0.50 }
        ]
      }
    },
    {
      id: 'kebab-2',
      name: 'Dürum Rollo Gigante',
      category: 'kebab',
      price: 6.00,
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
      description: 'Tortilla fina de trigo enrollada y tostada a la plancha, rellena de abundante carne tierna, ensalada fresca y doble salsa.',
      rating: 4.9,
      tags: ['halal', 'popular', 'top'],
      customizable: true,
      options: {
        meats: ['Pollo marinato', 'Ternera especiada', 'Mixto (Pollo y Ternera)'],
        sauces: ['Salsa blanca de yogur y ajo', 'Salsa roja picante turca', 'Salsa Barbacoa', 'Salsa Samurai picante'],
        extras: [
          { name: 'Queso Feta tradicional', price: 0.80 },
          { name: 'Doble de carne', price: 1.80 },
          { name: 'Queso fundido', price: 0.80 },
          { name: 'Jalapeños', price: 0.60 }
        ]
      }
    },
    {
      id: 'kebab-3',
      name: 'Plato Döner Especial con Patatas y Arroz',
      category: 'platos',
      price: 8.50,
      image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=800&q=80',
      description: 'Generosa ración de carne recién cortada acompañada de patatas fritas doradas, arroz basmati turco, ensalada mediterránea y pan de pita.',
      rating: 4.8,
      tags: ['halal', 'plato-completo'],
      customizable: true,
      options: {
        meats: ['Pollo marinato', 'Ternera especiada', 'Mixto (Pollo y Ternera)'],
        sauces: ['Salsa blanca de yogur y ajo', 'Salsa roja picante turca', 'Salsa mixta'],
        extras: [
          { name: 'Doble ración de carne', price: 2.50 },
          { name: 'Huevo frito', price: 0.90 },
          { name: 'Queso Feta', price: 0.80 }
        ]
      }
    },
    {
      id: 'kebab-4',
      name: 'Lahmacun (Pizza Turca Rellena de Kebab)',
      category: 'kebab',
      price: 6.90,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
      description: 'Masa fina horneada con carne picada de ternera con hierbas y especias orientales, enrollada con carne döner, ensalada y salsas.',
      rating: 4.9,
      tags: ['halal', 'artesanal'],
      customizable: true,
      options: {
        meats: ['Pollo', 'Ternera', 'Mixto'],
        sauces: ['Salsa yogur', 'Salsa picante', 'Mixta'],
        extras: [
          { name: 'Extra queso', price: 0.80 },
          { name: 'Doble carne', price: 1.80 }
        ]
      }
    },
    {
      id: 'kebab-5',
      name: 'Kebab Box con Patatas Fritas',
      category: 'kebab',
      price: 5.00,
      image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
      description: 'Caja práctica para llevar repleta de patatas fritas crujientes en el fondo, carne döner encima y bañada en salsas caseras.',
      rating: 4.7,
      tags: ['halal', 'snack'],
      customizable: true,
      options: {
        meats: ['Pollo', 'Ternera', 'Mixto'],
        sauces: ['Salsa yogur', 'Salsa picante', 'Barbacoa', 'Mayonesa'],
        extras: [
          { name: 'Queso fundido extra', price: 0.80 },
          { name: 'Jalapeños', price: 0.60 }
        ]
      }
    },

    // PIZZAS ARTESANALES
    {
      id: 'pizza-1',
      name: 'Pizza Maliaño Especial Kebab',
      category: 'pizzas',
      price: 9.50,
      image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
      description: 'Base de tomate natural, mozzarella 100%, abundante carne de kebab mixta, cebolla morada, pimiento y espiral de salsa blanca de yogur.',
      rating: 5.0,
      tags: ['halal', 'top', 'especialidad'],
      customizable: true,
      options: {
        meats: ['Carne Kebab Mixta', 'Sólo Pollo', 'Sólo Ternera'],
        sauces: ['Salsa yogur arriba', 'Salsa picante arriba', 'Ambas salsas'],
        extras: [
          { name: 'Borde relleno de queso', price: 2.00 },
          { name: 'Extra Mozzarella', price: 1.20 },
          { name: 'Champiñones frescos', price: 0.80 },
          { name: 'Jalapeños', price: 0.60 }
        ]
      }
    },
    {
      id: 'pizza-2',
      name: 'Pizza Barbacoa Gourmet',
      category: 'pizzas',
      price: 9.00,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
      description: 'Salsa barbacoa dulce-ahumada, mozzarella fundida, carne picada de ternera especiada, pollo a la parrilla y bacon halal.',
      rating: 4.8,
      tags: ['halal', 'popular'],
      customizable: true,
      options: {
        meats: ['Pollo y Ternera', 'Sólo Pollo', 'Carne Mixta'],
        sauces: ['Salsa Barbacoa Extra', 'Toque Picante'],
        extras: [
          { name: 'Borde de queso', price: 2.00 },
          { name: 'Extra Bacon Halal', price: 1.00 },
          { name: 'Cebolla caramelizada', price: 0.80 }
        ]
      }
    },
    {
      id: 'pizza-3',
      name: 'Pizza Cuatro Quesos Fundidos',
      category: 'pizzas',
      price: 8.90,
      image: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=800&q=80',
      description: 'Exquisita combinación de Mozzarella, Gorgonzola, Parmesano curado y queso Feta sobre masa madre crujiente.',
      rating: 4.8,
      tags: ['vegetariano', 'quesos'],
      customizable: true,
      options: {
        meats: ['Sin carne (Vegetariana)', 'Añadir Pollo (+1.50€)'],
        sauces: ['Orégano y aceite de oliva'],
        extras: [
          { name: 'Nueces picadas', price: 0.80 },
          { name: 'Borde de queso fundido', price: 2.00 }
        ]
      }
    },
    {
      id: 'pizza-4',
      name: 'Pizza Calzone Rellena al Horno de Piedra',
      category: 'pizzas',
      price: 9.50,
      image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=800&q=80',
      description: 'Pizza doblada artesanal rellena de mozzarella hilada, champiñones frescos, carne döner, jamón de pavo halal y salsa de tomate.',
      rating: 4.9,
      tags: ['halal', 'artesanal'],
      customizable: true,
      options: {
        meats: ['Carne Kebab Mixta', 'Pollo', 'Ternera'],
        sauces: ['Salsa de tomate casera', 'Salsa yogur aparte'],
        extras: [
          { name: 'Huevo en el interior', price: 0.90 },
          { name: 'Extra queso', price: 1.20 }
        ]
      }
    },

    // OPCIONES VEGETARIANAS Y FALAFEL
    {
      id: 'veg-1',
      name: 'Dürum Falafel Casero con Tahina',
      category: 'vegetariano',
      price: 5.50,
      image: 'https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?auto=format&fit=crop&w=800&q=80',
      description: 'Croquetas de garbanzos con hierbas frescas recién fritas, enrolladas con lechuga, tomate, pepino, salsa de yogur y tahina suave.',
      rating: 4.9,
      tags: ['vegetariano', 'fresco'],
      customizable: true,
      options: {
        meats: ['100% Falafel de Garbanzo Casero'],
        sauces: ['Salsa Tahina & Yogur', 'Salsa Picante Roja', 'Salsa Blanca'],
        extras: [
          { name: 'Queso Feta', price: 0.80 },
          { name: 'Hummus casero untado', price: 0.90 },
          { name: 'Jalapeños', price: 0.60 }
        ]
      }
    },
    {
      id: 'veg-2',
      name: 'Plato Falafel & Hummus con Pan Pita',
      category: 'vegetariano',
      price: 7.90,
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
      description: '6 piezas de falafel casero sobre cama de hummus cremoso con pimentón dulce, ensalada griega fresca con feta y 2 panes de pita.',
      rating: 4.9,
      tags: ['vegetariano', 'artesanal'],
      customizable: false
    },
    {
      id: 'veg-3',
      name: 'Pizza Vegetariana del Huerto',
      category: 'vegetariano',
      price: 8.50,
      image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=800&q=80',
      description: 'Tomate San Marzano, mozzarella, calabacín, pimiento rojo y verde, cebolla dulce, champiñones laminados y aceitunas negras.',
      rating: 4.7,
      tags: ['vegetariano'],
      customizable: true,
      options: {
        meats: ['Sin carne'],
        sauces: ['Aceite de oliva virgen extra', 'Orégano'],
        extras: [
          { name: 'Queso Feta', price: 0.80 },
          { name: 'Borde de queso', price: 2.00 }
        ]
      }
    },

    // RACIONES & ACOMPAÑAMIENTOS
    {
      id: 'side-1',
      name: 'Patatas Fritas Rizadas con Salsas',
      category: 'raciones',
      price: 3.50,
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
      description: 'Patatas rizadas estilo twister, crujientes por fuera y tiernas por dentro, con 2 tarrinas de salsa casera a elegir.',
      rating: 4.8,
      tags: ['snack'],
      customizable: false
    },
    {
      id: 'side-2',
      name: 'Nuggets de Pollo Crujientes (8 uds)',
      category: 'raciones',
      price: 4.50,
      image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
      description: 'Bocaditos de pechuga de pollo 100% empanados al estilo casero, acompañados de salsa barbacoa o salsa dulce agridulce.',
      rating: 4.7,
      tags: ['halal', 'infantil'],
      customizable: false
    },
    {
      id: 'side-3',
      name: 'Aros de Cebolla Rebozados (10 uds)',
      category: 'raciones',
      price: 3.80,
      image: 'https://images.unsplash.com/photo-1639024471287-032f69e71257?auto=format&fit=crop&w=800&q=80',
      description: 'Aros de cebolla natural rebozados con masa crujiente dorada y salsa tártara.',
      rating: 4.6,
      tags: ['snack'],
      customizable: false
    },
    {
      id: 'side-4',
      name: 'Alitas de Pollo Especiadas BBQ (6 uds)',
      category: 'raciones',
      price: 5.20,
      image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80',
      description: 'Alitas marinadas con especias orientales y asadas al punto, glaseadas con salsa barbacoa ahumada.',
      rating: 4.9,
      tags: ['halal', 'popular'],
      customizable: false
    },

    // BEBIDAS & POSTRES
    {
      id: 'bev-1',
      name: 'Ayran Turco Tradicional (250ml)',
      category: 'bebidas',
      price: 1.80,
      image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
      description: 'Bebida refrescante tradicional de yogur batido con agua y un toque sutil de sal. El maridaje perfecto para el kebab.',
      rating: 4.9,
      tags: ['tradicional'],
      customizable: false
    },
    {
      id: 'bev-2',
      name: 'Refrescos Variados 33cl',
      category: 'bebidas',
      price: 1.70,
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80',
      description: 'Coca-Cola Normal, Zero, Fanta Naranja, Fanta Limón, Nestea, Aquarius o Sprite muy fríos.',
      rating: 4.8,
      tags: ['bebida'],
      customizable: false
    },
    {
      id: 'bev-3',
      name: 'Refresco Familiar 2 Litros',
      category: 'bebidas',
      price: 3.20,
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
      description: 'Botella de 2L a elegir: Coca-Cola, Coca-Cola Zero o Fanta Naranja.',
      rating: 4.8,
      tags: ['bebida'],
      customizable: false
    },
    {
      id: 'dessert-1',
      name: 'Baklava Turco Artesanal de Pistacho (3 uds)',
      category: 'bebidas',
      price: 3.50,
      image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80',
      description: 'Milhojas de pasta filo rellenas de pistachos picados de primera calidad, bañadas en almíbar de azahar casero.',
      rating: 5.0,
      tags: ['dulce', 'top', 'artesanal'],
      customizable: false
    },
    {
      id: 'dessert-2',
      name: 'Tarta de Queso Casera',
      category: 'bebidas',
      price: 3.80,
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
      description: 'Tarta de queso horneada cremosa con base de galleta y coulis de frutos rojos.',
      rating: 4.8,
      tags: ['dulce'],
      customizable: false
    }
  ];

  // --- SPECIAL OFFERS DATA ---
  const offersData = [
    {
      id: 'offer-1',
      badge: '🔥 SÚPER OFERTA',
      title: 'Menú Döner Completo',
      subtitle: 'Döner Kebab grande + Patatas + Bebida 33cl',
      price: 7.50,
      oldPrice: 9.00,
      description: 'El clásico indiscutible. Elige tu carne preferida con pan turco caliente, ración de patatas doradas y tu refresco favorito.',
      image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80',
      itemId: 'kebab-1'
    },
    {
      id: 'offer-2',
      badge: '⭐ COMBO PAREJA',
      title: 'Combo Dürum Pareja',
      subtitle: '2 Dürums Gigantes + Patatas Grandes + 2 Bebidas + 2 Salsas',
      price: 14.50,
      oldPrice: 18.00,
      description: 'Ideal para dos personas. 2 dürums con receta completa, una gran ración de patatas y dos refrescos bien fríos.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
      itemId: 'kebab-2'
    },
    {
      id: 'offer-3',
      badge: '🍕 PIZZA COMBO',
      title: 'Combo Familiar 2 Pizzas',
      subtitle: '2 Pizzas Medianas a elegir + Bebida 2L',
      price: 18.50,
      oldPrice: 22.50,
      description: 'Disfruta de nuestras pizzas de masa madre recién horneadas con una botella de 2L para compartir en familia.',
      image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
      itemId: 'pizza-1'
    },
    {
      id: 'offer-4',
      badge: '👶 MENÚ INFANTIL',
      title: 'Menú Peques Kebab Box',
      subtitle: 'Kebab Box o Nuggets + Patatas + Zumo + Sorpresa',
      price: 5.50,
      oldPrice: 6.80,
      description: 'El favorito de los niños. Pollo suave o nuggets crujientes con patatas, zumo de frutas y pequeño detalle.',
      image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
      itemId: 'kebab-5'
    }
  ];

  // --- REVIEWS DATA ---
  const reviewsData = [
    {
      name: 'Carlos Santamaría',
      rating: 5,
      date: 'Hace 2 días',
      type: 'Local Guide en Google',
      comment: 'El mejor kebab de todo Camargo y Maliaño sin discusión. La carne de ternera tiene un sabor auténtico y el pan de pita se nota que es casero. El envío llegó en 25 minutos super caliente.'
    },
    {
      name: 'Laura Gómez',
      rating: 5,
      date: 'Hace 1 semana',
      type: 'Cliente habitual',
      comment: 'La pizza especial de kebab con salsa blanca es una auténtica pasada de buena. Masa fina, crujiente y nada grasienta. Personal muy educado y rápido.'
    },
    {
      name: 'Javier Revuelta',
      rating: 5,
      date: 'Hace 2 semanas',
      type: 'Local Guide en Google',
      comment: 'Llevamos años pidiendo a domicilio los fines de semana. Las raciones son súper generosas, los falafels muy ricos para mi pareja vegetariana y la salsa picante es de 10.'
    },
    {
      name: 'Sonia Fernández',
      rating: 5,
      date: 'Hace 3 semanas',
      type: 'Cliente verificado',
      comment: 'Atención impecable. Hicimos un pedido grande para el fútbol con amigos por WhatsApp y en media hora estaba todo en casa perfecto con las salsas que pedimos. 100% recomendado.'
    }
  ];

  // --- APPLICATION STATE ---
  let state = {
    cart: JSON.parse(localStorage.getItem('maliano_kebab_cart') || '[]'),
    orderType: 'delivery', // 'delivery' or 'pickup'
    selectedCategory: 'all',
    searchQuery: '',
    dietaryFilter: 'all',
    deliveryCost: 2.00,
    freeDeliveryThreshold: 15.00,
    activeItemForModal: null
  };

  // --- DOM SELECTORS ---
  const menuContainer = document.getElementById('menu-grid');
  const offersContainer = document.getElementById('offers-grid');
  const reviewsContainer = document.getElementById('reviews-grid');
  const searchInput = document.getElementById('search-input');
  const categoryTabs = document.querySelectorAll('.category-tab');
  const dietaryPills = document.querySelectorAll('.dietary-filter-btn');
  
  const cartDrawer = document.getElementById('cart-drawer');
  const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
  const cartToggleBtns = document.querySelectorAll('.cart-toggle-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartItemsContainer = document.getElementById('cart-items');
  const cartCountBadges = document.querySelectorAll('.cart-count-badge');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartDeliveryEl = document.getElementById('cart-delivery-cost');
  const cartTotalEl = document.getElementById('cart-total');
  const freeDeliveryText = document.getElementById('free-delivery-text');
  const freeDeliveryProgressBar = document.getElementById('free-delivery-bar');
  const emptyCartState = document.getElementById('empty-cart-state');
  const cartActionsContainer = document.getElementById('cart-actions-container');
  
  const deliveryTypeBtns = document.querySelectorAll('.delivery-type-toggle');
  const whatsappOrderBtn = document.getElementById('btn-order-whatsapp');
  const checkoutOnlineBtn = document.getElementById('btn-checkout-online');
  
  // Customization Modal Elements
  const customModal = document.getElementById('customization-modal');
  const customModalBackdrop = document.getElementById('customization-modal-backdrop');
  const customModalClose = document.getElementById('custom-modal-close');
  const customItemTitle = document.getElementById('custom-item-title');
  const customItemDesc = document.getElementById('custom-item-desc');
  const customItemPrice = document.getElementById('custom-item-price');
  const customItemImg = document.getElementById('custom-item-img');
  const customOptionsContainer = document.getElementById('custom-options-container');
  const customModalAddBtn = document.getElementById('custom-modal-add-btn');
  const customModalTotalPrice = document.getElementById('custom-modal-total-price');

  // Checkout Modal Elements
  const checkoutModal = document.getElementById('checkout-modal');
  const checkoutModalClose = document.getElementById('checkout-modal-close');
  const checkoutForm = document.getElementById('checkout-form');
  
  // Order Confirmation / Tracker Modal
  const trackerModal = document.getElementById('tracker-modal');
  const trackerModalClose = document.getElementById('tracker-modal-close');
  
  // Delivery Checker
  const checkZipBtn = document.getElementById('btn-check-zip');
  const zipInput = document.getElementById('zip-input');
  const zipResultAlert = document.getElementById('zip-result');

  // Add Review Modal
  const btnOpenReviewModal = document.getElementById('btn-open-review-modal');
  const reviewModal = document.getElementById('review-modal');
  const reviewModalClose = document.getElementById('review-modal-close');
  const reviewForm = document.getElementById('review-form');

  // Mobile Menu Toggle
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNavMenu = document.getElementById('mobile-nav-menu');

  // --- INITIALIZATION ---
  renderMenu();
  renderOffers();
  renderReviews();
  updateCartUI();
  setupEventListeners();

  // --- FUNCTIONS ---

  function renderOffers() {
    if (!offersContainer) return;
    offersContainer.innerHTML = offersData.map(offer => `
      <div class="card-interactive bg-white rounded-2xl overflow-hidden border border-outline-variant/30 flex flex-col justify-between shadow-ambient-sm">
        <div class="img-zoom-container h-48 w-full bg-surface-container relative">
          <img src="${offer.image}" alt="${offer.title}" class="w-full h-full object-cover" loading="lazy">
          <span class="badge-offer absolute top-3 right-3 animate-float">${offer.badge}</span>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="font-heading font-bold text-lg text-on-surface mb-1">${offer.title}</h3>
            <p class="text-xs font-semibold text-secondary mb-2">${offer.subtitle}</p>
            <p class="text-sm text-on-surface-variant line-clamp-2 mb-4">${offer.description}</p>
          </div>
          <div class="pt-3 border-t border-surface-container flex items-center justify-between">
            <div>
              <span class="text-xs text-gray-400 line-through mr-1">${offer.oldPrice.toFixed(2)}€</span>
              <span class="font-heading font-bold text-2xl text-primary">${offer.price.toFixed(2)}€</span>
            </div>
            <button class="btn-primary py-2 px-4 text-sm add-offer-btn" data-item-id="${offer.itemId}" data-offer-title="${offer.title}" data-offer-price="${offer.price}">
              <span class="material-symbols-outlined text-base">add_shopping_cart</span>
              Pedir
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Attach offer buttons
    document.querySelectorAll('.add-offer-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const itemId = btn.dataset.itemId;
        const offerTitle = btn.dataset.offerTitle;
        const offerPrice = parseFloat(btn.dataset.offerPrice);
        const item = menuData.find(m => m.id === itemId);
        if (item) {
          if (item.customizable) {
            openCustomizationModal(item, { customTitle: offerTitle, customPrice: offerPrice });
          } else {
            addToCart({
              id: item.id + '-offer',
              name: offerTitle,
              price: offerPrice,
              quantity: 1,
              image: item.image,
              customizations: ['Oferta Especial']
            });
            showToast(`¡Añadido ${offerTitle} a tu cesta!`, 'success');
          }
        }
      });
    });
  }

  function renderMenu() {
    if (!menuContainer) return;
    
    let filtered = menuData.filter(item => {
      const matchesCategory = state.selectedCategory === 'all' || item.category === state.selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(state.searchQuery.toLowerCase());
      const matchesDietary = state.dietaryFilter === 'all' || (item.tags && item.tags.includes(state.dietaryFilter));
      return matchesCategory && matchesSearch && matchesDietary;
    });

    if (filtered.length === 0) {
      menuContainer.innerHTML = `
        <div class="col-span-full py-16 text-center text-on-surface-variant">
          <span class="material-symbols-outlined text-6xl text-outline mb-3">search_off</span>
          <h3 class="font-heading font-bold text-xl text-on-surface">No encontramos platos con esos criterios</h3>
          <p class="text-sm mt-1">Prueba a buscar con otras palabras o selecciona "Todo el Menú".</p>
          <button id="reset-filter-btn" class="btn-secondary py-2 px-6 mt-4 text-sm">Ver Todo el Menú</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filter-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.selectedCategory = 'all';
          state.searchQuery = '';
          state.dietaryFilter = 'all';
          if (searchInput) searchInput.value = '';
          categoryTabs.forEach(t => t.classList.toggle('active', t.dataset.category === 'all'));
          dietaryPills.forEach(p => p.classList.toggle('bg-primary', p.dataset.dietary === 'all'));
          renderMenu();
        });
      }
      return;
    }

    menuContainer.innerHTML = filtered.map(item => {
      const isVeg = item.tags && item.tags.includes('vegetariano');
      const isSpicy = item.tags && item.tags.includes('picante');
      const isHalal = item.tags && item.tags.includes('halal');

      return `
        <div class="card-interactive bg-white rounded-2xl overflow-hidden border border-outline-variant/30 flex flex-col justify-between shadow-ambient-sm">
          <div class="img-zoom-container h-48 w-full bg-surface-container relative">
            <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" loading="lazy">
            <div class="absolute top-3 left-3 flex flex-wrap gap-1">
              ${isHalal ? '<span class="badge-dietary badge-dietary-halal">100% Halal</span>' : ''}
              ${isVeg ? '<span class="badge-dietary badge-dietary-veg">🌱 Vegetariano</span>' : ''}
              ${isSpicy ? '<span class="badge-dietary badge-dietary-spicy">🌶️ Picante</span>' : ''}
            </div>
            <div class="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold font-heading flex items-center gap-1 shadow-sm text-tertiary">
              <span class="material-symbols-outlined text-amber-500 text-sm">star</span>
              ${item.rating}
            </div>
          </div>
          
          <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
              <h3 class="font-heading font-bold text-lg text-on-surface mb-2 leading-snug">${item.name}</h3>
              <p class="text-sm text-on-surface-variant line-clamp-3 mb-4 leading-relaxed">${item.description}</p>
            </div>
            
            <div class="pt-3 border-t border-surface-container flex items-center justify-between gap-2">
              <span class="font-heading font-extrabold text-2xl text-primary">${item.price.toFixed(2)}€</span>
              
              <div class="flex items-center gap-2">
                ${item.customizable ? `
                  <button class="btn-secondary py-2 px-3 text-xs md:text-sm font-semibold customize-item-btn" data-item-id="${item.id}">
                    <span class="material-symbols-outlined text-base">tune</span>
                    Personalizar
                  </button>
                ` : ''}
                <button class="btn-primary py-2 px-3.5 text-xs md:text-sm font-bold quick-add-btn" data-item-id="${item.id}" title="Añadir a la cesta">
                  <span class="material-symbols-outlined text-base">add</span>
                  Añadir
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach listeners for customize & quick-add
    document.querySelectorAll('.customize-item-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = menuData.find(m => m.id === btn.dataset.itemId);
        if (item) openCustomizationModal(item);
      });
    });

    document.querySelectorAll('.quick-add-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = menuData.find(m => m.id === btn.dataset.itemId);
        if (!item) return;
        if (item.customizable) {
          openCustomizationModal(item);
        } else {
          addToCart({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1,
            image: item.image,
            customizations: []
          });
          showToast(`¡Añadido ${item.name} a la cesta!`, 'success');
        }
      });
    });
  }

  function renderReviews() {
    if (!reviewsContainer) return;
    reviewsContainer.innerHTML = reviewsData.map(rev => `
      <div class="bg-white p-6 rounded-2xl border border-outline-variant/30 shadow-ambient-sm flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-1 text-amber-500">
              ${Array(rev.rating).fill('<span class="material-symbols-outlined text-lg" style="font-variation-settings: \'FILL\' 1;">star</span>').join('')}
            </div>
            <span class="text-xs text-gray-400 font-medium">${rev.date}</span>
          </div>
          <p class="text-sm text-on-surface-variant italic mb-4 leading-relaxed">"${rev.comment}"</p>
        </div>
        <div class="flex items-center gap-3 pt-3 border-t border-surface-container">
          <div class="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-heading font-bold text-base">
            ${rev.name.charAt(0)}
          </div>
          <div>
            <h4 class="font-heading font-bold text-sm text-on-surface">${rev.name}</h4>
            <p class="text-xs text-gray-500">${rev.type}</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  // --- CUSTOMIZATION MODAL LOGIC ---
  function openCustomizationModal(item, override = {}) {
    state.activeItemForModal = {
      ...item,
      overrideTitle: override.customTitle || item.name,
      overridePrice: override.customPrice || item.price,
      selectedMeat: item.options?.meats?.[0] || 'Carne Mixta',
      selectedSauces: ['Salsa blanca de yogur y ajo'],
      selectedExtras: [],
      notes: '',
      quantity: 1
    };

    const cur = state.activeItemForModal;
    customItemTitle.textContent = cur.overrideTitle;
    customItemDesc.textContent = cur.description;
    customItemImg.src = cur.image;

    // Render Options (Meats, Sauces, Extras)
    let html = '';

    // Meat selection
    if (item.options?.meats?.length) {
      html += `
        <div class="mb-5">
          <h4 class="font-heading font-bold text-sm text-on-surface mb-2.5 flex items-center gap-1.5">
            <span class="material-symbols-outlined text-primary text-base">kebab_dining</span>
            1. Elige el tipo de carne:
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${item.options.meats.map((meat, idx) => `
              <label class="flex items-center gap-2 p-3 rounded-xl border border-outline-variant/40 bg-surface hover:bg-surface-container cursor-pointer transition-colors">
                <input type="radio" name="custom-meat" value="${meat}" ${idx === 0 ? 'checked' : ''} class="text-primary focus:ring-primary h-4 w-4">
                <span class="text-sm font-medium text-on-surface">${meat}</span>
              </label>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Sauces selection (multiple)
    if (item.options?.sauces?.length) {
      html += `
        <div class="mb-5">
          <h4 class="font-heading font-bold text-sm text-on-surface mb-2.5 flex items-center gap-1.5">
            <span class="material-symbols-outlined text-secondary text-base">soup_kitchen</span>
            2. Elige tus salsas caseras (hasta 3):
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${item.options.sauces.map((sauce, idx) => `
              <label class="flex items-center gap-2 p-3 rounded-xl border border-outline-variant/40 bg-surface hover:bg-surface-container cursor-pointer transition-colors">
                <input type="checkbox" name="custom-sauce" value="${sauce}" ${idx === 0 ? 'checked' : ''} class="text-secondary focus:ring-secondary rounded h-4 w-4">
                <span class="text-sm font-medium text-on-surface">${sauce}</span>
              </label>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Extras
    if (item.options?.extras?.length) {
      html += `
        <div class="mb-5">
          <h4 class="font-heading font-bold text-sm text-on-surface mb-2.5 flex items-center gap-1.5">
            <span class="material-symbols-outlined text-primary text-base">add_circle</span>
            3. Añade extras especiales:
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${item.options.extras.map(extra => `
              <label class="flex items-center justify-between p-3 rounded-xl border border-outline-variant/40 bg-surface hover:bg-surface-container cursor-pointer transition-colors">
                <div class="flex items-center gap-2">
                  <input type="checkbox" name="custom-extra" value="${extra.name}" data-price="${extra.price}" class="text-primary focus:ring-primary rounded h-4 w-4">
                  <span class="text-sm font-medium text-on-surface">${extra.name}</span>
                </div>
                <span class="text-xs font-bold text-primary font-heading">+${extra.price.toFixed(2)}€</span>
              </label>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Special Kitchen Notes
    html += `
      <div class="mb-4">
        <label for="custom-kitchen-notes" class="block font-heading font-bold text-sm text-on-surface mb-1.5">
          Instrucciones para la cocina (opcional):
        </label>
        <input type="text" id="custom-kitchen-notes" placeholder="Ej: Sin cebolla, carne muy tostada, salsas aparte..." class="w-full text-sm p-3 rounded-xl border border-outline-variant/40 bg-surface focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary">
      </div>
    `;

    customOptionsContainer.innerHTML = html;
    updateModalPrice();

    // Attach change listeners to update modal price
    customOptionsContainer.querySelectorAll('input').forEach(input => {
      input.addEventListener('change', updateModalPrice);
    });

    customModal.classList.remove('hidden');
    customModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function updateModalPrice() {
    if (!state.activeItemForModal) return;
    let base = state.activeItemForModal.overridePrice;
    
    // Extras sum
    const checkedExtras = customOptionsContainer.querySelectorAll('input[name="custom-extra"]:checked');
    let extraTotal = 0;
    checkedExtras.forEach(chk => {
      extraTotal += parseFloat(chk.dataset.price || 0);
    });

    const total = (base + extraTotal) * (state.activeItemForModal.quantity || 1);
    if (customModalTotalPrice) {
      customModalTotalPrice.textContent = `${total.toFixed(2)}€`;
    }
  }

  function closeCustomModal() {
    customModal.classList.add('hidden');
    customModal.classList.remove('flex');
    document.body.style.overflow = 'auto';
    state.activeItemForModal = null;
  }

  // --- CART MANAGEMENT ---
  function addToCart(cartItem) {
    // Generate an ID based on item and customizations
    const customKey = `${cartItem.id}_${(cartItem.customizations || []).join('-')}_${cartItem.notes || ''}`;
    const existingIndex = state.cart.findIndex(i => i.cartKey === customKey);

    if (existingIndex > -1) {
      state.cart[existingIndex].quantity += cartItem.quantity;
    } else {
      state.cart.push({
        ...cartItem,
        cartKey: customKey
      });
    }

    saveCart();
    updateCartUI();
  }

  function removeFromCart(cartKey) {
    state.cart = state.cart.filter(item => item.cartKey !== cartKey);
    saveCart();
    updateCartUI();
  }

  function updateCartQuantity(cartKey, delta) {
    const item = state.cart.find(i => i.cartKey === cartKey);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(cartKey);
    } else {
      saveCart();
      updateCartUI();
    }
  }

  function saveCart() {
    localStorage.setItem('maliano_kebab_cart', JSON.stringify(state.cart));
  }

  function updateCartUI() {
    const totalCount = state.cart.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = state.cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    
    // Delivery calculation
    let delivery = 0;
    if (state.orderType === 'delivery') {
      delivery = subtotal >= state.freeDeliveryThreshold || subtotal === 0 ? 0.00 : state.deliveryCost;
    }

    const grandTotal = subtotal + delivery;

    // Badges update
    cartCountBadges.forEach(b => {
      b.textContent = totalCount;
      b.classList.toggle('hidden', totalCount === 0);
    });

    // Subtotal & totals
    if (cartSubtotalEl) cartSubtotalEl.textContent = `${subtotal.toFixed(2)}€`;
    if (cartDeliveryEl) cartDeliveryEl.textContent = state.orderType === 'pickup' ? 'Gratis (Recoger)' : (delivery === 0 ? '¡Gratis!' : `${delivery.toFixed(2)}€`);
    if (cartTotalEl) cartTotalEl.textContent = `${grandTotal.toFixed(2)}€`;

    // Free delivery progress
    if (freeDeliveryText && freeDeliveryProgressBar) {
      if (state.orderType === 'pickup') {
        freeDeliveryText.innerHTML = '🏪 <strong>Recogida en local:</strong> Sin pedido mínimo ni coste de envío.';
        freeDeliveryProgressBar.style.width = '100%';
      } else if (subtotal >= state.freeDeliveryThreshold) {
        freeDeliveryText.innerHTML = '🎉 ¡Tienes <strong>ENVÍO GRATIS</strong> a domicilio!';
        freeDeliveryProgressBar.style.width = '100%';
      } else {
        const remaining = (state.freeDeliveryThreshold - subtotal).toFixed(2);
        const percent = Math.min(100, (subtotal / state.freeDeliveryThreshold) * 100);
        freeDeliveryText.innerHTML = `Te faltan <strong>${remaining}€</strong> para <strong>ENVÍO GRATIS</strong>`;
        freeDeliveryProgressBar.style.width = `${percent}%`;
      }
    }

    // Render cart items
    if (cartItemsContainer) {
      if (state.cart.length === 0) {
        emptyCartState?.classList.remove('hidden');
        cartActionsContainer?.classList.add('hidden');
        cartItemsContainer.innerHTML = '';
      } else {
        emptyCartState?.classList.add('hidden');
        cartActionsContainer?.classList.remove('hidden');
        cartItemsContainer.innerHTML = state.cart.map(item => `
          <div class="p-3.5 bg-surface rounded-xl border border-outline-variant/30 flex gap-3 items-center">
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-lg object-cover flex-shrink-0">
            <div class="flex-1 min-w-0">
              <div class="flex justify-between items-start">
                <h4 class="font-heading font-bold text-sm text-on-surface truncate">${item.name}</h4>
                <button class="text-gray-400 hover:text-primary transition-colors delete-cart-item ml-1" data-cart-key="${item.cartKey}">
                  <span class="material-symbols-outlined text-base">close</span>
                </button>
              </div>
              
              ${item.customizations && item.customizations.length ? `
                <p class="text-xs text-on-surface-variant line-clamp-1 mt-0.5">${item.customizations.join(' • ')}</p>
              ` : ''}
              
              ${item.notes ? `
                <p class="text-xs text-amber-700 italic line-clamp-1 mt-0.5">Nota: ${item.notes}</p>
              ` : ''}

              <div class="flex justify-between items-center mt-2">
                <span class="font-heading font-bold text-sm text-primary">${(item.price * item.quantity).toFixed(2)}€</span>
                <div class="flex items-center gap-1 bg-white border border-outline-variant/40 rounded-lg p-0.5">
                  <button class="w-6 h-6 flex items-center justify-center text-on-surface hover:bg-surface-container rounded font-bold text-sm qty-minus-btn" data-cart-key="${item.cartKey}">-</button>
                  <span class="w-6 text-center font-heading font-bold text-xs">${item.quantity}</span>
                  <button class="w-6 h-6 flex items-center justify-center text-on-surface hover:bg-surface-container rounded font-bold text-sm qty-plus-btn" data-cart-key="${item.cartKey}">+</button>
                </div>
              </div>
            </div>
          </div>
        `).join('');

        // Attach buttons
        cartItemsContainer.querySelectorAll('.delete-cart-item').forEach(btn => {
          btn.addEventListener('click', () => removeFromCart(btn.dataset.cartKey));
        });
        cartItemsContainer.querySelectorAll('.qty-minus-btn').forEach(btn => {
          btn.addEventListener('click', () => updateCartQuantity(btn.dataset.cartKey, -1));
        });
        cartItemsContainer.querySelectorAll('.qty-plus-btn').forEach(btn => {
          btn.addEventListener('click', () => updateCartQuantity(btn.dataset.cartKey, 1));
        });
      }
    }
  }

  function toggleCart(open = true) {
    if (open) {
      cartDrawerOverlay.classList.remove('hidden');
      setTimeout(() => {
        cartDrawerOverlay.classList.remove('opacity-0');
        cartDrawer.classList.add('open');
      }, 10);
      document.body.style.overflow = 'hidden';
    } else {
      cartDrawer.classList.remove('open');
      cartDrawerOverlay.classList.add('opacity-0');
      setTimeout(() => {
        cartDrawerOverlay.classList.add('hidden');
        document.body.style.overflow = 'auto';
      }, 300);
    }
  }

  // --- WHATSAPP ORDER GENERATOR ---
  function sendOrderViaWhatsApp() {
    if (state.cart.length === 0) {
      showToast('Tu cesta está vacía. Añade platos para pedir.', 'info');
      return;
    }

    const subtotal = state.cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    const delivery = state.orderType === 'delivery' ? (subtotal >= state.freeDeliveryThreshold ? 0 : state.deliveryCost) : 0;
    const total = subtotal + delivery;

    let msg = `*NUEVO PEDIDO - MALIAÑO DONER KEBAB PIZZERÍA*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `*Tipo de Pedido:* ${state.orderType === 'delivery' ? '🛵 A Domicilio' : '🏪 Recoger en Local'}\n\n`;
    msg += `*PRODUCTOS:*\n`;

    state.cart.forEach((item, i) => {
      msg += `• *${item.quantity}x ${item.name}* - ${(item.price * item.quantity).toFixed(2)}€\n`;
      if (item.customizations && item.customizations.length) {
        msg += `   ↳ _${item.customizations.join(', ')}_\n`;
      }
      if (item.notes) {
        msg += `   ↳ _Nota: ${item.notes}_\n`;
      }
    });

    msg += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `*Subtotal:* ${subtotal.toFixed(2)}€\n`;
    if (state.orderType === 'delivery') {
      msg += `*Envío:* ${delivery === 0 ? 'GRATIS' : `${delivery.toFixed(2)}€`}\n`;
    }
    msg += `*TOTAL A PAGAR:* *${total.toFixed(2)}€*\n\n`;
    msg += `Por favor, envíame tus datos para confirmar:\n`;
    msg += `👤 *Nombre:* \n`;
    if (state.orderType === 'delivery') {
      msg += `📍 *Dirección completa y piso/puerta:* \n`;
      msg += `📮 *Código Postal:* \n`;
    }
    msg += `💳 *Forma de pago:* (Efectivo / Tarjeta / Bizum)\n`;

    const encoded = encodeURIComponent(msg);
    const phone = "34942000000"; // Phone number placeholder
    window.open(`https://wa.me/${phone}?text=${encoded}`, '_blank');
  }

  // --- CHECKOUT & TRACKER SIMULATION ---
  function handleOnlineCheckoutSubmit(e) {
    e.preventDefault();
    const formData = new FormData(checkoutForm);
    const orderDetails = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      address: formData.get('address'),
      notes: formData.get('notes'),
      payment: formData.get('payment'),
      items: [...state.cart],
      total: cartTotalEl.textContent,
      ticketNum: 'MK-' + Math.floor(100000 + Math.random() * 900000)
    };

    // Close checkout modal & cart
    checkoutModal.classList.add('hidden');
    checkoutModal.classList.remove('flex');
    toggleCart(false);

    // Clear cart
    state.cart = [];
    saveCart();
    updateCartUI();

    // Open Live Order Tracker
    openOrderTracker(orderDetails);
  }

  function openOrderTracker(order) {
    document.getElementById('tracker-ticket').textContent = order.ticketNum;
    document.getElementById('tracker-customer-name').textContent = order.name;
    document.getElementById('tracker-address').textContent = state.orderType === 'delivery' ? (order.address || 'Camargo / Maliaño') : 'Recogida en Calle Menéndez Pelayo 27';
    document.getElementById('tracker-total').textContent = order.total;

    trackerModal.classList.remove('hidden');
    trackerModal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    // Live Step Simulation
    const step1 = document.getElementById('track-step-1');
    const step2 = document.getElementById('track-step-2');
    const step3 = document.getElementById('track-step-3');
    const step4 = document.getElementById('track-step-4');

    // Reset steps
    [step1, step2, step3, step4].forEach(s => {
      s.classList.remove('bg-primary', 'text-white');
      s.classList.add('bg-surface-container', 'text-gray-400');
    });

    step1.classList.add('bg-primary', 'text-white');
    step1.classList.remove('bg-surface-container', 'text-gray-400');

    setTimeout(() => {
      step2.classList.add('bg-primary', 'text-white');
      step2.classList.remove('bg-surface-container', 'text-gray-400');
      showToast('👨‍🍳 ¡Tu pedido ha entrado en cocina!', 'info');
    }, 4000);

    setTimeout(() => {
      step3.classList.add('bg-primary', 'text-white');
      step3.classList.remove('bg-surface-container', 'text-gray-400');
      showToast('🛵 ¡El repartidor va de camino a tu dirección!', 'info');
    }, 9000);
  }

  // --- DELIVERY ZONE CHECKER ---
  function checkDeliveryZone() {
    const zip = zipInput.value.trim();
    if (!zip) {
      zipResultAlert.innerHTML = `
        <div class="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm flex items-center gap-2">
          <span class="material-symbols-outlined">warning</span>
          Por favor, introduce tu código postal o barrio.
        </div>
      `;
      zipResultAlert.classList.remove('hidden');
      return;
    }

    const validZones = ['39600', '39610', '39611', '39613', '39608', 'maliaño', 'muriedas', 'camargo', 'herrera', 'cacicedo', 'revilla', 'igollo'];
    const isAvailable = validZones.some(z => zip.toLowerCase().includes(z));

    if (isAvailable) {
      zipResultAlert.innerHTML = `
        <div class="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-900 text-sm flex items-start gap-3">
          <span class="material-symbols-outlined text-emerald-600 text-2xl flex-shrink-0">check_circle</span>
          <div>
            <h4 class="font-heading font-bold text-emerald-900">¡Repartimos en tu zona!</h4>
            <p class="mt-0.5 text-xs text-emerald-800">Entrega rápida en <strong>30-45 minutos</strong>. Pedido mínimo 10€ (<strong>Envío GRATIS</strong> a partir de 15€).</p>
            <a href="#menu" class="inline-block mt-2 font-heading font-bold text-xs text-emerald-900 underline">Ir al menú y pedir ahora &rarr;</a>
          </div>
        </div>
      `;
    } else {
      zipResultAlert.innerHTML = `
        <div class="p-4 bg-orange-50 border border-orange-200 rounded-xl text-orange-900 text-sm flex items-start gap-3">
          <span class="material-symbols-outlined text-secondary text-2xl flex-shrink-0">info</span>
          <div>
            <h4 class="font-heading font-bold text-orange-900">Zona en el límite de reparto</h4>
            <p class="mt-0.5 text-xs text-orange-800">Para códigos postales fuera de Camargo centro, puedes llamarnos al <strong>942 25 00 00</strong> o seleccionar recogida en local con un 10% de descuento.</p>
          </div>
        </div>
      `;
    }
    zipResultAlert.classList.remove('hidden');
  }

  // --- TOAST SYSTEM ---
  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'toast-success' : 'toast-info'}`;
    toast.innerHTML = `
      <span class="material-symbols-outlined ${type === 'success' ? 'text-emerald-400' : 'text-blue-400'}">
        ${type === 'success' ? 'check_circle' : 'info'}
      </span>
      <span>${message}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // --- EVENT LISTENERS ---
  function setupEventListeners() {
    // Category Tabs
    categoryTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        categoryTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        state.selectedCategory = tab.dataset.category;
        renderMenu();
      });
    });

    // Dietary Filter Pills
    dietaryPills.forEach(pill => {
      pill.addEventListener('click', () => {
        dietaryPills.forEach(p => {
          p.classList.remove('bg-primary', 'text-white');
          p.classList.add('bg-white', 'text-on-surface');
        });
        pill.classList.add('bg-primary', 'text-white');
        pill.classList.remove('bg-white', 'text-on-surface');
        state.dietaryFilter = pill.dataset.dietary;
        renderMenu();
      });
    });

    // Search input with debounce
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderMenu();
      });
    }

    // Cart Drawer Toggle
    cartToggleBtns.forEach(btn => {
      btn.addEventListener('click', () => toggleCart(true));
    });
    cartCloseBtn?.addEventListener('click', () => toggleCart(false));
    cartDrawerOverlay?.addEventListener('click', () => toggleCart(false));

    // Delivery Type Switcher (Delivery vs Pickup)
    deliveryTypeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        deliveryTypeBtns.forEach(b => {
          b.classList.remove('bg-primary', 'text-white');
          b.classList.add('bg-surface-container', 'text-on-surface');
        });
        btn.classList.add('bg-primary', 'text-white');
        btn.classList.remove('bg-surface-container', 'text-on-surface');
        state.orderType = btn.dataset.type;
        updateCartUI();
      });
    });

    // Customization Modal Add Button
    customModalAddBtn?.addEventListener('click', () => {
      if (!state.activeItemForModal) return;
      const cur = state.activeItemForModal;
      
      const selectedMeat = customOptionsContainer.querySelector('input[name="custom-meat"]:checked')?.value || 'Carne Mixta';
      
      const selectedSauces = [];
      customOptionsContainer.querySelectorAll('input[name="custom-sauce"]:checked').forEach(c => selectedSauces.push(c.value));
      
      const selectedExtras = [];
      let extraPrice = 0;
      customOptionsContainer.querySelectorAll('input[name="custom-extra"]:checked').forEach(c => {
        selectedExtras.push(c.value);
        extraPrice += parseFloat(c.dataset.price || 0);
      });

      const notes = document.getElementById('custom-kitchen-notes')?.value.trim() || '';

      const customizations = [
        selectedMeat,
        ...(selectedSauces.length ? [`Salsas: ${selectedSauces.join(', ')}`] : []),
        ...(selectedExtras.length ? [`Extras: ${selectedExtras.join(', ')}`] : [])
      ];

      addToCart({
        id: cur.id,
        name: cur.overrideTitle,
        price: cur.overridePrice + extraPrice,
        quantity: 1,
        image: cur.image,
        customizations: customizations,
        notes: notes
      });

      showToast(`¡Añadido ${cur.overrideTitle} personalizado!`, 'success');
      closeCustomModal();
    });

    customModalClose?.addEventListener('click', closeCustomModal);
    customModalBackdrop?.addEventListener('click', closeCustomModal);

    // WhatsApp Order Button
    whatsappOrderBtn?.addEventListener('click', sendOrderViaWhatsApp);

    // Checkout Online Button
    checkoutOnlineBtn?.addEventListener('click', () => {
      if (state.cart.length === 0) {
        showToast('Tu cesta está vacía', 'info');
        return;
      }
      checkoutModal.classList.remove('hidden');
      checkoutModal.classList.add('flex');
      document.getElementById('checkout-modal-total').textContent = cartTotalEl.textContent;
    });

    checkoutModalClose?.addEventListener('click', () => {
      checkoutModal.classList.add('hidden');
      checkoutModal.classList.remove('flex');
    });

    checkoutForm?.addEventListener('submit', handleOnlineCheckoutSubmit);

    // Order Tracker Close
    trackerModalClose?.addEventListener('click', () => {
      trackerModal.classList.add('hidden');
      trackerModal.classList.remove('flex');
      document.body.style.overflow = 'auto';
    });

    // Check Zip
    checkZipBtn?.addEventListener('click', checkDeliveryZone);
    zipInput?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') checkDeliveryZone();
    });

    // Review Modal
    btnOpenReviewModal?.addEventListener('click', () => {
      reviewModal.classList.remove('hidden');
      reviewModal.classList.add('flex');
    });
    reviewModalClose?.addEventListener('click', () => {
      reviewModal.classList.add('hidden');
      reviewModal.classList.remove('flex');
    });
    reviewForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('review-name').value;
      const comment = document.getElementById('review-comment').value;
      const rating = parseInt(document.getElementById('review-rating').value);

      reviewsData.unshift({
        name: name,
        rating: rating,
        date: 'Hoy',
        type: 'Cliente verificado',
        comment: comment
      });

      renderReviews();
      reviewModal.classList.add('hidden');
      reviewModal.classList.remove('flex');
      reviewForm.reset();
      showToast('¡Gracias por tu reseña! Ya está visible.', 'success');
    });

    // Mobile Menu
    mobileMenuToggle?.addEventListener('click', () => {
      mobileNavMenu?.classList.toggle('hidden');
    });
    mobileNavMenu?.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNavMenu.classList.add('hidden');
      });
    });

    // Sticky Navbar shadow on scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar?.classList.add('shadow-md');
      } else {
        navbar?.classList.remove('shadow-md');
      }
    });
  }
});
