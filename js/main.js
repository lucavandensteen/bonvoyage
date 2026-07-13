/* =====================================================
   Parlons ! — interactions
   ===================================================== */

// ---------- Sticky nav shadow + floating CTA ----------
const nav = document.querySelector('.nav');
const floatCta = document.getElementById('floatCta');
const bookSection = document.getElementById('book');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 10);
  // Show floating CTA after the hero, hide it once the booking section is on screen
  const pastHero = window.scrollY > window.innerHeight * 0.8;
  const bookVisible = bookSection.getBoundingClientRect().top < window.innerHeight;
  floatCta.hidden = !pastHero || bookVisible;
}, { passive: true });

// ---------- Mobile menu ----------
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// ---------- Scroll reveal ----------
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ---------- Hero: a spoken French mini-conversation, transcribed live ----------
const chatScript = [
  { who: 'teacher', fr: 'Bonjour ! Alors, ce week-end ?', en: 'Hi! So, how was your weekend?' },
  { who: 'student', fr: 'Super ! Je suis allé au marché.', en: 'Great! I went to the market.' },
  { who: 'teacher', fr: 'Génial ! Et vous avez acheté quoi ?', en: 'Awesome! And what did you buy?' },
  { who: 'student', fr: 'Des fraises… et trop de fromage. 🧀', en: 'Strawberries… and too much cheese. 🧀' },
  { who: 'teacher', fr: 'Ha ! On en parle en français ?', en: 'Ha! Shall we talk about it in French?' },
];

const chatBody = document.getElementById('chatBody');
const chatToggle = document.getElementById('chatTranslate');
let chatIndex = 0;
let showTranslations = false;

function waveMarkup() {
  // 5 little animated bars to signal that this line is spoken out loud
  return '<span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
}

function addBubble(line) {
  const div = document.createElement('div');
  div.className = `bubble bubble--${line.who}`;
  div.innerHTML = `<span class="bubble__line">${waveMarkup()}<span class="bubble__fr">${line.fr}</span></span>` +
                  `<span class="bubble__tr" ${showTranslations ? '' : 'hidden'}>${line.en}</span>`;
  chatBody.appendChild(div);
}

function playChat() {
  if (chatIndex < chatScript.length) {
    addBubble(chatScript[chatIndex]);
    chatIndex++;
    setTimeout(playChat, 1700);
  } else {
    // Loop: pause, clear, replay
    setTimeout(() => {
      chatBody.innerHTML = '';
      chatIndex = 0;
      playChat();
    }, 6000);
  }
}
playChat();

chatToggle.addEventListener('click', () => {
  showTranslations = !showTranslations;
  chatToggle.textContent = showTranslations ? 'Hide translation' : 'See translation';
  chatToggle.setAttribute('aria-pressed', showTranslations);
  chatBody.querySelectorAll('.bubble__tr').forEach(tr => tr.hidden = !showTranslations);
});

// ---------- Mot du jour (neutral French expressions & everyday jargon) ----------
const mots = [
  { word: 'coup de cœur', phon: '/ku d(ə) kœʁ/', meaning: '"an instant favourite" — <em>Ce café, c\'est mon coup de cœur.</em>' },
  { word: 'en train de', phon: '/ɑ̃ tʁɛ̃ d(ə)/', meaning: '"in the middle of (doing)" — <em>Je suis en train de cuisiner.</em>' },
  { word: 'le mal de mer', phon: '/lə mal də mɛʁ/', meaning: '"seasickness" — <em>Sur le ferry, j\'ai le mal de mer.</em>' },
  { word: 'du coup', phon: '/dy ku/', meaning: '"so / therefore" — the filler word the French can\'t stop using.' },
  { word: 'avoir la flemme', phon: '/a.vwaʁ la flɛm/', meaning: '"to feel too lazy to" — <em>J\'ai la flemme de sortir.</em>' },
  { word: 'au fait', phon: '/o fɛt/', meaning: '"by the way" — <em>Au fait, tu viens demain ?</em>' },
  { word: 'ça marche', phon: '/sa maʁʃ/', meaning: '"works for me / got it!" — the everyday yes.' },
  { word: 'n\'importe quoi', phon: '/nɛ̃.pɔʁt kwa/', meaning: '"nonsense / whatever" — <em>Tu dis n\'importe quoi !</em>' },
  { word: 'ras-le-bol', phon: '/ʁɑl.bɔl/', meaning: '"fed up" — <em>J\'en ai ras-le-bol.</em>' },
  { word: 'faire la grasse matinée', phon: '/fɛʁ la ɡʁas ma.ti.ne/', meaning: '"to sleep in" — a Sunday classic.' },
  { word: 'être dans la lune', phon: '/ɛtʁ dɑ̃ la lyn/', meaning: '"to be daydreaming" — literally "to be on the moon".' },
  { word: 'poser un lapin', phon: '/po.ze œ̃ la.pɛ̃/', meaning: '"to stand someone up" — literally "to place a rabbit".' },
  { word: 'coup de foudre', phon: '/ku d(ə) fudʁ/', meaning: '"love at first sight" — literally "a lightning strike".' },
];
let motIndex = 0;
document.getElementById('motShuffle').addEventListener('click', () => {
  motIndex = (motIndex + 1) % mots.length;
  const m = mots[motIndex];
  document.getElementById('motWord').textContent = m.word;
  document.getElementById('motPhon').textContent = m.phon;
  document.getElementById('motMeaning').innerHTML = m.meaning;
});

