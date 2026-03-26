function initNavbar() {
  // Hamburger
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobileNav");
  const overlay = document.getElementById("navOverlay");
  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => {
      mobileNav.classList.remove("translate-x-full");
      overlay?.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    });
  }

  // ✅ Profile dropdown toggle
  const profileBtn = document.getElementById("profileBtn");
  const profileDropdown = document.getElementById("profileDropdown");
  if (profileBtn && profileDropdown) {
    profileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      profileDropdown.classList.toggle("hidden");
    });

    // Close on outside click
    document.addEventListener("click", () => {
      profileDropdown.classList.add("hidden");
    });
  }
}
