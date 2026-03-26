/* ──────────────────────────────────────────
   1.  SECTION FILE MAP  (order matters)
────────────────────────────────────────── */
const SECTIONS = [
  { file: "../components/Navbar.html", id: "slot-s1" },
  { file: "../components/home-components/section1-hero.html", id: "slot-s1" },
  { file: "../components/home-components/section2-category.html", id: "slot-s2" },
  { file: "../components/home-components/section3-collections-gender.html", id: "slot-s3" },
  { file: "../components/home-components/section4-testimonials.html", id: "slot-s4" },
  { file: "../components/home-components/section5-footer.html", id: "slot-s5" },
];


/* ──────────────────────────────────────────
   2.  LOAD SECTIONS → inject into #page
────────────────────────────────────────── */
async function loadSections() {
  const page = document.getElementById("page");

  for (const s of SECTIONS) {
    const slot = document.createElement("div");
    slot.id = s.id;
    page.appendChild(slot);
    try {
      const res = await fetch(s.file);
      const html = await res.text();
      slot.innerHTML = html;
    } catch (e) {
      console.warn(`Could not load ${s.file}:`, e);
    }
  }
  initApp();
  initNavbar();
}


const featProducts = [
  {
    id: 1,
    name: "Rosy Refresh – Set of 2 Emerald Diamond Rose Gold Ring",
    price: 599,
    old: 699,
    save: "₹100 Off",
    img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: "sale",
  },
  {
    id: 2,
    name: "American Diamond Gold Plated Hand Bracelet",
    price: 249,
    old: 299,
    save: "₹50 Off",
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: "new",
  },
  {
    id: 3,
    name: "Cubic Zirconia Diamond Gold Necklace & Earring Set",
    price: 999,
    old: 1120,
    save: "₹120 Off",
    img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 5,
    badge: null,
  },
  {
    id: 4,
    name: "Kundan Diamond Gold Plated Pendant & Earring Set",
    price: 1099,
    old: 1240,
    save: "₹110 Off",
    img: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: "sale",
  },
  {
    id: 11,
    name: "Sterling Silver Twisted Bangle Bracelet",
    price: 449,
    old: 549,
    save: "₹100 Off",
    img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: null,
  },
  {
    id: 12,
    name: "Classic Gold Chain Necklace",
    price: 799,
    old: 899,
    save: "₹100 Off",
    img: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 5,
    badge: "new",
  },
  {
    id: 13,
    name: "Delicate Pearl Drop Earrings",
    price: 349,
    old: 429,
    save: "₹80 Off",
    img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: null,
  },
  {
    id: 14,
    name: "Rose Gold Adjustable Ring Set",
    price: 299,
    old: 379,
    save: "₹80 Off",
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: null,
  },
  {
    id: 15,
    name: "Antique Jadau Choker Necklace",
    price: 1499,
    old: 1799,
    save: "₹300 Off",
    img: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 5,
    badge: "sale",
  },
  {
    id: 16,
    name: "Diamond Cut Silver Kada Bangle",
    price: 699,
    old: 849,
    save: "₹150 Off",
    img: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: null,
  },
  {
    id: 17,
    name: "Emerald Stud Earrings in 18K Gold",
    price: 899,
    old: 1099,
    save: "₹200 Off",
    img: "https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 5,
    badge: "new",
  },
  {
    id: 18,
    name: "Layered Mangalsutra Gold Chain",
    price: 1199,
    old: 1399,
    save: "₹200 Off",
    img: "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: null,
  },
];

const categories = [
  {
    name: "Earrings",
    img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Finger Rings",
    img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Pendants",
    img: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Nose Pins",
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Chains",
    img: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Bracelets",
    img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Bangles",
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Neckwear",
    img: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Watch Jewelry",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Ankle Wear",
    img: "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Hair Jewelry",
    img: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Maang Tikka",
    img: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Toe Rings",
    img: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Kundan Sets",
    img: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=300&h=300&fit=crop&auto=format&q=80",
  },
  {
    name: "Body Jewelry",
    img: "https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=300&h=300&fit=crop&auto=format&q=80",
  },
];