// ---------- Video placeholder ----------
const videoPh = document.getElementById('videoPlaceholder');
if (videoPh) {
  const explain = () => alert('Replace this placeholder with your YouTube/Vimeo embed — see the HTML comment above the video block.');
  videoPh.addEventListener('click', explain);
  videoPh.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); explain(); } });
}

// ---------- Level quiz ----------
const quizQuestions = [
  {
    q: '« Bonjour, comment ça va ? » — you understand:',
    opts: [
      { t: 'Nothing yet — but I want to!', pts: 0 },
      { t: 'The gist of it', pts: 1 },
      { t: 'Every word, easily', pts: 2 },
    ],
  },
  {
    q: 'Ordering a coffee and a croissant in French is…',
    opts: [
      { t: 'Terrifying — I point and smile', pts: 0 },
      { t: 'Doable, with some hesitation', pts: 1 },
      { t: 'Easy — I even chat with the waiter', pts: 2 },
    ],
  },
  {
    q: '« Hier, je suis allé au cinéma avec des amis. » This sentence is about…',
    opts: [
      { t: 'No idea, honestly', pts: 0 },
      { t: 'Something about cinema and friends', pts: 1 },
      { t: 'Yesterday\'s trip to the cinema — past tense, easy', pts: 2 },
    ],
  },
  {
    q: 'A colleague asks in French about your weekend plans. You…',
    opts: [
      { t: 'Switch to English with an apologetic smile', pts: 0 },
      { t: 'Answer in short, simple sentences', pts: 1 },
      { t: 'Reply comfortably, maybe with a joke', pts: 2 },
    ],
  },
  {
    q: 'A letter from the commune arrives. You…',
    opts: [
      { t: 'Google Translate, immediately', pts: 0 },
      { t: 'Understand the main point, check the details', pts: 1 },
      { t: 'Read it like it\'s nothing', pts: 2 },
    ],
  },
];

// formIndex maps to the <option> order in #fLevel
const quizResults = [
  { max: 2, level: 'A0–A1', label: 'Débutant(e)', formIndex: 0, text: 'You\'re at the very start — the most exciting place to be! With conversation-first lessons you\'ll be ordering, greeting and small-talking within weeks.' },
  { max: 5, level: 'A1–A2', label: 'Survivor', formIndex: 1, text: 'You\'ve got survival French! Now let\'s turn those fragments into flowing conversations you actually enjoy.' },
  { max: 8, level: 'B1', label: 'Conversationalist', formIndex: 2, text: 'Solid base! You\'re ready to break through the intermediate plateau and make French feel natural.' },
  { max: 10, level: 'B2–C1', label: 'Almost fluent', formIndex: 3, text: 'Impressive! Let\'s polish nuance, idioms and professional French — the last mile to feeling truly at home.' },
];

const quizBody = document.getElementById('quizBody');
let quizStep = 0;
let quizScore = 0;

function applyQuizToForm(result) {
  const sel = document.getElementById('fLevel');
  const prefill = document.getElementById('levelPrefill');
  if (sel && typeof result.formIndex === 'number') {
    sel.selectedIndex = result.formIndex;
    if (prefill) prefill.hidden = false;
  }
}

function renderQuiz() {
  if (quizStep < quizQuestions.length) {
    const q = quizQuestions[quizStep];
    quizBody.innerHTML = `
      <div class="quiz__progress">${quizQuestions.map((_, i) => `<span class="${i < quizStep ? 'done' : ''}"></span>`).join('')}</div>
      <p class="quiz__q">${quizStep + 1}. ${q.q}</p>
      <div class="quiz__opts"></div>
    `;
    const optsBox = quizBody.querySelector('.quiz__opts');
    q.opts.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'rp-choice';
      btn.textContent = opt.t;
      btn.addEventListener('click', () => {
        quizScore += opt.pts;
        quizStep++;
        renderQuiz();
      });
      optsBox.appendChild(btn);
    });
  } else {
    const result = quizResults.find(r => quizScore <= r.max);
    applyQuizToForm(result);
    quizBody.innerHTML = `
      <div class="quiz__result">
        <p>Your estimated level:</p>
        <p class="quiz__result-level">${result.level} · ${result.label}</p>
        <p>${result.text}</p>
        <a href="#book" class="btn btn--primary">Confirm it on a free 15-min call</a>
        <p class="quiz__result-note">✨ We've pre-filled your level in the booking form below.</p>
        <p style="margin-top:10px"><button class="rp-restart" id="quizRestart">↻ Retake the quiz</button></p>
      </div>
    `;
    document.getElementById('quizRestart').addEventListener('click', () => {
      quizStep = 0; quizScore = 0; renderQuiz();
    });
  }
}
renderQuiz();

// ---------- Booking form (front-end demo) ----------
const bookForm = document.getElementById('bookForm');
bookForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!bookForm.checkValidity()) {
    bookForm.reportValidity();
    return;
  }
  // TODO: connect to Formspree / Netlify Forms / your backend here.
  document.getElementById('formSuccess').hidden = false;
  bookForm.querySelector('button[type="submit"]').disabled = true;
});

// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();
