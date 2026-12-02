// Builds the Hello Onni site (EN + ZH) into ../dist
// Usage: node src/build.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SRC = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(SRC, "..", "dist");
const DOMAIN = "https://helloonnibeautystudio.com";
const PHONE = "60182121101";
const PHONE_SHOW = "+60 18-212 1101";
const IG = "https://www.instagram.com/helloonni_my";

const wa = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---------------------------------------------------------------- content
const SERVICES = [
  { group: "brows", en: "Ombré Mist Brows", zh: "粉墨眉", price: "RM 680–980",
    d_en: "Soft powdered shading, lighter at the front and deeper towards the tail. Reads like brows filled in with powder. A good match for oily skin.",
    d_zh: "柔和雾感打底，眉头浅、眉尾深，像刚用眉粉画好的眉。油性肌肤也适合。" },
  { group: "brows", en: "Microblading", zh: "手工野生眉", price: "RM 680–880",
    d_en: "Fine hair strokes drawn with a hand blade to fill gaps in sparse or over-plucked brows.",
    d_zh: "用手工刀片画出细细的毛流，填补稀疏或修过头的眉毛。" },
  { group: "brows", en: "Men Natural Brows", zh: "男士眉", price: "RM 680–880",
    d_en: "A fuller, straighter shape with no made-up finish. People notice you look sharper, not that you did your brows.",
    d_zh: "更浓、更平直的眉形，没有妆感。别人只觉得你精神了，看不出做过眉。" },
  { group: "brows", en: "Machine Hairstroke", zh: "高级野生眉", price: "RM 1,380–1,880",
    d_en: "Hair strokes placed with a PMU machine instead of a blade, so they heal softer and suit more skin types. Most of the work in the portfolio is this technique.",
    d_zh: "用纹绣仪代替刀片做毛流，愈合后更柔和，适合的肤质也更多。作品集里大部分都是这个项目。" },
  { group: "more", heading_en: "Eyeliner", heading_zh: "眼线", en: "Natural Eyeliners", zh: "自然美瞳线", price: "RM 480–580",
    d_en: "Pigment set between the lashes so they look thicker, with no visible wing.",
    d_zh: "颜色只填在睫毛根部之间，让睫毛看起来更浓密，没有明显眼线。" },
  { group: "more", heading_en: "Lips", heading_zh: "唇部", en: "Lips Blush", zh: "渐变妈生唇", price: "RM 880–1,280",
    d_en: "A sheer wash of colour, deeper at the centre and fading out, so lips look naturally flushed.",
    d_zh: "薄薄一层渐变色，中间深、边缘淡，像天生好气色的唇。" },
  { group: "more", heading_en: "Hairline", heading_zh: "发际线", en: "Natural Hairline", zh: "自然发际线", price: "RM 980",
    d_en: "Fine strokes along the hairline to soften a high forehead or fill thinning edges.",
    d_zh: "沿发际线做细毛流，修饰高额头或填补稀疏的边缘。" },
];

const WORK = [2, 1, 9, 14, 3, 10, 6, 11, 5, 12, 4, 7, 8, 15]; // photo ids, best first

const FAQ = {
  en: [
    ["Does it hurt?", "Topical numbing cream goes on before we start, so most clients feel light pressure or scratching rather than pain."],
    ["How long does it last?", "Usually 1–3 years, depending on the technique, your skin and how you look after it. A touch-up every 12–18 months keeps the colour fresh."],
    ["What is healing like?", "Expect some redness and light flaking in the first week. Brows look darker at first, then soften by 30–40% over 4–6 weeks."],
    ["Can I still wear brow makeup?", "Yes. You can fill them in for a stronger look, or go out bare-faced. Both work."],
    ["Who shouldn't book?", "We don't treat clients who are pregnant, on blood thinners, or have certain skin conditions. If you're unsure, ask on WhatsApp before booking and Onni will check with you."],
  ],
  zh: [
    ["纹眉会痛吗？", "开始前会先涂表面麻膏，大多数客人只感觉到轻微的压感或刮擦感，不会很痛。"],
    ["效果能维持多久？", "一般 1–3 年，视项目、肤质和护理而定。每 12–18 个月补色一次，颜色会一直保持清爽。"],
    ["恢复期是怎样的？", "第一周会有些泛红和轻微脱屑。刚做完颜色偏深，4–6 周内会自然变淡 30–40%。"],
    ["做完还能画眉吗？", "可以。想要浓一点可以再补画，素颜出门也完全没问题。"],
    ["哪些人不适合做？", "孕妇、正在服用抗凝血药物、或有特定皮肤问题的客人暂不适合。不确定的话，预约前先在 WhatsApp 问 Onni。"],
  ],
};

const HOURS = {
  en: [["Monday – Friday", "10am – 7pm"], ["Saturday", "10am – 5pm"], ["Sunday", "By appointment"]],
  zh: [["周一至周五", "10am – 7pm"], ["周六", "10am – 5pm"], ["周日", "需提前预约"]],
};

