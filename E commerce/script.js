// ============================================================
//  ShopZone — script.js
// ============================================================

// ===== PRODUCT DATA (55 products) =====
const products = [

  // ── MEN (15) ──────────────────────────────────────────────
  { id:1,  name:"Classic Slim Fit Shirt",        category:"men",         price:29.99, oldPrice:49.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=80",
    desc:"Premium slim-fit cotton shirt, perfect for casual and semi-formal occasions." },
  { id:2,  name:"Men's Running Sneakers",         category:"men",         price:64.99, oldPrice:89.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    desc:"Lightweight breathable running shoes with superior cushioning for all-day comfort." },
  { id:3,  name:"Casual Denim Jacket",            category:"men",         price:54.99, oldPrice:79.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400&q=80",
    desc:"Timeless denim jacket with a modern cut. Perfect for layering in any season." },
  { id:4,  name:"Men's Chino Pants",              category:"men",         price:44.99, oldPrice:64.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&q=80",
    desc:"Versatile slim-fit chinos made from stretch cotton. Ideal for office or casual wear." },
  { id:5,  name:"Formal Oxford Shoes",            category:"men",         price:89.99, oldPrice:129.99, rating:5, badge:"new",
    image:"https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&q=80",
    desc:"Handcrafted genuine leather Oxford shoes. Elevate any formal or business outfit." },
  { id:6,  name:"Men's Polo T-Shirt",             category:"men",         price:24.99, oldPrice:39.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&q=80",
    desc:"Breathable pique cotton polo shirt available in 8 colours. Easy care fabric." },
  { id:7,  name:"Leather Belt",                   category:"men",         price:19.99, oldPrice:34.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
    desc:"Full-grain leather belt with a classic pin buckle. Fits waist 28–44 inches." },
  { id:8,  name:"Men's Hoodie Sweatshirt",        category:"men",         price:49.99, oldPrice:69.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=400&q=80",
    desc:"Cosy fleece-lined hoodie with kangaroo pocket. Great for workouts or lounging." },
  { id:9,  name:"Aviator Sunglasses",             category:"men",         price:34.99, oldPrice:54.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80",
    desc:"Classic metal-frame aviator sunglasses with UV400 polarised lenses." },
  { id:10, name:"Men's Cargo Shorts",             category:"men",         price:32.99, oldPrice:49.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80",
    desc:"Durable multi-pocket cargo shorts. Ideal for outdoor adventures and travel." },
  { id:11, name:"Wool Blend Overcoat",            category:"men",         price:119.99, oldPrice:179.99, rating:5, badge:"new",
    image:"https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&q=80",
    desc:"Sophisticated wool-blend overcoat with a tailored silhouette for winter style." },
  { id:12, name:"Men's Sports Watch",             category:"men",         price:79.99, oldPrice:109.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
    desc:"Rugged sports watch with chronograph, 100m water resistance and silicone strap." },
  { id:13, name:"Backpack 30L",                   category:"men",         price:59.99, oldPrice:84.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&q=80",
    desc:"Spacious 30L backpack with laptop compartment and ergonomic shoulder straps." },
  { id:14, name:"Men's Swim Trunks",              category:"men",         price:22.99, oldPrice:34.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=400&q=80",
    desc:"Quick-dry swim trunks with mesh lining and adjustable drawstring waist." },
  { id:15, name:"Thermal Compression Tights",    category:"men",         price:37.99, oldPrice:54.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&q=80",
    desc:"High-performance compression tights for running, cycling and gym workouts." },

  // ── WOMEN (15) ────────────────────────────────────────────
  { id:16, name:"Floral Summer Dress",            category:"women",       price:39.99, oldPrice:59.99, rating:5, badge:"new",
    image:"https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80",
    desc:"Beautiful floral print dress ideal for summer outings, beach days and casual events." },
  { id:17, name:"Women's Yoga Leggings",          category:"women",       price:34.99, oldPrice:49.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=400&q=80",
    desc:"High-waist compression leggings with moisture-wicking fabric. Great for yoga or gym." },
  { id:18, name:"Elegant Leather Handbag",        category:"women",       price:79.99, oldPrice:119.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",
    desc:"Stylish leather handbag with multiple compartments. Pairs well with any outfit." },
  { id:19, name:"Women's Ankle Boots",            category:"women",       price:69.99, oldPrice:99.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80",
    desc:"Chic ankle boots with a block heel. Crafted from genuine leather for lasting style." },
  { id:20, name:"Silk Blouse",                    category:"women",       price:44.99, oldPrice:64.99, rating:5, badge:"new",
    image:"https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=400&q=80",
    desc:"Luxurious silk blouse with a relaxed fit. Effortlessly transitions from day to night." },
  { id:21, name:"Wrap Midi Skirt",                category:"women",       price:36.99, oldPrice:54.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1577900232427-18219b9166a0?w=400&q=80",
    desc:"Flowy wrap midi skirt in a versatile print. Flattering for all body types." },
  { id:22, name:"Women's Running Shoes",          category:"women",       price:74.99, oldPrice:104.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    desc:"Responsive cushioning and breathable mesh upper for high-performance running." },
  { id:23, name:"Cashmere Cardigan",              category:"women",       price:89.99, oldPrice:129.99, rating:5, badge:"new",
    image:"https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&q=80",
    desc:"Ultra-soft cashmere cardigan with ribbed trim. A wardrobe essential." },
  { id:24, name:"Wide-Brim Sun Hat",              category:"women",       price:27.99, oldPrice:39.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1521369909029-2afed882baee?w=400&q=80",
    desc:"Stylish wide-brim straw hat with UPF 50+ sun protection. Perfect for the beach." },
  { id:25, name:"Crossbody Mini Bag",             category:"women",       price:49.99, oldPrice:74.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",
    desc:"Compact crossbody bag with adjustable strap. Fits phone, cards and essentials." },
  { id:26, name:"Flare Jeans",                    category:"women",       price:54.99, oldPrice:79.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&q=80",
    desc:"High-rise flare jeans in stretch denim. Retro-inspired silhouette with modern fit." },
  { id:27, name:"Sports Bra",                     category:"women",       price:29.99, oldPrice:44.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&q=80",
    desc:"Medium-support sports bra with moisture-wicking fabric and racerback design." },
  { id:28, name:"Trench Coat",                    category:"women",       price:109.99, oldPrice:159.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&q=80",
    desc:"Classic double-breasted trench coat in water-resistant cotton blend. Timeless style." },
  { id:29, name:"Strappy Heeled Sandals",         category:"women",       price:59.99, oldPrice:84.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80",
    desc:"Elegant strappy sandals with a 3-inch block heel. Comfortable for all-day wear." },
  { id:30, name:"Oversized Graphic Tee",          category:"women",       price:22.99, oldPrice:34.99, rating:4, badge:"new",
    image:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&q=80",
    desc:"Relaxed oversized tee with artistic graphic print. 100% organic cotton." },

  // ── ELECTRONICS (15) ──────────────────────────────────────
  { id:31, name:"Wireless Noise-Cancelling Headphones", category:"electronics", price:149.99, oldPrice:199.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    desc:"Premium over-ear headphones with ANC, 30-hour battery and crystal-clear audio." },
  { id:32, name:"Smart Watch Pro",                category:"electronics", price:199.99, oldPrice:279.99, rating:4, badge:"new",
    image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
    desc:"Feature-packed smartwatch with health tracking, GPS and stunning AMOLED display." },
  { id:33, name:"Portable Bluetooth Speaker",    category:"electronics", price:49.99, oldPrice:74.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80",
    desc:"Compact waterproof speaker with 360° surround sound and 12-hour playtime." },
  { id:34, name:"Wireless Charging Pad",         category:"electronics", price:24.99, oldPrice:39.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&q=80",
    desc:"Fast 15W wireless charging pad compatible with all Qi-enabled devices." },
  { id:35, name:"4K Action Camera",              category:"electronics", price:179.99, oldPrice:249.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80",
    desc:"Waterproof 4K action camera with image stabilisation and wide-angle lens." },
  { id:36, name:"Mechanical Keyboard",           category:"electronics", price:89.99, oldPrice:129.99, rating:5, badge:"new",
    image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80",
    desc:"Compact TKL mechanical keyboard with RGB backlight and tactile switches." },
  { id:37, name:"USB-C Hub 7-in-1",              category:"electronics", price:39.99, oldPrice:59.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1625895197185-efcec01cffe0?w=400&q=80",
    desc:"7-in-1 USB-C hub with 4K HDMI, 100W PD, SD card reader and 3 USB-A ports." },
  { id:38, name:"True Wireless Earbuds",         category:"electronics", price:69.99, oldPrice:99.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80",
    desc:"Premium TWS earbuds with ANC, 28-hour total battery and IPX5 water resistance." },
  { id:39, name:"Portable Power Bank 20000mAh",  category:"electronics", price:44.99, oldPrice:64.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80",
    desc:"20000mAh power bank with 65W fast charging and dual USB-C output." },
  { id:40, name:"Smart LED Desk Lamp",           category:"electronics", price:34.99, oldPrice:54.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80",
    desc:"Touch-control LED desk lamp with 5 colour temperatures and USB charging port." },
  { id:41, name:"Webcam 1080p HD",               category:"electronics", price:54.99, oldPrice:79.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&q=80",
    desc:"Full HD 1080p webcam with built-in stereo mic and auto light correction." },
  { id:42, name:"Gaming Mouse",                  category:"electronics", price:49.99, oldPrice:74.99, rating:5, badge:"new",
    image:"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
    desc:"Ergonomic gaming mouse with 16000 DPI sensor, 7 programmable buttons and RGB." },
  { id:43, name:"Smart Home Speaker",            category:"electronics", price:79.99, oldPrice:109.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1543512214-318c7553f230?w=400&q=80",
    desc:"Voice-controlled smart speaker with 360° audio and smart home integration." },
  { id:44, name:"Laptop Stand Aluminium",        category:"electronics", price:29.99, oldPrice:44.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
    desc:"Adjustable aluminium laptop stand with 6 height settings and foldable design." },
  { id:45, name:"Noise-Cancelling Earphones",    category:"electronics", price:39.99, oldPrice:59.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    desc:"In-ear noise-cancelling earphones with 10-hour battery and premium sound." },

  // ── KITCHEN (12) ──────────────────────────────────────────
  { id:46, name:"Non-Stick Cookware Set 5pc",    category:"kitchen",     price:89.99, oldPrice:129.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    desc:"5-piece non-stick cookware set with heat-resistant handles. Dishwasher safe." },
  { id:47, name:"Digital Kitchen Scale",         category:"kitchen",     price:19.99, oldPrice:29.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&q=80",
    desc:"Precision digital scale with 5kg capacity, tare function and LCD display." },
  { id:48, name:"Stainless Steel Knife Set",     category:"kitchen",     price:64.99, oldPrice:94.99, rating:5, badge:"new",
    image:"https://images.unsplash.com/photo-1593618998160-e34014e67546?w=400&q=80",
    desc:"Professional 6-piece stainless steel knife set with wooden block storage." },
  { id:49, name:"Air Fryer 5.5L",                category:"kitchen",     price:99.99, oldPrice:149.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&q=80",
    desc:"Large 5.5L air fryer with 8 preset programs, digital display and rapid air tech." },
  { id:50, name:"Bamboo Cutting Board Set",      category:"kitchen",     price:29.99, oldPrice:44.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    desc:"Set of 3 eco-friendly bamboo cutting boards in different sizes. Juice groove design." },
  { id:51, name:"Electric Kettle 1.7L",          category:"kitchen",     price:34.99, oldPrice:49.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80",
    desc:"Fast-boil 1.7L electric kettle with auto shut-off and 360° cordless base." },
  { id:52, name:"Silicone Utensil Set 6pc",      category:"kitchen",     price:22.99, oldPrice:34.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    desc:"Heat-resistant silicone utensil set. BPA-free, non-scratch and dishwasher safe." },
  { id:53, name:"Espresso Coffee Maker",         category:"kitchen",     price:79.99, oldPrice:119.99, rating:5, badge:"new",
    image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80",
    desc:"Compact espresso machine with 15-bar pressure pump and milk frother wand." },
  { id:54, name:"Glass Food Storage Set 10pc",   category:"kitchen",     price:44.99, oldPrice:64.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&q=80",
    desc:"10-piece borosilicate glass containers with airtight lids. Microwave and oven safe." },
  { id:55, name:"Instant Pot 6-in-1",            category:"kitchen",     price:119.99, oldPrice:169.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    desc:"6-in-1 multi-cooker: pressure cooker, slow cooker, rice cooker, steamer and more." },
  { id:56, name:"Wooden Spoon Set",              category:"kitchen",     price:14.99, oldPrice:22.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    desc:"Set of 5 natural beech wood spoons. Smooth finish, heat-resistant and durable." },
  { id:57, name:"Blender 1000W",                 category:"kitchen",     price:54.99, oldPrice:79.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&q=80",
    desc:"Powerful 1000W blender with 6-blade assembly. Perfect for smoothies and soups." },

  // ── JEWELLERY (10) ────────────────────────────────────────
  { id:58, name:"Gold Hoop Earrings",            category:"jewellery",   price:34.99, oldPrice:54.99, rating:5, badge:"new",
    image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80",
    desc:"18K gold-plated hoop earrings with a polished finish. Hypoallergenic posts." },
  { id:59, name:"Diamond Tennis Bracelet",       category:"jewellery",   price:149.99, oldPrice:219.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80",
    desc:"Elegant tennis bracelet with cubic zirconia stones set in sterling silver." },
  { id:60, name:"Pearl Necklace",                category:"jewellery",   price:59.99, oldPrice:89.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80",
    desc:"Classic freshwater pearl necklace with sterling silver clasp. 18-inch length." },
  { id:61, name:"Rose Gold Ring",                category:"jewellery",   price:44.99, oldPrice:69.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80",
    desc:"Delicate rose gold-plated ring with a minimalist band design. Adjustable size." },
  { id:62, name:"Silver Charm Bracelet",         category:"jewellery",   price:39.99, oldPrice:59.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80",
    desc:"Sterling silver charm bracelet with 5 pre-attached charms. Lobster clasp closure." },
  { id:63, name:"Sapphire Stud Earrings",        category:"jewellery",   price:79.99, oldPrice:119.99, rating:5, badge:"new",
    image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80",
    desc:"Lab-created sapphire studs set in 925 sterling silver. Brilliant blue colour." },
  { id:64, name:"Gold Chain Necklace",           category:"jewellery",   price:54.99, oldPrice:84.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80",
    desc:"14K gold-filled cable chain necklace. 20-inch length with spring ring clasp." },
  { id:65, name:"Emerald Pendant Necklace",      category:"jewellery",   price:89.99, oldPrice:134.99, rating:5, badge:"hot",
    image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80",
    desc:"Stunning emerald-cut pendant on a fine silver chain. A statement piece." },
  { id:66, name:"Men's Signet Ring",             category:"jewellery",   price:49.99, oldPrice:74.99, rating:4, badge:null,
    image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80",
    desc:"Classic stainless steel signet ring with brushed finish. Available in sizes 8–13." },
  { id:67, name:"Crystal Hair Pins Set",         category:"jewellery",   price:19.99, oldPrice:29.99, rating:4, badge:"sale",
    image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80",
    desc:"Set of 6 crystal-embellished hair pins. Perfect for weddings and special occasions." },
];

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('shopzone_cart')) || [];
let currentCategory = 'all';
let currentSearch   = '';
let wishlist        = JSON.parse(localStorage.getItem('shopzone_wishlist')) || [];

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartCount();
  // live search
  document.getElementById('searchInput').addEventListener('input', e => {
    currentSearch = e.target.value;
    renderProducts();
  });
  document.getElementById('searchInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') scrollToProducts();
  });
});

