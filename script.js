/* ==========================================================================
   FILE: script.js
   PURPOSE: Makes the website INTERACTIVE. It handles:
             0. Your editable links (SOCIAL_LINKS - edit this first!)
             1. The mobile menu (hamburger toggle + icon animation)
             2. Highlighting the current section in the navbar
             3. Smooth scrolling when clicking nav links
             4. Fade-in animations as you scroll down
             5. The contact form thank-you message
             6. Typewriter effect in the hero section
             7. Scroll progress bar at the top
             8. Navbar shadow after scrolling
             9. Back-to-top button
            10. Current year in the footer

   HOW TO READ THIS FILE:
   - Each feature has its own clearly marked block
   - Comments explain WHAT each line does and WHY
   ========================================================================== */


/* ==========================================================================
   0. ✏️ EDIT YOUR LINKS HERE
   This is the ONLY place you need to change to add your real links.
   Paste your full web address between the quotes, for example:

      youtube: "https://www.youtube.com/@YourName"

   Rules:
   - Links starting with https:// open in a NEW tab automatically.
   - The email link uses "mailto:" so it opens the visitor's mail app.
   - Leave a value as "#" and the button becomes an unlinked
     placeholder (it will NOT jump to the top - see the guard below).
   ========================================================================== */
const SOCIAL_LINKS = {
  /* --- Social media --- */
  youtube:   "https://www.youtube.com/@MrSpeedmate_Umesh",
  tiktok:    "https://www.tiktok.com/@speedmate_umesh",
  instagram: "https://www.instagram.com/ubhatt301/",
  facebook:  "https://www.facebook.com/",   // ⚠️ Facebook homepage - replace with YOUR personal profile URL when available
  x:         "https://x.com/UmeshBhatt44399",
  github:    "https://github.com/ubhatt480-sys",

  /* --- Chess profiles --- */
  fide:      "https://ratings.fide.com/profile/12353590",
  chesscom:  "https://www.chess.com/member/speedmate_umesh",

  /* --- Your own channels (add when ready) --- */
  channel1:  "https://www.youtube.com/@MrSpeedmate_Umesh",
  channel2:  "https://www.tiktok.com/@speedmate_umesh",

  /* --- Email --- */
  email:     "mailto:ubhatt301@gmail.com",
};

/* ---------------------------------------------------------------------------
   APPLY THE LINKS ABOVE
   Every element in index.html that carries data-social="key" gets its href
   written from the table above, so there is ONE place to edit your links.

   Rules:
     - https:// links open in a new tab (with rel="noopener noreferrer").
     - mailto: links keep the visitor on the page (opens their mail app).
     - A value of "#" becomes an unlinked placeholder that does NOT jump
       to the top of the page (that is the "guard" mentioned above).
   --------------------------------------------------------------------------- */
(function applySocialLinks() {
  var nodes = document.querySelectorAll("[data-social]");

  for (var i = 0; i < nodes.length; i++) {
    var el = nodes[i];
    var url = SOCIAL_LINKS[el.getAttribute("data-social")];

    /* Key not configured here: leave the href written directly in
       index.html alone rather than overwriting it with a placeholder. */
    if (url === undefined) continue;

    if (!url || url === "#") {
      /* Placeholder: block the click so the page does not jump to #top */
      el.setAttribute("href", "#");
      (function (node) {
        node.addEventListener("click", function (e) {
          e.preventDefault();
        });
      })(el);
      continue;
    }

    el.setAttribute("href", url);

    if (url.indexOf("https://") === 0) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  }
})();

/* Respect visitors who asked their device to reduce motion */
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;


/* ==========================================================================
   1. MOBILE MENU (Hamburger Toggle)
   On small screens, the menu is hidden. Clicking the button shows it.

   HOW IT WORKS:
   - The menu starts collapsed (CSS sets max-height: 0)
   - Clicking the button adds the class "open" to the menu
   - CSS sees the "open" class and expands the menu
   ========================================================================== */
