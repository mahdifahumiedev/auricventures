//NAVBAR NORMAL

// const navbar = document.querySelector('.navbar');
// const scrollThreshold = 60; // pixels scrolled before the switch happens

// window.addEventListener('scroll', () => {
//   if (window.scrollY > scrollThreshold) {
//     navbar.classList.add('scrolled');
//   } else {
//     navbar.classList.remove('scrolled');
//   }
// });

// Navbar Pill
const navbar = document.querySelector('.navbar');
const scrollThreshold = 80;

window.addEventListener('scroll', () => {
  if (window.scrollY > scrollThreshold) {
    navbar.classList.add('visible');
  } else {
    navbar.classList.remove('visible');
  }
});



//NAVBAR MOBILE RESPONSIVE
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});



//NEW SERVICE SECTION 
// const track = document.getElementById("servicesTrack");

// document.getElementById("scrollLeft").onclick = () => {
//   track.scrollBy({ left: -350, behavior: "smooth" });
// };

// document.getElementById("scrollRight").onclick = () => {
//   track.scrollBy({ left: 350, behavior: "smooth" });
// };

const track = document.getElementById("servicesTrack");
const cards = track.querySelectorAll(".service-card");

const scrollLeftBtn = document.getElementById("scrollLeft");
const scrollRightBtn = document.getElementById("scrollRight");