// ===== PAGE NAVIGATION =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(page + 'Page').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (page === 'cart')     renderCart();
  if (page === 'checkout') renderOrderMini();
}

function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

function scrollToProducts() {
  document.getElementById('productsSection').scrollIntoView({ behavior: 'smooth' });
}

function handleSearch() {
  currentSearch = document.getElementById('searchInput').value;
  showPage('home');
  renderProducts();
  scrollToProducts();
}

// ===== RENDER PRODUCTS =====
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const countEl = document.getElementById('productsCount');

  let filtered = products.filter(p => {
    const matchCat    = currentCategory === 'all' || p.category === currentCategory;
    const matchSearch = p.name.toLowerCase().includes(currentSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  countEl.textContent = `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="no-results">
        <i class="fas fa-search"></i>
        <h3>No products found</h3>
        <p>Try a different search term or category.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => {
    const inCart = isInCart(p.id);
    const inWish = wishlist.includes(p.id);
    const disc   = Math.round((1 - p.price / p.oldPrice) * 100);
    return `
    <div class="product-card" style="animation-delay:${i * 0.04}s" onclick="openProductPage(${p.id})">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy"/>
        <div class="product-overlay">
          <button class="overlay-btn" onclick="event.stopPropagation();openProductPage(${p.id})">
            <i class="fas fa-eye"></i> View Details
          </button>
        </div>
        ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge.toUpperCase()}</span>` : ''}
        <button class="wishlist-btn ${inWish ? 'active' : ''}" onclick="event.stopPropagation();toggleWishlist(${p.id},this)" title="Wishlist">
          <i class="fa${inWish ? 's' : 'r'} fa-heart"></i>
        </button>
      </div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <span class="stars">${renderStars(p.rating)}</span>
          <span class="rating-count">(${p.rating}.0)</span>
        </div>
        <div class="product-price">
          $${p.price.toFixed(2)}
          <span class="old-price">$${p.oldPrice.toFixed(2)}</span>
          <span class="discount">-${disc}%</span>
        </div>
      </div>
      <button class="add-to-cart-btn ${inCart ? 'added' : ''}"
        onclick="event.stopPropagation(); addToCart(${p.id}, this)">
        <i class="fas ${inCart ? 'fa-check' : 'fa-cart-plus'}"></i>
        <span>${inCart ? 'Added' : 'Add to Cart'}</span>
      </button>
    </div>`;
  }).join('');
}

