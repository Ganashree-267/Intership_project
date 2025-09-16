// ✅ Active nav highlighting based on current pathname
(function(){
  const links = document.querySelectorAll('.nav-link');
  const path = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    if(a.getAttribute('href') === path){
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
})();

// ✅ Parallax effect for hero background
window.addEventListener("scroll", function() {
  const hero = document.querySelector(".hero");
  if (hero) {
    let offset = window.pageYOffset;
    hero.style.backgroundPositionY = offset * 0.5 + "px";
  }
});

/* -------------------------------
   ✅ Extra Enhancements
--------------------------------*/

// ✅ Fade-in sections when scrolled into view
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in");
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll("section, .card, .project-card").forEach(el => {
  el.classList.add("fade-init");
  observer.observe(el);
});

// ✅ Back-to-top button
const backTop = document.createElement("button");
backTop.innerText = "↑";
backTop.className = "back-to-top";
document.body.appendChild(backTop);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backTop.classList.add("show");
  } else {
    backTop.classList.remove("show");
  }
});

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ✅ If a static back-to-top button exists in HTML
const backToTop = document.getElementById("backToTop");
if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTop.style.display = "block";
    } else {
      backToTop.style.display = "none";
    }
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
// Show button when scrolling
window.onscroll = function() {
  const btn = document.getElementById("backToTop");
  if (!btn) return; // safety check
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

// Smooth scroll to top
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("backToTop");
  if (btn) {
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) slide.classList.add("active");
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

// Auto-slide every 6 seconds
setInterval(nextSlide, 6000);