const T = {
  en: {
    lang: "en", html: "en", other: "zh", otherLabel: "中文", base: "/",
    studio: "Hello Onni Beauty Studio",
    nav: [["", "Home"], ["portfolio/", "Work"], ["services/", "Prices"], ["course/", "Course"], ["about/", "About"], ["contact/", "Contact"]],
    menu: "Menu", close: "Close", skip: "Skip to content",
    book: "Book on WhatsApp", bookShort: "Book",
    waBook: "Hi Onni, I'd like to book a brow session.",
    waAsk: (s) => `Hi Onni, I'd like to book ${s}. Is there a slot available?`,
    waCourse: "Hi Onni, I'd like to join the brow course waitlist.",
    waConsult: "Hi Onni, I'm not sure which treatment suits me. Can I book a free consultation?",
    askAbout: (s) => `Ask about ${s}`,
    work: "Machine Hairstroke",
    workAlt: (n) => `Machine Hairstroke brows, client ${n}`,
    foot: "Semi-permanent brows, eyeliner, lips and hairline by Onni.",
    footPages: "Pages", footContact: "Get in touch",
    rights: "All rights reserved.",
    groups: { brows: "Brows", more: "Eyes, lips & hairline" },
    priceNote: "Prices include tax. Onni confirms the final price after seeing your brows; previous tattoo work and denser designs sit at the top of the range.",
  },
  zh: {
    lang: "zh", html: "zh-Hans", other: "en", otherLabel: "EN", base: "/zh/",
    studio: "Hello Onni Beauty Studio",
    nav: [["", "首页"], ["portfolio/", "作品"], ["services/", "价格"], ["course/", "课程"], ["about/", "关于我"], ["contact/", "联系"]],
    menu: "菜单", close: "关闭", skip: "跳到正文",
    book: "WhatsApp 预约", bookShort: "预约",
    waBook: "你好 Onni，我想预约做眉。",
    waAsk: (s) => `你好 Onni，我想预约${s}，请问最近有空档吗？`,
    waCourse: "你好 Onni，我想报名纹眉课程的候补名单。",
    waConsult: "你好 Onni，我不确定适合哪个项目，可以预约免费咨询吗？",
    askAbout: (s) => `咨询${s}`,
    work: "高级野生眉",
    workAlt: (n) => `高级野生眉作品，客人 ${n}`,
    foot: "Onni 主理的半永久眉、眼线、唇和发际线。",
    footPages: "页面", footContact: "联系方式",
    rights: "版权所有。",
    groups: { brows: "眉毛", more: "眼线、唇部与发际线" },
    priceNote: "价格已含税。Onni 看过你的眉毛后会确认最终价格；有旧纹眉需要处理或毛流较密的设计，价格会在区间上限。",
  },
};

// ---------------------------------------------------------------- helpers
const WA_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5l1.1-3.6A8 8 0 1 1 8.4 18.6z"/><path d="M9.2 8.6c.3 2.6 2.2 4.8 4.9 5.6l1-1.1 1.8.9-.4 1.6c-3.8.2-7.6-3.4-7.7-7.3l1.6-.5.9 1.8z" stroke-width="1.2"/></svg>`;

function img(id, sizes, alt, { eager = false, cls = "" } = {}) {
  const n = String(id).padStart(2, "0");
  return `<img src="/img/w${n}-1200.jpg" srcset="/img/w${n}-640.jpg 640w, /img/w${n}-1200.jpg 1200w" sizes="${sizes}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" width="1200" height="1600"${cls ? ` class="${cls}"` : ""}>`;
}

function priceList(t, { asks = true } = {}) {
  const groups = ["brows", "more"].map((g) => {
    const items = SERVICES.filter((s) => s.group === g).map((s) => {
      const primary = t.lang === "en" ? s.en : s.zh;
      const secondary = t.lang === "en" ? s.zh : s.en;
      const sub = s.heading_en ? `<span class="muted small">${t.lang === "en" ? s.heading_en : s.heading_zh}</span><br>` : "";
      return `<div class="price-item">
        <div class="name">${sub}${primary}<span class="zh">${secondary}</span></div>
        <div class="amount">${s.price}</div>
        <p class="desc">${t.lang === "en" ? s.d_en : s.d_zh}</p>
        ${asks ? `<a class="ask" href="${wa(t.waAsk(primary))}" target="_blank" rel="noopener">${t.askAbout(primary)}</a>` : ""}
      </div>`;
    }).join("");
    return `<div class="price-group"><h3>${t.groups[g]}</h3>${items}</div>`;
  });
  return `<div class="prices">${groups.join("")}</div><p class="price-note">${t.priceNote}</p>`;
}

function faq(t) {
  return `<div class="faq">${FAQ[t.lang].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`;
}