function renderStars(r) {
  return Array.from({length:5}, (_,i) =>
    `<i class="fas fa-star${i < r ? '' : (i < r + 0.5 ? '-half-alt' : '')}"></i>`
  ).join('');
}

function isInCart(id) { return cart.some(i => i.id === id); }

// ===== CATEGORY FILTER =====
function filterCategory(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
}

// ===== WISHLIST =====
function toggleWishlist(id, btn) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(w => w !== id);
    btn.classList.remove('active');
    btn.innerHTML = '<i class="far fa-heart"></i>';
    showToast('Removed from wishlist', 'fa-heart');
  } else {
    wishlist.push(id);
    btn.classList.add('active');
    btn.innerHTML = '<i class="fas fa-heart"></i>';
    showToast('Added to wishlist!', 'fa-heart');
  }
  localStorage.setItem('shopzone_wishlist', JSON.stringify(wishlist));
}

// ===== ADD TO CART =====
function addToCart(id, btn) {
  const product  = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += 1;
    showToast(`${product.name} qty updated!`, 'fa-cart-plus');
  } else {
    cart.push({ ...product, qty: 1 });
    showToast(`${product.name} added to cart!`, 'fa-cart-plus');
  }
  saveCart();
  updateCartCount();
  if (btn) {
    btn.classList.add('added');
    btn.innerHTML = '<i class="fas fa-check"></i><span>Added</span>';
  }
}