const navToggle = document.getElementById("navToggle");   // The hamburger button
const navMenu   = document.getElementById("navMenu");     // The menu list

// Listen for a click on the hamburger button
navToggle.addEventListener("click", function () {
  const isOpen = navMenu.classList.toggle("open");     // Open or close the menu
  navToggle.classList.toggle("active");                // Also turn the icon into an X

  // Tell screen readers whether the menu is open or closed
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});


/* ==========================================================================
   2. CLOSE MENU WHEN A LINK IS CLICKED
   On mobile, after you tap a link, the menu should close automatically.
   ========================================================================== */
const navLinks = document.querySelectorAll(".nav-link");   // Grab all nav links

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navMenu.classList.remove("open");     // Collapse the mobile menu
    navToggle.classList.remove("active"); // Reset the icon back to bars
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  });
});


/* ==========================================================================
   3. ACTIVE NAV LINK (Scroll Spy)
   Highlights the section you are currently viewing.

   HOW IT WORKS:
   - We watch which section is visible on screen
   - We remove "active" from all links
   - We add "active" only to the link for the visible section
   ========================================================================== */
const sections = document.querySelectorAll("section");   // All page sections

function updateActiveLink() {
  // Where the user has scrolled to (measured from the top)
  let scrollPosition = window.scrollY + 140;  // Offset for the navbar

  sections.forEach(function (section) {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");   // e.g. "home", "about"

    // Check if this section is the one on screen
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      // Remove "active" from every link first
      navLinks.forEach(function (link) {
        link.classList.remove("active");
      });

      // Add "active" to the matching link
      const activeLink = document.querySelector(
        '.nav-link[href="#' + sectionId + '"]'
      );
      if (activeLink) {
        activeLink.classList.add("active");
      }
    }
  });
}


/* ==========================================================================
   4. SCROLL REVEAL ANIMATION
   Sections fade in smoothly when you scroll to them.

   HOW IT WORKS:
   - The IntersectionObserver watches elements
   - When an element enters the screen, we add class "visible"
   - CSS handles the actual fade-in animation
   ========================================================================== */

// First, add the "reveal" class to every section's inner content
sections.forEach(function (section) {
  // Skip the home section - it should be visible immediately
  if (section.id === "home") return;
  section.classList.add("reveal");
});

// Create an observer that watches for elements entering the screen
const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");   // Trigger the animation
        observer.unobserve(entry.target);        // Only animate once
      }
    });
  },
  { threshold: 0.15 }   // Trigger when 15% of the element is visible
);

// Tell the observer to watch every section
sections.forEach(function (section) {
  if (section.id === "home") return;   // Don't animate the home section
  observer.observe(section);
});


/* ==========================================================================
   5. SMOOTH SCROLLING FOR NAV LINKS
   (CSS already handles this with scroll-behavior: smooth,
    but this makes it work consistently everywhere.)
   ========================================================================== */
navLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    // Get the section id from the link's href (e.g. "#about" -> "about")
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      event.preventDefault();   // Stop the default jump behavior

      // Scroll to the section, offset by 68px (navbar height)
      window.scrollTo({
        top: targetSection.offsetTop - 68,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  });
});


/* ==========================================================================
   6. CONTACT FORM MESSAGE
   When someone clicks "Send Message", show a friendly note.

   IMPORTANT: This does NOT actually send an email.
   Sending email requires a backend server (a more advanced topic!).
   For now, it just shows a thank-you message.
   ========================================================================== */
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();   // Stops the page from reloading

  // Show a thank-you message
  formFeedback.textContent = "Thank you! Your message has been recorded.";

  // Clear the form fields
  contactForm.reset();

  // Hide the message after 4 seconds
  setTimeout(function () {
    formFeedback.textContent = "";
  }, 4000);
});


/* ==========================================================================
   7. TYPEWRITER EFFECT
   Cycles through a list of phrases in the hero section.

   HOW IT WORKS:
   - We type one phrase letter by letter
   - Then delete it letter by letter
   - Then move to the next phrase and repeat forever
   ========================================================================== */
const typewriterEl = document.getElementById("typewriter");
const articleEl    = document.getElementById("article");   // The "a" / "an" word

const phrases = [
  "BSc.CSIT Student",
  "Web Development Learner",
  "Chess Player",
  "Content Creator",
  "Aspiring Software Developer",
];

let phraseIndex = 0;   // Which phrase we are on
let charIndex = 0;     // Which letter we are at
let isDeleting = false; // Are we typing or deleting?

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    // Remove one letter at a time
    charIndex--;
    typewriterEl.textContent = currentPhrase.substring(0, charIndex);
  } else {
    // Add one letter at a time
    charIndex++;
    typewriterEl.textContent = currentPhrase.substring(0, charIndex);
  }

  // Keep the sentence grammatically correct:
  // "a" before consonant sounds, "an" before vowel sounds.
  // While the text is empty we hide the word completely.
  if (articleEl) {
    if (charIndex === 0) {
      articleEl.textContent = "";
    } else if (/^[aeiou]/i.test(currentPhrase)) {
      articleEl.textContent = "an";   // e.g. "an Aspiring Software Developer"
    } else {
      articleEl.textContent = "a";    // e.g. "a Chess Player"
    }
  }

  // Speed: fast while typing, a bit slower while deleting
  let speed = isDeleting ? 45 : 90;

  // Finished typing the whole phrase? Start deleting after a pause.
  if (!isDeleting && charIndex === currentPhrase.length) {
    speed = 1600;               // Pause before deleting
    isDeleting = true;
  }
  // Finished deleting? Move to the next phrase.
  else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;  // Loop back to 0
    speed = 350;                // Pause before typing next phrase
  }

  // Run this function again after "speed" milliseconds
  setTimeout(typeEffect, speed);
}

// Start the effect - or show a static phrase for visitors
// who prefer reduced motion.
if (prefersReducedMotion) {
  typewriterEl.textContent = phrases[0];
} else {
  typeEffect();
}


/* ==========================================================================
   8. SCROLL PROGRESS BAR + NAVBAR SHADOW + BACK TO TOP
   These three features all depend on the scroll position,
   so we handle them together in one function for efficiency.

   WHAT THEY DO:
   - Progress bar: fills up as you move down the page
   - Navbar: gains a shadow so it stands out from the content
   - Back-to-top: appears once you have scrolled far enough
   ========================================================================== */
const scrollProgress = document.getElementById("scrollProgress");
const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("backToTop");

function handleScroll() {
  // --- How far the user has scrolled (as a percentage) ---
  const scrollTop = window.scrollY;                              // Pixels scrolled
  const pageHeight = document.documentElement.scrollHeight;       // Total page height
  const viewportHeight = window.innerHeight;                     // Screen height
  const scrollable = pageHeight - viewportHeight;                // Scrollable amount

  let percent = 0;
  if (scrollable > 0) {
    percent = (scrollTop / scrollable) * 100;
  }
  scrollProgress.style.width = percent + "%";

  // --- Add shadow to the navbar after 30px of scrolling ---
  if (scrollTop > 30) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // --- Show the back-to-top button after 500px of scrolling ---
  if (scrollTop > 500) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }

  // --- Keep the active nav link in sync ---
  updateActiveLink();
}

// Run handleScroll whenever the user scrolls
window.addEventListener("scroll", handleScroll);

// Run it once when the page first loads
handleScroll();


/* ==========================================================================
   9. BACK TO TOP BUTTON
   Smoothly scrolls to the top when clicked.
   ========================================================================== */
backToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
});


/* ==========================================================================
   10. CURRENT YEAR IN THE FOOTER
   Keeps the copyright year up to date automatically.
   ========================================================================== */
const currentYearEl = document.getElementById("currentYear");

if (currentYearEl) {
  currentYearEl.textContent = new Date().getFullYear();
}


/* ==========================================================================
   11. DARK / LIGHT THEME SWITCH
   The button in the navbar flips between dark and light.

   HOW IT WORKS:
   - A tiny script in index.html <head> sets data-theme="dark" or
     "light" on <html> BEFORE the page paints (so there is no flash).
   - Here we only handle the button click.
   - The choice is saved in localStorage so it remembers next visit.
   ========================================================================== */
const themeToggle = document.getElementById("themeToggle");

function getCurrentTheme() {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

/* Keep the button's accessibility state in sync with the theme */
function syncThemeButton() {
  if (!themeToggle) return;
  const isLight = getCurrentTheme() === "light";
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.setAttribute(
    "aria-label",
    isLight ? "Switch to dark theme" : "Switch to light theme"
  );
}

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    const next = getCurrentTheme() === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);

    // Remember the choice (wrapped in try/case in case storage is blocked)
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* storage unavailable - theme still changes for this visit */
    }

    syncThemeButton();
  });

  // Set the correct label/pressed state on first load
  syncThemeButton();
}

/* ==========================================================================
   12. OCEAN CURSOR RIPPLE
   --------------------------------------------------------------------------
   Two thin rings fade outward from the real pointer. The system cursor
   itself is never hidden or replaced — this is only an accompaniment.

   Guard rails:
     - only runs with a fine pointer (mouse / trackpad), never on touch
     - never runs when prefers-reduced-motion is set
     - the element is centred by negative margins in the CSS, so here we
       only ever write a plain translate3d() to `transform`
     - the transform is not rewritten while the pointer is idle, so an
       untouched cursor costs nothing
     - the loop pauses when the tab is hidden
   ========================================================================== */

const hasFinePointer = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;
const isTouchDevice =
  "ontouchstart" in window || navigator.maxTouchPoints > 0;

if (!prefersReducedMotion && !isTouchDevice && hasFinePointer) {
  const cursor = document.createElement("div");
  cursor.className = "cursor-container";
  cursor.setAttribute("aria-hidden", "true");
  document.body.appendChild(cursor);

  // Start off-screen so nothing pops in before the first mouse move
  let targetX = -100;
  let targetY = -100;
  let currentX = -100;
  let currentY = -100;
  let hovering = false;
  let started = false;
  let running = true;
  let rafId = 0;

  document.addEventListener(
    "mousemove",
    function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!started) {
        currentX = targetX;
        currentY = targetY;
        started = true;
        cursor.style.transform =
          "translate3d(" + currentX + "px, " + currentY + "px, 0) scale(1)";
      }
    },
    { passive: true }
  );

  function writeTransform() {
    // Small enough to feel attached to the pointer, not trailing it.
    cursor.style.transform =
      "translate3d(" +
      currentX.toFixed(2) +
      "px, " +
      currentY.toFixed(2) +
      "px, 0) scale(" +
      (hovering ? 1.12 : 1) +
      ")";
  }

  function animateCursor() {
    if (!running) return;

    const dx = targetX - currentX;
    const dy = targetY - currentY;

    // Only touch the DOM when the ripple is actually still moving
    if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
      currentX += dx * 0.28;
      currentY += dy * 0.28;
      writeTransform();
    }

    rafId = requestAnimationFrame(animateCursor);
  }
  rafId = requestAnimationFrame(animateCursor);

  // Stop burning frames while the tab is in the background
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(rafId);
    } else {
      running = true;
      rafId = requestAnimationFrame(animateCursor);
    }
  });

  // A subtle lift over anything clickable - feedback without a glow
  const interactiveSelector = [
    "a[href]",
    "button",
    ".social-icon",
    ".nav-link",
    ".btn",
    ".back-to-top",
    ".theme-toggle",
    ".project-card",
    ".chess-profile-card"
  ].join(",");

  document.addEventListener(
    "mouseover",
    function (e) {
      const hit = e.target.closest && e.target.closest(interactiveSelector);
      if (hit && !hovering) {
        hovering = true;
        cursor.classList.add("is-hovering");
        writeTransform();
      } else if (!hit && hovering) {
        hovering = false;
        cursor.classList.remove("is-hovering");
        writeTransform();
      }
    },
    { passive: true }
  );
}
