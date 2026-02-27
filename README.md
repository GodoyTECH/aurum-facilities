# Aurum Facilities - Site Premium Refatorado

## 🎯 Visão Geral

Site institucional premium com 4 páginas, design sofisticado em paleta Gold Minimal e slider automático.

### Páginas
- **index.html** - Home curta com slider e CTAs
- **servicos.html** - Serviços detalhados + segmentos
- **metodologia.html** - Processo + diferenciais + depoimentos
- **contato.html** - Formulário Netlify + FAQ

### Paleta de Cores (Gold Minimal)
- Fundo: #F7F5F0 (off-white)
- Texto: #141414 (carvão)
- Cinza: #6B6B6B
- Dourado: #C8A24A

---

## 🚀 Deploy

**URL:** https://aurum-facilities.netlify.app

---

## ✅ Checklist "Nada Quebrou"

- [x] Responsividade (320px → 4K)
- [x] Menu mobile hamburger
- [x] Slider automático (5 slides, 5s)
- [x] Botão WhatsApp flutuante
- [x] Formulário Netlify Forms
- [x] FAQ accordion
- [x] Navegação entre páginas
- [x] SEO básico

---

## 🔧 Como Editar

### Contatos
Arquivo: `assets/js/main.js`
```javascript
const CONFIG = {
  whatsapp: '55SEUNUMERO',
  email: 'contato@aurumfacilities.com.br'
};
```

### Cores
Arquivo: `assets/css/style.css`
```css
:root {
  --accent: #C8A24A; /* Dourado */
}
```

---

## 📄 Licença

Projeto demonstrativo.
