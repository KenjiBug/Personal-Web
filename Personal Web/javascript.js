const videos = document.querySelectorAll("video");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.play();   
    } else {
      entry.target.pause();  
    }
  });
}, { threshold: 0.5 }); 

videos.forEach(video => {
  observer.observe(video);
});

document.addEventListener("DOMContentLoaded", () => {
  const faders = document.querySelectorAll(".fade-in");

  const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
  };

  const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, appearOptions);

  faders.forEach(fader => {
    appearOnScroll.observe(fader);
  });
});

// scroll animation fade-in
document.addEventListener("scroll", () => {
  document.querySelectorAll(".fade-in").forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});

// =======================
// DARK MODE TOGGLE
// =======================
const toggleBtn = document.getElementById("darkToggle");

// check kung may saved preference
if (localStorage.getItem("dark-mode") === "enabled") {
  document.body.classList.add("dark-mode");
  toggleBtn.textContent = "☀️";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    toggleBtn.textContent = "☀️"; // sun icon pag naka-dark
    localStorage.setItem("dark-mode", "enabled");
  } else {
    toggleBtn.textContent = "🌙"; // moon icon pag naka-light
    localStorage.setItem("dark-mode", "disabled");
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const text = "JOHN KENNETH ALCANTARA BSIT2B"; // pwede mong palitan
  const roleEl = document.querySelector(".role");
  let index = 0;

  function typeEffect() {
    if (index <= text.length) {
      roleEl.innerHTML = `<span class="typing">${text.slice(0, index)}</span>`;
      index++;
      setTimeout(typeEffect, 150);
    }
  }

  typeEffect();
});


const particleCount = 20;
for (let i = 0; i < particleCount; i++) {
  const particle = document.createElement("div");
  particle.classList.add("particle");
  document.body.appendChild(particle);

  // random position + animation duration
  const size = Math.random() * 8 + 4; // 4px - 12px
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.left = `${Math.random() * 100}vw`;
  particle.style.animationDuration = `${5 + Math.random() * 15}s`;
  particle.style.animationDelay = `${Math.random() * 10}s`;
}



