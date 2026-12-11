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
   Replace each "#" with your full web address, for example:

      github: "https://github.com/yourname"

   Leave it as "#" and the button stays an unlinked placeholder
   (it will NOT jump to the top of the page - see the guard below).
   ========================================================================== */
const SOCIAL_LINKS = {
  github:   "#",              // e.g. "https://github.com/yourname"
  linkedin: "#",              // e.g. "https://linkedin.com/in/yourname"
  youtube:  "#",              // e.g. "https://youtube.com/@yourname"
  channel1: "#",              // Your main chess channel
  channel2: "#",              // Your second channel / blog
};

/* Apply those addresses to the matching links in index.html.
   Links are matched using their data-social attribute. */
document.querySelectorAll("[data-social]").forEach(function (link) {
  const key = link.getAttribute("data-social");
  const url = SOCIAL_LINKS[key];

  if (url && url !== "#") {
    link.setAttribute("href", url);
    link.setAttribute("target", "_blank");              // Open in a new tab
    link.setAttribute("rel", "noopener noreferrer");    // Safer for external sites
  }
});

/* GUARD: any remaining placeholder link (href="#") would normally
   jump to the top of the page. This stops that from happening. */
document.querySelectorAll('a[href="#"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
  });
});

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
  navMenu.classList.toggle("open");    // Open or close the menu
  navToggle.classList.toggle("active"); // Also turn the icon into an X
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
