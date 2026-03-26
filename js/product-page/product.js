function initProductSlider() {
  const thumbStrip = document.getElementById("thumbStrip");
  const thumbs = document.querySelectorAll(".thumb");
  const mainImage = document.getElementById("mainImage");

  const prevBtn = document.getElementById("thumbPrev");
  const nextBtn = document.getElementById("thumbNext");

  if (!thumbStrip || !thumbs.length) return; // safety

  let currentIndex = 0;

  function updateMainImage(index) {
    const src = thumbs[index].getAttribute("data-src");

    mainImage.style.opacity = 0;

    setTimeout(() => {
      mainImage.src = src;
      mainImage.style.opacity = 1;
    }, 150);

    thumbs.forEach((t) => t.classList.remove("active"));
    thumbs[index].classList.add("active");
  }

  nextBtn.addEventListener("click", () => {
    if (currentIndex < thumbs.length - 1) {
      currentIndex++;
      updateMainImage(currentIndex);

      thumbStrip.scrollBy({ left: 120, behavior: "smooth" });
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateMainImage(currentIndex);

      thumbStrip.scrollBy({ left: -120, behavior: "smooth" });
    }
  });

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => {
      currentIndex = index;
      updateMainImage(index);
    });
  });
}

function toggleAccordion(button) {
  const body = button.nextElementSibling;
  const icon = button.querySelector(".chevron");

  // close all first (optional - single open)
  document.querySelectorAll(".accordion-body").forEach((item) => {
    if (item !== body) {
      item.style.maxHeight = null;
      item.previousElementSibling
        .querySelector(".chevron")
        .classList.remove("rotate-180");
    }
  });

  // toggle current
  if (body.style.maxHeight) {
    body.style.maxHeight = null;
    icon.classList.remove("rotate-180");
  } else {
    body.style.maxHeight = body.scrollHeight + "px";
    icon.classList.add("rotate-180");
  }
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

//slide reviews and ratings
function initReviews() {
  const reviewStrip = document.getElementById("reviewStrip");
  const prevBtn = document.getElementById("reviewPrev");
  const nextBtn = document.getElementById("reviewNext");

  if (!reviewStrip || !prevBtn || !nextBtn) return;

  prevBtn.addEventListener("click", () => {
    reviewStrip.scrollBy({ left: -320, behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    reviewStrip.scrollBy({ left: 320, behavior: "smooth" });
  });
}