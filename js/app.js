document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", !isExpanded);
      nav.classList.toggle("active");
    });
  }

  // Header scroll effect using IntersectionObserver
  const header = document.querySelector(".site-header");
  const observerOptions = {
    rootMargin: "-50px 0px 0px 0px"
  };

  const headerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        header.classList.remove("scrolled");
      } else {
        header.classList.add("scrolled");
      }
    });
  }, observerOptions);

  if (header) {
    headerObserver.observe(document.body);
  }

  // Form handling
  const form = document.getElementById("demoForm");
  const msg = document.getElementById("formMsg");

  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      // Basic validation
      if (!data.name || !data.email || !data.company || !data.phone) {
        showMessage("Please fill in all required fields", "error");
        return;
      }

      if (!isValidEmail(data.email)) {
        showMessage("Please enter a valid email address", "error");
        return;
      }

      if (!isValidPhone(data.phone)) {
        showMessage("Please enter a valid phone number", "error");
        return;
      }

      // For demo purposes, we'll use localStorage
      let leads = JSON.parse(localStorage.getItem("leads") || "[]");
      leads.push(data);
      localStorage.setItem("leads", JSON.stringify(leads));

      // Show success message
      showMessage("Thank you! We'll contact you soon to schedule your demo.", "success");

      // Reset form
      form.reset();
    });
  }

  // Helper function to show messages
  function showMessage(text, type) {
    if (!msg) return;

    msg.textContent = text;
    msg.className = `form-message ${type}`;

    if (type === "success") {
      msg.style.color = "var(--success)";
    } else {
      msg.style.color = "var(--error)";
    }

    // Auto hide message after 5 seconds
    setTimeout(() => {
      msg.textContent = "";
      msg.className = "form-message";
      msg.style.color = "";
    }, 5000);
  }

  // Email validation
  function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // Phone validation (basic)
  function isValidPhone(phone) {
    const re = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/;
    return re.test(phone.replace(/\s/g, ''));
  }

  // Case studies data
  const cases = [
    { 
      title: "TechCorp Implementation", 
      client: "TechCorp Inc.", 
      industry: "Technology", 
      description: "How we helped TechCorp streamline their operations with our SaaS platform.",
      link: "assets/demo.pdf",
      img: "assets/sample2.jpg"
    },
    { 
      title: "FinanceFlow Automation", 
      client: "FinanceFlow Ltd.", 
      industry: "Financial Services", 
      description: "Automating financial processes for FinanceFlow with our customized solution.",
      link: "assets/demo.pdf",
      img: "assets/sample3.jpg"
    },
    { 
      title: "HealthCare Solutions", 
      client: "MediHealth Group", 
      industry: "Healthcare", 
      description: "Transforming patient care management for MediHealth with our platform.",
      link: "assets/demo.pdf",
      img: "assets/sample4.jpg"
    }
  ];

  // Templates data
  const templates = [
    { 
      name: "Enterprise Dashboard", 
      description: "Comprehensive dashboard for enterprise-level analytics and reporting.",
      img: "assets/sample5.jpg"
    },
    { 
      name: "Sales Pipeline", 
      description: "Visualize and manage your sales pipeline with this intuitive template.",
      img: "assets/sample6.jpg"
    },
    { 
      name: "Project Management", 
      description: "Keep your projects on track with our project management template.",
      img: "assets/sample1.jpg"
    }
  ];
  
  // Render function for cards (DRY principle)
  function renderCards(containerId, data) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = data.map((item, index) => {
      const isCaseStudy = item.link;
      const linkText = isCaseStudy ? 'Download Case Study' : 'View Template';
      const linkIcon = isCaseStudy ? 'fas fa-download' : 'fas fa-arrow-right';
      const linkHref = isCaseStudy ? `${item.link}" download` : '#';

      return `
        <div class="card animate-fade-in delay-${index}">
          <img src="${item.img}" alt="${item.title || item.name}">
          <div class="card-content">
            <h3>${item.title || item.name}</h3>
            ${isCaseStudy ? `<p><strong>Client:</strong> ${item.client}</p><p><strong>Industry:</strong> ${item.industry}</p>` : ''}
            <p>${item.description}</p>
            <a href="${linkHref}">${linkText} <i class="${linkIcon}"></i></a>
          </div>
        </div>
      `;
    }).join("");
  }
  
  // Render case studies and templates
  renderCards("caseCards", cases);
  renderCards("templateCards", templates);

  // Intersection Observer for element animations
  const animatedElements = document.querySelectorAll('.animate-fade-in, .animate-slide-in');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 }); // Trigger when 20% of element is visible
    
    animatedElements.forEach(el => {
      el.style.animationPlayState = 'paused'; // Ensure animations start paused
      observer.observe(el);
    });
  } else {
    // Fallback for browsers that don't support Intersection Observer
    animatedElements.forEach(el => {
      el.style.animationPlayState = 'running';
    });
  }
});