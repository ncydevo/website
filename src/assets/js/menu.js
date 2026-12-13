// Mobile menu and dropdown submenus.
// Without it the menu still works: on phones it shows as a plain list, and on
// desktop the dropdowns open on hover or when a link inside gets focus.
//
// Buttons carry aria-expanded="true|false"; the CSS shows and hides menus
// based on that attribute, so this script only flips it.
(() => {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const navToggle = header.querySelector(".nav-toggle");
  const subToggles = [...header.querySelectorAll(".submenu-toggle")];

  const isOpen = (button) => button.getAttribute("aria-expanded") === "true";
  const setOpen = (button, open) => button.setAttribute("aria-expanded", String(open));
  const closeSubmenus = (except) =>
    subToggles.forEach((button) => button !== except && setOpen(button, false));
  const closeAll = () => {
    closeSubmenus();
    setOpen(navToggle, false);
  };

  // The phone "Menu" button.
  navToggle.addEventListener("click", () => {
    const open = !isOpen(navToggle);
    setOpen(navToggle, open);
    if (!open) closeSubmenus();
  });

  // The arrow buttons next to About Us, Our Programs and Get Involved.
  // Only one submenu is open at a time.
  subToggles.forEach((button) => {
    button.addEventListener("click", () => {
      const open = !isOpen(button);
      closeSubmenus(button);
      setOpen(button, open);
    });

    // Tabbing out of a dropdown closes it.
    button.parentElement.addEventListener("focusout", (event) => {
      if (!button.parentElement.contains(event.relatedTarget)) setOpen(button, false);
    });
  });

  // Escape closes the open submenu (or the phone menu) and puts focus back
  // on the button that opened it.
  header.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openSub = subToggles.find(isOpen);
    if (openSub) {
      setOpen(openSub, false);
      openSub.focus();
    } else if (isOpen(navToggle)) {
      setOpen(navToggle, false);
      navToggle.focus();
    }
  });

  // Wide screens: past 150px of scrolling the header becomes a white bar
  // fixed at the top (CSS does the rest), as on the old site.
  const stick = () => header.classList.toggle("is-stuck", window.scrollY > 150);
  window.addEventListener("scroll", stick, { passive: true });
  stick();

  // Clicking or tabbing anywhere outside the header closes everything.
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) closeAll();
  });
  header.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) closeAll();
  });
})();
