const introScreen = document.querySelector("[data-intro-screen]");

if (introScreen) {
  const welcomeContent = document.querySelectorAll(".welcome-main, .footer");

  if (introScreen.hidden) {
    welcomeContent.forEach((element) => {
      if ("inert" in element) {
        element.inert = false;
      }
      element.removeAttribute("aria-hidden");
    });
  } else {
  const supportsInert = "inert" in document.createElement("div");
  const savedTabIndexes = [];
  const introSeenKey = "imran-portfolio-intro-seen";
  let introTimeout;

  let introSeen = false;
  try {
    introSeen = window.sessionStorage.getItem(introSeenKey) === "true";
  } catch {
    introSeen = false;
  }

  welcomeContent.forEach((element) => {
    if (supportsInert) {
      element.inert = true;
    } else {
      element
        .querySelectorAll("a, button, input, textarea, select, [tabindex]")
        .forEach((focusable) => {
          savedTabIndexes.push({
            element: focusable,
            tabIndex: focusable.getAttribute("tabindex"),
          });
          focusable.setAttribute("tabindex", "-1");
        });
    }

    element.setAttribute("aria-hidden", "true");
  });

  const finishIntro = () => {
    if (introScreen.hidden) {
      return;
    }

    introScreen.hidden = true;
    document.documentElement.classList.remove("intro-pending");
    welcomeContent.forEach((element) => {
      if (supportsInert) {
        element.inert = false;
      }

      element.removeAttribute("aria-hidden");
    });
    savedTabIndexes.forEach((saved) => {
      if (saved.tabIndex === null) {
        saved.element.removeAttribute("tabindex");
      } else {
        saved.element.setAttribute("tabindex", saved.tabIndex);
      }
    });
    window.clearTimeout(introTimeout);
  };

  introScreen.addEventListener("click", finishIntro);

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (
    prefersReducedMotion ||
    introSeen ||
    window.location.hash === "#portfolio"
  ) {
    finishIntro();
  } else {
    try {
      window.sessionStorage.setItem(introSeenKey, "true");
    } catch {
      // The intro still works if sessionStorage is unavailable.
    }
    introTimeout = window.setTimeout(finishIntro, 3000);
  }
  }
}
