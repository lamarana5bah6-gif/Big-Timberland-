/* Big Timberland Boutique — script
   1) CONFIG: edit contact details here, in one place.
   2) CATEGORIES: add or edit products here; the page builds itself from this list. */
document.documentElement.classList.add('js');

const CONFIG = {
  // International format, digits only: Sierra Leone country code 232 + the number without its leading 0.
  // 077237566 -> 23277237566. Confirm with the owner that this is the WhatsApp number before launch.
  whatsappNumber: '23277237566',
  phoneDisplay: '077237566',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596509352330', // Paste the official Facebook page URL here. While empty, the Facebook links show as "coming soon".
  hours: [{ days: 'Monday – Sunday', time: '9:00 AM – 7:00 PM' }], // add more rows if opening days differ
  businessName: 'Big Timberland Boutique'
};

const CATEGORIES = [
  { id: 'shirts', title: 'Shirts', blurb: 'Shirts, polos and tops', items: [
    { img: 'shirts/pink-slim-fit-shirt.jpg', name: 'Slim Fit Dress Shirt, Pink', note: 'Long-sleeve shirt with a classic collar.', alt: 'Folded pink slim fit long-sleeve dress shirt with a navy brand label' },
    { img: 'shirts/navy-striped-polo.jpg', name: 'Rugby Stripe Polo, Navy & White', note: 'Bold striped short-sleeve polo.', alt: 'Navy and white wide-striped polo shirt on a hanger' },
    { img: 'shirts/white-graphic-tee.jpg', name: 'Oversized Graphic Tee, White', note: 'Relaxed fit with a front print.', alt: 'White oversized t-shirt with a black and grey front graphic' },
    { img: 'shirts/lilac-zip-sweatshirt.jpg', name: 'Quarter-Zip Striped Sweatshirt, Lilac', note: 'Contrast collar and ribbed cuffs.', alt: 'Lilac sweatshirt with navy and cream stripes and a gold zip collar' },
    { img: 'shirts/football-polo-shirts.jpg', name: 'Retro Football Polo Shirts, White', note: 'Zip-collar football style with taped sleeves.', alt: 'Two white retro football polo shirts with red and black sleeve tape' },
    { img: 'shirts/sky-blue-slim-fit-shirt.jpg', name: 'Slim Fit Dress Shirt, Sky Blue', note: 'Long-sleeve shirt with a fine woven texture.', alt: 'Folded sky blue slim fit long-sleeve dress shirt with a navy brand label' },
    { img: 'shirts/grey-blue-slim-fit-shirt.jpg', name: 'Slim Fit Dress Shirt, Grey-Blue', note: 'A soft, versatile shade for work or evenings.', alt: 'Folded grey-blue slim fit long-sleeve dress shirt with a navy brand label' },
    { img: 'shirts/baroque-travel-print-shirt.jpg', name: 'Baroque Travel Print Shirt', note: 'Statement print in gold, navy and cream.', alt: 'Long-sleeve shirt with a gold and navy baroque print of a vintage car and travel trunks' },
    { img: 'shirts/seashell-print-shirt.jpg', name: 'Seashell Print Shirt', note: 'Bright blue and gold shell and coral print.', alt: 'Long-sleeve shirt with a blue and gold seashell and coral print' },
    { img: 'shirts/leopard-print-shirt.jpg', name: 'Leopard Print Shirt', note: 'All-over leopard print with a contrast front panel.', alt: 'Long-sleeve leopard print shirt with a navy front panel and big cat graphics' },
    { img: 'shirts/landscape-print-shirt.jpg', name: 'Ink Landscape Print Shirt', note: 'Cream shirt with a mountain and pine tree scene.', alt: 'Cream long-sleeve shirt printed with an ink-style mountain and pine tree landscape' },
    { img: 'shirts/white-embroidered-shirt.jpg', name: 'White Embroidered Shirt', note: 'Geometric embroidery down the front and on the collar.', alt: 'White long-sleeve shirt with geometric embroidery down the front and collar' },
    { img: 'shirts/beige-navy-polo.jpg', name: 'Colour-Block Polo, Beige & Navy', note: 'Navy collar and sleeves with taped detail.', alt: 'Beige polo shirt with a navy collar, navy sleeves and an embroidered horseman logo' },
    { img: 'shirts/striped-polo-maroon.jpg', name: 'Vertical Stripe Polo, Maroon & Black', note: 'Textured knit with white pinstripes.', alt: 'Maroon, black and white vertical-striped textured polo shirt on a hanger' },
    { img: 'shirts/orange-patchwork-print-shirt.jpg', name: 'Patchwork Print Shirt, Orange', note: 'Rich orange, red and teal pattern print.', alt: 'Long-sleeve shirt with an orange, red and teal patchwork pattern print' },
    { img: 'shirts/striped-polo-four-colours.jpg', name: 'Striped Polo Shirts, Four Colours', note: 'Green, blue, khaki and pink colourways.', alt: 'Four striped polo shirts in green, blue, khaki and pink colourways' }
  ]},
  { id: 'trousers', title: 'Trousers & Shorts', blurb: 'Wide-leg pants, matching sets and cargo shorts', items: [
    { img: 'trousers/grey-hoodie-pants-set.jpg', name: 'Studded Hoodie & Pants Set, Light Grey', note: 'Two-piece set with script lettering.', alt: 'Light grey zip hoodie and wide-leg pants set with black script lettering and studs' },
    { img: 'trousers/black-studded-pants.jpg', name: 'Studded Wide-Leg Pants, Black', note: 'Faded panels, script print and studded hems.', alt: 'Black wide-leg pants with white script lettering and studded hems' },
    { img: 'trousers/striped-wide-leg-pants.jpg', name: 'Wide-Leg Track Pants, Two Styles', note: 'Striped charcoal and a bold yellow print.', alt: 'Two wide-leg pants: charcoal with white stripes and yellow with orange stripes' },
    { img: 'trousers/grey-wide-leg-pants.jpg', name: 'Wide-Leg Sweatpants, Grey', note: 'Side stripes and a drawstring waist.', alt: 'Grey wide-leg sweatpants with white side stripes and a red graphic' },
    { img: 'trousers/blue-white-set.jpg', name: 'Colour-Block Set, Blue & White', note: 'Collared long-sleeve top with matching pants.', alt: 'Blue and white colour-block collared top and matching pants' },
    { img: 'trousers/olive-tan-cargo-pants.jpg', name: 'Cargo Pants, Olive & Tan', note: 'Utility pockets and a drawstring waist.', alt: 'Olive green and tan cargo pants with several utility pockets' },
    { img: 'trousers/khaki-black-cargo-pants.jpg', name: 'Cargo Pants, Khaki & Black', note: 'Relaxed fit with button-flap pockets.', alt: 'Khaki and black cargo pants with button-flap pockets' },
    { img: 'trousers/maroon-wide-leg-pants.jpg', name: 'Wide-Leg Pants, Maroon', note: 'Tonal lettering print with white side stripes.', alt: 'Maroon wide-leg pants with a tonal lettering print and white side stripes' },
    { img: 'trousers/blue-grey-script-pants.jpg', name: 'Wide-Leg Pants, Faded Blue-Grey', note: 'Cloud-wash fabric with script lettering.', alt: 'Faded blue-grey wide-leg pants with white script lettering' },
    { img: 'trousers/cargo-shorts-trio.jpg', name: 'Cargo Shorts, Colour Range', note: 'Olive, camo and mustard.', alt: 'Three cargo shorts in dark green, camouflage and mustard' },
    { img: 'trousers/grey-camo-shorts.jpg', name: 'Camo Cargo Shorts, Grey', note: 'Drawstring waist and large side pockets.', alt: 'Grey camouflage cargo shorts with a drawstring waist' },
    { img: 'trousers/sand-camo-shorts.jpg', name: 'Camo Cargo Shorts, Sand', note: 'Utility pockets and a drawstring waist.', alt: 'Sand and olive camouflage cargo shorts with side pockets' },
    { img: 'trousers/printed-cargo-shorts.jpg', name: 'Printed Cargo Shorts, Khaki', note: 'Khaki with a black lettering print.', alt: 'Khaki cargo shorts with a black letter print and a drawstring' },
    { img: 'trousers/red-logo-shorts.jpg', name: 'Jersey Shorts, Red', note: 'Drawstring waist with a white logo.', alt: 'Red drawstring shorts with a white logo on the leg' },
    { img: 'trousers/black-print-shorts.jpg', name: 'Graphic Shorts, Black', note: 'Bold lettering with a studded outline.', alt: 'Black drawstring shorts with large light-blue lettering and studded outline' },
    { img: 'trousers/olive-letter-shorts.jpg', name: 'Letter Print Shorts, Olive', note: 'All-over black lettering print.', alt: 'Olive green drawstring shorts with an all-over black letter print' }
  ]},
  { id: 'jackets', title: 'Jackets & Blazers', blurb: 'Outerwear', items: [
    { img: 'jackets/two-tone-denim-jacket.jpg', name: 'Two-Tone Denim Jacket', note: 'Black yoke and sleeves with a blue monogram-print body.', alt: 'Black and blue two-tone denim jacket with an all-over monogram pattern' },
    { img: 'jackets/distressed-denim-jacket.jpg', name: 'Distressed Denim Jacket, Light Blue', note: 'Washed blue denim with ripped detailing.', alt: 'Light blue washed denim jacket with distressed rips and chest pockets' }
  ], more: 'More jackets and blazers are on the way. Ask what we have in stock.' },
  { id: 'shoes', title: 'Shoes', blurb: 'Footwear', items: [
    { img: 'shoes/navy-low-top-sneakers.jpg', name: 'Low-Top Leather Sneakers, Navy', note: 'Clean navy leather and suede with a white sole.', alt: 'Pair of navy leather and suede low-top sneakers with a white sole' },
    { img: 'shoes/chunky-high-top-sneakers.jpg', name: 'Chunky High-Top Sneakers', note: 'White, black and orange with a bold sole.', alt: 'White, black and orange chunky high-top sneakers' },
    { img: 'shoes/grey-rotary-lace-sneakers.jpg', name: 'Dial-Lace Sneakers, Grey & Black', note: 'Quick-adjust dial lacing with gold stripes.', alt: 'Grey and black sneakers with a dial lacing system and gold side stripes' },
    { img: 'shoes/black-teal-running-shoes.jpg', name: 'Running Shoes, Black & Teal', note: 'Lightweight lace-up trainers.', alt: 'Black and teal lace-up running shoe with a white sole' },
    { img: 'shoes/black-leather-loafers.jpg', name: 'Leather Slip-On Loafers, Black', note: 'Smooth black leather with a gold detail.', alt: 'Pair of black leather slip-on loafers with a gold buckle detail' },
    { img: 'shoes/suede-loafers-collection.jpg', name: 'Suede Loafers & Slip-Ons', note: 'Boat shoes, loafers, slip-ons and sandals in soft neutrals.', alt: 'Collection of suede loafers, boat shoes, slip-ons and a sandal in neutral tones' },
    { img: 'shoes/leather-suede-loafers-collection.jpg', name: 'Leather & Suede Loafers', note: 'Tan, brown and olive styles with buckle details.', alt: 'Collection of tan, brown and olive leather and suede loafers and a slip-on shoe' }
  ], more: 'More footwear is arriving. Ask us which sizes and styles are in stock.' },
  { id: 'accessories', title: 'Hats & Accessories', blurb: 'Caps and more', items: [
    { img: 'accessories/sport-caps.jpg', name: 'Sport Caps, Four Colours', note: 'Pink, orange, olive green and blue.', alt: 'Four sport caps in pink, orange, olive green and blue on a tiled floor' },
    { img: 'accessories/cap-collection.jpg', name: 'Cap Collection', note: 'Fitted and baseball-style caps in many colours.', alt: 'Wall of baseball caps in many colours beside shelves of footwear' },
    { img: 'accessories/snapback-caps.jpg', name: 'Snapback Caps, Many Colours', note: 'Two-tone caps laid out by colour.', alt: 'Rows of two-tone snapback caps in many colours on a tiled floor' },
    { img: 'accessories/camel-cream-fitted-cap.jpg', name: 'Fitted Cap, Camel & Cream', note: 'Two-tone fitted cap with an embroidered patch.', alt: 'Camel and cream fitted baseball cap with an embroidered patch held in a hand' }
  ]}
];

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = msg => `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
const productMsg = name => `Hello ${CONFIG.businessName}, I'm interested in your ${name}. Could you please provide more information about its availability?`;
const generalMsgs = {
  general: `Hello ${CONFIG.businessName}, I'd like to make an enquiry.`,
  delivery: `Hello ${CONFIG.businessName}, I'd like to ask about delivery to my location in Sierra Leone.`,
  category: t => `Hello ${CONFIG.businessName}, I'd like to ask about ${t}. Could you please tell me what is available?`
};
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- collections ---------- */
function enquireBtn(msg, label = 'ENQUIRE ON WHATSAPP', cls = 'btn btn-line') {
  return `<a class="${cls}" href="${waLink(msg)}" target="_blank" rel="noopener">${label}</a>`;
}
$('#collectionList').innerHTML = CATEGORIES.map(c => {
  const cards = c.items.map(p => `
    <article class="card reveal">
      <figure><button type="button" class="ph" data-full="images/${p.img}" data-alt="${esc(p.alt)}" aria-label="View ${esc(p.name)} in full">
        <img src="images/${p.img}" alt="${esc(p.alt)}" loading="lazy" width="800" height="1000"></button></figure>
      <h4>${esc(p.name)}</h4><p>${esc(p.note)}</p>
      ${enquireBtn(productMsg(p.name))}
    </article>`).join('');
  const more = c.more ? `
    <div class="note-card reveal"><h4>${c.items.length ? 'More coming' : 'New arrivals'}</h4><p>${esc(c.more)}</p>
      ${enquireBtn(generalMsgs.category(c.title.toLowerCase()), 'ASK ON WHATSAPP', 'btn btn-gold')}</div>` : '';
  const count = c.items.length ? `${c.items.length} ${c.items.length === 1 ? 'piece' : 'pieces'}` : '';
  return `<section class="cat" id="cat-${c.id}"><div class="cat-head"><h3>${c.title}</h3><span>${count || c.blurb}</span></div>
    <div class="grid">${cards}${more}</div></section>`;
}).join('');

