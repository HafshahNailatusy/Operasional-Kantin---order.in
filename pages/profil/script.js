document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebarMenu");
  const sidebarOverlay = document.getElementById("sidebarOverlay");

  function toggleSidebar() {
    menuToggle.classList.toggle("active");
    sidebar.classList.toggle("active");
    sidebarOverlay.classList.toggle("active");
  }

  menuToggle.addEventListener("click", toggleSidebar);
  sidebarOverlay.addEventListener("click", toggleSidebar);

  const inputFoto = document.getElementById("inputFoto");
  const fotoPreview = document.getElementById("fotoPreview");

  if (inputFoto && fotoPreview) {
    inputFoto.addEventListener("change", function () {
      const file = this.files[0]; 

      if (file) {
        const reader = new FileReader();

        reader.onload = function (e) {
          fotoPreview.src = e.target.result;
        };

        reader.readAsDataURL(file);
      }
    });
  }
});
