/* ============================================================================
   MD Refat Sheikh — Portfolio Website scripts (js/main.js)
   Data (socials / skills / projects), rendering and interactions.
   ============================================================================ */

'use strict';

/* ======================================================================
   1. SOCIAL LINKS
   Original brand icons (SVG paths) for: Upwork, Fiverr, WhatsApp,
   GitHub, Facebook, Instagram, YouTube and X.
   - Header shows GitHub only; the footer shows all of them.
   - "wide: true" marks wordmark-style icons that need extra width.
   - Fiverr uses the short "fi" symbol (not the full wordmark);
     its path is the "fi" letters from the official logo, scaled
     up and centered in the 24×24 icon box via "transform".
   ====================================================================== */

/* Shared username for Facebook / Instagram / YouTube / X */
const HANDLE = 'mdrefatsheikhh';

const SOCIALS = [
  {
    name: 'Upwork',
    href: 'https://www.upwork.com/freelancers/~013846006fa1bded4d',
    wide: true,
    path: 'M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z'
  },
  {
    name: 'Fiverr',
    href: 'https://www.fiverr.com/refat_prowp', /* public profile */
    /* "fi" symbol only — same size as the other social icons */
    transform: 'translate(4.7 -19) scale(2.6)',
    path: 'M.908 15.44H2.51v-3.558h1.524v3.558h1.591v-4.874H2.51v-.302c0-.332.235-.536.606-.536h.918V8.412H2.85c-1.162 0-1.943.712-1.943 1.755v.4H0v1.316h.908v3.558z'
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/8801768994472',
    path: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z'
  },
  {
    name: 'GitHub',
    href: 'https://github.com/refat-dev',
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/' + HANDLE,
    path: 'M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5z'
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/' + HANDLE,
    path: 'M12 8.8A3.2 3.2 0 1 0 12 15.2 3.2 3.2 0 0 0 12 8.8zm0-2.1a5.3 5.3 0 1 1 0 10.6 5.3 5.3 0 0 1 0-10.6zm6.9-.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0zM12 4.2c2.5 0 2.8 0 3.8.1 2.6.1 3.8 1.3 3.9 3.9 0 1 .1 1.3.1 3.8s0 2.8-.1 3.8c-.1 2.6-1.3 3.8-3.9 3.9-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1c-2.6-.1-3.8-1.3-3.9-3.9-.1-1-.1-1.3-.1-3.8s0-2.8.1-3.8c.1-2.6 1.3-3.8 3.9-3.9 1-.1 1.3-.1 3.8-.1M12 2.5c-2.6 0-2.9 0-3.9.1-3.4.2-5.2 2-5.4 5.4 0 1-.1 1.3-.1 4s0 3 .1 4c.2 3.4 2 5.2 5.4 5.4 1 .1 1.3.1 3.9.1s2.9 0 3.9-.1c3.4-.2 5.2-2 5.4-5.4.1-1 .1-1.3.1-4s0-3-.1-4c-.2-3.4-2-5.2-5.4-5.4-1-.1-1.3-.1-3.9-.1z'
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@' + HANDLE,
    path: 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.5.4 7.8.4 7.8.4s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.2V8.8l5.2 3.2L10 15.2z'
  },
  {
    name: 'X',
    href: 'https://x.com/' + HANDLE,
    path: 'M17.8 3h3l-6.7 7.7L22 21h-6.2l-4.8-6.3L5.4 21h-3l7.2-8.2L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.1h1.7L7.4 4.8H5.6l11.1 14.3z'
  }
];

/**
 * Build one social icon link (opens in a new tab).
 * @param {Object} social - one entry from the SOCIALS list
 * @returns {string} HTML for the icon link
 */
