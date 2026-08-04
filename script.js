/* ==========================================================================
   GRUPO BCAD - JAVASCRIPT & INTERACTION ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------
     1. HEADER SCROLL & STICKY NAVIGATION
     -------------------------------------------------- */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* --------------------------------------------------
     2. MOBILE MENU TOGGLE
     -------------------------------------------------- */
  const hamburger = document.getElementById('hamburger-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = hamburger.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });

    // Close mobile menu on clicking nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = hamburger.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  /* --------------------------------------------------
     3. ANIMATED IMPACT COUNTERS
     -------------------------------------------------- */
  const counterNumbers = document.querySelectorAll('.counter-number');
  let animated = false;

  function runCounters() {
    counterNumbers.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const suffix = counter.innerText.replace(/[0-9]/g, '');
      let count = 0;
      const speed = target > 1000 ? 50 : 25;
      const step = Math.ceil(target / speed);

      const updateCount = () => {
        count += step;
        if (count < target) {
          counter.innerText = (target >= 1000 ? (count/1000).toFixed(0) + 'k' : count) + suffix;
          setTimeout(updateCount, 30);
        } else {
          counter.innerText = (target >= 1000 ? (target/1000).toFixed(0) + 'k' : target) + suffix;
        }
      };
      updateCount();
    });
  }

  // Trigger counters on scroll into view
  const impactSection = document.querySelector('.impact-bar');
  if (impactSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          runCounters();
          animated = true;
        }
      });
    }, { threshold: 0.4 });
    observer.observe(impactSection);
  }

  /* --------------------------------------------------
     4. CULTURAL SHOWCASE FILTER TABS
     -------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.tab-btn');
  const showCards = document.querySelectorAll('.show-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      showCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'todos' || category === filter) {
          card.style.display = 'block';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* --------------------------------------------------
     5. PIX COPY TO CLIPBOARD & TOAST NOTIFICATION
     -------------------------------------------------- */
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');

  function showToast(message) {
    if (toast && toastText) {
      toastText.innerText = message;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 3500);
    }
  }

  function copyPixKey(keyVal) {
    navigator.clipboard.writeText(keyVal).then(() => {
      showToast('Chave PIX copiada com sucesso!');
    }).catch(() => {
      showToast('Chave PIX: ' + keyVal);
    });
  }

  // Trigger buttons for PIX
  const pixCopyBtn = document.getElementById('pix-copy-btn');
  const pixCopyTrigger = document.getElementById('pix-copy-trigger');
  const modalPixCopyBtn = document.getElementById('modal-pix-copy-btn');

  const pixValue = '01.994.000/0001-85';

  if (pixCopyBtn) pixCopyBtn.addEventListener('click', () => copyPixKey(pixValue));
  if (pixCopyTrigger) pixCopyTrigger.addEventListener('click', () => copyPixKey(pixValue));
  if (modalPixCopyBtn) modalPixCopyBtn.addEventListener('click', () => copyPixKey(pixValue));

  /* --------------------------------------------------
     6. DONATION MODAL LOGIC
     -------------------------------------------------- */
  const donateModal = document.getElementById('donate-modal');
  const openDonateBtns = [
    document.getElementById('open-donate-modal'),
    document.getElementById('hero-donate-btn')
  ];
  const closeDonateBtn = document.getElementById('close-donate-modal');

  openDonateBtns.forEach(btn => {
    if (btn && donateModal) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        donateModal.classList.add('active');
      });
    }
  });

  if (closeDonateBtn && donateModal) {
    closeDonateBtn.addEventListener('click', () => {
      donateModal.classList.remove('active');
    });

    donateModal.addEventListener('click', (e) => {
      if (e.target === donateModal) {
        donateModal.classList.remove('active');
      }
    });
  }

  /* --------------------------------------------------
     7. CONTACT FORM SUBMISSION
     -------------------------------------------------- */
  const contactForm = document.getElementById('contact-form-el');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Obrigado! Sua mensagem foi enviada com sucesso ao Grupo BCAD.');
      contactForm.reset();
    });
  }

  /* --------------------------------------------------
     8. DOWNLOAD SIMULATION FOR TRANSPARENCY
     -------------------------------------------------- */
  document.querySelectorAll('.download-report').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Iniciando visualização do documento oficial...');
    });
  });

});