const collections = [
  {
    name: "Festivals of Diamonds",
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=530&fit=crop&auto=format&q=80",
  },
  {
    name: "Tales of Mystique",
    img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=530&fit=crop&auto=format&q=80",
  },
  {
    name: "Joy of Dressing",
    img: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=400&h=530&fit=crop&auto=format&q=80",
  },
  {
    name: "Pretty in Pink",
    img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=530&fit=crop&auto=format&q=80",
  },
  {
    name: "Wedding Collection",
    img: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&h=530&fit=crop&auto=format&q=80",
  },
  {
    name: "Vintage Charm",
    img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=530&fit=crop&auto=format&q=80",
  },
  {
    name: "Everyday Elegance",
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=530&fit=crop&auto=format&q=80",
  },
  {
    name: "Royal Heritage",
    img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=530&fit=crop&auto=format&q=80",
  },
];

const genderProducts = [
  {
    id: 5,
    name: "Gold Ring",
    price: 3000,
    old: null,
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: "sale",
  },
  {
    id: 6,
    name: "Nose Pin",
    price: 300,
    old: null,
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: null,
  },
  {
    id: 7,
    name: "Bangles Set",
    price: 650,
    old: null,
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: null,
  },
  {
    id: 8,
    name: "Rose Gold Ring",
    price: 2500,
    old: null,
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: "sale",
  },
  {
    id: 9,
    name: "Drop Earrings",
    price: 4000,
    old: null,
    img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: null,
  },
  {
    id: 10,
    name: "Diamond Ring",
    price: 4500,
    old: null,
    img: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 5,
    badge: null,
  },
  {
    id: 19,
    name: "Silver Bracelet",
    price: 1200,
    old: null,
    img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: null,
  },
  {
    id: 20,
    name: "Pearl Necklace",
    price: 3500,
    old: null,
    img: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 5,
    badge: null,
  },
  {
    id: 21,
    name: "Kids Bracelet",
    price: 450,
    old: null,
    img: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: null,
  },
  {
    id: 22,
    name: "Men's Kada",
    price: 1800,
    old: null,
    img: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: "sale",
  },
  {
    id: 23,
    name: "Anklet Set",
    price: 750,
    old: null,
    img: "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 4,
    badge: null,
  },
  {
    id: 24,
    name: "Mangalsutra",
    price: 5500,
    old: null,
    img: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&h=400&fit=crop&auto=format&q=80",
    stars: 5,
    badge: null,
  },
];

const testimonials = [
  {
    h1: "LOVE IT!",
    t1: "Is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    h2: "HIGHLY RECOMMEND!",
    t2: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.",
    author: "Riya",
    role: "Happy Customer",
    img: "../../assets/homepage-images/testimonial.png",
  },
  {
    h1: "ABSOLUTELY STUNNING!",
    t1: "The quality of the jewelry far exceeded my expectations. Every piece is meticulously crafted and the packaging was exquisite. I received so many compliments at the event.",
    h2: "BEST PURCHASE EVER!",
    t2: "I ordered the emerald diamond set for my anniversary and my wife was absolutely delighted. The diamonds sparkle beautifully and the gold finish is impeccable.",
    author: "Priya S.",
    role: "Verified Buyer",
    img: "https://images.unsplash.com/photo-1523264939339-c89f9dadde2e?w=300&h=420&fit=crop&auto=format&q=80",
  },
  {
    h1: "PERFECT GIFT!",
    t1: "Bought this as a birthday gift for my mother and she absolutely loved it. The craftsmanship is superb and the design is timeless. The jewelry box it came in was also very elegant.",
    h2: "INCREDIBLE QUALITY!",
    t2: "I've purchased jewelry from many stores but the quality here is unmatched. Each piece feels luxurious and well-crafted. The customer support team was very helpful.",
    author: "Meera K.",
    role: "Loyal Customer",
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&h=420&fit=crop&auto=format&q=80",
  },
];

/* ──────────────────────────────────────────
   4.  HELPERS
────────────────────────────────────────── */
function starsHTML(n) {
  let s = "";
  for (let i = 1; i <= 5; i++)
    s += `<i class="fa${i <= n ? "s" : "r"} fa-star${i > n ? " empty" : ""}"></i>`;
  return s;
}
function fmt(n) {
  return "₹" + n.toLocaleString("en-IN");
}

