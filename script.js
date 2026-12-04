// ==========================================================================
// ThinkFirst AI - script.js
// ==========================================================================

document.addEventListener("DOMContentLoaded", function () {
  drawCreativeBrain();
});

// 1. Filter Traffic Light Table Rows (All, Green, Yellow, Red)
function filterTraffic(level) {
  let rows = document.querySelectorAll(".traffic-row");
  let buttons = ["all", "green", "yellow", "red"];

  for (let i = 0; i < buttons.length; i++) {
    let btn = document.getElementById("btn-" + buttons[i]);
    if (btn) {
      if (buttons[i] === level) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    }
  }

  for (let i = 0; i < rows.length; i++) {
    let rowLevel = rows[i].getAttribute("data-level");
    if (level === "all" || rowLevel === level) {
      rows[i].classList.remove("hidden-row");
    } else {
      rows[i].classList.add("hidden-row");
    }
  }
}

// 2. Mouse-Reactive Glowing Neural Brain Canvas on Home Page
function drawCreativeBrain() {
  let canvas = document.getElementById("neural-brain-canvas");
  if (!canvas) return;

  let ctx = canvas.getContext("2d");
  canvas.width = 450;
  canvas.height = 350;

  // Coordinates of glowing neurons arranged in a brain silhouette
  let dots = [
    { x: 165, y: 115 }, { x: 205, y: 95 },  { x: 250, y: 98 },
    { x: 290, y: 120 }, { x: 150, y: 155 }, { x: 192, y: 145 },
    { x: 235, y: 140 }, { x: 280, y: 158 }, { x: 175, y: 195 },
    { x: 222, y: 188 }, { x: 268, y: 195 }, { x: 215, y: 225 },
    { x: 245, y: 220 }
  ];

  let step = 0;
  let mouseX = 0;
  let mouseY = 0;

  // Gentle parallax tilt when moving mouse over the brain canvas
  canvas.addEventListener("mousemove", function (event) {
    let rect = canvas.getBoundingClientRect();
    mouseX = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
    mouseY = ((event.clientY - rect.top) / rect.height - 0.5) * 18;
  });

  canvas.addEventListener("mouseleave", function () {
    mouseX = 0;
    mouseY = 0;
  });

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    step = step + 0.04;

    // Glowing holographic pedestal rings
    ctx.strokeStyle = "rgba(56, 189, 248, 0.75)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(225, 290, 125 + Math.sin(step) * 4, 20, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(232, 121, 249, 0.7)";
    ctx.beginPath();
    ctx.ellipse(225, 290, 78, 12, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Calculate animated positions for each neuron
    let currentDots = [];
    for (let i = 0; i < dots.length; i++) {
      currentDots.push({
        x: dots[i].x + Math.cos(step + i) * 3 + mouseX,
        y: dots[i].y + Math.sin(step + i) * 5 + mouseY
      });
    }

    // Draw glowing synaptic lines
    ctx.strokeStyle = "rgba(139, 92, 246, 0.45)";
    ctx.lineWidth = 1.4;
    for (let i = 0; i < currentDots.length; i++) {
      for (let j = i + 1; j < currentDots.length; j++) {
        ctx.beginPath();
        ctx.moveTo(currentDots[i].x, currentDots[i].y);
        ctx.lineTo(currentDots[j].x, currentDots[j].y);
        ctx.stroke();
      }
    }

    // Draw pulsing cyan & magenta nodes
    for (let i = 0; i < currentDots.length; i++) {
      ctx.beginPath();
      ctx.arc(currentDots[i].x, currentDots[i].y, 5, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? "#38bdf8" : "#e879f9";
      ctx.fill();
    }

    requestAnimationFrame(animate);
  }

  animate();
}

