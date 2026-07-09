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

  function initChart() {
    const canvas = document.getElementById("grafikPenjualan");
    if (!canvas) return;
    if (canvas._chartInstance) return;
    const ctx = canvas.getContext("2d");
    canvas._chartInstance = new Chart(ctx, {
      type: "line",
      data: {
        labels: ["01/05", "02/05", "03/05", "04/05", "05/05", "06/05"],
        datasets: [
          {
            label: "2026",
            data: [80000, 450000, 650000, 1050000, 980000, 1700000],
            borderColor: "#7b9ecc",
            backgroundColor: "rgba(123,158,204,0.08)",
            pointBackgroundColor: "#ffffff",
            pointBorderColor: "#7b9ecc",
            pointRadius: 5,
            pointHoverRadius: 7,
            tension: 0.3,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              font: { family: "Krub-Medium, Helvetica", size: 11 },
              color: "#555",
              usePointStyle: true,
              pointStyle: "circle",
            },
          },
        },
      },
    });
  }

  const mq = window.matchMedia("(min-width: 1024px)");
  if (mq.matches) initChart();
  mq.addEventListener("change", (e) => {
    if (e.matches) initChart();
  });
});
