/* ═══════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════ */
new IntersectionObserver(
   entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')), {
      threshold: 0.15
   }
).observe && document.querySelectorAll('.reveal').forEach(el =>
   new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')), {
         threshold: 0.15
      }
   ).observe(el)
);

// Cleaner version — single observer instance
const revealObserver = new IntersectionObserver(
   entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')), {
      threshold: 0.15
   }
);
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ═══════════════════════════════════════
   NAV ACTIVE LINK
═══════════════════════════════════════ */
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => link.addEventListener('click', function () {
   navLinks.forEach(l => l.classList.remove('active'));
   this.classList.add('active');
}));


/* ═══════════════════════════════════════
   DARK MODE TOGGLE
═══════════════════════════════════════ */
const lightBtn = document.querySelector('[data-theme="light"]');
const darkBtn = document.querySelector('[data-theme="dark"]');

function setTheme(mode) {
   const isDark = mode === 'dark';
   document.body.classList.toggle('dark', isDark);
   darkBtn.classList.toggle('active', isDark);
   lightBtn.classList.toggle('active', !isDark);
   localStorage.setItem('theme', mode);
}

lightBtn?.addEventListener('click', () => setTheme('light'));
darkBtn?.addEventListener('click', () => setTheme('dark'));

// Single initialisation on DOMContentLoaded (removed duplicate window.onload)
setTheme(localStorage.getItem('theme') || 'light');


/* ═══════════════════════════════════════
   SEARCH UX
═══════════════════════════════════════ */
const searchInput = document.querySelector('.search-bar input');
if (searchInput) {
   const wrap = searchInput.parentElement;
   searchInput.addEventListener('focus', () => wrap.style.boxShadow = '0 0 0 3px rgba(108,71,255,0.15)');
   searchInput.addEventListener('blur', () => wrap.style.boxShadow = '');
}

/* ═══════════════════════════════════════
   Success message for Notify
═══════════════════════════════════════ */
document
  .getElementById("waitlistForm")
  .addEventListener("submit", async function(e){

    e.preventDefault();

    const email =
      document.getElementById("waitlistEmail").value.trim();

    try {

      const response = await fetch(
        "https://oracleapex.com/ords/umang_space/stockai/waitlist",
        {
          method:"POST",

          headers:{
            "Content-Type":"application/json"
          },

          body:JSON.stringify({
            email:email
          })
        }
      );

      document.getElementById("successMsg")
        .style.display = "block";

      document.getElementById("successMsg")
        .innerHTML =
          "🚀 You're on the list! We'll notify you at launch.";

      document.getElementById("waitlistEmail").value = "";
      setTimeout(() => {
      successMsg.style.display = "none";
      }, 4000);

    }
    catch(err){

      document.getElementById("successMsg")
        .style.display = "block";

      document.getElementById("successMsg")
        .innerHTML =
          "❌ Something went wrong. Please try again.";

    }

});


/* ═══════════════════════════════════════
   CHIP → SCREENER INPUT
═══════════════════════════════════════ */
const screenerInput = document.querySelector('.screener-input-row input');
document.querySelectorAll('.chip').forEach(chip =>
   chip.addEventListener('click', () => {
      if (screenerInput) screenerInput.value = chip.innerText;
   })
);


/* ═══════════════════════════════════════
   CARD TILT ON HOVER
═══════════════════════════════════════ */
document.querySelectorAll('.feature-card, .trend-card').forEach(card => {
   card.addEventListener('mousemove', e => {
      const {
         left,
         top,
         width,
         height
      } = card.getBoundingClientRect();
      const rx = -((e.clientY - top - height / 2) / 20);
      const ry = (e.clientX - left - width / 2) / 20;
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
   });
   card.addEventListener('mouseleave', () => card.style.transform = '');
});


/* ═══════════════════════════════════════
   CONTACT FORM (EmailJS)
═══════════════════════════════════════ */
emailjs.init('ChmcfZwUt3YzNpU_3');

const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const btnText = document.getElementById('btnText');
const timeField = document.getElementById('timeField');