function socialLink(social) {
  const wideClass = social.wide ? ' class="wide"' : '';
  /* Optional transform (used by the Fiverr "fi" symbol to scale
     and center it inside the 24×24 icon box) */
  const transform = social.transform
    ? ' transform="' + social.transform + '"' : '';
  return '<a href="' + social.href + '" target="_blank" rel="noopener"'
       + ' aria-label="' + social.name + '" title="' + social.name + '">'
       + '<svg viewBox="0 0 24 24"' + wideClass + ' aria-hidden="true">'
       + '<path d="' + social.path + '"' + transform + '/></svg></a>';
}

/* Header: GitHub icon only */
document.querySelector('.socials-header').innerHTML =
  SOCIALS.filter(social => social.name === 'GitHub')
         .map(socialLink)
         .join('');

/* Footer: every social icon */
document.querySelector('.socials-footer').innerHTML =
  SOCIALS.map(socialLink).join('');

/* ======================================================================
   2. SKILLS
   The six tools shown under the hero, with original brand icons
   (assets/icons/*.svg) and a proficiency percentage for each.
   ====================================================================== */
const SKILLS = [
  { name: 'Illustrator', pct: '95%', icon: 'assets/icons/illustrator.svg' },
  { name: 'GitHub',      pct: '97%', icon: 'assets/icons/github.svg' },
  { name: 'React',       pct: '98%', icon: 'assets/icons/react.svg' },
  { name: 'WordPress',   pct: '92%', icon: 'assets/icons/wordpress.svg' },
  { name: 'Claude',      pct: '96%', icon: 'assets/icons/claude.svg' },
  { name: 'VS Code',     pct: '94%', icon: 'assets/icons/vs-code.svg' }
];

/* Render one card per skill into the #skillRow container */
document.getElementById('skillRow').innerHTML = SKILLS.map(skill =>
  '<article class="skill reveal">'
  + '<div class="icon"><img src="' + skill.icon + '" alt="' + skill.name + ' logo"></div>'
  + '<h3>' + skill.name + '</h3>'
  + '<p class="pct">' + skill.pct + '</p>'
  + '</article>'
).join('');

/* ======================================================================
   3. PROJECTS
   Latest work as screenshot cards. Each image is the real hero section
   of the live site (assets/projects/*.svg); clicking a card opens
   that live site in a new tab.
   PROJECTS_A fills the left column, PROJECTS_B the right (offset) one.
   ====================================================================== */
const PROJECTS_A = [
  { img: 'assets/projects/brightnest.svg',   title: 'Brightnest',   cat: 'Home Cleaning / Astro + Tailwind',      href: 'https://refat-dev.github.io/brightnest-cleaning/' },
  { img: 'assets/projects/ayaan-rahman.svg', title: 'Ayaan Rahman', cat: 'Creative Portfolio / React + WebGL',    href: 'https://refat-dev.github.io/ayaan-rahman-portfolio/' },
  { img: 'assets/projects/pulsewave.svg',    title: 'Pulsewave',    cat: 'Digital Marketing / Nuxt 3 + GSAP',     href: 'https://refat-dev.github.io/pulsewave-digital-marketing/' },
  { img: 'assets/projects/the-margin.svg',   title: 'The Margin',   cat: 'Editorial Magazine / Next.js',          href: 'https://refat-dev.github.io/the-margin-magazine/' },
  { img: 'assets/projects/nadia-karim.svg',  title: 'Nadia Karim',  cat: 'Leadership Coach / SvelteKit',          href: 'https://refat-dev.github.io/nadia-karim-leadership/' }
];

const PROJECTS_B = [
  { img: 'assets/projects/klinwerk.svg',  title: 'Klinwerk',       cat: 'Commercial Cleaning / Vite + Bootstrap', href: 'https://refat-dev.github.io/klinwerk-commercial-cleaning/' },
  { img: 'assets/projects/halcyon-studio.svg',   title: 'Halcyon Studio', cat: 'Creative Agency / Next.js + GSAP',       href: 'https://refat-dev.github.io/halcyon-creative-studio/' },
  { img: 'assets/projects/fieldnote.svg', title: 'Fieldnote',      cat: 'Knowledge Hub / Astro',                  href: 'https://refat-dev.github.io/fieldnote-knowledge-hub/' },
  { img: 'assets/projects/vestra.svg',    title: 'Vestra',         cat: 'Fashion E-commerce / Next.js',           href: 'https://refat-dev.github.io/vestra-fashion-store/' },
  { img: 'assets/projects/aurelle.svg',   title: 'Aurelle',        cat: 'Skincare E-commerce / Vue 3',            href: 'https://refat-dev.github.io/aurelle-skincare/' }
];

