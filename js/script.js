/**
 * Shaikh Ismail Zahid — Portfolio Script
 * Vanilla JS: navigation, theme, modals, scroll effects
 */

(function () {
  "use strict";

  /* ---------- DOM References ---------- */
  const header = document.getElementById("header");
  const navMenu = document.getElementById("nav-menu");
  const navToggle = document.getElementById("nav-toggle");
  const navClose = document.getElementById("nav-close");
  const navLinks = document.querySelectorAll(".nav__link");
  const themeToggle = document.getElementById("theme-toggle");
  const backToTop = document.getElementById("back-to-top");
  const projectModal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");
  const currentYearEl = document.getElementById("current-year");

  // Temporary touch diagnostics. Safe to remove after device verification.
  window.__portfolioTouchDiagnostics = {
    themeAttached: Boolean(themeToggle),
    menuAttached: Boolean(navToggle),
    themeEvents: [],
    menuEvents: [],
  };

  function recordControlEvent(control, event) {
    const target =
      control === "theme"
        ? window.__portfolioTouchDiagnostics.themeEvents
        : window.__portfolioTouchDiagnostics.menuEvents;
    target.push({
      event: event.type,
      timestamp: Date.now(),
      pointerType: event.pointerType || null,
    });
    if (target.length > 20) target.shift();
  }

  /* ---------- Project Data ---------- */
  const projects = {
    "excel-sales": {
      title: "Excel Sales Data Cleaning & Dashboard",
      status: "Completed",
      statusClass: "project-card__status--completed",
      tags: ["Microsoft Excel", "Data Cleaning", "Dashboard"],
      description:
        "Cleaned and standardized a retail sales dataset, organized raw and cleaned data with a cleaning audit log, and built a sales performance dashboard.",
      achievement: null,
      note: null,
      github: null,
      spreadsheet:
        "https://docs.google.com/spreadsheets/d/1l7zPN8FSu060yjEEUdOSaWomW1YkQ1Shkj7PjrUrGJQ/edit?usp=sharing",
    },
    uav: {
      title: "Universal Algorithm Visualizer",
      status: "Completed",
      statusClass: "project-card__status--completed",
      tags: ["Python", "Tkinter", "JSON"],
      description:
        "Developed an educational desktop application that visualizes algorithm execution and helps learners understand execution flow, data structures, and time complexity. The application provides an interactive interface for exploring how algorithms process data step by step.",
      achievement:
        "Presented the project at a university project-showcasing event (BAUST CSE Feast).",
      note: null,
      github: "https://github.com/ismail-novo/Universal-Algorithm-Visualizer",
    },
    acadexa: {
      title: "Acadexa AI – Academic & Career Excellence Platform",
      status: "Completed",
      statusClass: "project-card__status--completed",
      tags: ["Python", "Tkinter", "JSON"],
      description:
        "A student-focused desktop platform designed to organize academic information, identify learning needs, support study planning, and encourage career exploration. Built with Python, Tkinter, and JSON.",
      achievement: null,
      note: null,
      github:
        "https://github.com/ismail-novo/Acedexa-AI-Academic-Career-Excellence-Platform.",
    },
    "acadexa-flutter": {
      title: "Acadexa AI – Personalized Student Intelligence Platform",
      status: "Completed",
      statusClass: "project-card__status--completed",
      tags: ["Flutter", "Dart", "Riverpod", "Firebase Auth", "PHP", "Laravel"],
      description:
        "A full-stack student intelligence platform that helps students monitor academic performance, track subject-wise skills, visualize quiz progress, and identify areas for improvement through an interactive dashboard.",
      achievement: "Presented at BAUST CSE Feast.",
      note: null,
      github:
        "https://github.com/ismail-novo/AcedexaAI--Academic-and-Career-Intelligence-Platform-Flutter-",
    },
  };

  /* ---------- Theme Management ---------- */
  function getPreferredTheme() {
    const stored = localStorage.getItem("portfolio-theme");
    if (stored) return stored;
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }

  function toggleTheme() {
    const current =
      document.documentElement.getAttribute("data-theme") || "dark";
    setTheme(current === "dark" ? "light" : "dark");
  }

  // Initialize theme (also set by early head script; keep in sync)
  setTheme(getPreferredTheme());

  if (themeToggle) {
    ["pointerdown", "touchstart", "click"].forEach((eventName) => {
      themeToggle.addEventListener(eventName, (event) =>
        recordControlEvent("theme", event)
      );
    });
    themeToggle.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      toggleTheme();
    });
  }

  /* ---------- Mobile Navigation ---------- */
  function openMenu() {
    if (!navMenu) return;
    navMenu.classList.add("show");
    navToggle?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    if (!navMenu) return;
    navMenu.classList.remove("show");
    navToggle?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (navToggle) {
    ["pointerdown", "touchstart", "click"].forEach((eventName) => {
      navToggle.addEventListener(eventName, (event) =>
        recordControlEvent("menu", event)
      );
    });
    navToggle.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (navMenu && navMenu.classList.contains("show")) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (navClose) {
    navClose.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      closeMenu();
    });
  }

  // Close menu when clicking a link
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close menu / modal on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
      closeModal();
    }
  });

  // Close menu when clicking outside the panel
  document.addEventListener("click", (e) => {
    if (
      navMenu &&
      navMenu.classList.contains("show") &&
      !navMenu.contains(e.target) &&
      !(navToggle && navToggle.contains(e.target))
    ) {
      closeMenu();
    }
  });

  /* ---------- Smooth Scroll Active Link ---------- */
  const sections = document.querySelectorAll("section[id]");

  function highlightNav() {
    const scrollY = window.scrollY + header.offsetHeight + 40;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      const link = document.querySelector(`.nav__link[href="#${id}"]`);

      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      }
    });
  }

  /* ---------- Header Scroll Effect ---------- */
  function handleHeaderScroll() {
    if (window.scrollY > 20) {
      header?.classList.add("scrolled");
    } else {
      header?.classList.remove("scrolled");
    }
  }

  /* ---------- Back to Top ---------- */
  function handleBackToTop() {
    if (window.scrollY > 400) {
      backToTop?.classList.add("visible");
    } else {
      backToTop?.classList.remove("visible");
    }
  }

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Scroll Listener (throttled) ---------- */
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleHeaderScroll();
        handleBackToTop();
        highlightNav();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Initial calls
  handleHeaderScroll();
  handleBackToTop();
  highlightNav();

  /* ---------- Project Modal ---------- */
  function openModal(projectId) {
    const project = projects[projectId];
    if (!project || !projectModal || !modalBody) return;

    const tagsHtml = project.tags
      .map((t) => `<span class="tag">${t}</span>`)
      .join("");

    const achievementHtml = project.achievement
      ? `<div class="modal-achievement">
           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
           ${project.achievement}
         </div>`
      : "";

    const noteHtml = project.note
      ? `<p class="modal-note">${project.note}</p>`
      : "";

    const githubHtml = project.github
      ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">
           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
           View on GitHub
         </a>`
      : "";

    const spreadsheetHtml = project.spreadsheet
      ? `<a href="${project.spreadsheet}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">
           View Project Spreadsheet
         </a>`
      : "";

    modalBody.innerHTML = `
      <h2 id="modal-title">${project.title}</h2>
      <span class="modal-status ${project.statusClass}">${project.status}</span>
      <div class="modal-tags">${tagsHtml}</div>
      <p>${project.description}</p>
      ${achievementHtml}
      ${noteHtml}
      <div class="modal-actions">
        ${githubHtml}
        ${spreadsheetHtml}
      </div>
    `;

    projectModal.hidden = false;
    document.body.style.overflow = "hidden";

    // Focus close button for accessibility
    const closeBtn = projectModal.querySelector("[data-close-modal]");
    closeBtn?.focus();
  }

  function closeModal() {
    if (!projectModal) return;
    projectModal.hidden = true;
    document.body.style.overflow = "";
  }

  // Open modal buttons
  document.querySelectorAll(".project-details-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-project");
      if (id) openModal(id);
    });
  });

  // Close modal
  projectModal?.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  /* ---------- Project GitHub Links ---------- */
  document.querySelectorAll(".project-github-link").forEach((link) => {
    const project = projects[link.getAttribute("data-repo")];

    if (project?.github) {
      link.href = project.github;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute(
        "aria-label",
        `Open ${project.title} repository on GitHub in a new tab`
      );
      return;
    }

    link.addEventListener("click", (e) => {
      e.preventDefault();
      alert(
        "This project's GitHub repository link has not been added yet. Add its URL to the project in js/script.js."
      );
    });
  });

  /* ---------- Intersection Observer for Reveal Animations ---------- */
  const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .highlight-card, .cert-card, .timeline__content, .interest-item, .contact__item"
  );

  revealElements.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show all
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Current Year ---------- */
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Resume Download Guard ---------- */
  document.querySelectorAll('a[download]').forEach((link) => {
    link.addEventListener("click", (e) => {
      // If the resume file doesn't exist yet, inform the user
      // This is a soft check — the browser will still attempt the download
      // Replace documents/resume.pdf with the actual file when available
    });
  });
})();
