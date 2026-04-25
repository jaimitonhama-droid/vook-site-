/* === Vook · Loja de ebooks (HTML/CSS/JS puro) === */

// --- Catálogo ---
const ebooks = [
  {
    id: "1",
    title: "O Sussurro das Marés",
    author: "Helena Marques",
    price: 29.90,
    category: "Romance",
    pages: 312, language: "Português", format: "PDF / EPUB", year: 2024,
    description: "Um romance silencioso sobre amor, distância e o som constante do oceano. Helena Marques constrói personagens que respiram entre as páginas, em uma narrativa que parece ter sido escrita à beira-mar.",
    cover: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "2",
    title: "Cartas para o Inverno",
    author: "Rafael Andrade",
    price: 24.90,
    category: "Ficção",
    pages: 198, language: "Português", format: "PDF / EPUB", year: 2023,
    description: "Trinta e duas cartas, escritas durante um inverno solitário em uma cabana no sul. Um livro pequeno, denso e iluminado, sobre o que dizemos quando não sabemos a quem dizer.",
    cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "3",
    title: "A Casa do Relojoeiro",
    author: "Beatriz Carvalho",
    price: 34.90,
    category: "Mistério",
    pages: 420, language: "Português", format: "PDF / EPUB", year: 2024,
    description: "Em uma cidade onde o tempo parou em 1923, uma jovem herda a casa do avô — um relojoeiro que talvez nunca tenha existido. Um mistério lento, atmosférico e inesquecível.",
    cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "4",
    title: "Os Jardins de Vidro",
    author: "Tomás Vieira",
    price: 32.90,
    category: "Fantasia",
    pages: 380, language: "Português", format: "PDF / EPUB", year: 2024,
    description: "Em um reino onde as plantas crescem em vidro e cantam quando o sol nasce, uma jardineira descobre que pode ouvir vozes que ninguém mais escuta. Uma fantasia delicada e brutal.",
    cover: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "5",
    title: "O Manual do Tempo Lento",
    author: "Clara Pinheiro",
    price: 27.90,
    category: "Autoajuda",
    pages: 220, language: "Português", format: "PDF / EPUB", year: 2023,
    description: "Um convite a desacelerar — não como receita, mas como prática. Clara Pinheiro escreve com a precisão de quem viveu cada parágrafo antes de colocá-lo no papel.",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "6",
    title: "Frequências",
    author: "Lucas Mendonça",
    price: 36.90,
    category: "Ficção Científica",
    pages: 460, language: "Português", format: "PDF / EPUB", year: 2024,
    description: "Em 2087, ouvir música tornou-se ilegal. Um técnico de rádio aposentado encontra uma fita cassete e decide quebrar a lei. Uma ficção científica humana, melódica e perigosa.",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "7",
    title: "Mãos de Pedra, Coração de Argila",
    author: "Marina Rocha",
    price: 28.90,
    category: "Biografia",
    pages: 290, language: "Português", format: "PDF / EPUB", year: 2022,
    description: "A vida da escultora portuguesa Inês Quaresma, contada por quem a conheceu na velhice. Uma biografia escrita com a paciência de quem talha pedra.",
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "8",
    title: "Antes do Café",
    author: "Diego Salgado",
    price: 22.90,
    category: "Crônica",
    pages: 168, language: "Português", format: "PDF / EPUB", year: 2024,
    description: "Pequenas crônicas de uma cidade que acorda. Diego Salgado escreve sobre porteiros, padarias, ônibus vazios e as conversas que ninguém escuta — mas que existem todas as manhãs.",
    cover: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "9",
    title: "A Última Lâmpada",
    author: "Sofia Albuquerque",
    price: 31.90,
    category: "Mistério",
    pages: 350, language: "Português", format: "PDF / EPUB", year: 2023,
    description: "Em uma vila onde a eletricidade falha toda madrugada, alguém apaga a última lâmpada acesa. Um mistério rural, denso, com personagens que carregam segredos antigos.",
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "10",
    title: "Mapas de um País Imaginário",
    author: "Eduardo Pessoa",
    price: 39.90,
    category: "Ensaios",
    pages: 410, language: "Português", format: "PDF / EPUB", year: 2024,
    description: "Doze ensaios sobre lugares que nunca existiram — e o que eles dizem sobre os que existem. Eduardo Pessoa atravessa literatura, geografia e memória com elegância e humor.",
    cover: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80"
  }
];

// --- Estado ---
const STORAGE_KEY = "vook_cart";
let cart = loadCart();

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (_) { return []; }
}
function saveCart() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (_) {}
}

// --- Util ---
const fmtBRL = (n) => "R$ " + n.toFixed(2).replace(".", ",");
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// --- Render catálogo ---
function renderGrid(query = "") {
  const grid = $("#grid");
  const empty = $("#empty-state");
  const subtitle = $("#section-subtitle");
  const title = $("#section-title");

  const q = query.trim().toLowerCase();
  const list = q
    ? ebooks.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q)
      )
    : ebooks;

  if (q) {
    title.textContent = "Resultados da busca";
    subtitle.textContent = `${list.length} ${list.length === 1 ? "livro encontrado" : "livros encontrados"} para "${query.trim()}".`;
  } else {
    title.textContent = "Destaques";
    subtitle.textContent = "Nossas leituras recomendadas para esta estação.";
  }

  grid.innerHTML = "";
  if (list.length === 0) {
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  list.forEach((b, i) => {
    const card = document.createElement("article");
    card.className = "card";
    card.style.animationDelay = (i * 70) + "ms";
    card.innerHTML = `
      <div class="card-cover">
        <img src="${b.cover}" alt="Capa do livro ${escapeHtml(b.title)}" loading="lazy" />
      </div>
      <p class="card-cat">${escapeHtml(b.category)}</p>
      <h3 class="card-title">${escapeHtml(b.title)}</h3>
      <p class="card-author">${escapeHtml(b.author)}</p>
      <p class="card-price">${fmtBRL(b.price)}</p>
    `;
    card.addEventListener("click", () => openProduct(b.id));
    grid.appendChild(card);
  });
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}