contactForm?.addEventListener('submit', function (e) {
   e.preventDefault();
   btnText.innerText = 'Sending…';
   timeField.value = new Date().toLocaleString();

   emailjs.sendForm('service_u6j1ve8', 'template_57rzwu8', this)
      .then(() => {
         successMessage?.classList.add('show');
         contactForm.reset();
         setTimeout(() => successMessage?.classList.remove('show'), 4000);
      })
      .catch(err => {
         console.error(err);
         errorMessage?.classList.add('show');
         setTimeout(() => errorMessage?.classList.remove('show'), 4000);
      })
      .finally(() => {
         btnText.innerText = 'Send Message';
      });
});


/* ═══════════════════════════════════════
   COUNTER ANIMATION (shared util)
═══════════════════════════════════════ */
function animateCounter(el) {
   const target = +el.getAttribute('data-target');
   const increment = target / 200;
   let count = 0;

   const tick = () => {
      count = Math.min(count + increment, target);
      el.innerText = Math.ceil(count);
      if (count < target) setTimeout(tick, 20);
   };
   tick();
}

document.querySelectorAll('.counter, .stat-item .hero-counter').forEach(animateCounter);


/* ═══════════════════════════════════════
   TESTIMONIAL CAROUSEL
═══════════════════════════════════════ */
(function initCarousel() {
   const cards = document.querySelectorAll('.testimonial-card');
   if (!cards.length) return;

   let current = 0;
   const len = cards.length;

   function updateCarousel() {
      const prev = (current - 1 + len) % len;
      const next = (current + 1) % len;

      cards.forEach((c, i) => {
         c.className = 'testimonial-card' + (
            i === current ? ' active' :
            i === prev ? ' prev' :
            i === next ? ' next' : ' hidden'
         );
      });
   }

   updateCarousel();
   setInterval(() => {
      current = (current + 1) % len;
      updateCarousel();
   }, 4000);
})();