function saveCart() { localStorage.setItem('shopzone_cart', JSON.stringify(cart)); }

function updateCartCount() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cartCount');
  el.textContent = total;
  el.style.animation = 'none';
  requestAnimationFrame(() => { el.style.animation = 'badgePop 0.3s ease'; });
}

// ===== RENDER CART =====
function renderCart() {
  const container = document.getElementById('cartItems');
  const summary   = document.getElementById('cartSummary');

  if (!cart.length) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-cart"></i>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <button class="btn-primary" onclick="showPage('home')"><i class="fas fa-store"></i> Start Shopping</button>
      </div>`;
    summary.innerHTML = '';
    return;
  }

  container.innerHTML = `<div class="cart-items-list">` + cart.map(item => `
    <div class="cart-item" id="cart-item-${item.id}">
      <img src="${item.image}" alt="${item.name}"/>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="item-cat">${item.category}</div>
        <div class="item-price">$${(item.price * item.qty).toFixed(2)}</div>
        <small style="color:var(--muted)">$${item.price.toFixed(2)} each</small>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
        <span class="qty-display">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
        <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remove">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>
    </div>`).join('') + `</div>`;

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const total    = subtotal + shipping;

  summary.innerHTML = `
    <div class="cart-summary">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal (${cart.reduce((s,i)=>s+i.qty,0)} items)</span><span>$${subtotal.toFixed(2)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? '<span class="free">FREE</span>' : '$' + shipping.toFixed(2)}</span></div>
      ${subtotal < 100 ? `<div class="summary-row" style="font-size:0.78rem;color:var(--muted)"><span>Add $${(100-subtotal).toFixed(2)} more for free shipping</span></div>` : ''}
      <div class="summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
      <div class="summary-actions">
        <button class="btn-danger btn-full" onclick="clearCart()"><i class="fas fa-trash"></i> Clear Cart</button>
        <button class="btn-primary btn-full" onclick="showPage('checkout')">Checkout <i class="fas fa-arrow-right"></i></button>
      </div>
    </div>`;
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCart(); updateCartCount(); renderCart(); }
}

function removeFromCart(id) {
  const el = document.getElementById('cart-item-' + id);
  if (el) {
    el.style.transition = 'all 0.3s ease';
    el.style.opacity = '0';
    el.style.transform = 'translateX(40px)';
    setTimeout(() => {
      cart = cart.filter(i => i.id !== id);
      saveCart(); updateCartCount(); renderCart(); renderProducts();
    }, 300);
  } else {
    cart = cart.filter(i => i.id !== id);
    saveCart(); updateCartCount(); renderCart(); renderProducts();
  }
}

function clearCart() {
  cart = [];
  saveCart(); updateCartCount(); renderCart(); renderProducts();
}

// ===== ORDER MINI SUMMARY (checkout page) =====
function renderOrderMini() {
  const el = document.getElementById('orderMini');
  if (!cart.length) { el.innerHTML = ''; return; }
  const total = cart.reduce((s,i) => s + i.price * i.qty, 0);
  el.innerHTML = `
    <h4><i class="fas fa-receipt"></i> Order Summary</h4>
    ${cart.map(i => `<div class="order-mini-item"><span>${i.name} × ${i.qty}</span><span>$${(i.price*i.qty).toFixed(2)}</span></div>`).join('')}
    <div class="order-mini-total"><span>Total</span><span>$${total.toFixed(2)}</span></div>`;
}

// ===== PRODUCT DETAIL PAGE =====
let pdCurrentId  = null;
let pdQty        = 1;

function openProductPage(id) {
  const p = products.find(prod => prod.id === id);
  if (!p) return;
  pdCurrentId = id;
  pdQty = 1;

  const disc = Math.round((1 - p.price / p.oldPrice) * 100);
  const inWish = wishlist.includes(id);
  const inCart = isInCart(id);

  // Breadcrumb
  document.getElementById('pdBreadcrumb').innerHTML = `
    <a onclick="showPage('home')"><i class="fas fa-home"></i> Home</a>
    <i class="fas fa-chevron-right"></i>
    <a onclick="showPage('home');filterCategory('${p.category}', document.querySelector('.cat-btn[data-cat=\\'${p.category}\\']') || document.querySelectorAll('.cat-btn')[0])">${capitalize(p.category)}</a>
    <i class="fas fa-chevron-right"></i>
    <span>${p.name}</span>`;

  // Main image
  document.getElementById('pdMainImg').src = p.image;
  document.getElementById('pdMainImg').alt = p.name;

  // Badge
  const badgeEl = document.getElementById('pdBadge');
  if (p.badge) { badgeEl.textContent = p.badge.toUpperCase(); badgeEl.style.display = 'inline-block'; }
  else { badgeEl.style.display = 'none'; }

  // Thumbnails — show same image 4x as placeholder variety
  const thumbImgs = [p.image, p.image, p.image, p.image];
  document.getElementById('pdThumbs').innerHTML = thumbImgs.map((src, i) => `
    <img src="${src}" alt="thumb ${i+1}" class="${i===0?'active':''}"
      onclick="document.getElementById('pdMainImg').src='${src}';
               document.querySelectorAll('.pd-thumbs img').forEach(t=>t.classList.remove('active'));
               this.classList.add('active')" />`).join('');

  // Info
  document.getElementById('pdCat').innerHTML = `<i class="fas fa-tag"></i> ${capitalize(p.category)}`;
  document.getElementById('pdName').textContent = p.name;
  document.getElementById('pdRating').innerHTML = `
    <span class="stars" style="color:var(--primary)">${renderStars(p.rating)}</span>
    <span class="pd-rating-text">${p.rating}.0 out of 5</span>
    <span class="pd-review-count">(${Math.floor(Math.random()*800)+50} reviews)</span>`;
  document.getElementById('pdPrice').textContent  = `$${p.price.toFixed(2)}`;
  document.getElementById('pdOldPrice').textContent = `$${p.oldPrice.toFixed(2)}`;
  document.getElementById('pdDiscount').textContent = `-${disc}% OFF`;
  document.getElementById('pdDesc').textContent = p.desc;
  document.getElementById('pdQty').textContent  = pdQty;

  // Cart button state
  const cartBtn = document.getElementById('pdCartBtn');
  if (inCart) {
    cartBtn.classList.add('added');
    cartBtn.innerHTML = '<i class="fas fa-check"></i> Added to Cart';
  } else {
    cartBtn.classList.remove('added');
    cartBtn.innerHTML = '<i class="fas fa-cart-plus"></i> Add to Cart';
  }

  // Wishlist button state
  const wishBtn = document.getElementById('pdWishBtn');
  wishBtn.classList.toggle('active', inWish);
  wishBtn.innerHTML = `<i class="fa${inWish ? 's' : 'r'} fa-heart"></i>`;

  // Related products — same category, exclude current
  const related = products.filter(pr => pr.category === p.category && pr.id !== id).slice(0, 4);
  document.getElementById('relatedGrid').innerHTML = related.map((rp, i) => {
    const rInCart = isInCart(rp.id);
    const rDisc   = Math.round((1 - rp.price / rp.oldPrice) * 100);
    return `
    <div class="product-card" style="animation-delay:${i*0.07}s" onclick="openProductPage(${rp.id})">
      <div class="product-img-wrap">
        <img src="${rp.image}" alt="${rp.name}" loading="lazy"/>
        <div class="product-overlay">
          <button class="overlay-btn" onclick="event.stopPropagation();openProductPage(${rp.id})">
            <i class="fas fa-eye"></i> View Details
          </button>
        </div>
        ${rp.badge ? `<span class="product-badge ${rp.badge}">${rp.badge.toUpperCase()}</span>` : ''}
      </div>
      <div class="product-info">
        <span class="product-category">${rp.category}</span>
        <div class="product-name">${rp.name}</div>
        <div class="product-rating">
          <span class="stars">${renderStars(rp.rating)}</span>
          <span class="rating-count">(${rp.rating}.0)</span>
        </div>
        <div class="product-price">
          $${rp.price.toFixed(2)}
          <span class="old-price">$${rp.oldPrice.toFixed(2)}</span>
          <span class="discount">-${rDisc}%</span>
        </div>
      </div>
      <button class="add-to-cart-btn ${rInCart ? 'added' : ''}"
        onclick="event.stopPropagation();addToCart(${rp.id},this)">
        <i class="fas ${rInCart ? 'fa-check' : 'fa-cart-plus'}"></i>
        <span>${rInCart ? 'Added' : 'Add to Cart'}</span>
      </button>
    </div>`;
  }).join('');

  showPage('product');
}

