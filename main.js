
  // Navbar scroll effect
  window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
  
  // Smooth scrolling for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.remove('active');
        });
        this.classList.add('active');
      }
    });
  });
  
  // Animated counters
  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current) + '+';
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target + '+';
      }
    };
    updateCounter();
  }
  
  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.querySelector('.stat-number')) {
          entry.target.querySelectorAll('.stat-number').forEach(counter => {
            animateCounter(counter);
          });
        }
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.fade-in, .stats-section').forEach(el => observer.observe(el));
  
  // Active nav link on scroll
  window.addEventListener('scroll', () => {
    let current = '';
    document.querySelectorAll('section[id]').forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Handle Contact Form Submission (generic)
  const contactForm = document.querySelector('#contact form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for your message! This is a demo form. In the live version, your message will be sent to the SK office.');
      this.reset();
    });
  }

  // Handle Scholarship Form Submission
  const scholarshipForm = document.getElementById('scholarshipForm');
  if (scholarshipForm) {
    scholarshipForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Optional: Basic visual feedback (you can expand this)
      const level = document.getElementById('educationLevel').value;
      if (!level) {
        alert('Please select your education level.');
        return;
      }

      alert('Thank you for your scholarship application! The SK team will review your submission and contact you soon.');
      this.reset();
    });
  }
