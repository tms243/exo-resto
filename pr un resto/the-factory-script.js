/* ------------------------------
   THE FACTORY BORDERROUGE
   JAVASCRIPT FUTURISTE
   MENU BURGER + LOADER + ANIMATIONS
-----------------------------------*/

// MENU BURGER (ouvre / ferme le menu mobile)
function toggleMenu() {
    const nav = document.getElementById("nav-links");
    nav.classList.toggle("open");
  }
  
  // LOADER FUTURISTE (disparition progressive)
  window.onload = () => {
    setTimeout(() => {
      const loader = document.getElementById("loader");
      if (!loader) return;
  
      loader.style.opacity = "0";
  
      setTimeout(() => {
        loader.style.display = "none";
      }, 500);
  
    }, 1200);
  };
  
  // ANIMATION D’APPARITION DES SECTIONS (fade-in)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  });
  
  document.querySelectorAll("section").forEach(section => {
    observer.observe(section);
  });
  
  /* -----------------------------------------
     PARTICULES LUMINEUSES FUTURISTES (NÉON)
  ------------------------------------------*/
  
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  
  canvas.style.position = "fixed";
  canvas.style.top = "0";
  canvas.style.left = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.zIndex = "-1";
  canvas.style.pointerEvents = "none";
  
  document.body.appendChild(canvas);
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const particles = [];
  
  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4
    });
  }
  
  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 46, 46, 0.8)";
      ctx.shadowColor = "rgba(255, 46, 46, 1)";
      ctx.shadowBlur = 15;
      ctx.fill();
  
      p.x += p.speedX;
      p.y += p.speedY;
  
      if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
      if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
    });
  
    requestAnimationFrame(animateParticles);
  }
  
  animateParticles();
  
  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });