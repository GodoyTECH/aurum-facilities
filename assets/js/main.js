/* ============================================
   AURUM FACILITIES - Main JavaScript (REFACTORED)
   ============================================ */

// Configurações
const CONFIG = {
  whatsapp: '55SEUNUMERO',
  email: 'contato@aurumfacilities.com.br'
};

// Slider Automático
class PremiumSlider {
  constructor(element, options = {}) {
    this.element = element;
    this.track = element.querySelector('.slider-track');
    this.slides = element.querySelectorAll('.slider-slide');
    this.dots = element.querySelectorAll('.slider-dot');
    this.current = 0;
    this.interval = null;
    this.options = {
      autoplay: options.autoplay !== false,
      interval: options.interval || 5000,
      ...options
    };
    
    this.init();
  }
  
  init() {
    // Dot clicks
    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.goTo(index));
    });
    
    // Start autoplay
    if (this.options.autoplay) {
      this.play();
    }
  }
  
  goTo(index) {
    this.current = index;
    this.track.style.transform = `translateX(-${index * 100}%)`;
    
    this.dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }
  
  next() {
    const next = (this.current + 1) % this.slides.length;
    this.goTo(next);
  }
  
  play() {
    this.stop();
    this.interval = setInterval(() => this.next(), this.options.interval);
  }
  
  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  // Menu Mobile
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
      });
    });
  }

  // Scroll Suave com Offset
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Highlight Menu ativo
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    rootMargin: '-50% 0px -50% 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const isActive = item.classList.contains('active');
      
      document.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
      });
      
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Inicializar Slider
  const slider = document.querySelector('.slider');
  if (slider) {
    new PremiumSlider(slider, {
      autoplay: true,
      interval: 5000
    });
  }

  // Validação de Formulário
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nome = document.getElementById('nome')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const telefone = document.getElementById('telefone')?.value.trim();
      const servico = document.getElementById('servico')?.value;
      const mensagem = document.getElementById('mensagem')?.value.trim();
      
      // Verificar campos obrigatórios
      const required = [nome, email, telefone, servico, mensagem];
      if (required.some(f => !f)) {
        alert('Por favor, preencha todos os campos obrigatórios!');
        return;
      }
      
      // Mostrar botão WhatsApp
      const whatsappBtn = document.getElementById('whatsapp-submit');
      if (whatsappBtn) {
        const msg = `Olá! Quero uma proposta de Facilities.

Empresa: ${nome}
E-mail: ${email}
Telefone: ${telefone}
Serviço: ${servico}
Mensagem: ${mensagem}`;
        const encodedMsg = encodeURIComponent(msg);
        whatsappBtn.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodedMsg}`;
        whatsappBtn.style.display = 'inline-flex';
        const submitBtn = document.getElementById('form-submit');
        if (submitBtn) submitBtn.style.display = 'none';
        alert('Formulário validado! Clique no botão do WhatsApp para enviar.');
      }
    });
  }

  // Scroll to top button
  const scrollBtn = document.createElement('button');
  scrollBtn.innerHTML = '↑';
  scrollBtn.className = 'whatsapp-float';
  scrollBtn.style.background = '#C8A24A';
  scrollBtn.style.bottom = '100px';
  scrollBtn.title = 'Voltar ao topo';
  scrollBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(scrollBtn);

  window.addEventListener('scroll', () => {
    scrollBtn.style.display = window.scrollY > 300 ? 'flex' : 'none';
  });
});