/**
 * Render a list of project cards into a column container.
 * @param {string} containerId - id of the column element (colA / colB)
 * @param {Array}  projects    - PROJECTS_A or PROJECTS_B
 */
function renderProjects(containerId, projects) {
  document.getElementById(containerId).innerHTML = projects.map(project =>
    '<a class="project reveal" href="' + project.href + '" target="_blank" rel="noopener"'
    + ' aria-label="' + project.title + ' — ' + project.cat + ' (live site)">'
    + '<div class="thumb"><img src="' + project.img + '"'
    + ' alt="' + project.title + ' website home page hero section" loading="lazy"></div>'
    + '<span class="tag">' + project.title + '</span>'
    + '<span class="cat">' + project.cat + '</span>'
    + '</a>'
  ).join('');
}

renderProjects('colA', PROJECTS_A);   /* left column  */
renderProjects('colB', PROJECTS_B);   /* right column */

/* ======================================================================
   4. MOBILE MENU
   The hamburger button toggles the header menu on small screens;
   tapping any link closes the menu again.
   ====================================================================== */
const burger   = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', isOpen);
});

navLinks.addEventListener('click', () => {
  navLinks.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
});

/* Escape key also closes the mobile menu */
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

/* 5. Motion for the hero and sections entering the viewport. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (!Element.prototype.animate || !window.IntersectionObserver || !reduce.addEventListener) return;
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const one = selector => document.querySelector(selector);
  const ease = 'cubic-bezier(.2,.83,.23,1)';
  const active = new Set();
  function play(el, frames, duration, delay = 0, easing = ease) {
    if (reduce.matches || !el) return;
    const a = el.animate(frames, {duration, delay, easing, fill:'backwards'});
    active.add(a);
    a.onfinish = a.oncancel = () => active.delete(a);
  }
  function settle() {
    active.forEach(a => a.cancel());
    active.clear();
  }
  reduce.addEventListener('change', settle);
  document.addEventListener('focusin', e => {
    active.forEach(a => {
      if (a.effect.target.contains(e.target)) a.cancel();
    });
  });
  function rise(el, delay, y = 20, duration = 640) {
    play(el, [{opacity:0, translate:'0 '+y+'px'},{}], duration, delay);
  }
  function draw(el, delay, duration) {
    const len = Math.ceil(el.getTotalLength()) + 2;
    play(el, [{strokeDasharray:String(len),strokeDashoffset:String(len)},
              {strokeDasharray:String(len),strokeDashoffset:'0'}],duration,delay,'cubic-bezier(.55,0,.2,1)');
  }
  function portrait(el,delay) {
    play(el, [{opacity:0,translate:'0 32px',scale:'.87'},
              {opacity:1,translate:'0 0',scale:'1'}], 940, delay);
    play(el.querySelector('img'), [{scale:'1.135'},{scale:'1'}], 1220, delay);
  }
  function intro() {
    rise(one('.hello'), 40, 12);
    all('.name-line').forEach((line,i) => {
      play(line,[{translate:'0 55%',clipPath:'inset(0 -8% 105%)'},
                 {translate:'0 0',clipPath:'inset(-10% -8% -10%)'}],750,90+i*105);
    });
    portrait(one('.hero .arch'), 90);
    draw(one('.scribble path'), 485, 610);
    rise(one('.role'), 420, 12);
    all('.hero-cta .btn').forEach((el,i) => rise(el,490+i*65,14));
    all('.stat').forEach((el,i) => {
      rise(el, 210+i*85, 16);
      play(el.querySelector('b'), [{opacity:0},{opacity:1}],430,300+i*85);
    });
  }
  function section(el,delay) {
    if (el.matches('.project')) {
      play(el,[{opacity:.15,clipPath:'inset(0 0 65% round 1.5rem)',translate:'0 25px'},
               {opacity:1,clipPath:'inset(0 0 0% round 1.5rem)',translate:'0 0'}],735,delay);
      play(el.querySelector('img'),[{scale:'1.09'},{scale:'1'}],990,delay);
      all('.tag,.cat',el).forEach((label,i)=>rise(label,delay+245+i*80,16,510));
    } else if (el.matches('.skill')) {
      rise(el,delay,24);
      play(el.querySelector('.icon'),[{scale:'.68',rotate:'-10deg'},{scale:'1',rotate:'0deg'}],
        620,delay+85,'cubic-bezier(.18,.88,.26,1.2)');
    } else if (el.matches('.service')) {
      rise(el,delay,25);
      all('.sicon svg > *',el).forEach(path=>draw(path,delay+155,730));
    } else if (el.matches('.exp,form')) {
      all(':scope > *',el).forEach((item,i)=>rise(item,delay+i*78,16));
    } else {
      all(':scope > *',el).forEach((item,i)=>{
        if (item.matches('.arch')) portrait(item,delay+160);
        else rise(item,delay+i*65);
      });
    }
  }
  let observer;
  function start() {
    if (observer) observer.disconnect();
    settle();
    if (reduce.matches) return;
    const homeVisible = scrollY < 80;
    if (homeVisible) intro();
    const startTime = performance.now();
    observer = new IntersectionObserver(entries => {
      const siblings = new Map();
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (reduce.matches || target.contains(document.activeElement)) continue;
        const group = target.parentElement;
        const n = siblings.get(group) || 0;
        siblings.set(group,n+1);
        const initial = homeVisible && target.matches('.skill') && performance.now()-startTime<120;
        section(target, Math.min(n,5)*62 + (initial ? 520 : 0));
      }
    },{threshold:0.025});
    all('.reveal').forEach(el => observer.observe(el));
  }
  const splash = one('#preloader');
  if (splash && !splash.classList.contains('done')) {
    const watcher = new MutationObserver(() => {
      if (splash.classList.contains('done')) {
        watcher.disconnect();
        start();
      }
    });
    watcher.observe(splash,{attributes:true,attributeFilter:['class']});
  } else start();
})();

/* ======================================================================
   6. CONTACT FORM — clicking Send Message opens the visitor's own
   mail app with the message addressed to Refat
   (refatsheikh56@gmail.com), subject and body pre-filled.
   No server, no third-party service, no auto-reply.
   ====================================================================== */
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();   /* stop the browser from reloading the page */

  /* Read and trim the three fields */
  const name    = document.getElementById('fName').value.trim();
  const email   = document.getElementById('fEmail').value.trim();
  const message = document.getElementById('fMsg').value.trim();
  const note    = document.getElementById('formNote');

  /* All three fields are required */
  if (!name || !email || !message) {
    note.textContent = 'Please fill in your name, email and message.';
    return;
  }

  /* Build the mailto link: to Refat, with the visitor's details inside */
  const subject = encodeURIComponent('New message from your portfolio — ' + name);
  const body = encodeURIComponent(
    'Name: ' + name + '\nEmail: ' + email + '\n\n' + message
  );
  window.location.href =
    'mailto:refatsheikh56@gmail.com?subject=' + subject + '&body=' + body;

  note.textContent = 'Opening your mail app — just press send there, ' + name + '!';
});

/* ======================================================================
   7. PRELOADER — driven by the small inline script in index.html,
   right after the #preloader markup. It lives there (not here) so the
   splash sizes and hides correctly even if a browser serves a stale
   cached copy of this file. Nothing to do in this file.
   ====================================================================== */
