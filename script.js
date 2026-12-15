/* =====================================================================
   A T M MOHIUDDIN — PORTFOLIO INTERACTIVE SCRIPT (script.js)
   Features:
   1. Project Category Filter + Live Search (Function + Loop + Conditionals)
   2. Project Detail Modal Inspector
   3. Live 2-Player Tic-Tac-Toe Game (Function + Loop + Conditionals)
   4. Persistent Dark/Light Theme Toggle (localStorage)
   5. Hero Particle Constellation Canvas & Typing Animation
   6. Scroll Reveal, Animated Counters, Skill Bars, 3D Card Tilt & Résumé Modal
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initTypingEffect();
  initHeroCanvas();
  initScrollEffects();
  initProjectFilterAndModal();
  initCardTilt();
  initTicTacToe();
  initResumeModal();
  initContactForm();

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

/* =========================================================
   TOAST NOTIFICATION HELPER
   ========================================================= */
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

/* =========================================================
   1. DARK / LIGHT THEME TOGGLE (with localStorage)
   ========================================================= */
function initTheme() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  const savedTheme = localStorage.getItem("mohiuddin_theme") || "dark";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    localStorage.setItem("mohiuddin_theme", theme);
    if (themeIcon) {
      themeIcon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = html.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      showToast(`Switched to ${next === "dark" ? "Dark" : "Light"} Mode`);
    });
  }
}

/* =========================================================
   2. NAVIGATION, MOBILE DRAWER & ACTIVE LINK HIGHLIGHT
   ========================================================= */
function initNavigation() {
  const navbar = document.getElementById("navbar");
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const backToTop = document.getElementById("backToTop");
  const scrollProgress = document.getElementById("scrollProgress");

  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      mobileBtn.classList.toggle("open", isOpen);
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        mobileBtn.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
    if (navbar) navbar.classList.toggle("scrolled", scrollY > 25);
    if (backToTop) backToTop.classList.toggle("visible", scrollY > 420);
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* =========================================================
   3. HERO TYPING ANIMATION
   ========================================================= */
function initTypingEffect() {
  const target = document.getElementById("typedText");
  if (!target) return;

  const phrases = [
    "Computer Science Student @ PSU",
    "Interactive Web Developer",
    "Python & Algorithms Builder",
    "Clean Code & UI Enthusiast"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      charIndex++;
      target.textContent = currentPhrase.slice(0, charIndex);
      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1700);
        return;
      }
      setTimeout(typeLoop, 62);
    } else {
      charIndex--;
      target.textContent = currentPhrase.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeLoop, 350);
        return;
      }
      setTimeout(typeLoop, 34);
    }
  }

  typeLoop();
}

/* =========================================================
   4. HERO INTERACTIVE CONSTELLATION CANVAS
   ========================================================= */
function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let particles = [];
  const mouse = { x: null, y: null, radius: 130 };

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    createParticles();
  }

  function createParticles() {
    const count = Math.min(58, Math.floor((width * height) / 20000));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        size: Math.random() * 2 + 1.2
      });
    }
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const dotColor = isLight ? "rgba(79, 70, 229, 0.45)" : "rgba(129, 140, 248, 0.55)";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 125) {
          const alpha = (1 - dist / 125) * (isLight ? 0.16 : 0.22);
          ctx.beginPath();
          ctx.strokeStyle = isLight
            ? `rgba(79, 70, 229, ${alpha})`
            : `rgba(6, 182, 212, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      // Connect to mouse cursor
      if (mouse.x !== null && mouse.y !== null) {
        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < mouse.radius) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - md / mouse.radius) * 0.35})`;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  resize();
  animate();
}

/* =========================================================
   5. SCROLL REVEAL, SKILL BARS & STAT COUNTERS
   ========================================================= */
function initScrollEffects() {
  const reveals = document.querySelectorAll(".reveal");
  const skillFills = document.querySelectorAll(".skill-fill");
  const counters = document.querySelectorAll(".stat-number");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  reveals.forEach((el) => revealObserver.observe(el));

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width || "0%";
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  skillFills.forEach((bar) => skillObserver.observe(bar));

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10) || 0;
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 35));

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
          } else {
            el.textContent = current;
          }
        }, 30);

        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => counterObserver.observe(c));
}

/* =====================================================================
   6. PRIMARY INTERACTIVE FEATURE: PROJECT FILTER, SEARCH & DETAIL MODAL
   Uses: Custom Function (filterProjects), for loop, and if/else conditionals
   ===================================================================== */