/* ──────────────────────────────────────────
   5.  CARD BUILDERS
────────────────────────────────────────── */
function makeProdCard(p) {
  return `<div class="prod-card" data-id="${p.id}">
  <div class="prod-img-wrap">
    <img src="${p.img}" alt="${p.name}" loading="lazy"/>
    ${p.badge === "sale" ? '<span class="prod-badge badge-sale">Sale</span>' : ""}
    ${p.badge === "new" ? '<span class="prod-badge badge-new">New</span>' : ""}
    <div class="prod-wish" onclick="toggleWish(this)"><i class="text-white fa-regular fa-heart"></i></div>
  </div>
  <div div class="prod-body" style="padding:12px 14px 14px">
    <div class="prod-name">${p.name}</div>
      <div style="display:flex;align-items:center;justify-content:space-between; width:100%;flex-wrap:wrap">
        <div>
          <span class="price-cur">${fmt(p.price)}</span>
          ${p.old ? `<span class="price-old">${fmt(p.old)}</span>` : ""}
          ${p.save ? `<span class="price-save">${p.save}</span>` : ""}
        </div>
        <div class="gap-0 lg:gap-7" style="display:flex;align-items:center">
          <button class="act-btn" onclick="addToCart(${p.id},event)" title="Add to Cart"><i class="fa fa-shopping-cart"></i></button>
          <button class="act-btn" onclick="showToast('Saved!')" title="Save"><i class="fa fa-bag-shopping"></i></button>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function makeGenCard(p) {
  return `<div class="prod-card" data-id="${p.id}">
  <div class="prod-img-wrap">
    <img src="${p.img}" alt="${p.name}" loading="lazy"/>
    ${p.badge === "sale" ? '<span class="prod-badge badge-sale">Sale</span>' : ""}
    ${p.badge === "new" ? '<span class="prod-badge badge-new">New</span>' : ""}
    <div class="prod-wish" onclick="toggleWish(this)"><i class="text-white fa-regular fa-heart"></i></div>
  </div>
  <div class="prod-body" style="padding:12px 14px 14px">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px">
      <div class="prod-name" style="-webkit-line-clamp:1">${p.name}</div>
      <span style="font-size:12px;color:#555;flex-shrink:0"><i class="fa fa-arrow-right"></i></span>
    </div>
    <div style="font-size:12px;color:#555;margin-bottom:5px">Price <span class="price-cur">${fmt(p.price)}</span></div>
    <div style="display:flex;gap:2px;font-size:13px;color:orange">${starsHTML(p.stars)}</div>
  </div>
</div>`;
}

/* ──────────────────────────────────────────
   6.  RENDER GRIDS
────────────────────────────────────────── */
function renderGrid(gridId, data, makeFn, initialCount) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.innerHTML = data
    .map((item, i) => {
      const card = makeFn(item);
      return i >= initialCount
        ? card.replace('class="prod-card', 'class="prod-card extra')
        : card;
    })
    .join("");
}

function renderCategories() {
  const grid = document.getElementById("catGrid");
  if (!grid) return;
  grid.innerHTML = categories
    .map(
      (c, i) =>
        `<div class="cat-card${i >= 10 ? " extra" : ""}">
       <div class="cat-img-wrap"><img src="${c.img}" alt="${c.name}" loading="lazy"/></div>
       <div class="cat-name">${c.name}</div>
       <div class="cat-explore">Explore <i class="fa fa-chevron-right" style="font-size:9px"></i></div>
     </div>`,
    )
    .join("");
}

function renderCollections() {
  const grid = document.getElementById("collGrid");
  if (!grid) return;
  grid.innerHTML = collections
    .map(
      (c, i) =>
        `<div class="coll-card${i >= 4 ? " extra" : ""}">
       <div class="coll-img-wrap"><img src="${c.img}" alt="${c.name}" loading="lazy"/></div>
       <div class="coll-name">${c.name}</div>
       <div class="coll-explore">Explore <i class="fa fa-arrow-right" style="font-size:9px"></i></div>
     </div>`,
    )
    .join("");
}

/* ──────────────────────────────────────────
   7.  VIEW MORE TOGGLE
────────────────────────────────────────── */
function setupViewMore(btnId, gridId) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.addEventListener("click", () => {
    const grid = document.getElementById(gridId);
    const extras = grid.querySelectorAll(".extra");
    const expanded = btn.dataset.expanded === "1";
    if (expanded) {
      extras.forEach((el) => el.classList.remove("show"));
      btn.innerHTML = 'View More <i class="fa fa-arrow-right"></i>';
      btn.dataset.expanded = "0";
      grid
        .closest("section")
        .scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      extras.forEach((el, i) => {
        el.style.animationDelay = i * 55 + "ms";
        el.classList.add("show");
      });
      btn.innerHTML = 'Show Less <i class="fa fa-arrow-up"></i>';
      btn.dataset.expanded = "1";
    }
  });
}

/* ──────────────────────────────────────────
   8.  HERO SLIDER
────────────────────────────────────────── */
function initHero() {
  const track = document.getElementById("heroTrack");
  const slides = document.querySelectorAll(".hero-slide");
  const dotEls = document.querySelectorAll(".hero-dot");
  if (!track || !slides.length) return;
  let cur = 0,
    timer;

  function goHero(n) {
    slides[cur].classList.remove("active");
    dotEls[cur].classList.remove("active");
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add("active");
    dotEls[cur].classList.add("active");
    track.style.transform = `translateX(-${cur * 100}%)`;
  }
  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => goHero(cur + 1), 5000);
  }

  document.getElementById("heroPrev").onclick = () => {
    goHero(cur - 1);
    startTimer();
  };
  document.getElementById("heroNext").onclick = () => {
    goHero(cur + 1);
    startTimer();
  };
  dotEls.forEach((d) =>
    d.addEventListener("click", () => {
      goHero(+d.dataset.i);
      startTimer();
    }),
  );
  startTimer();
}

/* ──────────────────────────────────────────
   9.  HAMBURGER
────────────────────────────────────────── */
function initHamburger() {
  const btn = document.getElementById("hamburger");
  const nav = document.getElementById("mobileNav");
  if (!btn) return;
  btn.addEventListener("click", () => {
    btn.classList.toggle("open");
    nav.classList.toggle("open");
  });
}

/* ──────────────────────────────────────────
   10. CART
────────────────────────────────────────── */
let cart = {};
const allProds = [...featProducts, ...genderProducts];

function addToCart(id, e) {
  if (e) e.stopPropagation();
  const p = allProds.find((x) => x.id === id);
  if (!p) return;
  cart[id] = cart[id]
    ? { ...cart[id], qty: cart[id].qty + 1 }
    : { ...p, qty: 1 };
  updateCart();
  showToast(`✓ ${p.name.substring(0, 28)}… added!`);
}
function removeFromCart(id) {
  delete cart[id];
  updateCart();
  renderCart();
}
function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  updateCart();
  renderCart();
}
function updateCart() {
  const total = Object.values(cart).reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById("cartBadge");
  if (!badge) return;
  badge.textContent = total;
  badge.style.display = total ? "flex" : "none";
}
function renderCart() {
  const el = document.getElementById("cartItems");
  const items = Object.values(cart);
  if (!items.length) {
    el.innerHTML = `<div style="text-align:center;padding:48px 20px;color:#b0a494"><i class="fa fa-shopping-bag" style="font-size:42px;display:block;margin-bottom:14px"></i><p style="font-size:14px">Your cart is empty.<br/>Add some jewelry!</p></div>`;
    document.getElementById("cartFooter").style.display = "none";
    return;
  }
  el.innerHTML = items
    .map(
      (i) => `
    <div style="display:flex;gap:12px;padding:12px 0;border-bottom:1px solid #ede8e2">
      <div style="width:64px;height:64px;border-radius:8px;overflow:hidden;flex-shrink:0;background:#f7f3ee">
        <img src="${i.img}" alt="${i.name}" style="width:100%;height:100%;object-fit:cover"/>
      </div>
      <div style="flex:1;min-width:0">
        <div style="font-size:12.5px;font-weight:700;color:#2c2820;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${i.name}</div>
        <div style="font-size:13px;font-weight:700;color:#2c2820">${fmt(i.price)}</div>
        <div style="display:flex;align-items:center;gap:8px;margin-top:6px">
          <div onclick="changeQty(${i.id},-1)" style="width:24px;height:24px;border-radius:50%;border:1.5px solid #ddd5c8;display:flex;align-items:center;justify-content:center;cursor:pointer;font-weight:700;font-size:14px;color:#2c2820">−</div>
          <div style="font-size:13px;font-weight:700;color:#2c2820;min-width:20px;text-align:center">${i.qty}</div>
          <div onclick="changeQty(${i.id},1)"  style="width:24px;height:24px;border-radius:50%;border:1.5px solid #ddd5c8;display:flex;align-items:center;justify-content:center;cursor:pointer;font-weight:700;font-size:14px;color:#2c2820">+</div>
        </div>
      </div>
      <div onclick="removeFromCart(${i.id})" style="font-size:16px;color:#b0a494;cursor:pointer;padding:4px" onmouseover="this.style.color='#d04040'" onmouseout="this.style.color='#b0a494'"><i class="fa fa-times"></i></div>
    </div>`,
    )
    .join("");
  const sub = items.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById("cartTotal").textContent = fmt(sub);
  document.getElementById("cartFooter").style.display = "block";
}
function openCart() {
  renderCart();
  document.getElementById("cartSidebar").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  document.getElementById("cartSidebar").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

/* ──────────────────────────────────────────
   11. WISHLIST
────────────────────────────────────────── */
function toggleWish(el) {
  el.classList.toggle("active");
  el.querySelector("i").className = el.classList.contains("active")
    ? "fas fa-heart text-white"
    : "fa-regular fa-heart text-white";
  showToast(
    el.classList.contains("active")
      ? "Added to wishlist!"
      : "Removed from wishlist",
  );
}

/* ──────────────────────────────────────────
   12. TESTIMONIALS
────────────────────────────────────────── */
let testiCur = 0;
function initTestimonials() {
  const dotsEl = document.getElementById("testiDots");
  if (!dotsEl) return;
  testimonials.forEach((_, i) => {
    const d = document.createElement("div");
    d.className = "testi-dot" + (i === 0 ? " active" : "");
    d.onclick = () => goTesti(i);
    dotsEl.appendChild(d);
  });
  document.getElementById("testiPrev").onclick = () => goTesti(testiCur - 1);
  document.getElementById("testiNext").onclick = () => goTesti(testiCur + 1);
  goTesti(0);
}
function goTesti(n) {
  testiCur = (n + testimonials.length) % testimonials.length;
  const t = testimonials[testiCur];
  document.getElementById("testi1").innerHTML =
    `<h3>${t.h1}</h3><p>${t.t1}</p>`;
  document.getElementById("testi2").innerHTML =
    `<h3>${t.h2}</h3><p>${t.t2}</p><div class="testi-author"><strong>${t.author}</strong><span>${t.role}</span></div>`;
  document.querySelector(".testi-model-img").src = t.img;
  document
    .querySelectorAll(".testi-dot")
    .forEach((d, i) => d.classList.toggle("active", i === testiCur));
}

/* ──────────────────────────────────────────
   13. NEWSLETTER
────────────────────────────────────────── */
function handleNewsletter() {
  const v = document.getElementById("nlEmail").value.trim();
  if (!v || !v.includes("@")) {
    showToast("⚠️ Please enter a valid email");
    return;
  }
  showToast("🎉 Subscribed! Welcome to Lumière family!");
  document.getElementById("nlEmail").value = "";
}

/* ──────────────────────────────────────────
   14. TOAST
────────────────────────────────────────── */
let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  document.getElementById("toastMsg").textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

/* ──────────────────────────────────────────
   15. SCROLL ANIMATIONS
────────────────────────────────────────── */
function initScrollAnimations() {
  const animEls = document.querySelectorAll(
    ".prod-card,.cat-card,.coll-card,.gender-card,.usp-item",
  );
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.animation = "fadeUp .45s ease forwards";
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  animEls.forEach((el, i) => {
    if (!el.classList.contains("extra")) {
      el.style.opacity = "0";
      el.style.animationDelay = (i % 6) * 0.06 + "s";
      io.observe(el);
    }
  });
}

/* ──────────────────────────────────────────
   16. BOOT (called after all sections loaded)
────────────────────────────────────────── */
function initApp() {
  // Render dynamic grids
  renderGrid("featGrid", featProducts, makeProdCard, 4);
  renderGrid("gprodGrid", genderProducts, makeGenCard, 6);
  renderCategories();
  renderCollections();

  // View more buttons
  setupViewMore("btnFeat", "featGrid");
  setupViewMore("btnCat", "catGrid");
  setupViewMore("btnColl", "collGrid");

  // UI modules
  initHero();
  initHamburger();
  initTestimonials();
  initScrollAnimations();

  // Cart button
  const cartBtn = document.getElementById("cartBtn");
  if (cartBtn) cartBtn.addEventListener("click", openCart);
  updateCart();

  // Search
  const searchBtn = document.getElementById("searchBtn");
  if (searchBtn)
    searchBtn.addEventListener("click", () => {
      const q = prompt("Search for jewelry:");
      if (q) showToast(`🔍 Searching for "${q}"…`);
    });

  // Newsletter enter key
  const nlEmail = document.getElementById("nlEmail");
  if (nlEmail)
    nlEmail.addEventListener("keydown", (e) => {
      if (e.key === "Enter") handleNewsletter();
    });

  // Scroll top visibility
  window.addEventListener("scroll", () => {
    document
      .getElementById("scrollTopBtn")
      ?.classList.toggle("visible", scrollY > 350);
  });
}

/* ──────────────────────────────────────────
   17. KICK OFF
────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", loadSections);