function mapFigure(t) {
  const tags = t.lang === "en" ? ["Start", "Arch", "Tail"] : ["眉头", "眉峰", "眉尾"];
  const cap = t.lang === "en"
    ? "<b>Brow mapping.</b> Onni sets the start, arch and tail from your own features before any pigment goes on."
    : "<b>眉形测量。</b>下针前，Onni 会根据你自己的五官定出眉头、眉峰和眉尾。";
  return `<figure class="scene-photo">
    <div class="map-layer">
    ${img(6, "(max-width: 860px) 92vw, 46vw", t.lang === "en" ? "Client after a brow session, eyes open, brows mapped" : "做完眉的客人正面照", { eager: true })}
    <svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path class="guide g1" d="M290 400 L292 215 M346 400 L344 215"/>
      <path class="guide g2" d="M290 400 L243 215 M346 400 L402 215"/>
      <path class="guide g3" d="M290 400 L193 225 M346 400 L460 225"/>
      <circle class="guide-pt" cx="291" cy="258" r="4.5"/><circle class="guide-pt" cx="344" cy="258" r="4.5"/>
      <circle class="guide-pt" cx="251" cy="248" r="4.5"/><circle class="guide-pt" cx="392" cy="248" r="4.5"/>
      <circle class="guide-pt" cx="211" cy="258" r="4.5"/><circle class="guide-pt" cx="439" cy="258" r="4.5"/>
      <text class="tag" x="344" y="204" text-anchor="middle">${tags[0]}</text>
      <text class="tag" x="404" y="204" text-anchor="middle">${tags[1]}</text>
      <text class="tag" x="468" y="214" text-anchor="middle">${tags[2]}</text>
    </svg>
    </div>
    <figcaption class="scene-cap">${cap}</figcaption>
  </figure>`;
}

