// Application data
const appData = {
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Modern e-commerce solution with React and Node.js",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400",
      details: "A full-stack e-commerce platform featuring user authentication, product catalog, shopping cart, and secure payment processing."
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative task management tool with real-time updates",
      technologies: ["Vue.js", "Express", "Socket.io", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400",
      details: "Real-time collaborative task management application with drag-and-drop functionality, team collaboration, and progress tracking."
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "Interactive weather dashboard with data visualization",
      technologies: ["HTML5", "CSS3", "JavaScript", "Chart.js"],
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400",
      details: "Weather dashboard featuring interactive charts, location-based forecasts, and beautiful data visualizations using modern web APIs."
    }
  ],
  skills: [
    { name: "HTML5", level: 90 },
    { name: "CSS3", level: 85 },
    { name: "JavaScript", level: 88 },
    { name: "React", level: 82 },
    { name: "Node.js", level: 78 },
    { name: "Python", level: 75 }
  ],
  personalInfo: {
    name: "Alex Developer",
    title: "Full Stack Web Developer",
    email: "alex@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    bio: "Passionate full-stack developer with 5+ years of experience creating modern web applications. I love turning ideas into reality through clean, efficient code."
  }
};

// DOM elements
const themeToggle = document.getElementById('themeToggle');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav__link');
const typingText = document.getElementById('typingText');
const skillsList = document.getElementById('skillsList');
const projectsGrid = document.getElementById('projectsGrid');
const contactForm = document.getElementById('contactForm');
const projectModal = document.getElementById('projectModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');

// Theme Management
class ThemeManager {
  constructor() {
    this.currentTheme = localStorage.getItem('theme') || 'light';
    this.init();
  }

  init() {
    this.applyTheme();
    themeToggle.addEventListener('click', () => this.toggleTheme());
  }

  applyTheme() {
    document.documentElement.setAttribute('data-color-scheme', this.currentTheme);
    const icon = themeToggle.querySelector('i');
    icon.className = this.currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', this.currentTheme);
    this.applyTheme();
  }
}

// Navigation Management
class NavigationManager {
  constructor() {
    this.init();
  }

