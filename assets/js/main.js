/* ============================================
   AURUM FACILITIES - Main JavaScript
   ============================================ */

// Configurações
const CONFIG = {
  whatsapp: '55SEUNUMERO', //Placeholder
  email: 'contato@aurumfacilities.com.br' //Placeholder
};

// Menu Mobile
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('active');
      menuToggle.querySelector('i')?.classList.toggle('fa-times');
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

  // Validação de Formulário
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      const servico = document.getElementById('servico').value;
      const mensagem = document.getElementById('mensagem').value.trim();
      
      if (!nome || !email || !telefone || !servico || !mensagem) {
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
        document.getElementById('form-submit').style.display = 'none';
        alert('Formulário validado! Clique no botão do WhatsApp para enviar.');
      }
    });
  }

  // Scroll to top button
  const scrollBtn = document.createElement('button');
  scrollBtn.innerHTML = '↑';
  scrollBtn.className = 'whatsapp-float';
  scrollBtn.style.background = 'var(--primary)';
  scrollBtn.style.bottom = '100px';
  scrollBtn.title = 'Voltar ao topo';
  scrollBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(scrollBtn);

  window.addEventListener('scroll', () => {
    scrollBtn.style.display = window.scrollY > 300 ? 'flex' : 'none';
  });
});
