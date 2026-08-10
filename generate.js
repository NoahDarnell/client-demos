const fs = require('fs');
const path = require('path');
const ICONS = require('./assets/icons.js');

function svgIcon(key, cls) {
  const inner = ICONS[key];
  if (!inner) throw new Error(`Unknown icon key: ${key}`);
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="${cls || ''}">${inner}</svg>`;
}

const ROOT = __dirname;
const leads = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'leads.json'), 'utf8'));
const TEMPLATES = {
  a: fs.readFileSync(path.join(ROOT, 'template.html'), 'utf8'),
  b: fs.readFileSync(path.join(ROOT, 'template-b.html'), 'utf8'),
  c: fs.readFileSync(path.join(ROOT, 'template-c.html'), 'utf8'),
};
const LAYOUTS = ['a', 'b', 'c'];

const THEMES = {
  'Handyman': {
    primary: '#3f6b52', primaryDark: '#1f3a2b', accent: '#e0a83f', icon: 'wrench',
    headline: (n) => `Home repairs done right, the first time.`,
    subhead: () => `Reliable, local, and no job too small — from a quick fix to a full punch list.`,
    about: () => `Straightforward, honest work with no upsells or surprise fees — just a skilled hand who shows up when they say they will.`,
    quote: 'Showed up on time, fixed it right, and didn\'t try to sell me anything I didn\'t need.',
    services: [
      { icon: 'wrench', title: 'General Repairs', desc: 'Drywall, doors, fixtures, and everything on the list you\'ve been putting off.' },
      { icon: 'bolt', title: 'Electrical & Drywall', desc: 'Small electrical fixes and patchwork handled safely and cleanly.' },
      { icon: 'clock', title: 'Fast Response', desc: 'Quick scheduling and same-week availability for most jobs.' },
    ],
  },
  'House Cleaning': {
    primary: '#2f7d7d', primaryDark: '#163f3f', accent: '#e8b84b', icon: 'sparkles',
    headline: () => `A cleaner home, without lifting a finger.`,
    subhead: () => `Thorough, dependable cleaning — recurring or one-time, tailored to your space.`,
    about: () => `A small, trusted team that treats your home like their own — consistent quality, every visit.`,
    quote: 'Same two people every time, and the house has never looked better.',
    services: [
      { icon: 'sparkles', title: 'Deep Cleaning', desc: 'A top-to-bottom clean for move-ins, spring cleaning, or a fresh start.' },
      { icon: 'repeat', title: 'Recurring Service', desc: 'Weekly, biweekly, or monthly visits that keep things consistently spotless.' },
      { icon: 'box', title: 'Move-In / Move-Out', desc: 'A detailed clean timed around your move, ready for the next chapter.' },
    ],
  },
  'Pressure Washing': {
    primary: '#2c6b8f', primaryDark: '#163a4d', accent: '#e8b84b', icon: 'droplet',
    headline: () => `Curb appeal, restored in an afternoon.`,
    subhead: () => `Driveways, siding, and patios — blasted clean and looking new again.`,
    about: () => `Professional-grade equipment and an eye for detail, so every surface gets an even, streak-free clean.`,
    quote: 'The driveway looks brand new — wish we\'d called sooner.',
    services: [
      { icon: 'droplet', title: 'Driveways & Patios', desc: 'Lift years of grime, oil stains, and buildup off concrete and pavers.' },
      { icon: 'home', title: 'House Exteriors', desc: 'Soft-wash siding and stucco cleaning that\'s safe for your home.' },
      { icon: 'layers', title: 'Decks & Fences', desc: 'Restore wood and vinyl surfaces to like-new condition.' },
    ],
  },
  'Auto Detailing': {
    primary: '#1f2937', primaryDark: '#0f141c', accent: '#d64545', icon: 'car',
    headline: () => `Showroom shine, at your driveway.`,
    subhead: () => `Full interior and exterior detailing that comes to you — book in minutes.`,
    about: () => `Meticulous, mobile detailing so your car looks (and smells) brand new without the drop-off hassle.`,
    quote: 'Came to my house and the car looked better than the day I bought it.',
    services: [
      { icon: 'brush', title: 'Interior Detailing', desc: 'Deep clean upholstery, carpets, and every hard-to-reach corner.' },
      { icon: 'sparkles', title: 'Exterior Wash & Wax', desc: 'Hand wash, clay bar, and wax for a deep, lasting shine.' },
      { icon: 'mappin', title: 'Mobile Service', desc: 'We come to your home or office — no drop-off required.' },
    ],
  },
  'Tree Service': {
    primary: '#2d5a3d', primaryDark: '#153020', accent: '#e0a83f', icon: 'tree',
    headline: () => `Tree care that keeps your property safe.`,
    subhead: () => `Trimming, removal, and emergency work handled safely by an experienced local crew.`,
    about: () => `Fully equipped for jobs big and small, with a focus on safety, cleanup, and doing it right the first time.`,
    quote: 'Fast, careful, and left the yard cleaner than they found it.',
    services: [
      { icon: 'scissors', title: 'Tree Trimming', desc: 'Shape and thin trees for health, safety, and curb appeal.' },
      { icon: 'axe', title: 'Tree Removal', desc: 'Safe, full removal of dead, damaged, or unwanted trees.' },
      { icon: 'bolt', title: 'Emergency Service', desc: 'Storm damage or fallen limbs handled quickly when it matters most.' },
    ],
  },
  'Garage Door Repair': {
    primary: '#3b4a5a', primaryDark: '#1c242e', accent: '#e0a83f', icon: 'door',
    headline: () => `Garage door troubles, fixed fast.`,
    subhead: () => `Repairs, tune-ups, and installations from a technician who actually picks up the phone.`,
    about: () => `Prompt, honest service on springs, openers, and full door replacements — most repairs done same-day.`,
    quote: 'Diagnosed it over the phone, fixed it within the hour.',
    services: [
      { icon: 'wrench', title: 'Repairs', desc: 'Springs, cables, openers, and everything in between.' },
      { icon: 'door', title: 'Installation', desc: 'New door and opener installs, sized and fit for your home.' },
      { icon: 'bolt', title: 'Emergency Service', desc: 'Stuck door? Broken spring? Fast response when you\'re locked out.' },
    ],
  },
  'Yoga / Pilates Studio': {
    primary: '#8a7ba8', primaryDark: '#443a58', accent: '#e8b84b', icon: 'yoga',
    headline: () => `Find your practice, find your people.`,
    subhead: () => `A welcoming studio for every level — come as you are, leave stronger and calmer.`,
    about: () => `Small class sizes and individual attention, in a space built for focus, breath, and community.`,
    quote: 'The kind of studio where they actually remember your name.',
    services: [
      { icon: 'users', title: 'Group Classes', desc: 'Small, welcoming group sessions throughout the week.' },
      { icon: 'user', title: 'Private Sessions', desc: '1-on-1 instruction tailored to your goals and pace.' },
      { icon: 'leaf', title: 'All Levels Welcome', desc: 'Beginner-friendly, with room to grow into a deeper practice.' },
    ],
  },
  'Tutoring': {
    primary: '#26466e', primaryDark: '#13233a', accent: '#e0a83f', icon: 'bookopen',
    headline: () => `Personalized tutoring that builds real confidence.`,
    subhead: () => `1-on-1 support across subjects, tailored to how your student actually learns.`,
    about: () => `Patient, individualized instruction focused on closing gaps and building lasting understanding — not just test prep.`,
    quote: 'My kid actually looks forward to their sessions now.',
    services: [
      { icon: 'user', title: '1-on-1 Tutoring', desc: 'Individualized sessions built around your student\'s needs.' },
      { icon: 'grid', title: 'All Subjects', desc: 'Math, science, reading, writing, and test prep support.' },
      { icon: 'calendar', title: 'Flexible Scheduling', desc: 'After-school and weekend sessions that fit your family\'s routine.' },
    ],
  },
  'Tailor / Alterations': {
    primary: '#6b2d4a', primaryDark: '#361626', accent: '#e8b84b', icon: 'scissors',
    headline: () => `The perfect fit, every time.`,
    subhead: () => `Expert alterations for wedding gowns, suits, and everyday wear — precise, careful, on time.`,
    about: () => `Decades of hands-on tailoring experience, treating every garment — especially the ones that matter most — with real care.`,
    quote: 'The dress fit perfectly on the first try-on. Incredible attention to detail.',
    services: [
      { icon: 'heart', title: 'Wedding Alterations', desc: 'Precise, careful fitting for the most important dress you\'ll wear.' },
      { icon: 'ruler', title: 'Custom Fitting', desc: 'Tailoring for suits, dresses, and everyday clothing.' },
      { icon: 'clock', title: 'Fast Turnaround', desc: 'Rush options available for last-minute events.' },
    ],
  },
  'Catering': {
    primary: '#7a2e2e', primaryDark: '#3d1717', accent: '#e0a83f', icon: 'utensils',
    headline: () => `Great food, handled from start to finish.`,
    subhead: () => `Full-service catering for events of any size, with menus built around your taste.`,
    about: () => `From intimate dinners to full events, every dish is made fresh with care and served without the stress on you.`,
    quote: 'Guests were still talking about the food a week later.',
    services: [
      { icon: 'users', title: 'Private Events', desc: 'Catering for parties, showers, and celebrations of any size.' },
      { icon: 'utensils', title: 'Full-Service Catering', desc: 'Setup, service, and cleanup — you just enjoy the party.' },
      { icon: 'clipboard', title: 'Custom Menus', desc: 'Menus built around your taste, dietary needs, and budget.' },
    ],
  },
  'Catering / Event Services': {
    primary: '#7a4a2e', primaryDark: '#3d2517', accent: '#e0a83f', icon: 'tent',
    headline: () => `Making your event unforgettable.`,
    subhead: () => `Full-service event add-ons and catering that take the pressure off planning.`,
    about: () => `A dependable partner for the details that make an event memorable, from food to entertainment extras.`,
    quote: 'Handled everything — we just showed up and had fun.',
    services: [
      { icon: 'users', title: 'Private Events', desc: 'Support for parties, showers, and celebrations of any size.' },
      { icon: 'camera', title: 'Event Add-Ons', desc: 'Extras like photo booths and specialty setups to elevate the day.' },
      { icon: 'clipboard', title: 'Custom Packages', desc: 'Packages built around your event\'s size, style, and budget.' },
    ],
  },
  'Personal Training / Gym': {
    primary: '#a13d2c', primaryDark: '#4d1d14', accent: '#e0a83f', icon: 'dumbbell',
    headline: () => `Real results, with a coach in your corner.`,
    subhead: () => `1-on-1 personal training built around your goals — not a cookie-cutter program.`,
    about: () => `Individualized coaching and genuine accountability, in a space focused on steady, sustainable progress.`,
    quote: 'Finally a program that actually adjusted to what I needed.',
    services: [
      { icon: 'dumbbell', title: '1-on-1 Training', desc: 'Sessions designed around your goals, schedule, and fitness level.' },
      { icon: 'trendingup', title: 'Custom Programs', desc: 'Personalized plans that adapt as you get stronger.' },
      { icon: 'users', title: 'All Fitness Levels', desc: 'Beginner-friendly coaching with room to push further.' },
    ],
  },
};

// ---- Color helpers: give every business a unique-but-related shade of its category color ----
function hexToHsl(hex) {
  let r = parseInt(hex.slice(1, 3), 16) / 255;
  let g = parseInt(hex.slice(3, 5), 16) / 255;
  let b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) { h = s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return [h * 360, s * 100, l * 100];
}
function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(100, s)) / 100;
  l = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = l - c / 2;
  let r, g, b;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const toHex = (v) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
function hashSeed(str) {
  let h = 0;
  for (const c of str) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}
function shiftHex(hex, hueShift, lightShift, satShift) {
  const [h, s, l] = hexToHsl(hex);
  return hslToHex(h + hueShift, s + (satShift || 0), l + lightShift);
}
function colorVariant(theme, seed) {
  const hueShift = (seed % 41) - 20; // -20..+20 degrees
  const lightShift = ((Math.floor(seed / 41) % 9) - 4) * 1.8; // -7.2..+7.2 lightness
  const satShift = ((Math.floor(seed / 369) % 7) - 3) * 6; // -18..+18 saturation
  return {
    primary: shiftHex(theme.primary, hueShift, lightShift, satShift),
    primaryDark: shiftHex(theme.primaryDark, hueShift, lightShift * 0.6, satShift * 0.6),
    accent: shiftHex(theme.accent, hueShift, 0, satShift * 0.4),
  };
}

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function digitsOnly(phone) {
  return (phone || '').replace(/\D/g, '');
}

function ctaButtons({ phone, variant }) {
  const primaryCls = variant === 'cta-band' ? 'btn btn-primary' : 'btn btn-primary';
  const ghostCls = 'btn btn-ghost';
  if (!phone) {
    return `<a href="#top" class="${primaryCls}">Visit Us</a>`;
  }
  const digits = digitsOnly(phone);
  return `<a href="sms:${digits}" class="${primaryCls}">Text Us: ${phone}</a>
      <a href="tel:${digits}" class="${ghostCls}">Call Now</a>`;
}

function navCta(phone) {
  if (!phone) return '';
  const digits = digitsOnly(phone);
  return `<a href="sms:${digits}" class="nav-cta">Text Us</a>`;
}

function renderServicesGrid(services) {
  return services.map(s => `
        <div class="service-card reveal">
          <div class="service-icon">${svgIcon(s.icon, 'icon-svg')}</div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
        </div>`).join('\n');
}
function renderServicesList(services) {
  return services.map(s => `
        <div class="service-row reveal">
          <div class="service-row-icon">${svgIcon(s.icon, 'icon-svg')}</div>
          <div class="service-row-text"><h3>${s.title}</h3><p>${s.desc}</p></div>
        </div>`).join('\n');
}
function renderServicesIndexed(services) {
  return services.map((s, i) => `
        <div class="service-card service-card-indexed reveal">
          <span class="service-index">0${i + 1}</span>
          <div class="service-icon">${svgIcon(s.icon, 'icon-svg')}</div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
        </div>`).join('\n');
}

const outDir = ROOT;
const indexLinks = [];
const categoryCounters = {};

for (const lead of leads) {
  const theme = THEMES[lead.category];
  if (!theme) {
    console.warn(`No theme for category "${lead.category}" (${lead.name}) — skipping`);
    continue;
  }
  const slug = slugify(lead.name);
  const siteDir = path.join(outDir, slug);
  fs.mkdirSync(siteDir, { recursive: true });

  const seed = hashSeed(slug);
  const colors = colorVariant(theme, seed);

  const idx = categoryCounters[lead.category] || 0;
  categoryCounters[lead.category] = idx + 1;
  const layout = LAYOUTS[idx % LAYOUTS.length];
  const template = TEMPLATES[layout];

  const establishedStat = lead.established
    ? `<div class="stat"><b>${lead.established}</b><span>Serving since</span></div>`
    : '';
  const heroEstablishedRow = lead.established
    ? `<div class="hero-stat-row">${svgIcon('calendar', 'icon-svg icon-inline')}Since ${lead.established}</div>`
    : '';
  const trustPillEstablished = lead.established
    ? `<span class="pill">Since ${lead.established}</span>`
    : '';

  let html = template
    .replaceAll('{{BUSINESS_NAME}}', lead.name)
    .replaceAll('{{CATEGORY}}', lead.category)
    .replaceAll('{{ADDRESS}}', lead.address)
    .replaceAll('{{RATING}}', lead.rating.toFixed(1))
    .replaceAll('{{REVIEWS}}', lead.reviews)
    .replaceAll('{{REVIEW_WORD}}', lead.reviews === 1 ? 'review' : 'reviews')
    .replaceAll('{{ICON}}', svgIcon(theme.icon, 'icon-svg'))
    .replaceAll('{{ICON_MAPPIN}}', svgIcon('mappin', 'icon-svg icon-inline'))
    .replaceAll('{{PRIMARY}}', colors.primary)
    .replaceAll('{{PRIMARY_DARK}}', colors.primaryDark)
    .replaceAll('{{ACCENT}}', colors.accent)
    .replaceAll('{{ASSET_PATH}}', '../assets')
    .replaceAll('{{HEADLINE}}', theme.headline(lead.name))
    .replaceAll('{{SUBHEAD}}', theme.subhead(lead.name))
    .replaceAll('{{ABOUT_HEADLINE}}', `Local, trusted, and built on reputation.`)
    .replaceAll('{{ABOUT_TEXT}}', theme.about(lead.name))
    .replaceAll('{{QUOTE}}', theme.quote)
    .replaceAll('{{SERVICES_HTML}}', renderServicesGrid(theme.services))
    .replaceAll('{{SERVICES_LIST_HTML}}', renderServicesList(theme.services))
    .replaceAll('{{SERVICES_INDEXED_HTML}}', renderServicesIndexed(theme.services))
    .replaceAll('{{ESTABLISHED_STAT}}', establishedStat)
    .replaceAll('{{HERO_ESTABLISHED_ROW}}', heroEstablishedRow)
    .replaceAll('{{TRUST_PILL_ESTABLISHED}}', trustPillEstablished)
    .replaceAll('{{CTA_HEADLINE}}', `Ready to get started?`)
    .replaceAll('{{CTA_SUB}}', `Reach out today — most messages get a reply the same day.`)
    .replaceAll('{{NAV_CTA}}', navCta(lead.phone))
    .replaceAll('{{HERO_CTAS}}', ctaButtons({ phone: lead.phone, variant: 'hero' }))
    .replaceAll('{{CTA_BAND_CTAS}}', ctaButtons({ phone: lead.phone, variant: 'cta-band' }));

  fs.writeFileSync(path.join(siteDir, 'index.html'), html);
  indexLinks.push({ slug, name: lead.name, category: lead.category, layout });
  console.log(`Generated: ${slug} (layout ${layout}, color hue-shift applied)`);
}

// Simple internal index page listing all generated demos (for our own reference, not for clients)
const listItems = indexLinks
  .map(l => `<li><a href="./${l.slug}/">${l.name}</a> <span style="color:#888">— ${l.category} · layout ${l.layout}</span></li>`)
  .join('\n');
const indexHtml = `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><title>Client Demo Sites — Index</title>
<style>body{font-family:system-ui,sans-serif;max-width:640px;margin:60px auto;padding:0 20px;line-height:1.8;}
li{margin-bottom:6px;} a{color:#2c6b45;font-weight:600;text-decoration:none;} a:hover{text-decoration:underline;}
h1{font-size:1.4rem;}</style></head>
<body>
<h1>Client Demo Sites (internal reference)</h1>
<ul>
${listItems}
</ul>
</body></html>`;
fs.writeFileSync(path.join(outDir, 'index.html'), indexHtml);
console.log(`\nDone. ${indexLinks.length} sites generated.`);