  init() {
    // Mobile menu toggle
    navToggle.addEventListener('click', () => this.toggleMobileMenu());
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => this.handleNavClick(e));
    });

    // Active link highlighting on scroll
    window.addEventListener('scroll', () => this.updateActiveLink());
    
    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
      link.addEventListener('click', () => this.closeMobileMenu());
    });
  }

  toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
  }

  closeMobileMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
  }

  handleNavClick(e) {
    e.preventDefault();
    const targetId = e.target.getAttribute('href');
    
    // Special handling for home link - scroll to top
    if (targetId === '#home') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }
    
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      const headerHeight = document.querySelector('.header').offsetHeight;
      const targetPosition = targetSection.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  }

  updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    // Check if we're at the very top for home link
    if (window.scrollY < 100) {
      navLinks.forEach(l => l.classList.remove('active'));
      const homeLink = document.querySelector('.nav__link[href="#home"]');
      if (homeLink) homeLink.classList.add('active');
      return;
    }

    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav__link[href="#${id}"]`);

      if (scrollPos >= top && scrollPos <= bottom) {
        navLinks.forEach(l => l.classList.remove('active'));
        if (link) link.classList.add('active');
      }
    });
  }
}

// Typing Animation
class TypingAnimation {
  constructor(element, texts, speed = 100) {
    this.element = element;
    this.texts = texts;
    this.speed = speed;
    this.textIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    this.init();
  }

  init() {
    this.type();
  }

  type() {
    const currentText = this.texts[this.textIndex];
    
    if (this.isDeleting) {
      this.element.textContent = currentText.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.element.textContent = currentText.substring(0, this.charIndex + 1);
      this.charIndex++;
    }

    let typeSpeed = this.speed;

    if (this.isDeleting) {
      typeSpeed /= 2;
    }

    if (!this.isDeleting && this.charIndex === currentText.length) {
      typeSpeed = 2000;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.textIndex = (this.textIndex + 1) % this.texts.length;
      typeSpeed = 500;
    }

    setTimeout(() => this.type(), typeSpeed);
  }
}

// Skills Animation
class SkillsManager {
  constructor() {
    this.skillsAnimated = false;
    this.init();
  }

  init() {
    this.renderSkills();
    this.setupScrollTrigger();
  }

  renderSkills() {
    const skillsHTML = appData.skills.map(skill => `
      <div class="skill-item fade-in">
        <div class="skill-header">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-percentage">${skill.level}%</span>
        </div>
        <div class="skill-bar">
          <div class="skill-progress" data-level="${skill.level}"></div>
        </div>
      </div>
    `).join('');
    
    skillsList.innerHTML = skillsHTML;
  }

  setupScrollTrigger() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.skillsAnimated) {
          this.animateSkills();
          this.skillsAnimated = true;
        }
      });
    }, { threshold: 0.5 });

    observer.observe(skillsList);
  }

  animateSkills() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach((bar, index) => {
      setTimeout(() => {
        const level = bar.getAttribute('data-level');
        bar.style.width = level + '%';
      }, index * 200);
    });
  }
}

// Projects Management
class ProjectsManager {
  constructor() {
    this.init();
  }

  init() {
    this.renderProjects();
    this.setupModalEvents();
  }

  renderProjects() {
    const projectsHTML = appData.projects.map(project => `
      <div class="project-card fade-in" data-project-id="${project.id}">
        <img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy">
        <div class="project-content">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-description">${project.description}</p>
          <div class="project-technologies">
            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
    
    projectsGrid.innerHTML = projectsHTML;
  }

  setupModalEvents() {
    // Open modal on project card click
    projectsGrid.addEventListener('click', (e) => {
      const projectCard = e.target.closest('.project-card');
      if (projectCard) {
        const projectId = parseInt(projectCard.getAttribute('data-project-id'));
        this.openModal(projectId);
      }
    });

    // Close modal events
    modalClose.addEventListener('click', () => this.closeModal());
    modalOverlay.addEventListener('click', () => this.closeModal());
    
    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeModal();
    });
  }

  openModal(projectId) {
    const project = appData.projects.find(p => p.id === projectId);
    if (!project) return;

    const modalContent = `
      <img src="${project.image}" alt="${project.title}" class="modal__image">
      <h2 class="modal__title">${project.title}</h2>
      <p class="modal__description">${project.details}</p>
      <div class="modal__technologies">
        ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
      </div>
    `;

    modalBody.innerHTML = modalContent;
    projectModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    projectModal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// Form Validation
class FormValidator {
  constructor(form) {
    this.form = form;
    this.fields = {
      name: form.querySelector('#name'),
      email: form.querySelector('#email'),
      subject: form.querySelector('#subject'),
      message: form.querySelector('#message')
    };
    this.errors = {
      name: form.querySelector('#nameError'),
      email: form.querySelector('#emailError'),
      subject: form.querySelector('#subjectError'),
      message: form.querySelector('#messageError')
    };
    this.init();
  }

  init() {
    // Real-time validation
    Object.keys(this.fields).forEach(fieldName => {
      const field = this.fields[fieldName];
      field.addEventListener('blur', () => this.validateField(fieldName));
      field.addEventListener('input', () => this.clearError(fieldName));
    });

    // Form submission
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  validateField(fieldName) {
    const field = this.fields[fieldName];
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    switch (fieldName) {
      case 'name':
        if (!value) {
          errorMessage = 'Name is required';
          isValid = false;
        } else if (value.length < 2) {
          errorMessage = 'Name must be at least 2 characters';
          isValid = false;
        }
        break;

      case 'email':
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value) {
          errorMessage = 'Email is required';
          isValid = false;
        } else if (!emailPattern.test(value)) {
          errorMessage = 'Please enter a valid email';
          isValid = false;
        }
        break;

      case 'subject':
        if (!value) {
          errorMessage = 'Subject is required';
          isValid = false;
        } else if (value.length < 5) {
          errorMessage = 'Subject must be at least 5 characters';
          isValid = false;
        }
        break;

      case 'message':
        if (!value) {
          errorMessage = 'Message is required';
          isValid = false;
        } else if (value.length < 10) {
          errorMessage = 'Message must be at least 10 characters';
          isValid = false;
        }
        break;
    }

    this.displayError(fieldName, errorMessage);
    this.updateFieldStatus(fieldName, isValid);
    return isValid;
  }

  clearError(fieldName) {
    this.errors[fieldName].textContent = '';
    this.fields[fieldName].classList.remove('error', 'success');
  }

  displayError(fieldName, message) {
    this.errors[fieldName].textContent = message;
  }

  updateFieldStatus(fieldName, isValid) {
    const field = this.fields[fieldName];
    field.classList.remove('error', 'success');
    
    if (field.value.trim()) {
      field.classList.add(isValid ? 'success' : 'error');
    }
  }

  validateForm() {
    let isFormValid = true;
    
    Object.keys(this.fields).forEach(fieldName => {
      if (!this.validateField(fieldName)) {
        isFormValid = false;
      }
    });

    return isFormValid;
  }

  handleSubmit(e) {
    e.preventDefault();
    
    if (this.validateForm()) {
      // Simulate form submission
      const formData = new FormData(this.form);
      const data = Object.fromEntries(formData);
      
      // Show success message
      this.showSuccessMessage();
      
      // Reset form
      this.form.reset();
      Object.keys(this.fields).forEach(fieldName => {
        this.clearError(fieldName);
      });
    }
  }

  showSuccessMessage() {
    const button = this.form.querySelector('button[type="submit"]');
    const originalText = button.textContent;
    
    button.textContent = 'Message Sent!';
    button.disabled = true;
    button.style.background = 'var(--color-success)';
    
    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
      button.style.background = '';
    }, 3000);
  }
}

// Scroll Animations
class ScrollAnimations {
  constructor() {
    this.init();
  }

  init() {
    this.setupIntersectionObserver();
  }

  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    animatedElements.forEach(el => observer.observe(el));
  }
}

// Application Initialization
class App {
  constructor() {
    this.init();
  }

  init() {
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.initializeApp());
    } else {
      this.initializeApp();
    }
  }

  initializeApp() {
    // Initialize all components
    new ThemeManager();
    new NavigationManager();
    new SkillsManager();
    new ProjectsManager();
    new FormValidator(contactForm);
    new ScrollAnimations();

    // Initialize typing animation
    const typingTexts = [
      'Full Stack Developer',
      'Problem Solver',
      'Creative Thinker',
      'Code Enthusiast'
    ];
    new TypingAnimation(typingText, typingTexts, 150);

    // Add smooth scroll behavior for anchor links
    this.setupSmoothScrolling();
    
    // Add loading class removal
    this.removeLoadingStates();
  }

  setupSmoothScrolling() {
    // Handle all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        
        // Special handling for home link - scroll to top
        if (targetId === '#home') {
          e.preventDefault();
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
          return;
        }
        
        const targetSection = document.querySelector(targetId);
        
        if (targetSection && targetId !== '#') {
          e.preventDefault();
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = targetSection.offsetTop - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  removeLoadingStates() {
    // Remove any loading states after initialization
    setTimeout(() => {
      document.body.classList.add('loaded');
    }, 100);
  }
}

// Initialize the application
new App();