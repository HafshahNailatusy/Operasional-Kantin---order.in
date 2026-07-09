document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const sidebarMenu = document.getElementById("sidebarMenu");
  const sidebarOverlay = document.getElementById("sidebarOverlay");

  function toggleMenu() {
    menuToggle.classList.toggle("active");
    sidebarMenu.classList.toggle("open");
    sidebarOverlay.classList.toggle("active");
  }

  menuToggle.addEventListener("click", toggleMenu);
  sidebarOverlay.addEventListener("click", toggleMenu);
});
