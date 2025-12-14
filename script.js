
document.addEventListener("DOMContentLoaded", () => {

  /* ================= FILTER ================= */
  const buttons = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.domain-item');
  const description = document.getElementById('domainDescription');

  if (buttons.length) {
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        if (description) description.classList.add('d-none');

        items.forEach(item => {
          item.classList.toggle(
            'hide',
            filter !== 'all' && !item.classList.contains(filter)
          );
        });
      });
    });
  }

  /* ================= AOS ================= */
  if (typeof AOS !== "undefined") {
    AOS.init({ duration: 900, once: true });
  }

  /* ================= BLOG CAROUSEL ================= */
  const carousel = document.querySelector('#blogCarousel');
  const progress = document.querySelector('.progress-bar-carousel');

  if (carousel && progress) {
    carousel.addEventListener('slide.bs.carousel', () => {
      progress.style.animation = 'none';
      progress.offsetHeight;
      progress.style.animation = null;
    });
  }

  /* ================= FAQ ================= */
  document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".faq-item").forEach(i => {
        i.classList.remove("active");
        i.querySelector(".icon").textContent = "+";
      });
      const parent = btn.parentElement;
      parent.classList.add("active");
      btn.querySelector(".icon").textContent = "−";
    });
  });

  /* ================= TESTIMONIAL ================= */
  const cards = document.querySelectorAll(".testimonial-card");
  let index = 0;

  function showTestimonial(i) {
    cards.forEach(card => card.classList.remove("active"));
    cards[i]?.classList.add("active");
  }

  const next = document.getElementById("next");
  const prev = document.getElementById("prev");

  if (next && prev && cards.length) {
    next.onclick = () => {
      index = (index + 1) % cards.length;
      showTestimonial(index);
    };

    prev.onclick = () => {
      index = (index - 1 + cards.length) % cards.length;
      showTestimonial(index);
    };
  }

  /* ================= BACK TO TOP ================= */
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("show", window.scrollY > 300);
    });

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

});


// APPARITION DES ICONS AU SCROLL
  const cards = document.querySelectorAll('.team-card');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.5 });

  cards.forEach(card => observer.observe(card));

  // MODAL
  function openProfile(name, role, desc) {
    document.getElementById('modalName').innerText = name;
    document.getElementById('modalRole').innerText = role;
    document.getElementById('modalDesc').innerText = desc;
    document.getElementById('teamModal').style.display = 'flex';
  }
function closeProfile() {
  document.getElementById('teamModal').style.display = 'none';
}