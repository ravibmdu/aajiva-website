// loadComponents.js
async function loadComponent(id, path) {
  const res = await fetch(path);
  const html = await res.text();
  document.getElementById(id).innerHTML = html;
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadComponent("navbar", "../components/navbar.html");
  initNavbar();

  await loadComponent("product-hero", "../components/product-components/product-hero.html");
  initProductSlider();

  await loadComponent("section", "../components/product-components/section.html");

  await loadComponent("reviews", "../components/product-components/Reviews.html");
  initReviews();

  await loadComponent("best-seller", "../components/product-components/BestSeller.html");

  await loadComponent("trending-products", "../components/product-components/TrendingProducts.html");

  await loadComponent("footer", "../components/Footer.html");
});