// --- Modal de produto ---
function openProduct(id) {
  const b = ebooks.find(x => x.id === id);
  if (!b) return;
  const body = $("#modal-body");
  body.innerHTML = `
    <div class="modal-cover">
      <img src="${b.cover}" alt="Capa do livro ${escapeHtml(b.title)}" />
    </div>
    <div class="modal-info">
      <span class="cat">${escapeHtml(b.category)}</span>
      <h2>${escapeHtml(b.title)}</h2>
      <p class="author">Por ${escapeHtml(b.author)}</p>
      <p class="desc">${escapeHtml(b.description)}</p>
      <div class="meta">
        <div><span>Páginas</span><span>${b.pages}</span></div>
        <div><span>Idioma</span><span>${escapeHtml(b.language)}</span></div>
        <div><span>Formato</span><span>${escapeHtml(b.format)}</span></div>
        <div><span>Ano</span><span>${b.year}</span></div>
      </div>
      <div class="price-row">
        <span class="price">${fmtBRL(b.price)}</span>
        <button class="btn btn-primary" id="add-to-cart-btn">Adicionar ao carrinho</button>
      </div>
    </div>
  `;
  $("#product-modal").hidden = false;
  document.body.style.overflow = "hidden";
  $("#add-to-cart-btn").addEventListener("click", () => {
    addToCart(b.id);
    closeProduct();
  });
}
function closeProduct() {
  $("#product-modal").hidden = true;
  document.body.style.overflow = "";
}

// --- Carrinho ---
function addToCart(id) {
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart();
  updateCartBadge();
  showToast("Ebook adicionado ao carrinho");
}
function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartBadge();
  renderCart();
}
function updateQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartBadge();
  renderCart();
}
function clearCart() {
  cart = [];
  saveCart();
  updateCartBadge();
  renderCart();
}

function updateCartBadge() {
  const total = cart.reduce((sum, c) => sum + c.qty, 0);
  const badge = $("#cart-badge");
  if (total > 0) {
    badge.textContent = total;
    badge.removeAttribute("data-empty");
  } else {
    badge.textContent = "";
    badge.setAttribute("data-empty", "true");
  }
}

function renderCart() {
  const body = $("#cart-body");
  const footer = $("#cart-footer");
  body.innerHTML = "";

  if (cart.length === 0) {
    footer.hidden = true;
    body.innerHTML = `
      <div class="cart-empty">
        <p><strong>Seu carrinho está vazio</strong></p>
        <p>Que tal explorar o catálogo?</p>
      </div>
    `;
    return;
  }

  let total = 0;
  cart.forEach((c) => {
    const b = ebooks.find(x => x.id === c.id);
    if (!b) return;
    total += b.price * c.qty;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${b.cover}" alt="${escapeHtml(b.title)}" />
      <div class="info">
        <h4>${escapeHtml(b.title)}</h4>
        <p class="a">${escapeHtml(b.author)}</p>
        <div class="qty">
          <button data-qty-dec="${b.id}" aria-label="Diminuir">−</button>
          <span>${c.qty}</span>
          <button data-qty-inc="${b.id}" aria-label="Aumentar">+</button>
        </div>
      </div>
      <div class="col-right">
        <span class="p">${fmtBRL(b.price * c.qty)}</span>
        <button class="remove" data-remove="${b.id}">Remover</button>
      </div>
    `;
    body.appendChild(row);
  });

  footer.hidden = false;
  $("#cart-total").textContent = fmtBRL(total);
}

// --- Drawer do carrinho ---
function openCart() {
  renderCart();
  $("#cart-drawer").hidden = false;
  document.body.style.overflow = "hidden";
}
function closeCart() {
  $("#cart-drawer").hidden = true;
  document.body.style.overflow = "";
}

// --- Toast ---
let toastTimer;
function showToast(message) {
  const t = $("#toast");
  t.textContent = message;
  t.hidden = false;
  // restart animation
  t.style.animation = "none";
  // eslint-disable-next-line no-unused-expressions
  t.offsetHeight;
  t.style.animation = "";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2700);
}

// --- Eventos ---
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();

  renderGrid();
  updateCartBadge();

  // Busca
  $("#search").addEventListener("input", (e) => renderGrid(e.target.value));
  $("#clear-search").addEventListener("click", () => {
    $("#search").value = "";
    renderGrid();
    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
  });

  // Modal
  $$("#product-modal [data-close]").forEach(el => el.addEventListener("click", closeProduct));

  // Drawer carrinho
  $("#open-cart").addEventListener("click", openCart);
  $$("#cart-drawer [data-close-cart]").forEach(el => el.addEventListener("click", closeCart));

  // Delegação de cliques no carrinho
  $("#cart-body").addEventListener("click", (e) => {
    const t = e.target;
    if (t.dataset.qtyInc) updateQty(t.dataset.qtyInc, 1);
    else if (t.dataset.qtyDec) updateQty(t.dataset.qtyDec, -1);
    else if (t.dataset.remove) removeFromCart(t.dataset.remove);
  });

  // Checkout
  $("#checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) return;
    clearCart();
    closeCart();
    showToast("Compra finalizada! Seus e-books estão a caminho.");
  });

  // ESC fecha modais
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!$("#product-modal").hidden) closeProduct();
      if (!$("#cart-drawer").hidden) closeCart();
    }
  });
});
