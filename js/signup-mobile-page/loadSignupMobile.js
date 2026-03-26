// loadComponents.js
async function loadComponent(id, path) {
  const res = await fetch(path);
  const html = await res.text();
  document.getElementById(id).innerHTML = html;
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadComponent("navbar", "../../components/navbar.html");
  initNavbar();
  
  await loadComponent("main-section", ".././components/signup-mobile-components/main.html");
  
  await loadComponent("footer", "../../components/Footer.html");
});