function pdChangeQty(delta) {
  pdQty = Math.max(1, pdQty + delta);
  document.getElementById('pdQty').textContent = pdQty;
}

function pdAddToCart() {
  if (!pdCurrentId) return;
  const product  = products.find(p => p.id === pdCurrentId);
  const existing = cart.find(i => i.id === pdCurrentId);
  if (existing) existing.qty += pdQty;
  else cart.push({ ...product, qty: pdQty });
  saveCart();
  updateCartCount();
  showToast(`${product.name} added to cart!`, 'fa-cart-plus');
  const btn = document.getElementById('pdCartBtn');
  btn.classList.add('added');
  btn.innerHTML = '<i class="fas fa-check"></i> Added to Cart';
}

function pdToggleWish() {
  if (!pdCurrentId) return;
  const btn = document.getElementById('pdWishBtn');
  toggleWishlist(pdCurrentId, btn);
}

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function openModal(id) {
  const p = products.find(prod => prod.id === id);
  if (!p) return;
  const disc = Math.round((1 - p.price / p.oldPrice) * 100);
  const inCart = isInCart(p.id);

  document.getElementById('modalImgSide').innerHTML = `
    <button class="modal-close" onclick="closeModal()"><i class="fas fa-times"></i></button>
    <img src="${p.image}" alt="${p.name}"/>`;

  document.getElementById('modalInfo').innerHTML = `
    <div class="modal-cat">${p.category}</div>
    <div class="modal-name">${p.name}</div>
    <div class="modal-rating">
      <span class="stars" style="color:var(--primary)">${renderStars(p.rating)}</span>
      <span style="font-size:0.8rem;color:var(--muted)">(${p.rating}.0 rating)</span>
    </div>
    <div class="modal-price">$${p.price.toFixed(2)}</div>
    <div class="modal-old">Was $${p.oldPrice.toFixed(2)}</div>
    <div class="modal-save">You save $${(p.oldPrice - p.price).toFixed(2)} (${disc}% off)</div>
    <div class="modal-desc">${p.desc}</div>
    <button class="modal-add-btn ${inCart ? 'added' : ''}" id="modalAddBtn"
      onclick="addToCart(${p.id}, document.getElementById('modalAddBtn')); closeModal()">
      <i class="fas ${inCart ? 'fa-check' : 'fa-cart-plus'}"></i>
      ${inCart ? 'Already in Cart' : 'Add to Cart'}
    </button>`;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== CHECKOUT VALIDATION =====
function placeOrder(e) {
  e.preventDefault();
  const fields = [
    { id:'fname',    errId:'fnameErr',    label:'full name',  validate: v => v.trim().length >= 2 },
    { id:'fphone',   errId:'fphoneErr',   label:'phone',      validate: v => /^[\d\s\+\-\(\)]{7,15}$/.test(v.trim()) },
    { id:'femail',   errId:'femailErr',   label:'email',      validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { id:'faddress', errId:'faddressErr', label:'address',    validate: v => v.trim().length >= 10 },
  ];

  let valid = true;
  fields.forEach(f => {
    const input = document.getElementById(f.id);
    const err   = document.getElementById(f.errId);
    if (f.validate(input.value)) {
      err.textContent = '';
      input.classList.remove('invalid'); input.classList.add('valid');
    } else {
      err.textContent = `Please enter a valid ${f.label}.`;
      input.classList.remove('valid'); input.classList.add('invalid');
      valid = false;
    }
  });

  if (!valid) return;

  // Generate order ID and show success
  const orderId = 'SZ-' + Date.now().toString(36).toUpperCase();
  document.getElementById('successOrderId').innerHTML =
    `Order ID: <strong>${orderId}</strong>`;

  clearCart();
  document.getElementById('checkoutForm').reset();
  fields.forEach(f => {
    const input = document.getElementById(f.id);
    input.classList.remove('valid', 'invalid');
  });
  showPage('success');
}

// ===== TOAST NOTIFICATION =====
let toastTimer;
function showToast(msg, icon = 'fa-info-circle') {
  const toast = document.getElementById('toast');
  toast.innerHTML = `<i class="fas ${icon}"></i> ${msg}`;
  toast.style.display = 'flex';
  toast.style.animation = 'fadeInUp 0.4s ease';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.animation = 'fadeIn 0.3s ease reverse';
    setTimeout(() => { toast.style.display = 'none'; }, 300);
  }, 2500);
}

// ===== NEWSLETTER =====
function subscribeNewsletter(e) {
  e.preventDefault();
  const input = document.getElementById('newsletterEmail');
  const email = input.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Please enter a valid email address.', 'fa-exclamation-circle');
    return;
  }
  input.value = '';
  showToast('Subscribed successfully! Welcome to ShopZone.', 'fa-check-circle');
}