const PROJECT_DETAILS = {
  portfolio: {
    title: "Interactive Personal Portfolio Website",
    role: "Sole Designer & Developer",
    summary:
      "Built for the Computer Science Final Project at Pacific States University. Uses separated HTML, CSS, and JavaScript files for clean maintainability and publishes directly via GitHub Pages.",
    concepts: [
      "Separated Architecture: index.html, style.css, and script.js",
      "Real-time project filtering and live search powered by loops & conditionals",
      "Responsive CSS Grid/Flexbox layouts with mobile navigation drawer",
      "Dark/Light mode persistence via localStorage and printable @media print résumé"
    ],
    repo: "https://github.com/Mohiuddiiin/Personal-Portfolio"
  },
  tictactoe: {
    title: "2-Player Tic-Tac-Toe Engine (Python & Web)",
    role: "Developer",
    summary:
      "A 2-player strategy game originally implemented in Python with modular functions, strict input validation, and replay support—plus a live browser version in the Interactive Demo section.",
    concepts: [
      "Modular functions: print_board(), check_winner(), get_valid_move(), play_game()",
      "For-loop traversal across 8 winning line combinations",
      "If/else validation to catch out-of-range, non-numeric, or occupied cells",
      "Turn-switching state management and draw detection"
    ],
    repo: "https://github.com/Mohiuddiiin/Personal-Portfolio"
  },
  gpa: {
    title: "Academic GPA & Grade Analyzer",
    role: "Developer",
    summary:
      "Calculates semester and cumulative GPA using course credit weights and standard grade-point scales while validating inputs and categorizing academic standing.",
    concepts: [
      "Array iteration with loops to aggregate quality points and credit hours",
      "Conditional grading thresholds for Dean's List and academic status",
      "Input sanitization to prevent division-by-zero or negative credits"
    ],
    repo: "https://github.com/Mohiuddiiin/Personal-Portfolio"
  },
  taskmanager: {
    title: "Study Planner & Task Dashboard",
    role: "Front-End Developer",
    summary:
      "Helps students organize assignments by course, priority, and due date with persistent browser storage and dynamic progress indicators.",
    concepts: [
      "Dynamic DOM creation and event delegation",
      "JSON serialization with localStorage for client-side persistence",
      "Interactive completion filters and responsive card layout"
    ],
    repo: "https://github.com/Mohiuddiiin/Personal-Portfolio"
  }
};

function initProjectFilterAndModal() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("projectSearch");
  const cards = document.querySelectorAll(".project-card");
  const projectCount = document.getElementById("projectCount");
  const emptyState = document.getElementById("emptyState");
  const resetBtn = document.getElementById("resetFiltersBtn");

  let activeCategory = "all";

  /**
   * Filters project cards based on the active category and user's search input.
   * Demonstrates: Function + for loop + if/else conditionals.
   */
  function filterProjects() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    // Loop through every project card in the grid
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const cardCategory = card.dataset.category || "";
      const cardTitle = (card.dataset.title || "").toLowerCase();
      const cardTags = (card.dataset.tags || "").toLowerCase();

      const matchesCategory = activeCategory === "all" || cardCategory === activeCategory;
      const matchesSearch = query === "" || cardTitle.includes(query) || cardTags.includes(query);

      // Conditional check: show or hide card
      if (matchesCategory && matchesSearch) {
        card.classList.remove("hidden-card");
        visibleCount++;
      } else {
        card.classList.add("hidden-card");
      }
    }

    // Update counter text and empty state visibility
    if (projectCount) {
      projectCount.textContent = `Showing ${visibleCount} of ${cards.length} projects`;
    }

    if (emptyState) {
      if (visibleCount === 0) {
        emptyState.hidden = false;
      } else {
        emptyState.hidden = true;
      }
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.filter || "all";
      filterProjects();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", filterProjects);
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeCategory = "all";
      if (searchInput) searchInput.value = "";
      filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
      filterProjects();
    });
  }

  // Project Detail Modal
  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("projectModalTitle");
  const modalBody = document.getElementById("projectModalBody");
  const closeModal = document.getElementById("closeProjectModal");
  const detailButtons = document.querySelectorAll(".view-details-btn");

  detailButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.project;
      const data = PROJECT_DETAILS[key];
      if (!data || !modal) return;

      modalTitle.textContent = data.title;
      const listHtml = data.concepts
        .map((item) => `<li><i class="fa-solid fa-check"></i> ${item}</li>`)
        .join("");

      modalBody.innerHTML = `
        <p><strong>Role:</strong> ${data.role}</p>
        <p>${data.summary}</p>
        <h4>Programming Concepts & Highlights</h4>
        <ul class="clean-list">${listHtml}</ul>
        <div style="margin-top: 1.5rem;">
          <a href="${data.repo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            <i class="fa-brands fa-github"></i> View Source on GitHub
          </a>
        </div>
      `;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  function hideProjectModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  if (closeModal) closeModal.addEventListener("click", hideProjectModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) hideProjectModal();
    });
  }
}

