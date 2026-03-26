// loadComponents.js
async function loadComponent(id, path) {
  const res = await fetch(path);
  const html = await res.text();
  document.getElementById(id).innerHTML = html;
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadComponent("navbar", "../../components/navbar.html");
  initNavbar();
  
  await loadComponent("hero-section", "../../components/gift-components/heroSection.html")

  await loadComponent("occasions-section", ".././components/gift-components/occasions.html");
  
  await loadComponent("footer", "../../components/Footer.html");
});