const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll(".nav-links a").forEach((link) => {
  if (link.href === location.href) {
    link.classList.add("active");
  }
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const greetingHour = new Date().getHours();
let timeGreeting = "Good evening";
if (greetingHour >= 5 && greetingHour < 12) {
  timeGreeting = "Good morning";
} else if (greetingHour >= 12 && greetingHour < 18) {
  timeGreeting = "Good afternoon";
}

document.querySelectorAll("[data-time-greeting]").forEach((element) => {
  element.textContent = timeGreeting;
});

const greetingIntroScreen = document.querySelector("[data-intro-screen]");
if (greetingIntroScreen) {
  greetingIntroScreen.setAttribute(
    "aria-label",
    `${timeGreeting}. Activate to continue to the portfolio.`
  );
}

document.querySelectorAll("[data-email]").forEach((element) => {
  element.textContent = profile.email;
});

document.querySelectorAll("[data-location]").forEach((element) => {
  element.textContent = profile.location;
});

document.querySelectorAll("[data-social]").forEach((element) => {
  const key = element.dataset.social;
  const url = profile.social[key];

  if (url) {
    element.href = url;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
  } else {
    element.textContent += " — link not added yet";
    element.removeAttribute("href");
    element.classList.add("muted");
  }
});

const profileSearch = document.querySelector("[data-profile-search]");
const searchResults = document.querySelector("[data-search-results]");

if (profileSearch && searchResults) {
  const searchInput = profileSearch.querySelector('input[type="search"]');
  const searchPages = [
    {
      title: "Home",
      url: "index.html#portfolio",
      description: "Profile introduction and Salesforce background.",
      terms:
        "home welcome profile greeting Imran Ahmad Salesforce Developer Apex SOQL Lightning Web Components LWC Automation Maincrafts Technology internship BCA Integral University",
    },
    {
      title: "About Me",
      url: "about.html",
      description: "Background, interests, and career focus.",
      terms:
        "about background interests professional direction Salesforce Developer business requirements problem solving debugging career",
    },
    {
      title: "Skills & Tools",
      url: "skills.html",
      description: "Salesforce, web development, tools, and languages.",
      terms:
        "skills Salesforce Development Administration Apex SOQL Lightning Web Components LWC Automation HTML CSS JavaScript VS Code Salesforce CLI Postman Hindi English Urdu",
    },
    {
      title: "Experience",
      url: "experience.html",
      description: "Salesforce Developer internship and work experience.",
      terms:
        "experience internship Maincrafts Technology February May 2026 Salesforce Developer Administration Apex SOQL LWC frontend backend testing debugging",
    },
    {
      title: "Projects",
      url: "projects.html",
      description: "Project portfolio and work in progress.",
      terms: "projects Salesforce web development demos screenshots",
    },
    {
      title: "Education & Learning",
      url: "education.html",
      description: "BCA, school education, and Salesforce Trailhead.",
      terms:
        "education BCA Bachelor Computer Applications Integral University Lucknow Intermediate High School UP Board 2020 2021 2022 2023 2026 Salesforce Trailhead badges",
    },
    {
      title: "Social Profiles",
      url: "social.html",
      description: "LinkedIn, Trailhead, Instagram, and Facebook.",
      terms:
        "social profiles LinkedIn Trailhead Instagram Facebook professional coding personal",
    },
    {
      title: "Contact",
      url: "contact.html",
      description: "Contact details and professional enquiries.",
      terms:
        "contact email location LinkedIn Salesforce opportunities collaboration message phone number",
    },
    {
      title: "Game Arcade",
      url: "games.html",
      description: "Dedicated pages for math, Salesforce quizzes, general knowledge, word search and aptitude reasoning.",
      terms:
        "games arcade calculator math puzzle Salesforce Apex SOQL before after trigger general knowledge word search aptitude logical reasoning skills",
    },
  ];

  const renderSearchResults = (query) => {
    while (searchResults.firstChild) {
      searchResults.removeChild(searchResults.firstChild);
    }

    const ignoredWords = new Set([
      "about",
      "can",
      "find",
      "for",
      "how",
      "i",
      "in",
      "me",
      "my",
      "the",
      "to",
      "where",
    ]);
    const terms = query
      .toLowerCase()
      .split(/\s+/)
      .filter((term) => term && !ignoredWords.has(term));

    if (!terms.length) {
      searchResults.hidden = true;
      return;
    }

    const matchingPages = searchPages.filter((page) => {
      const searchableText = `${page.title} ${page.description} ${page.terms}`.toLowerCase();
      return terms.every((term) => searchableText.includes(term));
    });
    const pagesToShow = matchingPages.length
      ? matchingPages
      : searchPages.filter((page) => {
          const searchableText = `${page.title} ${page.description} ${page.terms}`.toLowerCase();
          return terms.some((term) => searchableText.includes(term));
        });

    if (!pagesToShow.length) {
      const emptyMessage = document.createElement("p");
      emptyMessage.className = "profile-search-empty";
      emptyMessage.textContent =
        "No matches found. Try searching for skills, education, internship, or contact.";
      searchResults.appendChild(emptyMessage);
    } else {
      pagesToShow.slice(0, 5).forEach((page) => {
        const result = document.createElement("a");
        const title = document.createElement("strong");
        const description = document.createElement("span");

        result.className = "profile-search-result";
        result.href = page.url;
        title.textContent = page.title;
        description.textContent = page.description;
        result.appendChild(title);
        result.appendChild(description);
        searchResults.appendChild(result);
      });
    }

    searchResults.hidden = false;
  };

  profileSearch.addEventListener("submit", (event) => {
    event.preventDefault();
    renderSearchResults(searchInput.value.trim());
  });

  searchInput.addEventListener("input", () => {
    renderSearchResults(searchInput.value.trim());
  });
}


// ===============================
// 4 COLOR THEME SWITCHER   14/12/2026
// ===============================

const themeOptions = [
  { name: "Blue", value: "blue" },
  { name: "Green", value: "green" },
  { name: "Purple", value: "purple" },
  { name: "Orange", value: "orange" },
  { name: "Night mode", value: "night" },
  { name: "Day mode", value: "day" },
  { name: "Casual", value: "casual" },
  { name: "Professional", value: "professional" }
];

// Keep the site preferences together at the top of every page.
const siteControls = document.createElement("div");
siteControls.className = "site-controls";
siteControls.setAttribute("role", "group");
siteControls.setAttribute("aria-label", "Website preferences");

const themePicker = document.createElement("select");
themePicker.className = "theme-picker";
themePicker.setAttribute("aria-label", "Choose website theme");

themeOptions.forEach((theme) => {
  const option = document.createElement("option");
  option.value = theme.value;
  option.textContent = theme.name;
  themePicker.appendChild(option);
});

// Get saved theme
let savedTheme = "blue";

try {
  savedTheme = localStorage.getItem("portfolio-theme") || "blue";
} catch (error) {
  savedTheme = "blue";
}

// Apply theme
function applyTheme(theme) {
  const validTheme = themeOptions.some(
    (option) => option.value === theme
  );

  const selectedTheme = validTheme ? theme : "blue";

  document.documentElement.dataset.theme = selectedTheme;
  themePicker.value = selectedTheme;

  try {
    localStorage.setItem("portfolio-theme", selectedTheme);
  } catch (error) {
    // Theme still works for the current page.
  }
}

// Change theme when user selects an option
themePicker.addEventListener("change", () => {
  applyTheme(themePicker.value);
});

siteControls.appendChild(themePicker);
document.body.insertBefore(siteControls, document.body.firstChild);

// Load saved theme
applyTheme(savedTheme);