/* ---------- WhatsApp, phone, facebook, hours ---------- */
$$('[data-wa]').forEach(a => { a.href = waLink(generalMsgs[a.dataset.wa] || generalMsgs.general); a.target = '_blank'; a.rel = 'noopener'; });
$$('[data-phone]').forEach(a => { a.href = `tel:+${CONFIG.whatsappNumber}`; a.textContent = CONFIG.phoneDisplay; });
$$('[data-facebook]').forEach(a => {
  if (CONFIG.facebookUrl) { a.href = CONFIG.facebookUrl; a.target = '_blank'; a.rel = 'noopener'; }
  else { a.href = '#contact'; a.title = 'Facebook link coming soon'; a.textContent += ' (link coming soon)'; }
});
$$('[data-hours]').forEach(el => { el.innerHTML = CONFIG.hours.map(h => `${esc(h.days)}<br>${esc(h.time)}`).join('<br>'); });
$('#year').textContent = new Date().getFullYear();

/* ---------- header + mobile menu ---------- */
const header = $('.site-header'), burger = $('.burger');
const onScroll = () => header.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
function setMenu(open) {
  header.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.style.overflow = open ? 'hidden' : '';
}
burger.addEventListener('click', () => setMenu(!header.classList.contains('open')));
$$('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
matchMedia('(min-width:901px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

/* ---------- reveal on scroll ---------- */
const targets = $$('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  targets.forEach(t => io.observe(t));
} else targets.forEach(t => t.classList.add('in'));

/* ---------- full photo viewer ---------- */
const lb = $('#lightbox'), lbImg = $('img', lb);
document.addEventListener('click', e => {
  const b = e.target.closest('.ph');
  if (b && typeof lb.showModal === 'function') { lbImg.src = $('img', b).src; lbImg.alt = b.dataset.alt; lb.showModal(); }
  else if (e.target === lb || e.target.closest('.lb-close')) lb.close();
});