// ---------------------------------------------------------------- page shell
function page(t, slug, { title, desc, body, schema = "" }) {
  const url = (lang, s) => `${DOMAIN}${T[lang].base}${s}`;
  const nav = t.nav.map(([s, label]) => `<a href="${t.base}${s}"${s === slug ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  const otherHref = `${T[t.other].base}${slug}`;
  const footNav = t.nav.map(([s, label]) => `<li><a href="${t.base}${s}">${label}</a></li>`).join("");
  return `<!DOCTYPE html>
<html lang="${t.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(t.lang, slug)}">
<link rel="alternate" hreflang="en" href="${url("en", slug)}">
<link rel="alternate" hreflang="zh-Hans" href="${url("zh", slug)}">
<link rel="alternate" hreflang="x-default" href="${url("en", slug)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url(t.lang, slug)}">
<meta property="og:image" content="${DOMAIN}/img/w02-1200.jpg">
<meta name="theme-color" content="#FAFAF8">${process.env.PREVIEW ? '\n<meta name="robots" content="noindex, nofollow">' : ""}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400&family=Manrope:wght@400;600;700${t.lang === "zh" ? "&family=Noto+Sans+SC:wght@400;600&family=Noto+Serif+SC:wght@500" : ""}&display=swap">
<link rel="stylesheet" href="/site.css">
<script>document.documentElement.classList.add('js')</script>
${schema}
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="site-head">
  <div class="wrap head-row">
    <a class="mark" href="${t.base}" aria-label="${t.studio}"><b>HELLO ONNI</b><span>Beauty Studio</span></a>
    <button class="menu-btn" aria-expanded="false" aria-controls="nav" data-open="${t.menu}" data-close="${t.close}">${t.menu}</button>
    <nav class="nav" id="nav">${nav}<a class="lang" href="${otherHref}" hreflang="${T[t.other].html}" lang="${T[t.other].html}">${t.otherLabel}</a></nav>
    <a class="btn" href="${wa(t.waBook)}" target="_blank" rel="noopener">${WA_ICON}${t.book}</a>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-foot">
  <div class="wrap">
    <div class="foot-grid">
      <div><a class="mark" href="${t.base}"><b>HELLO ONNI</b><span>Beauty Studio</span></a><p style="margin-top:1rem">${t.foot}</p></div>
      <div><h3>${t.footPages}</h3><ul>${footNav}</ul></div>
      <div><h3>${t.footContact}</h3><ul>
        <li><a href="${wa(t.waBook)}" target="_blank" rel="noopener">WhatsApp ${PHONE_SHOW}</a></li>
        <li><a href="${IG}" target="_blank" rel="noopener">Instagram @helloonni_my</a></li>
        ${HOURS[t.lang].map(([d, h]) => `<li>${d}: ${h}</li>`).join("")}
      </ul></div>
    </div>
    <p class="foot-base">© 2026 Hello Onni Beauty Studio. ${t.rights}</p>
  </div>
</footer>
<a class="btn float-wa" href="${wa(t.waBook)}" target="_blank" rel="noopener">${WA_ICON}${t.bookShort}</a>
<script src="/vendor/lenis.min.js" defer></script>
<script src="/site.js" defer></script>
</body>
</html>`;
}

// ---------------------------------------------------------------- pages
function home(t) {
  const en = t.lang === "en";
  const reel = WORK.slice(0, 10).map((id, i) => `<figure>${img(id, "(max-width: 860px) 70vw, 34vw", t.workAlt(i + 1))}</figure>`).join("");
  const steps = en ? [
    ["Consult and map", "We talk through your routine and the look you want. Onni draws the shape on your face and adjusts it with you before starting."],
    ["Numb", "Topical numbing cream goes on first. Most clients feel light pressure, not pain."],
    ["Work", "Strokes or shading, one area at a time, in one-to-one sessions with single-use needles."],
    ["Heal", "Brows look darker for the first week, then soften by 30–40% over 4–6 weeks."],
    ["Touch up", "Results last 1–3 years. A touch-up every 12–18 months keeps the colour fresh."],
  ] : [
    ["沟通与测量", "先聊你的日常和想要的感觉，Onni 在你脸上画出眉形，和你一起调整满意了才开始。"],
    ["敷麻", "先涂表面麻膏，大多数客人只感觉到轻微压感，不会痛。"],
    ["操作", "一对一进行，一次性针头，逐个区域做毛流或雾感。"],
    ["恢复", "第一周颜色偏深，4–6 周内会自然变淡 30–40%。"],
    ["补色", "效果维持 1–3 年，每 12–18 个月补色一次，颜色保持清爽。"],
  ];
  const body = `
<section class="scene" data-scene><div class="scene-pin">
  <div class="wrap scene-grid">
  <div class="scene-copy">
    <h1>${en ? "Brows mapped to your face, healed to look like your own." : "按你的脸型设计，愈合后像天生的眉。"}</h1>
    <p class="lede">${en
      ? "Hello Onni is a one-artist studio for semi-permanent brows, eyeliner, lip blush and hairline. Onni designs every pair by hand before a single stroke."
      : "Hello Onni 是一位纹绣师主理的工作室，专做半永久眉、美瞳线、渐变唇和发际线。每一对眉，Onni 都先亲手设计，再下第一针。"}</p>
    <div class="btn-row">
      <a class="btn" href="${wa(t.waBook)}" target="_blank" rel="noopener">${WA_ICON}${t.book}</a>
      <a class="btn ghost" href="#prices">${en ? "See prices" : "查看价格"}</a>
    </div>
    <ul class="facts">
      ${(en ? ["One client at a time, one artist start to finish", "Numbing cream and single-use needles every session", "Brows from RM 680, tax included"]
            : ["一次只接待一位客人，从头到尾由 Onni 亲自操作", "每次都用麻膏和一次性针头", "做眉 RM 680 起，已含税"]).map((f) => `<li>${f}</li>`).join("")}
    </ul>
  </div>
  <div class="scene-slot" aria-hidden="true"></div>
  </div>
  ${mapFigure(t)}
  <div class="scene-mark" aria-hidden="true">HELLO ONNI</div>
  <div class="scene-hint" aria-hidden="true">${en ? "Scroll" : "向下滑动"}<span></span></div>
</div></section>

<section class="film" aria-labelledby="work-h" data-film><div class="film-pin">
  <div class="film-type" aria-hidden="true"><span>Machine Hairstroke</span> <span>高级野生眉</span> <span>Machine Hairstroke</span></div>
  <div class="wrap"><div class="sec-head">
    <div><h2 id="work-h">${en ? "Recent work" : "近期作品"}</h2>
    <p>${en ? "Machine Hairstroke results, photographed on the studio bed right after each session." : "高级野生眉作品，做完当下在工作室床上拍摄。"}</p></div>
    <a href="${t.base}portfolio/">${en ? "See all work" : "查看全部作品"}</a>
  </div></div>
  <div class="film-track">${reel}</div>
</div></section>

<section class="blush" id="prices" aria-labelledby="prices-h"><div class="wrap">
  <div class="sec-head"><div><h2 id="prices-h">${en ? "Treatments and prices" : "项目与价格"}</h2>
  <p>${en ? "Tap a treatment to ask Onni about a slot on WhatsApp." : "点击项目，直接在 WhatsApp 问 Onni 的空档。"}</p></div></div>
  ${priceList(t)}
</div></section>

<section class="ink" aria-labelledby="steps-h"><div class="wrap">
  <div class="sec-head"><h2 id="steps-h">${en ? "How a session goes" : "做眉的流程"}</h2></div>
  <ol class="steps">${steps.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join("")}</ol>
</div></section>

<section aria-labelledby="about-h"><div class="wrap split">
  <figure>${img(13, "(max-width: 860px) 92vw, 42vw", en ? "Onni measuring a client's brows with a mapping ruler" : "Onni 正在为客人测量眉形")}</figure>
  <div>
    <h2 id="about-h">${en ? "Hi, I'm Onni." : "你好，我是 Onni。"}</h2>
    <p>${en
      ? "I started tattooing brows because I couldn't find anyone who could work with my own sparse ones. Years of filling them in every morning taught me what a brow has to do: suit your face, your skin and the way you actually live."
      : "我开始做纹眉，是因为自己眉毛稀疏，一直找不到能做好的纹绣师。每天早上画眉的那些年让我明白，一对好眉要配合你的脸型、肤质，和你真实的生活方式。"}</p>
    <p>${en
      ? "Every session is one-to-one. I'll take the time to understand what you want before we begin."
      : "每次服务都是一对一。开始之前，我会花时间了解你想要的效果。"}</p>
    <a href="${t.base}about/">${en ? "Read Onni's story" : "看 Onni 的故事"}</a>
  </div>
</div></section>

<section class="blush" aria-labelledby="course-h"><div class="wrap split flip">
  <figure>${img(7, "(max-width: 860px) 92vw, 42vw", en ? "Before and after brow results" : "做眉前后对比")}</figure>
  <div>
    <h2 id="course-h">${en ? "Learn brows with Onni" : "跟 Onni 学做眉"}</h2>
    <p>${en
      ? "A hands-on course covering brow mapping, microblading, powder and combo brows, with supervised live models on the last day."
      : "实操课程，涵盖眉形测量、手工野生眉、粉雾眉和混合眉，最后一天在指导下做真人模特。"}</p>
    <dl class="kv">
      <dt>${en ? "Length" : "时长"}</dt><dd>${en ? "3 days, weekend format available" : "3 天，可选周末班"}</dd>
      <dt>${en ? "Class size" : "人数"}</dt><dd>${en ? "Up to 4 students" : "每班最多 4 人"}</dd>
      <dt>${en ? "Fee" : "学费"}</dt><dd>${en ? "RM 3,500, starter kit included" : "RM 3,500，含入门工具套装"}</dd>
    </dl>
    <div class="btn-row"><a class="btn ghost" href="${t.base}course/">${en ? "See the course" : "查看课程"}</a></div>
  </div>
</div></section>

<section aria-labelledby="faq-h"><div class="wrap">
  <div class="sec-head"><h2 id="faq-h">${en ? "Questions before booking" : "预约前常见问题"}</h2></div>
  ${faq(t)}
</div></section>

${closing(t, 15)}`;
  return page(t, "", {
    title: en ? "Hello Onni Beauty Studio | Eyebrow embroidery & semi-permanent makeup, Malaysia" : "Hello Onni Beauty Studio | 半永久纹眉、美瞳线、渐变唇 · 马来西亚",
    desc: en ? "Machine hairstroke, microblading and ombré brows mapped to your face by Onni. Eyeliner, lip blush and hairline too. Brows from RM 680. Book on WhatsApp."
             : "Onni 主理的半永久工作室：高级野生眉、手工野生眉、粉墨眉、美瞳线、渐变唇和发际线。做眉 RM 680 起，WhatsApp 预约。",
    body, schema: schemaTag(t),
  });
}

function closing(t, photo = 0) {
  const en = t.lang === "en";
  const bg = photo ? `<div class="closing-bg" data-par="-0.14">${img(photo, "100vw", "")}</div>` : "";
  return `<section class="ink closing${photo ? " closing-photo" : ""}">${bg}<div class="wrap">
  <h2>${en ? "Tell Onni what you'd like to change about your brows." : "告诉 Onni 你想怎么改变你的眉。"}</h2>
  <p class="muted" style="margin-top:1rem">${en ? "Send a photo of your bare brows on WhatsApp and she'll suggest a treatment and price." : "在 WhatsApp 发一张素颜眉毛照片，她会建议适合的项目和价格。"}</p>
  <div class="btn-row"><a class="btn" style="background:var(--paper);color:var(--ink);border-color:var(--paper)" href="${wa(t.waBook)}" target="_blank" rel="noopener">${WA_ICON}${t.book}</a></div>
</div></section>`;
}

function services(t) {
  const en = t.lang === "en";
  const body = `
<div class="page-hero"><div class="wrap">
  <h1>${en ? "Treatments and prices" : "项目与价格"}</h1>
  <p class="lede">${en ? "Every treatment is designed around your features. Prices include tax." : "每个项目都按你的五官设计，价格已含税。"}</p>
</div></div>
<section style="padding-top:1rem"><div class="wrap">${priceList(t)}</div></section>
<section class="blush"><div class="wrap split">
  <div>
    <h2>${en ? "Not sure which one suits you?" : "不确定哪个适合你？"}</h2>
    <p>${en ? "Book a free consultation. Send a photo of your bare brows and Onni will suggest a technique and price." : "预约免费咨询。发一张素颜眉毛照片，Onni 会建议适合的技法和价格。"}</p>
    <div class="btn-row"><a class="btn" href="${wa(t.waConsult)}" target="_blank" rel="noopener">${WA_ICON}${en ? "Ask for a free consultation" : "预约免费咨询"}</a></div>
  </div>
  <figure>${img(9, "(max-width: 860px) 92vw, 46vw", en ? "Client with finished hairstroke brows" : "做完野生眉的客人")}</figure>
</div></section>
<section><div class="wrap">
  <div class="sec-head"><h2>${en ? "Questions before booking" : "预约前常见问题"}</h2></div>
  ${faq(t)}
</div></section>`;
  return page(t, "services/", {
    title: en ? "Prices | Brows from RM 680 | Hello Onni Beauty Studio" : "价格 | 做眉 RM 680 起 | Hello Onni Beauty Studio",
    desc: en ? "Ombré Mist Brows RM 680–980, Microblading RM 680–880, Machine Hairstroke RM 1,380–1,880, eyeliner, lip blush and hairline. Tax included."
             : "粉墨眉 RM 680–980、手工野生眉 RM 680–880、高级野生眉 RM 1,380–1,880，以及美瞳线、渐变唇和发际线。价格含税。",
    body, schema: faqSchema(t),
  });
}

function portfolio(t) {
  const en = t.lang === "en";
  const items = WORK.map((id, i) => `<figure><button type="button" data-full="/img/w${String(id).padStart(2, "0")}-1200.jpg" aria-label="${en ? "Enlarge photo" : "放大照片"} ${i + 1}">${img(id, "(max-width: 520px) 48vw, 25vw", t.workAlt(i + 1))}</button><figcaption>${t.work}</figcaption></figure>`).join("");
  const body = `
<div class="page-hero"><div class="wrap">
  <h1>${en ? "Work" : "作品"}</h1>
  <p class="lede">${en ? "Real clients, photographed right after their session. Newer work goes up on Instagram first." : "真实客人，做完当下拍摄。最新作品会先发在 Instagram。"}</p>
  <div class="btn-row"><a class="btn ghost" href="${IG}" target="_blank" rel="noopener">${en ? "Follow @helloonni_my" : "关注 @helloonni_my"}</a></div>
</div></div>
<section style="padding-top:1rem"><div class="wrap"><div class="gallery">${items}</div></div></section>
<dialog class="lightbox" aria-label="${en ? "Photo" : "照片"}"><img alt=""><form method="dialog"><button>${t.close}</button></form></dialog>
${closing(t)}`;
  return page(t, "portfolio/", {
    title: en ? "Work | Brow results | Hello Onni Beauty Studio" : "作品集 | Hello Onni Beauty Studio",
    desc: en ? "Machine hairstroke brow results from Hello Onni Beauty Studio, photographed right after each session." : "Hello Onni 高级野生眉作品，做完当下拍摄的真实效果。",
    body,
  });
}

function course(t) {
  const en = t.lang === "en";
  const days = en ? [
    ["Foundations", ["Brow anatomy and face mapping", "Proportion and symmetry", "Colour theory and skin undertones", "Safety, hygiene and bloodborne pathogens", "Needle selection and machine setup"]],
    ["Techniques", ["Microblading strokes on practice skin", "Powder shading", "Combo brow construction", "Choosing and mixing pigment", "Aftercare"]],
    ["Live models and business", ["Supervised live model sessions", "Client consultation and intake forms", "Pricing your services", "Building your portfolio on Instagram", "Final assessment"]],
  ] : [
    ["基础", ["眉骨结构与面部测量", "比例与对称", "色彩理论与肤色冷暖", "安全、卫生与血液传染防护", "针头选择与机器设置"]],
    ["技法", ["在练习皮上做手工毛流", "雾感打底技法", "混合眉的做法", "色料选择与调配", "术后护理"]],
    ["真人模特与经营", ["指导下的真人模特操作", "客人咨询与登记表", "如何为服务定价", "用 Instagram 建立作品集", "结业考核"]],
  ];
  const inc = en ? [
    ["Starter kit", "Microblading blades, PMU machine, pigment set, practice skins and all consumables."],
    ["Certificate", "A certificate of completion for your clients and portfolio."],
    ["Student group", "Lifetime access to the private group for questions and updates."],
    ["30 days of mentoring", "Help with pricing, marketing and your first clients after the course."],
  ] : [
    ["入门工具套装", "手工刀片、纹绣仪、色料套装、练习皮和所有耗材。"],
    ["结业证书", "可展示给客人、放进作品集的结业证书。"],
    ["学员群", "终身留在私人学员群，随时提问、获取行业资讯。"],
    ["30 天指导", "课后协助你定价、宣传，接到第一批客人。"],
  ];
  const body = `
<div class="page-hero"><div class="wrap split">
  <div>
    <h1>${en ? "Brow course" : "纹眉课程"}</h1>
    <p class="lede">${en ? "Three days of hands-on training, from mapping a face to working on a live model, for up to four students." : "三天实操培训，从面部测量到真人模特操作，每班最多四人。"}</p>
    <dl class="kv">
      <dt>${en ? "Length" : "时长"}</dt><dd>${en ? "3 days, weekend format available" : "3 天，可选周末班"}</dd>
      <dt>${en ? "Class size" : "人数"}</dt><dd>${en ? "Up to 4 students" : "每班最多 4 人"}</dd>
      <dt>${en ? "Fee" : "学费"}</dt><dd>${en ? "RM 3,500, starter kit included" : "RM 3,500，含入门工具套装"}</dd>
      <dt>${en ? "Next intake" : "下一期"}</dt><dd>${en ? "Announced on Instagram and WhatsApp" : "在 Instagram 和 WhatsApp 公布"}</dd>
    </dl>
    <div class="btn-row"><a class="btn" href="${wa(t.waCourse)}" target="_blank" rel="noopener">${WA_ICON}${en ? "Join the waitlist" : "加入候补名单"}</a></div>
  </div>
  <figure>${img(13, "(max-width: 860px) 92vw, 46vw", en ? "Onni mapping a client's brows" : "Onni 正在测量眉形", { eager: true })}</figure>
</div></div>
<section class="blush"><div class="wrap">
  <div class="sec-head"><h2>${en ? "What you'll learn" : "课程内容"}</h2></div>
  <div class="days">${days.map(([h, list], i) => `<div><span class="when">${en ? `Day ${i + 1}` : `第 ${i + 1} 天`}</span><h3>${h}</h3><ul>${list.map((l) => `<li>${l}</li>`).join("")}</ul></div>`).join("")}</div>
</div></section>
<section><div class="wrap">
  <div class="sec-head"><h2>${en ? "What's included" : "学费包含"}</h2></div>
  <div class="included">${inc.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>
</div></section>
<section class="ink closing"><div class="wrap">
  <h2>${en ? "Want a seat in the next class?" : "想报名下一期？"}</h2>
  <p class="muted" style="margin-top:1rem">${en ? "Classes are capped at four. Message Onni to join the waitlist or ask about the course." : "每班限四人。发信息给 Onni 加入候补名单，或咨询课程细节。"}</p>
  <div class="btn-row"><a class="btn" style="background:var(--paper);color:var(--ink);border-color:var(--paper)" href="${wa(t.waCourse)}" target="_blank" rel="noopener">${WA_ICON}${en ? "Join the waitlist" : "加入候补名单"}</a></div>
</div></section>`;
  return page(t, "course/", {
    title: en ? "Brow course | 3 days, RM 3,500 | Hello Onni Beauty Studio" : "纹眉课程 | 3 天 RM 3,500 | Hello Onni Beauty Studio",
    desc: en ? "Learn microblading, powder and combo brows in a 3-day hands-on course. Max 4 students, starter kit included, RM 3,500." : "3 天实操纹眉课程：手工野生眉、粉雾眉、混合眉。每班最多 4 人，含工具套装，RM 3,500。",
    body,
  });
}

function about(t) {
  const en = t.lang === "en";
  const training = en ? [
    ["Microblading", "Hand-blade hair stroke technique and safety protocols."],
    ["Powder and combo brows", "PMU machine shading, including ombré gradients."],
    ["Bloodborne pathogens", "Safety and universal precautions for every client."],
    ["Colour theory", "Pigment undertones and colour correction for all skin types."],
  ] : [
    ["手工野生眉", "手工刀片毛流技法与安全规范。"],
    ["粉雾眉与混合眉", "纹绣仪雾感打底，包括渐变效果。"],
    ["血液传染防护", "每位客人都遵守的安全与通用防护措施。"],
    ["色彩理论", "色料冷暖与各种肤色的修色。"],
  ];
  const beliefs = en ? [
    ["Natural first", "The best result is people noticing you, not your brows."],
    ["Your face, your brows", "Each design follows your face shape, bone structure and style."],
    ["Safety, always", "Single-use needles, sterilised tools and strict hygiene every session."],
  ] : [
    ["自然优先", "最好的效果，是别人注意到你，而不是你的眉毛。"],
    ["你的脸，你的眉", "每个设计都跟着你的脸型、骨骼和风格走。"],
    ["安全永远第一", "一次性针头、消毒工具，每次都严格执行卫生标准。"],
  ];
  const body = `
<div class="page-hero"><div class="wrap split">
  <figure>${img(13, "(max-width: 860px) 92vw, 42vw", en ? "Onni at work in the studio" : "Onni 在工作室工作", { eager: true })}</figure>
  <div>
    <h1>${en ? "Hi, I'm Onni." : "你好，我是 Onni。"}</h1>
    <p class="lede">${en ? "I believe everyone deserves to wake up feeling like themselves, without twenty minutes in front of the mirror." : "我相信每个人都值得一醒来就做自己，不必每天在镜子前花二十分钟。"}</p>
    <p>${en
      ? "I got into brow tattooing because of my own naturally sparse brows. After years of filling them in every morning and not finding an artist I trusted, I decided to learn it myself, and fell in love with the craft."
      : "我入行是因为自己天生眉毛稀疏。每天早上画眉画了好多年，也一直找不到信得过的纹绣师，于是决定自己学，结果彻底爱上了这门手艺。"}</p>
    <p>${en
      ? "Brow tattooing is personal. It isn't just pigment and strokes: it's understanding your lifestyle, your face and what makes you feel most like you. That's why every client gets my full attention, one at a time."
      : "纹眉是很个人的事。不只是色料和线条，而是理解你的生活方式、你的脸，以及什么让你最像你自己。所以每位客人，我都一对一、全心投入。"}</p>
  </div>
</div></div>
<section class="blush"><div class="wrap">
  <div class="sec-head"><h2>${en ? "Training" : "培训与认证"}</h2></div>
  <div class="included">${training.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>
</div></section>
<section><div class="wrap">
  <div class="sec-head"><h2>${en ? "How I work" : "我的原则"}</h2></div>
  <div class="days">${beliefs.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>
</div></section>
${closing(t)}`;
  return page(t, "about/", {
    title: en ? "About Onni | Hello Onni Beauty Studio" : "关于 Onni | Hello Onni Beauty Studio",
    desc: en ? "Meet Onni, the brow artist behind Hello Onni Beauty Studio: trained in microblading, powder and combo brows, one client at a time." : "认识 Hello Onni Beauty Studio 的纹绣师 Onni：手工野生眉、粉雾眉、混合眉，一对一服务。",
    body,
  });
}

function contact(t) {
  const en = t.lang === "en";
  const body = `
<div class="page-hero"><div class="wrap">
  <h1>${en ? "Book or ask a question" : "预约或咨询"}</h1>
  <p class="lede">${en ? "WhatsApp is the quickest way to reach Onni. Replies usually come within a few hours during opening times." : "WhatsApp 是联系 Onni 最快的方式，营业时间内通常几小时内回复。"}</p>
</div></div>
<section style="padding-top:1rem"><div class="wrap contact-grid">
  <div>
    <div class="channel">
      <h3>WhatsApp</h3>
      <p>${en ? "Book a slot, ask about prices or send a photo of your brows for advice." : "预约时间、询问价格，或发眉毛照片请 Onni 建议。"}</p>
      <a class="big" href="${wa(t.waBook)}" target="_blank" rel="noopener">${PHONE_SHOW}</a>
    </div>
    <div class="channel">
      <h3>Instagram</h3>
      <p>${en ? "New results, promotions and open slots." : "最新作品、优惠和空档消息。"}</p>
      <a class="big" href="${IG}" target="_blank" rel="noopener">@helloonni_my</a>
    </div>
  </div>
  <div class="blush" style="padding:clamp(1.5rem,3vw,2.25rem);border-radius:4px;align-self:start">
    <h2 style="font-size:var(--step-2);margin-bottom:1rem">${en ? "Opening hours" : "营业时间"}</h2>
    <table class="hours"><tbody>${HOURS[t.lang].map(([d, h]) => `<tr><td>${d}</td><td>${h}</td></tr>`).join("")}</tbody></table>
    <p class="small" style="margin-top:1rem;color:var(--cocoa)">${en ? "Hours can change on public holidays. Message first to confirm." : "公共假期时间可能调整，请先发信息确认。"}</p>
  </div>
</div></section>`;
  return page(t, "contact/", {
    title: en ? "Contact & booking | Hello Onni Beauty Studio" : "联系与预约 | Hello Onni Beauty Studio",
    desc: en ? `Book Hello Onni Beauty Studio on WhatsApp ${PHONE_SHOW}. Open Mon–Fri 10am–7pm, Sat 10am–5pm, Sun by appointment.` : `WhatsApp ${PHONE_SHOW} 预约 Hello Onni Beauty Studio。周一至五 10am–7pm，周六 10am–5pm，周日需预约。`,
    body,
  });
}

// ---------------------------------------------------------------- schema
function schemaTag(t) {
  const data = {
    "@context": "https://schema.org", "@type": "BeautySalon",
    name: "Hello Onni Beauty Studio", url: DOMAIN + t.base, telephone: "+" + PHONE,
    image: DOMAIN + "/img/w02-1200.jpg", priceRange: "RM 480 – RM 1,880",
    address: { "@type": "PostalAddress", addressCountry: "MY" },
    sameAs: [IG],
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "19:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "17:00" },
    ],
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Treatments", itemListElement: SERVICES.map((s) => {
      const [lo, hi] = s.price.replace(/RM |,/g, "").split("–");
      return { "@type": "Offer", itemOffered: { "@type": "Service", name: t.lang === "en" ? s.en : s.zh }, priceSpecification: { "@type": "PriceSpecification", priceCurrency: "MYR", minPrice: +lo, maxPrice: +(hi || lo) } };
    }) },
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}
function faqSchema(t) {
  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: FAQ[t.lang].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) })}</script>`;
}

// ---------------------------------------------------------------- write
fs.rmSync(DIST, { recursive: true, force: true });
// BASE=/sub-path serves the site from a sub-folder (e.g. GitHub Pages project sites)
const BASE = (process.env.BASE || "").replace(/\/$/, "");
const rebase = (html) => !BASE ? html : html
  .replace(/(href|src|data-full)="\/(?!\/)/g, `$1="${BASE}/`)
  .replace(/(srcset="|, )\/img\//g, `$1${BASE}/img/`);
const write = (rel, html) => { const f = path.join(DIST, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, rel.endsWith(".html") ? rebase(html) : html); };
const sitemap = [];
for (const lang of ["en", "zh"]) {
  const t = T[lang];
  const pre = lang === "en" ? "" : "zh/";
  const pages = { "": home, "services/": services, "portfolio/": portfolio, "course/": course, "about/": about, "contact/": contact };
  for (const [slug, fn] of Object.entries(pages)) { write(`${pre}${slug}index.html`, fn(t)); sitemap.push(`${DOMAIN}/${pre}${slug}`); }
}
fs.cpSync(path.join(SRC, "img"), path.join(DIST, "img"), { recursive: true });
fs.cpSync(path.join(SRC, "vendor"), path.join(DIST, "vendor"), { recursive: true });
for (const f of ["site.css", "site.js", "favicon.svg"]) fs.copyFileSync(path.join(SRC, f), path.join(DIST, f));
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map((u) => `<url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${DOMAIN}/sitemap.xml\n`);
if (process.env.PREVIEW) { write("robots.txt", "User-agent: *\nDisallow: /\n"); write("_headers", "/*\n  X-Robots-Tag: noindex, nofollow\n"); }
write("404.html", page(T.en, "", { title: "Page not found | Hello Onni Beauty Studio", desc: "", body: `<div class="page-hero"><div class="wrap"><h1>This page has moved.</h1><p class="lede">The site was rebuilt. Head to the <a href="/">home page</a> or <a href="/services/">see prices</a>.</p></div></div>` }));
console.log(`built ${sitemap.length} pages -> ${DIST}`);
