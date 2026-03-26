function openFilter() {
  document.getElementById("filterOverlay").classList.add("open");
  document.getElementById("filterDrawer").classList.add("open");
  document.body.style.overflow = "hidden";

  // Clone sidebar content into drawer on first open
  const drawer = document.getElementById("mobileFilterContent");
  if (!drawer.hasChildNodes()) {
    const sidebar = document.querySelector("aside");
    drawer.innerHTML = sidebar.innerHTML;
  }
}
function closeFilter() {
  document.getElementById("filterOverlay").classList.remove("open");
  document.getElementById("filterDrawer").classList.remove("open");
  document.body.style.overflow = "";
}

function initCategoryFilters() {
  // ── Sab sections by default open ──
  document.querySelectorAll(".filter-section-body").forEach((body) => {
    body.classList.add("open");
  });
  document.querySelectorAll(".filter-section-header").forEach((header) => {
    header.classList.add("open");
  });
}

function toggleFilterSection(header) {
  const body = header.nextElementSibling;
  const isOpen = body.classList.contains("open");
  body.classList.toggle("open", !isOpen);
  header.classList.toggle("open", !isOpen);
}

function toggleSilver(header) {
  const body = document.getElementById("silverBody");
  const isOpen = body.classList.contains("open");
  body.classList.toggle("open", !isOpen);
  const chevron = header.querySelector(".filter-chevron");
  if (chevron)
    chevron.style.transform = !isOpen ? "rotate(180deg)" : "rotate(0deg)";
}

function openFilter() {
  document.getElementById("filterOverlay").classList.add("open");
  document.getElementById("filterDrawer").classList.add("open");
  document.body.style.overflow = "hidden";
  const drawer = document.getElementById("mobileFilterContent");
  if (!drawer.hasChildNodes()) {
    const sidebar = document.querySelector("aside");
    drawer.innerHTML = sidebar.innerHTML;
  }
}

function closeFilter() {
  document.getElementById("filterOverlay").classList.remove("open");
  document.getElementById("filterDrawer").classList.remove("open");
  document.body.style.overflow = "";
}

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


function closeMobileNav() {
  document.getElementById("mobileNav").classList.add("translate-x-full");
  document.getElementById("navOverlay").classList.add("hidden");
  document.body.style.overflow = "";
}