/* =========================================================
   7. SUBTLE 3D TILT EFFECT ON PROJECT CARDS
   ========================================================= */
function initCardTilt() {
  const tiltCards = document.querySelectorAll(".tilt-card");
  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* =========================================================
   8. INTERACTIVE LIVE 2-PLAYER TIC-TAC-TOE GAME
   ========================================================= */
function initTicTacToe() {
  const cells = document.querySelectorAll(".ttt-cell");
  const statusEl = document.getElementById("tttStatus");
  const resetBtn = document.getElementById("tttResetBtn");
  const resetScoreBtn = document.getElementById("tttResetScoreBtn");
  const scoreXEl = document.getElementById("scoreX");
  const scoreOEl = document.getElementById("scoreO");
  const scoreDrawEl = document.getElementById("scoreDraw");

  if (!cells.length) return;

  const winningCombos = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  let board = Array(9).fill("");
  let currentPlayer = "X";
  let gameOver = false;
  const scores = { X: 0, O: 0, draw: 0 };

  function checkWinner(player) {
    for (let i = 0; i < winningCombos.length; i++) {
      const [a, b, c] = winningCombos[i];
      if (board[a] === player && board[b] === player && board[c] === player) {
        return [a, b, c];
      }
    }
    return null;
  }

  function handleCellClick(cell) {
    const index = parseInt(cell.dataset.index, 10);
    if (gameOver || board[index] !== "") return;

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer === "X" ? "x-mark" : "o-mark");
    cell.disabled = true;

    const winLine = checkWinner(currentPlayer);
    if (winLine) {
      gameOver = true;
      scores[currentPlayer]++;
      winLine.forEach((idx) => cells[idx].classList.add("win-cell"));
      statusEl.textContent = `Player ${currentPlayer} Wins!`;
      updateScoreboard();
      showToast(`Player ${currentPlayer} wins the round!`);
    } else if (board.every((spot) => spot !== "")) {
      gameOver = true;
      scores.draw++;
      statusEl.textContent = "It's a Draw!";
      updateScoreboard();
      showToast("Round ended in a draw!");
    } else {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      statusEl.textContent = `Player ${currentPlayer}'s Turn`;
    }
  }

  function updateScoreboard() {
    if (scoreXEl) scoreXEl.textContent = scores.X;
    if (scoreOEl) scoreOEl.textContent = scores.O;
    if (scoreDrawEl) scoreDrawEl.textContent = scores.draw;
  }

  function resetRound() {
    board = Array(9).fill("");
    currentPlayer = "X";
    gameOver = false;
    statusEl.textContent = "Player X's Turn";
    cells.forEach((cell) => {
      cell.textContent = "";
      cell.disabled = false;
      cell.classList.remove("x-mark", "o-mark", "win-cell");
    });
  }

  cells.forEach((cell) => {
    cell.addEventListener("click", () => handleCellClick(cell));
  });

  if (resetBtn) resetBtn.addEventListener("click", resetRound);
  if (resetScoreBtn) {
    resetScoreBtn.addEventListener("click", () => {
      scores.X = 0;
      scores.O = 0;
      scores.draw = 0;
      updateScoreboard();
      resetRound();
      showToast("Scoreboard reset");
    });
  }
}

/* =========================================================
   9. RÉSUMÉ MODAL & PRINT / SAVE AS PDF
   ========================================================= */
function initResumeModal() {
  const modal = document.getElementById("resumeModal");
  const openBtns = [
    document.getElementById("openResumeBtn"),
    document.getElementById("mobileResumeBtn"),
    document.getElementById("heroResumeBtn"),
    document.getElementById("footerResumeBtn")
  ];
  const closeBtn = document.getElementById("closeResumeBtn");
  const printBtn = document.getElementById("printResumeBtn");

  function openResume() {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeResume() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  openBtns.forEach((btn) => {
    if (btn) btn.addEventListener("click", openResume);
  });

  if (closeBtn) closeBtn.addEventListener("click", closeResume);
  if (printBtn) printBtn.addEventListener("click", () => window.print());

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeResume();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeResume();
      const projModal = document.getElementById("projectModal");
      if (projModal && !projModal.hidden) {
        projModal.hidden = true;
        document.body.style.overflow = "";
      }
    }
  });
}

/* =========================================================
   10. CONTACT FORM VALIDATION
   ========================================================= */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !message) {
      feedback.textContent = "Please fill in all fields before sending.";
      feedback.className = "form-feedback error";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.className = "form-feedback error";
      return;
    }

    feedback.textContent = `Thanks, ${name}! Your message has been recorded for A T M Mohiuddin.`;
    feedback.className = "form-feedback success";
    showToast("Message sent successfully!");
    form.reset();
  });
}
