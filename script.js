(() => {
  "use strict";

  /* ========================================================================
     Configuration & Defaults
     ======================================================================== */
  const STORAGE_KEY = "jan29-wedding-v2";
  const DEFAULT_WEDDING_DATE = "2027-01-29";
  const DEFAULT_PROGRESS_START_DATE = "2026-11-14";
  const THEMES = [
    {
      id: "midnight-gold",
      label: "Champagne",
      metaColor: "#070b1e",
      palettes: [
        ["#ffd97d", "#ffae42", "#fff3c4"],
        ["#ff8b6a", "#ffd166", "#ff5e78"],
        ["#9be7ff", "#ffe599", "#ffffff"],
        ["#f6c97a", "#e8a87c", "#fff8dc"],
      ],
    },
    {
      id: "aurora",
      label: "Aurora",
      metaColor: "#051926",
      palettes: [
        ["#6ff7d2", "#38d9a9", "#d3fff3"],
        ["#74c0fc", "#6ff7d2", "#ffffff"],
        ["#a5d8ff", "#b197fc", "#96f2d7"],
        ["#63e6be", "#ffe066", "#e3fafc"],
      ],
    },
    {
      id: "rose-twilight",
      label: "Rose",
      metaColor: "#140924",
      palettes: [
        ["#ffb0c8", "#ff7597", "#ffe6ee"],
        ["#d0bfff", "#ffb0c8", "#fff0f6"],
        ["#ffd8a8", "#ff9ebb", "#ffffff"],
        ["#e599f7", "#fcc2d7", "#ffe8a3"],
      ],
    },
  ];

  const DEFAULT_SETTINGS = {
    title: "Our Wedding Day",
    note: "Two hearts, one promise, and a lifetime of magic ahead.",
    celebration: "Happy Wedding Day!",
    theme: "midnight-gold",
    viewMode: "full", // "full" | "days"
  };

  /* ========================================================================
     Daily Memories (Keyed by local date YYYY-MM-DD)
     Add future day folders right here using exact folder/file casing!
     ======================================================================== */
  const MEMORIES_BY_DATE = {
    "2026-12-24": {
      label: "24 Dec",
      photos: [
        { src: "images/24-Dec/image-1.jpeg", caption: "24 Dec · Memory 1" },
        { src: "images/24-Dec/image-2.jpeg", caption: "24 Dec · Memory 2" },
        {
          src: "images/24-Dec/image-3.jpeg",
          caption: "24 Dec - Memory 3",
        },
      ],
    },
    "2026-12-25": {
      label: "25 Dec",
      photos: [
        { src: "images/25-Dec/image-1.jpeg", caption: "25 Dec · Memory 1" },
        { src: "images/25-Dec/image-2.jpeg", caption: "25 Dec · Memory 2" },
        { src: "images/25-Dec/image-3.jpeg", caption: "25 Dec · Memory 3" },
      ],
    },
    "2026-12-26": {
      label: "26 Dec",
      photos: [
        { src: "images/26-Dec/image-1.jpeg", caption: "26 Dec · Memory 1" },
        { src: "images/26-Dec/image-2.jpeg", caption: "26 Dec · Memory 2" },
        { src: "images/26-Dec/image-3.jpeg", caption: "26 Dec · Memory 3" },
      ],
    },
    "2026-12-27": {
      label: "27 Dec",
      photos: [
        { src: "images/27-Dec/image-1.jpeg", caption: "27 Dec · Memory 1" },
        { src: "images/27-Dec/image-2.jpeg", caption: "27 Dec · Memory 2" },
        { src: "images/27-Dec/image-3.jpeg", caption: "27 Dec · Memory 3" },
      ],
    },
    "2026-12-28": {
      label: "28 Dec",
      photos: [
        { src: "images/28-Dec/image-1.jpeg", caption: "28 Dec · Memory 1" },
        { src: "images/28-Dec/image-2.jpeg", caption: "28 Dec · Memory 2" },
        { src: "images/28-Dec/image-3.jpeg", caption: "28 Dec · Memory 3" },
      ],
    },
    "2026-12-29": {
      label: "29 Dec",
      photos: [
        { src: "images/29-Dec/image-1.jpeg", caption: "29 Dec · Memory 1" },
        { src: "images/29-Dec/image-2.jpeg", caption: "29 Dec · Memory 2" },
        { src: "images/29-Dec/image-3.jpeg", caption: "29 Dec · Memory 3" },
      ],
    },
    "2026-12-31": {
      label: "31 Dec",
      photos: [
        { src: "images/31-Dec/image-1.jpeg", caption: "31 Dec · Memory 1" },
        { src: "images/31-Dec/image-2.jpeg", caption: "31 Dec · Memory 2" },
      ],
    },
  };

  /* ========================================================================
     Memory View Quotes (Array of quotes per day, keyed by YYYY-MM-DD)
     ======================================================================== */
  const MEMORY_QUOTES_BY_DATE = {
    "2026-12-24": ["Your eyes are so beautiful make me forget everything else"],
    "2026-12-25": [
      "I hope I find you in every lifetime, in every universe and in every reality",
    ],
    "2026-12-26": [
      "When you are with me, I feel like I am home and I can win any battle",
    ],
    "2026-12-27": [
      "When you are smiling, I really do feel nothing else matters",
    ],
    "2026-12-28": [
      "You are most gorgeous woman on the planet and that makes me the luckiest man on the planet",
    ],
    "2026-12-29": ["You truly are my whole world"],
    "2026-12-31": [
      "You keep me alive, You make me feel alive, I want to live to see the world with you",
    ],
  };

  /* ========================================================================
     Daily Love, Marriage & Soulmate Quotes
     ======================================================================== */
  const QUOTES = [
    {
      text: "Whatever our souls are made of, his and mine are the same.",
      author: "Emily Brontë",
      category: "Soulmate",
    },
    {
      text: "The best thing to hold onto in life is each other.",
      author: "Audrey Hepburn",
      category: "Love",
    },
    {
      text: "A successful marriage requires falling in love many times, always with the same person.",
      author: "Mignon McLaughlin",
      category: "Marriage",
    },
    {
      text: "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.",
      author: "Maya Angelou",
      category: "Love",
    },
    {
      text: "Lovers don't finally meet somewhere. They're in each other all along.",
      author: "Rumi",
      category: "Soulmate",
    },
    {
      text: "Love does not consist in gazing at each other, but in looking outward together in the same direction.",
      author: "Antoine de Saint-Exupéry",
      category: "Marriage",
    },
    {
      text: "To be fully seen by somebody, then, and be loved anyhow — this is a human offering that can border on miraculous.",
      author: "Elizabeth Gilbert",
      category: "Love",
    },
    {
      text: "If I had a flower for every time I thought of you, I could walk through my garden forever.",
      author: "Alfred, Lord Tennyson",
      category: "Love",
    },
    {
      text: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.",
      author: "Dr. Seuss",
      category: "Love",
    },
    {
      text: "There is no more lovely, friendly and charming relationship, communion or company than a good marriage.",
      author: "Martin Luther",
      category: "Marriage",
    },
    {
      text: "I love you without knowing how, or when, or from where. I love you straightforwardly, without complexities or pride.",
      author: "Pablo Neruda",
      category: "Love",
    },
    {
      text: "Grow old along with me! The best is yet to be.",
      author: "Robert Browning",
      category: "Marriage",
    },
    {
      text: "I carry your heart with me (I carry it in my heart).",
      author: "E. E. Cummings",
      category: "Soulmate",
    },
    {
      text: "To love and be loved is to feel the sun from both sides.",
      author: "David Viscott",
      category: "Love",
    },
    {
      text: "True love stories never have endings.",
      author: "Richard Bach",
      category: "Soulmate",
    },
    {
      text: "The greatest happiness of life is the conviction that we are loved; loved for ourselves, or rather, loved in spite of ourselves.",
      author: "Victor Hugo",
      category: "Love",
    },
    {
      text: "A great marriage is not when the 'perfect couple' comes together. It is when an imperfect couple learns to enjoy their differences.",
      author: "Dave Meurer",
      category: "Marriage",
    },
    {
      text: "Your task is not to seek for love, but merely to seek and find all the barriers within yourself that you have built against it.",
      author: "Rumi",
      category: "Love",
    },
    {
      text: "Let there be spaces in your togetherness, and let the winds of the heavens dance between you.",
      author: "Khalil Gibran",
      category: "Marriage",
    },
    {
      text: "How do I love thee? Let me count the ways. I love thee to the depth and breadth and height my soul can reach.",
      author: "Elizabeth Barrett Browning",
      category: "Soulmate",
    },
    {
      text: "He's more myself than I am.",
      author: "Emily Brontë",
      category: "Soulmate",
    },
    {
      text: "There is always some madness in love. But there is also always some reason in madness.",
      author: "Friedrich Nietzsche",
      category: "Love",
    },
    {
      text: "What greater thing is there for two human souls, than to feel that they are joined for life.",
      author: "George Eliot",
      category: "Marriage",
    },
    {
      text: "Love recognizes no barriers. It jumps hurdles, leaps fences, penetrates walls to arrive at its destination full of hope.",
      author: "Maya Angelou",
      category: "Love",
    },
    {
      text: "To get the full value of joy you must have someone to divide it with.",
      author: "Mark Twain",
      category: "Marriage",
    },
    {
      text: "When you realize you want to spend the rest of your life with somebody, you want the rest of your life to start as soon as possible.",
      author: "Nora Ephron",
      category: "Soulmate",
    },
    {
      text: "The highest happiness on earth is the happiness of marriage.",
      author: "William Lyon Phelps",
      category: "Marriage",
    },
    {
      text: "We are shaped and fashioned by what we love.",
      author: "Johann Wolfgang von Goethe",
      category: "Love",
    },
    {
      text: "In the arithmetic of love, one plus one equals everything, and two minus one equals nothing.",
      author: "Mignon McLaughlin",
      category: "Soulmate",
    },
    {
      text: "Marriage is a mosaic you build with your spouse. Millions of tiny moments that create your love story.",
      author: "Jennifer Smith",
      category: "Marriage",
    },
    {
      text: "I have found the one whom my soul loves.",
      author: "Song of Solomon 3:4",
      category: "Soulmate",
    },
    {
      text: "Where there is love there is life.",
      author: "Mahatma Gandhi",
      category: "Love",
    },
    {
      text: "Doubt thou the stars are fire; doubt that the sun doth move; doubt truth to be a liar; but never doubt I love.",
      author: "William Shakespeare",
      category: "Love",
    },
    {
      text: "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.",
      author: "Lao Tzu",
      category: "Love",
    },
    {
      text: "Once in awhile, right in the middle of an ordinary life, love gives us a fairy tale.",
      author: "Melissa Brown",
      category: "Soulmate",
    },
    {
      text: "A good marriage is one which allows for change and growth in the individuals and in the way they express their love.",
      author: "Pearl S. Buck",
      category: "Marriage",
    },
  ];

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const RING_CIRCUMFERENCE = 2 * Math.PI * 98; // r = 98 in SVG

  /* ========================================================================
     DOM References
     ======================================================================== */
  const el = {
    themeMeta: document.querySelector('meta[name="theme-color"]'),
    targetDateLabel: document.getElementById("target-date-label"),
    eyebrow: document.getElementById("eyebrow-text"),
    title: document.getElementById("event-title"),
    note: document.getElementById("event-note"),
    countdownView: document.getElementById("countdown-view"),
    countdownGrid: document.getElementById("countdown-grid"),
    newLifePill: document.getElementById("new-life-pill"),
    newLifeText: document.getElementById("new-life-text"),
    celebrationView: document.getElementById("celebration-view"),
    celebrationTitle: document.getElementById("celebration-title"),
    celebrationSub: document.getElementById("celebration-sub"),
    celebrationBadge: document.querySelector(".celebration-badge"),

    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds"),
    daysUnit: document.getElementById("days-unit"),
    hoursUnit: document.getElementById("hours-unit"),
    minutesUnit: document.getElementById("minutes-unit"),
    secondsUnit: document.getElementById("seconds-unit"),

    spotlightDays: document.getElementById("spotlight-days"),
    spotlightDaysLabel: document.getElementById("spotlight-days-label"),
    ringFill: document.getElementById("ring-fill"),

    progressStartLabel: document.getElementById("progress-start-label"),
    progressEndLabel: document.getElementById("progress-end-label"),
    progressPercent: document.getElementById("progress-percent"),
    progressBar: document.getElementById("progress-bar"),
    progressFill: document.getElementById("progress-fill"),
    milestoneChip: document.getElementById("milestone-chip"),

    quoteCard: document.getElementById("quote-card"),
    quoteTag: document.getElementById("quote-tag"),
    quoteText: document.getElementById("quote-text"),
    quoteAuthor: document.getElementById("quote-author"),
    quoteCategory: document.getElementById("quote-category"),

    memoriesBtn: document.getElementById("memories-btn"),
    memoriesThumb: document.getElementById("memories-thumb"),
    memoriesMeta: document.getElementById("memories-meta"),
    memoriesOverlay: document.getElementById("memories-overlay"),
    memoriesOverlayTitle: document.getElementById("memories-overlay-title"),
    memoriesBackBtn: document.getElementById("memories-back-btn"),
    memoriesStage: document.getElementById("memories-stage"),
    memoriesQuote: document.getElementById("memories-quote"),
    photoFan: document.getElementById("photo-fan"),

    themeBtn: document.getElementById("theme-btn"),
    themeLabel: document.getElementById("theme-label"),
    soundBtn: document.getElementById("sound-btn"),
    viewToggleBtn: document.getElementById("view-toggle-btn"),
    viewLabel: document.getElementById("view-label"),
    finaleBtn: document.getElementById("finale-btn"),
    previewBtn: document.getElementById("preview-btn"),
    previewDay1Btn: document.getElementById("preview-day1-btn"),
    previewDay1FromCelebrationBtn: document.getElementById(
      "preview-day1-from-celebration-btn",
    ),
    backBtn: document.getElementById("back-to-countdown-btn"),

    starsCanvas: document.getElementById("stars-canvas"),
    fireworksCanvas: document.getElementById("fireworks-canvas"),
  };

  /* ========================================================================
     State & Persistence
     ======================================================================== */
  let settings = loadSettings();
  let previewMode = "none"; // "none" | "wedding" | "day1"
  let lastDisplay = { days: null, hours: null, minutes: null, seconds: null };
  let autoDayCelebrationActive = false;
  let lastQuoteKey = "";
  let lastMemoriesKey = "";
  let activeMemorySet = null;
  let activeMemoryQuotes = [];
  let activePhotoIndex = null; // null = fanned evenly; number = brought forward

  function loadSettings() {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      saved = {};
    }

    const merged = {
      ...DEFAULT_SETTINGS,
      theme: THEMES.some((t) => t.id === saved.theme)
        ? saved.theme
        : DEFAULT_SETTINGS.theme,
      viewMode:
        saved.viewMode === "days" || saved.viewMode === "full"
          ? saved.viewMode
          : DEFAULT_SETTINGS.viewMode,
    };

    const params = new URLSearchParams(window.location.search);
    if (
      params.get("theme") &&
      THEMES.some((t) => t.id === params.get("theme"))
    ) {
      merged.theme = params.get("theme");
    }
    if (params.get("view") === "days" || params.get("view") === "full") {
      merged.viewMode = params.get("view");
    }

    return merged;
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getCurrentTheme() {
    return THEMES.find((t) => t.id === settings.theme) || THEMES[0];
  }

  function applySettingsToUI() {
    const themeObj = getCurrentTheme();
    document.documentElement.setAttribute("data-theme", themeObj.id);
    el.themeLabel.textContent = themeObj.label;
    if (el.themeMeta) el.themeMeta.setAttribute("content", themeObj.metaColor);

    document.body.classList.toggle("mode-days", settings.viewMode === "days");
    el.viewLabel.textContent = settings.viewMode === "days" ? "Days" : "Full";
    const spotlight = document.getElementById("days-spotlight");
    if (spotlight) {
      spotlight.setAttribute(
        "aria-hidden",
        String(settings.viewMode !== "days"),
      );
    }

    el.title.textContent = settings.title;
    el.note.textContent = settings.note;
    el.celebrationTitle.textContent = settings.celebration;
    document.title = `${settings.title} — ${formatFullDate(getWeddingTargetDate())}`;
  }

  /* ========================================================================
     Daily Quote Rotation (Strictly 1 quote per day, steps automatically
     whenever the day count changes)
     ======================================================================== */
  function renderQuoteForDayDiff(dayDiff, animate = false) {
    const key = String(dayDiff);
    if (key === lastQuoteKey) return;
    const isInitial = lastQuoteKey === "";
    lastQuoteKey = key;

    const idx = ((dayDiff % QUOTES.length) + QUOTES.length) % QUOTES.length;
    const quote = QUOTES[idx];

    const apply = () => {
      el.quoteTag.textContent = "Quote of the Day";
      el.quoteText.textContent = `“${quote.text}”`;
      el.quoteAuthor.textContent = `— ${quote.author}`;
      el.quoteCategory.textContent = quote.category;
    };

    if (animate && !isInitial && !prefersReducedMotion) {
      el.quoteCard.classList.add("is-swapping");
      setTimeout(() => {
        apply();
        el.quoteCard.classList.remove("is-swapping");
      }, 220);
    } else {
      apply();
    }
  }

  /* ========================================================================
     Wedding Date Logic
     - Before Jan 29, 2027: Countdown
     - On Jan 29, 2027: Happy Wedding Day celebration
     - Jan 30, 2027 onward: Day 1, Day 2, ... of our new lives
     ======================================================================== */
  function getWeddingTargetDate() {
    const [y, m, d] = DEFAULT_WEDDING_DATE.split("-").map(Number);
    return new Date(y, m - 1, d, 0, 0, 0, 0);
  }

  function getProgressStartDate() {
    const [y, m, d] = DEFAULT_PROGRESS_START_DATE.split("-").map(Number);
    return new Date(y, m - 1, d, 0, 0, 0, 0);
  }

  function getDateState(now = new Date()) {
    const target = getWeddingTargetDate();
    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      0,
      0,
      0,
      0,
    );
    const dayDiff = Math.round(
      (startOfToday.getTime() - target.getTime()) / 86400000,
    );

    if (dayDiff === 0) {
      return {
        phase: "wedding",
        target,
        start: getProgressStartDate(),
        dayNumber: 0,
        dayDiff,
      };
    }

    if (dayDiff > 0) {
      // Married! Jan 30, 2027 -> dayNumber = 1 ("Day 1 of our new lives")
      return {
        phase: "married",
        target,
        dayNumber: dayDiff,
        dayDiff,
      };
    }

    // Countdown to the wedding day
    return {
      phase: "countdown",
      target,
      start: getProgressStartDate(),
      dayNumber: Math.abs(dayDiff),
      dayDiff,
    };
  }

  function formatFullDate(date) {
    return date.toLocaleDateString(undefined, {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  function formatShortDate(date) {
    return date.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function pad(num) {
    return String(num).padStart(2, "0");
  }

  function updateDigit(node, value, key) {
    if (lastDisplay[key] === value) return;
    const isInitial = lastDisplay[key] === null;
    lastDisplay[key] = value;
    node.textContent = value;

    if (!isInitial && !prefersReducedMotion) {
      node.classList.remove("tick");
      // Force reflow so animation replays crisply
      void node.offsetWidth;
      node.classList.add("tick");
    }
  }

  function getMilestoneText(phase, daysValue) {
    if (phase === "wedding")
      return "Happy Wedding Day — today is the beginning of forever!";
    if (phase === "married") {
      return daysValue === 1
        ? "Day 1 of our new lives — welcome to forever"
        : `Day ${daysValue} of our new lives together`;
    }
    if (daysValue === 0) return "Final hours until I do!";
    if (daysValue === 1) return "Tomorrow is our Wedding Day!";
    if (daysValue <= 7) return `Wedding week — only ${daysValue} days left!`;
    if (daysValue % 30 === 0) {
      const months = Math.round(daysValue / 30);
      return `${months} ${months === 1 ? "month" : "months"} until we say I do`;
    }
    const weeks = Math.floor(daysValue / 7);
    if (weeks >= 2) return `About ${weeks} weeks left until our Wedding Day`;
    return `${daysValue} days until we say I do`;
  }

  function updatePreviewButtons(effectivePhase, realPhase) {
    if (previewMode === "none") {
      if (el.previewBtn) {
        el.previewBtn.hidden = realPhase === "wedding";
        el.previewBtn.textContent = "Preview Wedding Day";
      }
      if (el.previewDay1Btn) {
        el.previewDay1Btn.hidden = realPhase === "married";
        el.previewDay1Btn.textContent = "Preview Day 1";
      }
      el.backBtn.hidden = true;
      el.previewDay1FromCelebrationBtn.hidden = false;
    } else if (previewMode === "wedding") {
      if (el.previewBtn) el.previewBtn.hidden = true;
      if (el.previewDay1Btn) el.previewDay1Btn.hidden = true;
      el.backBtn.hidden = false;
      el.backBtn.textContent =
        realPhase === "married" ? "Back to Today" : "Return to Countdown";
      el.previewDay1FromCelebrationBtn.hidden = realPhase === "married";
    } else {
      // previewMode === "day1"
      if (el.previewBtn) {
        el.previewBtn.hidden = false;
        el.previewBtn.textContent = "Preview Wedding Day";
      }
      if (el.previewDay1Btn) {
        el.previewDay1Btn.hidden = false;
        el.previewDay1Btn.textContent =
          realPhase === "wedding"
            ? "Back to Wedding Day"
            : "Return to Countdown";
      }
      el.backBtn.hidden = true;
      el.previewDay1FromCelebrationBtn.hidden = true;
    }

    el.countdownView.hidden = effectivePhase === "wedding";
    el.celebrationView.hidden = effectivePhase !== "wedding";
  }

  function updateCountdown() {
    const now = new Date();
    // for simulating a specific date
    //const now = new Date("2026-12-28T12:00:00");
    const state = getDateState(now);
    const effectivePhase = previewMode === "none" ? state.phase : previewMode;

    // One quote per day — steps automatically as the day count changes
    const quoteDayDiff =
      effectivePhase === "wedding"
        ? 0
        : previewMode === "day1"
          ? 1
          : state.dayDiff;
    renderQuoteForDayDiff(quoteDayDiff, true);
    syncMemoriesForToday(now);

    el.targetDateLabel.textContent =
      effectivePhase === "married" || effectivePhase === "day1"
        ? `Since ${formatFullDate(state.target)}`
        : formatFullDate(state.target);

    if (el.celebrationBadge) {
      el.celebrationBadge.textContent = formatFullDate(state.target);
    }

    // Trigger celebratory finale automatically on the real Wedding Day
    if (state.phase === "wedding" && !autoDayCelebrationActive) {
      autoDayCelebrationActive = true;
      launchFinale(16);
    }

    updatePreviewButtons(effectivePhase, state.phase);

    if (effectivePhase === "wedding") {
      el.eyebrow.textContent = "Today is the day";
      el.title.textContent = settings.title;
      el.note.textContent = "Every dream led us to this moment.";
      el.celebrationTitle.textContent = settings.celebration;
      el.celebrationSub.textContent =
        "Today, two hearts become one and our forever begins.";
      el.milestoneChip.textContent = getMilestoneText("wedding", 0);
      return;
    }

    if (effectivePhase === "married" || effectivePhase === "day1") {
      const isSimulatedDay1 = previewMode === "day1";
      const marriedDay = isSimulatedDay1 ? 1 : state.dayNumber;
      const startOfToday = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        0,
        0,
        0,
        0,
      );
      const elapsedTodaySec = Math.floor(
        (now.getTime() - startOfToday.getTime()) / 1000,
      );
      const hours = Math.floor(elapsedTodaySec / 3600);
      const minutes = Math.floor((elapsedTodaySec % 3600) / 60);
      const seconds = elapsedTodaySec % 60;

      el.eyebrow.textContent = `Married since ${formatFullDate(state.target)}`;
      el.title.textContent = isSimulatedDay1
        ? "Day 1 of Our New Lives"
        : "Our New Life Together";
      el.note.textContent =
        "Every sunrise together is a brand-new chapter of forever.";
      el.newLifePill.hidden = false;
      el.newLifeText.textContent = `Day ${marriedDay} of our new lives`;
      el.countdownGrid.setAttribute(
        "aria-label",
        "Days together since our Wedding Day",
      );

      updateDigit(
        el.days,
        marriedDay >= 100 ? String(marriedDay) : pad(marriedDay),
        "days",
      );
      updateDigit(el.hours, pad(hours), "hours");
      updateDigit(el.minutes, pad(minutes), "minutes");
      updateDigit(el.seconds, pad(seconds), "seconds");

      el.daysUnit.textContent = "Day";
      el.hoursUnit.textContent = hours === 1 ? "Hour" : "Hours";
      el.minutesUnit.textContent = minutes === 1 ? "Minute" : "Minutes";
      el.secondsUnit.textContent = seconds === 1 ? "Second" : "Seconds";

      el.spotlightDays.textContent = String(marriedDay);
      el.spotlightDaysLabel.textContent =
        marriedDay === 1 ? "day of our new lives" : "days together";

      // Infinite chapter: Jan 29, 2027 -> ∞
      el.progressStartLabel.textContent = formatShortDate(state.target);
      el.progressEndLabel.innerHTML =
        '<span class="infinity-symbol" aria-label="forever">&infin;</span>';
      el.progressFill.style.width = "100%";
      el.progressBar.setAttribute("aria-valuenow", "100");
      el.progressBar.setAttribute("aria-valuetext", "Forever");
      el.progressPercent.textContent =
        marriedDay === 1
          ? "Forever begins today"
          : `Day ${marriedDay} of forever`;

      el.ringFill.style.strokeDashoffset = "0";
      el.milestoneChip.textContent = getMilestoneText("married", marriedDay);
      return;
    }

    // Standard Countdown Mode
    el.eyebrow.textContent = "Counting down every sunrise to";
    el.title.textContent = settings.title;
    el.note.textContent = settings.note;
    el.newLifePill.hidden = true;
    el.countdownGrid.setAttribute(
      "aria-label",
      "Time remaining until our Wedding Day",
    );

    const diffMs = Math.max(0, state.target.getTime() - now.getTime());
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    updateDigit(el.days, days >= 100 ? String(days) : pad(days), "days");
    updateDigit(el.hours, pad(hours), "hours");
    updateDigit(el.minutes, pad(minutes), "minutes");
    updateDigit(el.seconds, pad(seconds), "seconds");

    el.daysUnit.textContent = days === 1 ? "Day" : "Days";
    el.hoursUnit.textContent = hours === 1 ? "Hour" : "Hours";
    el.minutesUnit.textContent = minutes === 1 ? "Minute" : "Minutes";
    el.secondsUnit.textContent = seconds === 1 ? "Second" : "Seconds";

    // Spotlight days-only ring
    el.spotlightDays.textContent = String(days);
    el.spotlightDaysLabel.textContent = days === 1 ? "day to go" : "days to go";

    // Progress between one year before and wedding day
    const totalSpan = Math.max(
      1,
      state.target.getTime() - state.start.getTime(),
    );
    const elapsed = Math.min(
      totalSpan,
      Math.max(0, now.getTime() - state.start.getTime()),
    );
    const pct = (elapsed / totalSpan) * 100;
    const roundedPct = pct.toFixed(pct > 99 ? 1 : 0);

    el.progressStartLabel.textContent = formatShortDate(state.start);
    el.progressEndLabel.textContent = formatShortDate(state.target);
    el.progressFill.style.width = `${pct.toFixed(2)}%`;
    el.progressBar.setAttribute("aria-valuenow", String(Math.round(pct)));
    el.progressBar.removeAttribute("aria-valuetext");
    el.progressPercent.textContent = `${roundedPct}% of the wait complete`;

    const offset = RING_CIRCUMFERENCE * (1 - pct / 100);
    el.ringFill.style.strokeDashoffset = String(offset);

    el.milestoneChip.textContent = getMilestoneText("countdown", days);
  }

  /* ========================================================================
     Daily Memories (Teaser Card + Blurred Fanned Photograph Overlay)
     ======================================================================== */
  function getLocalDateKey(date = new Date()) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function syncMemoriesForToday(now = new Date()) {
    const key = getLocalDateKey(now);
    if (key === lastMemoriesKey) return;
    lastMemoriesKey = key;

    const entry = MEMORIES_BY_DATE[key];
    if (!entry || !entry.photos || entry.photos.length === 0) {
      activeMemorySet = null;
      activeMemoryQuotes = [];
      el.memoriesBtn.hidden = true;
      return;
    }

    activeMemorySet = entry;
    activeMemoryQuotes = Array.isArray(MEMORY_QUOTES_BY_DATE[key])
      ? MEMORY_QUOTES_BY_DATE[key]
      : [];
    el.memoriesThumb.src = entry.photos[0].src;
    el.memoriesThumb.alt = `${entry.label} memory preview`;
    const countLabel =
      entry.photos.length === 1 ? "1 photo" : `${entry.photos.length} photos`;
    el.memoriesMeta.textContent = `${entry.label} · ${countLabel}`;
    el.memoriesOverlayTitle.textContent = entry.label;
    el.memoriesBtn.hidden = false;
  }

  function updateMemoryQuote() {
    if (!activeMemoryQuotes.length) {
      el.memoriesQuote.hidden = true;
      el.memoriesQuote.textContent = "";
      return;
    }
    const idx =
      activePhotoIndex === null
        ? 0
        : activePhotoIndex % activeMemoryQuotes.length;
    el.memoriesQuote.textContent = `“${activeMemoryQuotes[idx]}”`;
    el.memoriesQuote.hidden = false;
  }

  function layoutFannedPhotos() {
    const cards = Array.from(el.photoFan.querySelectorAll(".polaroid-frame"));
    const count = cards.length;
    if (count === 0) return;

    const isMobile = window.innerWidth <= 680;
    const mid = (count - 1) / 2;

    cards.forEach((card, i) => {
      const isActive = activePhotoIndex === i;
      card.classList.toggle("is-active", isActive);
      card.setAttribute("aria-pressed", String(isActive));

      let x = 0;
      let y = 0;
      let rot = 0;
      let scale = 1;
      let z = i + 1;

      if (activePhotoIndex === null) {
        // Balanced fanned spread so every photograph peeks clearly
        const rel = i - mid;
        const spreadX = isMobile
          ? 54
          : Math.min(138, 320 / Math.max(1.8, count - 0.3));
        x = rel * spreadX;
        y = Math.abs(rel) * (isMobile ? 10 : 18);
        rot =
          rel * (count === 2 ? 15 : Math.min(12, 26 / Math.max(2, count - 1)));
        scale = 0.98;
        z = i + 1;
      } else if (isActive) {
        // Selected photograph glides upright and forward to the front
        x = 0;
        y = -6;
        rot = 0;
        scale = isMobile ? 1.04 : 1.09;
        z = 40;
      } else {
        // Remaining photographs fan gently behind and off to the side
        const rel = i - activePhotoIndex;
        const dir = rel < 0 ? -1 : 1;
        const step = Math.abs(rel);
        const shift = isMobile ? 64 : 155;
        x = dir * (shift + (step - 1) * (isMobile ? 36 : 75));
        y = 14 + (step - 1) * 10;
        rot = dir * Math.min(18, 9 + (step - 1) * 4);
        scale = Math.max(0.78, 0.88 - (step - 1) * 0.05);
        z = 20 - step;
      }

      card.style.setProperty("--fan-x", `${x.toFixed(1)}px`);
      card.style.setProperty("--fan-y", `${y.toFixed(1)}px`);
      card.style.setProperty("--fan-rot", `${rot.toFixed(1)}deg`);
      card.style.setProperty("--fan-scale", String(scale));
      card.style.setProperty("--fan-z", String(z));
    });
  }

  function renderMemoryPhotos() {
    el.photoFan.innerHTML = "";
    if (!activeMemorySet) return;

    activeMemorySet.photos.forEach((photo, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "polaroid-frame";
      btn.setAttribute(
        "aria-label",
        `Bring photograph ${idx + 1} of ${activeMemorySet.photos.length} forward`,
      );

      const imgWrap = document.createElement("span");
      imgWrap.className = "polaroid-img-wrap";

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption || `${activeMemorySet.label} memory ${idx + 1}`;
      img.loading = "eager";
      imgWrap.appendChild(img);

      const caption = document.createElement("span");
      caption.className = "polaroid-caption";
      caption.textContent = photo.caption || activeMemorySet.label;

      btn.appendChild(imgWrap);
      btn.appendChild(caption);

      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        activePhotoIndex = activePhotoIndex === idx ? null : idx;
        layoutFannedPhotos();
        updateMemoryQuote();
      });

      el.photoFan.appendChild(btn);
    });

    layoutFannedPhotos();
    updateMemoryQuote();
  }

  function openMemoriesOverlay() {
    if (!activeMemorySet) return;
    activePhotoIndex = null;
    renderMemoryPhotos();
    el.memoriesOverlay.hidden = false;
    document.body.classList.add("memories-open");
    el.memoriesBackBtn.focus();
  }

  function closeMemoriesOverlay() {
    if (el.memoriesOverlay.hidden) return;
    el.memoriesOverlay.hidden = true;
    document.body.classList.remove("memories-open");
    activePhotoIndex = null;
    el.memoriesQuote.hidden = true;
    el.memoriesQuote.textContent = "";
    el.memoriesBtn.focus();
  }

  /* ========================================================================
     Synthesized Web Audio Sound Effects (No external files needed)
     ======================================================================== */
  class FireworkSound {
    constructor() {
      this.ctx = null;
      this.enabled = false;
      this.noiseBuffer = null;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      if (!this.noiseBuffer && this.ctx) {
        const len = this.ctx.sampleRate * 1.4;
        const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        this.noiseBuffer = buffer;
      }
      return this.ctx;
    }

    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        this.ensureContext();
      }
      return this.enabled;
    }

    playLaunch() {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;

      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(520, now);
      filter.frequency.exponentialRampToValueAtTime(1900, now + 0.32);
      filter.Q.value = 3.2;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

      src.connect(filter).connect(gain).connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.4);
    }

    playBurst(intensity = 1) {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;

      const now = ctx.currentTime;

      // Low resonant boom
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(115 + Math.random() * 35, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.32);

      const oscGain = ctx.createGain();
      oscGain.gain.setValueAtTime(0.14 * intensity, now);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

      osc.connect(oscGain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);

      // Filtered noise pop & soft tail
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(2200, now);
      lp.frequency.exponentialRampToValueAtTime(280, now + 0.9);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.16 * intensity, now);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

      noise.connect(lp).connect(nGain).connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 1.0);
    }
  }

  const sound = new FireworkSound();

  /* ========================================================================
     Starfield Canvas
     ======================================================================== */
  const starsCtx = el.starsCanvas.getContext("2d");
  let stars = [];
  let shootingStars = [];
  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function initStars() {
    stars = [];
    const count = Math.min(180, Math.floor((viewW * viewH) / 7200));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * viewW,
        y: Math.random() * viewH * 0.85,
        r: Math.random() * 1.4 + 0.35,
        alpha: Math.random() * 0.65 + 0.25,
        twinkleSpeed: Math.random() * 0.018 + 0.005,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function spawnShootingStar() {
    if (prefersReducedMotion || Math.random() > 0.004) return;
    shootingStars.push({
      x: Math.random() * viewW * 0.75,
      y: Math.random() * viewH * 0.35,
      vx: 6 + Math.random() * 4,
      vy: 2.5 + Math.random() * 2,
      len: 75 + Math.random() * 55,
      life: 1,
    });
  }

  function renderStars(time) {
    starsCtx.clearRect(0, 0, viewW, viewH);

    for (const s of stars) {
      const twinkle = prefersReducedMotion
        ? 0.85
        : 0.5 + 0.5 * Math.sin(time * 0.0012 * (s.twinkleSpeed * 80) + s.phase);
      starsCtx.fillStyle = `rgba(255, 250, 240, ${(s.alpha * (0.45 + 0.55 * twinkle)).toFixed(3)})`;
      starsCtx.beginPath();
      starsCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      starsCtx.fill();
    }

    spawnShootingStar();
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.life -= 0.022;

      if (st.life <= 0) {
        shootingStars.splice(i, 1);
        continue;
      }

      const grad = starsCtx.createLinearGradient(
        st.x,
        st.y,
        st.x - st.vx * (st.len / 7),
        st.y - st.vy * (st.len / 7),
      );
      grad.addColorStop(0, `rgba(255, 248, 228, ${st.life})`);
      grad.addColorStop(1, "rgba(255, 248, 228, 0)");
      starsCtx.strokeStyle = grad;
      starsCtx.lineWidth = 1.6;
      starsCtx.beginPath();
      starsCtx.moveTo(st.x, st.y);
      starsCtx.lineTo(st.x - st.vx * (st.len / 7), st.y - st.vy * (st.len / 7));
      starsCtx.stroke();
    }
  }

  /* ========================================================================
     Fireworks Engine (Transparent-fade canvas so CSS twilight sky shows through)
     ======================================================================== */
  const fwCtx = el.fireworksCanvas.getContext("2d");
  const rockets = [];
  const particles = [];
  const flashes = [];

  function randomFrom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function hexToRgba(hex, alpha) {
    const clean = hex.replace("#", "");
    const num = parseInt(clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function launchRocket(targetX, targetY, options = {}) {
    const x = options.startX ?? viewW * (0.18 + Math.random() * 0.64);
    const y = viewH + 10;
    const tx = targetX ?? viewW * (0.15 + Math.random() * 0.7);
    const ty = targetY ?? viewH * (0.12 + Math.random() * 0.36);

    const dist = Math.hypot(tx - x, ty - y);
    const speed = options.speed ?? 9.5 + Math.min(dist / 95, 5.5);
    const angle = Math.atan2(ty - y, tx - x);
    const palette = randomFrom(getCurrentTheme().palettes);

    rockets.push({
      x,
      y,
      tx,
      ty,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      trail: [],
      palette,
      burstType:
        options.burstType ??
        randomFrom(["chrysanthemum", "willow", "ring", "double"]),
      scale: options.scale ?? 0.85 + Math.random() * 0.45,
    });

    sound.playLaunch();
  }

  function createBurst(x, y, palette, type, scale = 1) {
    // Soft atmospheric sky flash
    flashes.push({
      x,
      y,
      color: palette[0],
      radius: 140 * scale,
      alpha: 0.28,
    });

    const isReduced = prefersReducedMotion;
    const density = isReduced ? 0.45 : 1;

    if (type === "ring") {
      const count = Math.round(48 * density * scale);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = (3.4 + Math.random() * 0.35) * scale;
        particles.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: palette[i % palette.length],
          alpha: 1,
          decay: 0.012 + Math.random() * 0.005,
          gravity: 0.045,
          drag: 0.982,
          size: 2.2 * scale,
          twinkle: false,
        });
      }
      // Bright inner core
      const coreCount = Math.round(18 * density);
      for (let i = 0; i < coreCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.8 + Math.random() * 1.4) * scale;
        particles.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: "#ffffff",
          alpha: 1,
          decay: 0.022 + Math.random() * 0.01,
          gravity: 0.03,
          drag: 0.96,
          size: 1.8,
          twinkle: true,
        });
      }
    } else if (type === "willow") {
      const count = Math.round(64 * density * scale);
      const goldColor = palette[0];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (1.6 + Math.random() * 3.8) * scale;
        particles.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: i % 3 === 0 ? palette[2] || "#fff7df" : goldColor,
          alpha: 1,
          decay: 0.0075 + Math.random() * 0.004,
          gravity: 0.072,
          drag: 0.965,
          size: 2.0 * scale,
          twinkle: true,
        });
      }
    } else if (type === "double") {
      const outerCount = Math.round(58 * density * scale);
      const innerCount = Math.round(32 * density * scale);
      for (let i = 0; i < outerCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (3.6 + Math.random() * 2.2) * scale;
        particles.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: palette[0],
          alpha: 1,
          decay: 0.011 + Math.random() * 0.006,
          gravity: 0.055,
          drag: 0.975,
          size: 2.3 * scale,
          twinkle: Math.random() > 0.55,
        });
      }
      for (let i = 0; i < innerCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (1.5 + Math.random() * 1.6) * scale;
        particles.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: palette[1] || "#ffffff",
          alpha: 1,
          decay: 0.016 + Math.random() * 0.008,
          gravity: 0.04,
          drag: 0.968,
          size: 2.0,
          twinkle: true,
        });
      }
    } else {
      // Classic chrysanthemum burst
      const count = Math.round(74 * density * scale);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (1.8 + Math.random() * 4.4) * scale;
        particles.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: randomFrom(palette),
          alpha: 1,
          decay: 0.011 + Math.random() * 0.007,
          gravity: 0.055,
          drag: 0.974,
          size: (1.7 + Math.random() * 1.2) * scale,
          twinkle: Math.random() > 0.65,
        });
      }
    }

    sound.playBurst(Math.min(1.2, scale));
  }

  function launchVolley(count = 5) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const tx =
          viewW *
          (0.14 +
            (i / Math.max(1, count - 1)) * 0.72 +
            (Math.random() - 0.5) * 0.08);
        const ty = viewH * (0.14 + Math.random() * 0.28);
        launchRocket(tx, ty, { scale: 0.95 + Math.random() * 0.35 });
      }, i * 160);
    }
  }

  function launchFinale(count = 12) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const tx = viewW * (0.1 + Math.random() * 0.8);
        const ty = viewH * (0.1 + Math.random() * 0.36);
        launchRocket(tx, ty, { scale: 1.0 + Math.random() * 0.4 });
      }, i * 190);
    }
  }

  function renderFireworks() {
    // Fade previous frame cleanly to transparent so CSS sky shows underneath
    fwCtx.globalCompositeOperation = "destination-out";
    fwCtx.fillStyle = "rgba(0, 0, 0, 0.19)";
    fwCtx.fillRect(0, 0, viewW, viewH);

    // Draw glows, rockets & sparks additively for bright luminescence
    fwCtx.globalCompositeOperation = "lighter";

    // Sky flashes
    for (let i = flashes.length - 1; i >= 0; i--) {
      const f = flashes[i];
      const grad = fwCtx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
      grad.addColorStop(0, hexToRgba(f.color, f.alpha));
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      fwCtx.fillStyle = grad;
      fwCtx.beginPath();
      fwCtx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      fwCtx.fill();

      f.alpha *= 0.86;
      if (f.alpha < 0.01) flashes.splice(i, 1);
    }

    // Rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 9) r.trail.shift();

      r.x += r.vx;
      r.y += r.vy;
      r.vy += 0.06; // subtle gravity arc

      // Rocket tail
      for (let t = 1; t < r.trail.length; t++) {
        const prev = r.trail[t - 1];
        const curr = r.trail[t];
        const ratio = t / r.trail.length;
        fwCtx.strokeStyle = hexToRgba(r.palette[0], ratio * 0.72);
        fwCtx.lineWidth = 2.4 * ratio;
        fwCtx.lineCap = "round";
        fwCtx.beginPath();
        fwCtx.moveTo(prev.x, prev.y);
        fwCtx.lineTo(curr.x, curr.y);
        fwCtx.stroke();
      }

      // Bright head
      fwCtx.fillStyle = "#fff9e8";
      fwCtx.beginPath();
      fwCtx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
      fwCtx.fill();

      const reachedTarget =
        Math.hypot(r.tx - r.x, r.ty - r.y) < 16 || r.vy >= 1.2 || r.y <= r.ty;

      if (reachedTarget) {
        createBurst(r.x, r.y, r.palette, r.burstType, r.scale);
        rockets.splice(i, 1);
      }
    }

    // Sparks
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.px = p.x;
      p.py = p.y;
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;

      if (p.alpha <= 0.015) {
        particles.splice(i, 1);
        continue;
      }

      const flicker = p.twinkle ? 0.55 + Math.random() * 0.55 : 1;
      const drawAlpha = Math.max(0, Math.min(1, p.alpha * flicker));

      fwCtx.strokeStyle = hexToRgba(p.color, drawAlpha);
      fwCtx.lineWidth = p.size * (0.45 + p.alpha * 0.55);
      fwCtx.lineCap = "round";
      fwCtx.beginPath();
      fwCtx.moveTo(p.px, p.py);
      fwCtx.lineTo(p.x, p.y);
      fwCtx.stroke();

      // Tiny hot sparkle tip
      if (p.alpha > 0.45 && Math.random() > 0.35) {
        fwCtx.fillStyle = `rgba(255, 255, 255, ${(drawAlpha * 0.65).toFixed(3)})`;
        fwCtx.beginPath();
        fwCtx.arc(p.x, p.y, p.size * 0.48, 0, Math.PI * 2);
        fwCtx.fill();
      }
    }
  }

  /* ========================================================================
     Animation Loop & Ambient Scheduler
     ======================================================================== */
  let lastAutoLaunch = 0;

  function resizeCanvases() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    for (const canvas of [el.starsCanvas, el.fireworksCanvas]) {
      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;
    }

    starsCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fwCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initStars();
  }

  function tick(time) {
    renderStars(time);
    renderFireworks();

    // Auto-launch cadence: lively during celebration, graceful during countdown
    const celebrating =
      previewMode === "wedding" ||
      (previewMode === "none" && autoDayCelebrationActive);
    const interval = prefersReducedMotion
      ? 4200
      : celebrating
        ? 680 + Math.random() * 520
        : 1900 + Math.random() * 1400;

    if (!document.hidden && time - lastAutoLaunch > interval) {
      lastAutoLaunch = time;
      launchRocket();
      if (celebrating && Math.random() > 0.45) {
        setTimeout(() => launchRocket(), 220);
      }
    }

    requestAnimationFrame(tick);
  }

  /* ========================================================================
     Interactions & Events
     ======================================================================== */
  function bindEvents() {
    window.addEventListener("resize", () => {
      resizeCanvases();
      if (!el.memoriesOverlay.hidden) layoutFannedPhotos();
    });

    // Click or tap anywhere in the sky to fire a rocket right there
    el.fireworksCanvas.addEventListener("pointerdown", (event) => {
      const rect = el.fireworksCanvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      launchRocket(x, y, { scale: 1.05 });
    });

    // Theme switcher
    el.themeBtn.addEventListener("click", () => {
      const idx = THEMES.findIndex((t) => t.id === settings.theme);
      const next = THEMES[(idx + 1) % THEMES.length];
      settings.theme = next.id;
      saveSettings();
      applySettingsToUI();
      launchVolley(3);
    });

    // Sound toggle
    el.soundBtn.addEventListener("click", () => {
      const on = sound.toggle();
      el.soundBtn.setAttribute("aria-pressed", String(on));
      if (on) launchRocket(viewW * 0.5, viewH * 0.28);
    });

    // Full / Days Spotlight toggle
    el.viewToggleBtn.addEventListener("click", () => {
      settings.viewMode = settings.viewMode === "full" ? "days" : "full";
      saveSettings();
      applySettingsToUI();
    });

    // Launch fireworks button
    el.finaleBtn.addEventListener("click", () => {
      launchVolley(7);
    });

    // Preview Wedding Day (Jan 29, 2027)
    if (el.previewBtn) {
      el.previewBtn.addEventListener("click", () => {
        previewMode = "wedding";
        updateCountdown();
        launchFinale(12);
      });
    }

    // Preview Day 1 of Our New Lives (Jan 30, 2027)
    if (el.previewDay1Btn) {
      el.previewDay1Btn.addEventListener("click", () => {
        previewMode = previewMode === "day1" ? "none" : "day1";
        lastDisplay = { days: null, hours: null, minutes: null, seconds: null };
        updateCountdown();
        if (previewMode === "day1") launchVolley(6);
      });
    }

    el.previewDay1FromCelebrationBtn.addEventListener("click", () => {
      previewMode = "day1";
      lastDisplay = { days: null, hours: null, minutes: null, seconds: null };
      updateCountdown();
      launchVolley(6);
    });

    el.backBtn.addEventListener("click", () => {
      previewMode = "none";
      lastDisplay = { days: null, hours: null, minutes: null, seconds: null };
      updateCountdown();
    });

    // Memories overlay open / close
    el.memoriesBtn.addEventListener("click", openMemoriesOverlay);
    el.memoriesBackBtn.addEventListener("click", closeMemoriesOverlay);
    el.memoriesOverlay.addEventListener("click", (event) => {
      if (
        event.target === el.memoriesOverlay ||
        event.target === el.memoriesStage ||
        event.target === el.photoFan
      ) {
        closeMemoriesOverlay();
      }
    });

    // Keyboard shortcuts
    window.addEventListener("keydown", (event) => {
      if (!el.memoriesOverlay.hidden) {
        if (event.key === "Escape") {
          event.preventDefault();
          closeMemoriesOverlay();
        } else if (activeMemorySet && activeMemorySet.photos.length > 0) {
          const total = activeMemorySet.photos.length;
          if (event.key === "ArrowRight") {
            event.preventDefault();
            activePhotoIndex =
              activePhotoIndex === null ? 0 : (activePhotoIndex + 1) % total;
            layoutFannedPhotos();
            updateMemoryQuote();
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            activePhotoIndex =
              activePhotoIndex === null
                ? total - 1
                : (activePhotoIndex - 1 + total) % total;
            layoutFannedPhotos();
            updateMemoryQuote();
          }
        }
        return;
      }

      if (event.target.matches("input, textarea, select")) return;

      if (event.code === "Space") {
        event.preventDefault();
        launchVolley(5);
      } else if (event.key.toLowerCase() === "f") {
        launchFinale(12);
      } else if (event.key.toLowerCase() === "m") {
        const on = sound.toggle();
        el.soundBtn.setAttribute("aria-pressed", String(on));
      }
    });
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  resizeCanvases();
  applySettingsToUI();
  updateCountdown();
  bindEvents();

  // Keep the countdown synced cleanly to wall-clock seconds
  setInterval(updateCountdown, 1000);

  // Welcome burst so the page feels alive immediately
  setTimeout(() => launchRocket(viewW * 0.25, viewH * 0.24), 320);
  setTimeout(() => launchRocket(viewW * 0.74, viewH * 0.22), 720);

  requestAnimationFrame(tick);
})();