/* ═══════════════════════════════════════
   AI SCREENER DEMO
═══════════════════════════════════════ */
(function initScreener() {
   const input = document.querySelector('.screener-input-row input');
   const responseBox = document.querySelector('.ai-response-text');
   if (!input || !responseBox) return;

   const delay = ms => new Promise(r => setTimeout(r, ms));

   const queries = [
      'Find high dividend stocks above 3%',
      'IT stocks with low P/E ratio under 20',
      'Show undervalued tech stocks with high growth',
      'Nifty 50 stocks with RSI below 30',
      'Large-cap banking stocks with strong ROE'
   ];

   const responses = [
      `AI analysis completed for high dividend opportunities in the Indian market.

Top matches identified based on dividend yield, payout consistency, earnings stability, and long-term financial health:

• Coal India — Dividend Yield: 6.2%
  Strong cash reserves and stable PSU cash flows continue supporting attractive shareholder payouts.

• ONGC — Dividend Yield: 5.8%
  Energy demand recovery and improved crude realizations strengthen dividend sustainability.

• Power Grid Corporation — Dividend Yield: 4.9%
  Defensive infrastructure business with predictable regulated income and low earnings volatility.

• REC Limited — Dividend Yield: 4.5%
  Healthy loan growth and improving power sector financing outlook.

AI Insight:
Dividend-focused sectors such as energy, utilities, and public sector enterprises are currently outperforming during uncertain market conditions. Historical screening patterns suggest investors are rotating toward stable cash-generating companies with strong payout histories.`,

      `AI screening completed for undervalued IT stocks trading below sector average valuation multiples.

Key companies identified:

• Infosys
  Current P/E remains below historical 5-year average despite stable enterprise demand and improving AI-related deal pipelines.

• Tech Mahindra
  Margin recovery expectations and restructuring initiatives indicate possible medium-term upside potential.

• Wipro
  Trading near support valuation zones while management focuses on operational efficiency improvements.

• LTIMindtree
  Strong digital transformation exposure combined with resilient client retention metrics.

AI Insight:
The technology sector recently experienced valuation compression due to global slowdown concerns. However, AI-based forecasting models indicate improving earnings momentum for companies with strong digital transformation exposure and healthy balance sheets.`,

      `AI identified multiple high-growth technology companies currently trading at attractive valuation ranges.

Top opportunities detected:

• Persistent Systems
  Revenue acceleration supported by cloud modernization and AI engineering demand.

• KPIT Technologies
  Strong positioning in automotive software, EV platforms, and autonomous mobility solutions.

• LTIMindtree
  Stable enterprise transformation pipeline with improving operational efficiency.

• Coforge
  Consistent order inflows and strong BFSI sector exposure continue supporting earnings expansion.

AI Insight:
Growth-oriented mid-cap technology companies are showing strong earnings acceleration while remaining below historical premium valuation levels. AI momentum indicators currently favor companies exposed to cloud computing, enterprise AI, cybersecurity, and digital engineering segments.`,

      `AI momentum scanner detected several Nifty 50 stocks entering oversold technical zones.

Potential reversal candidates:

• Tata Motors — RSI 28
  Temporary selling pressure observed despite strong EV and JLR demand outlook.

• HCLTech — RSI 29
  Consolidation phase after recent IT sector correction.

• Axis Bank — RSI 27
  Banking sector volatility creating short-term valuation opportunities.

• Bajaj Finance — RSI 30
  Long-term growth fundamentals remain intact despite broader market weakness.

AI Insight:
Oversold momentum conditions often precede short-term technical rebounds when supported by stable earnings fundamentals. Current AI volatility analysis suggests selected large-cap stocks may be approaching accumulation zones for medium-term investors.`,

      `AI banking sector analysis completed using ROE, loan growth, NPA trends, and capital efficiency metrics.

Top high-ROE banking opportunities:

• HDFC Bank — ROE 16.8%
  Consistent retail banking expansion supported by strong asset quality and stable CASA ratios.

• ICICI Bank — ROE 18.1%
  Improving operational efficiency and healthy credit growth continue strengthening profitability.

• State Bank of India — ROE 17.5%
  PSU banking recovery remains supported by lower bad loans and strong treasury performance.

• Kotak Mahindra Bank — ROE 15.9%
  Stable balance sheet and disciplined lending approach continue attracting institutional interest.

AI Insight:
Indian banking stocks continue benefiting from healthy credit demand, controlled NPAs, and strong economic growth expectations. AI-based sector modeling indicates private banks and select PSU banks remain fundamentally strong for long-term capital appreciation.`
   ];

   let idx = 0;

   async function typeInput(text) {
      input.value = '';
      for (const ch of text) {
         input.value += ch;
         await delay(35);
      }
   }

   function showThinking() {
      responseBox.innerHTML = '<div class="ai-thinking"><span></span><span></span><span></span></div>';
   }

   async function typeResponse(text) {
      responseBox.textContent = '';
      for (const ch of text) {
         responseBox.textContent += ch;
         await delay(12);
      }
   }

   async function runAI() {
      await typeInput(queries[idx]);
      await delay(600);
      showThinking();
      await delay(1400);
      await typeResponse(responses[idx]);
      idx = (idx + 1) % queries.length;
      await delay(5000);
      runAI();
   }

   runAI();
})();


/* ═══════════════════════════════════════
   FAQ ACCORDION
═══════════════════════════════════════ */
const faqCards = document.querySelectorAll('.faq-card');
faqCards.forEach(card => {
   card.querySelector('.faq-toggle')?.addEventListener('click', () => {
      const isActive = card.classList.contains('active');
      faqCards.forEach(c => c.classList.remove('active'));
      if (!isActive) card.classList.add('active');
   });
});


/* ═══════════════════════════════════════
   LEGAL MODALS
═══════════════════════════════════════ */
function openModal(id) {
   document.getElementById(id)?.classList.add('active');
   document.body.classList.add('modal-open');
}

function closeModal(id) {
   document.getElementById(id)?.classList.remove('active');
   document.body.classList.remove('modal-open');
}

document.addEventListener('click', e => {
   if (e.target.matches('.legal-modal')) {
      e.target.classList.remove('active');
      document.body.classList.remove('modal-open');
   }
});