// Detect how many cards are visible
function getCardsPerView() {
  if (window.innerWidth <= 600) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

// Calculate scroll distance dynamically
function getScrollAmount() {
  const card = cards[0];
  const gap = 24; // must match your CSS gap (1.5rem)
  return (card.offsetWidth + gap) * getCardsPerView();
}

// Scroll actions
scrollLeftBtn.onclick = () => {
  track.scrollBy({
    left: -getScrollAmount(),
    behavior: "smooth"
  });
};

scrollRightBtn.onclick = () => {
  track.scrollBy({
    left: getScrollAmount(),
    behavior: "smooth"
  });
};




// PROJECT MODAL
const projectCards = document.querySelectorAll('.project-card');
const modal = document.getElementById('projectModal');
const modalClose = document.querySelector('.project-modal-close');
const galleryPrevBtn = document.querySelector('.modal-gallery-btn.prev');
const galleryNextBtn = document.querySelector('.modal-gallery-btn.next');


projectCards.forEach(card => {
  card.addEventListener('click', () => {
    modal.querySelector('.modal-tag').textContent = card.dataset.tag;
    modal.querySelector('.modal-title').textContent = card.dataset.title;
    modal.querySelector('.modal-location').textContent = card.dataset.location;
    modal.querySelector('.modal-year').textContent = card.dataset.year;
    modal.querySelector('.modal-description').textContent = card.dataset.description;
    buildGallery(card.dataset.images.split(','));

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
  stopAutoScroll();
}

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

//gallery population
let galleryImages = [];
let currentSlide = 0;
let autoScrollTimer = null;

const galleryTrack = document.getElementById('modalGalleryTrack');
const dotsContainer = document.getElementById('modalDots');

function buildGallery(images) {
  galleryImages = images;
  currentSlide = 0;

  // build image track
  galleryTrack.innerHTML = '';
  images.forEach(src => {
    const img = document.createElement('img');
    img.src = src.trim();
    galleryTrack.appendChild(img);
  });

  // build dots
  dotsContainer.innerHTML = '';
  images.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  // startAutoScroll();
}

function goToSlide(index) {
  currentSlide = index;
  galleryTrack.style.transform = `translateX(-${index * 100}%)`;

  // update active dot
  document.querySelectorAll('.modal-gallery-dots span').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });

  restartAutoScroll(); // clicking a dot resets the auto-scroll timer
}

function startAutoScroll() {
  autoScrollTimer = setInterval(() => {
    const next = (currentSlide + 1) % galleryImages.length; // loops back to 0 after the last image
    goToSlide(next);
  }, 4000); // 4 seconds per slide
}

function restartAutoScroll() {
  clearInterval(autoScrollTimer);
  startAutoScroll();
}

function stopAutoScroll() {
  clearInterval(autoScrollTimer);
}
galleryPrevBtn.addEventListener('click', () => {
  const prevIndex = (currentSlide - 1 + galleryImages.length) % galleryImages.length;
  goToSlide(prevIndex);
});

galleryNextBtn.addEventListener('click', () => {
  const nextIndex = (currentSlide + 1) % galleryImages.length;
  goToSlide(nextIndex);
});



//SCROLL BUTTONS FOR TIMELINE
const processTrack = document.getElementById('processTrack');
const processPrev = document.querySelector('.process-scroll-btn.prev');
const processNext = document.querySelector('.process-scroll-btn.next');

function processCardWidth() {
  return processTrack.querySelector('.process-step').offsetWidth + 32;
}

processPrev.addEventListener('click', () => {
  processTrack.scrollBy({ left: -processCardWidth() * 2, behavior: 'smooth' });
});

processNext.addEventListener('click', () => {
  processTrack.scrollBy({ left: processCardWidth() * 2, behavior: 'smooth' });
});


//TESTIMONIALS
const slides = document.querySelectorAll('.testimonial-slide');
const testimonialDotsContainer = document.getElementById('testimonialDots');
const prevBtn = document.querySelector('.testimonial-btn.prev');
const nextBtn = document.querySelector('.testimonial-btn.next');
let currentTestimonial = 0;
let testimonialTimer = null;

// build dots dynamically based on how many slides exist
slides.forEach((_, i) => {
  const dot = document.createElement('span');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => {
    showTestimonial(i);
    restartAutoScroll();
  });
  testimonialDotsContainer.appendChild(dot);
});

function showTestimonial(index) {
  slides[currentTestimonial].classList.remove('active');
  document.querySelectorAll('.testimonial-dots span')[currentTestimonial].classList.remove('active');

  currentTestimonial = index;

  slides[currentTestimonial].classList.add('active');
  document.querySelectorAll('.testimonial-dots span')[currentTestimonial].classList.add('active');
}

function startAutoScrollTestimonials() {
  testimonialTimer = setInterval(() => {
    const next = (currentTestimonial + 1) % slides.length;
    showTestimonial(next);
  }, 5000); // 5 seconds per testimonial
}

function restartAutoScroll() {
  clearInterval(testimonialTimer);
  startAutoScrollTestimonials();
}

prevBtn.addEventListener('click', () => {
  const prevIndex = (currentTestimonial - 1 + slides.length) % slides.length;
  showTestimonial(prevIndex);
  restartAutoScroll();
});

nextBtn.addEventListener('click', () => {
  const nextIndex = (currentTestimonial + 1) % slides.length;
  showTestimonial(nextIndex);
  restartAutoScroll();
});

startAutoScrollTestimonials(); // kick off auto-scroll on page load



// ==========================================
// EMAILJS CONTACT FORM
// ==========================================

// EmailJS configuration
emailjs.init({
    publicKey: 'pBOWUEp2CW2eHKb7y'
});

// EmailJS IDs
const EMAIL_SERVICE_ID = 'service_nfnd4gi';
const CONTACT_TEMPLATE_ID = 'template_z1d4wni';
const AUTOREPLY_TEMPLATE_ID = 'template_3aubk5g';

// Form elements
const contactForm = document.getElementById('contactForm');
const confirmPopup = document.getElementById('confirmPopup');
const confirmPopupClose = document.getElementById('confirmPopupClose');

if (contactForm) {

    const submitBtn = contactForm.querySelector('.btn-form');

    contactForm.addEventListener('submit', async function (e) {

        e.preventDefault();

        // Prevent duplicate submissions
        if (submitBtn.disabled) return;

        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // Collect form data
        const formData = {
            name: contactForm.name.value.trim(),
            phone: contactForm.phone.value.trim(),
            email: contactForm.email.value.trim(),
            location: contactForm.location.value.trim(),
            message: contactForm.message.value.trim()
        };

        try {

            // 1. Send notification to Auric Ventures
            await emailjs.send(
                EMAIL_SERVICE_ID,
                CONTACT_TEMPLATE_ID,
                formData
            );

            // 2. Send confirmation email to customer
            await emailjs.send(
                EMAIL_SERVICE_ID,
                AUTOREPLY_TEMPLATE_ID,
                formData
            );

            // Both emails sent successfully
            contactForm.reset();

            if (confirmPopup) {
                confirmPopup.classList.add('open');
            }

        } catch (error) {

            console.error('EmailJS error:', error);

            alert(
                'We could not send your message. Please try again or contact us directly through WhatsApp.'
            );

        } finally {

            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';

        }

    });
}


// ==========================================
// CONFIRMATION POPUP
// ==========================================

if (confirmPopupClose && confirmPopup) {

    confirmPopupClose.addEventListener('click', () => {
        confirmPopup.classList.remove('open');
    });

}


// Pills wrapper logic on mobile
const servePills = document.getElementById("servePills");

function scrollServePills(direction) {
    const maxScroll = servePills.scrollWidth - servePills.clientWidth;

    const currentPosition = servePills.scrollLeft;
    const scrollAmount = 180;

    const targetPosition = Math.max(
        0,
        Math.min(currentPosition + (direction * scrollAmount), maxScroll)
    );

    servePills.scrollTo({
        left: targetPosition,
        behavior: "smooth"
    });
}

document.getElementById("serveLeft").addEventListener("click", () => {
    scrollServePills(-1);
});

document.getElementById("serveRight").addEventListener("click", () => {
    scrollServePills(1);
});