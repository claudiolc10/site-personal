// scripts/index.js
// -----------------
// Responsável por comportamentos do index.html:
// 1) adicionar/remover classe 'scrolled' no <header> conforme a página rola
// 2) usar IntersectionObserver para animar seções (reveal/lift)

// Seleciona o <header> para aplicar o efeito de fundo/box-shadow ao rolar.
const header = document.querySelector('header');

// Seleciona os elementos que devem aparecer com animação ao entrarem na viewport.
const revealElements = document.querySelectorAll('.reveal');

// Seleciona os elementos que sobem/animam quando a classe 'ativo' é aplicada.
const liftElements = document.querySelectorAll('.lift');

// IntersectionObserver detecta quando um elemento entra na área visível.
// Quando entrar, adicionamos 'ativo' ao elemento e paramos de observar ele.
const observer = new IntersectionObserver(
  (entries, currentObserver) => {
    entries.forEach((entry) => {
      // Se não estiver visível o suficiente, não faz nada.
      if (!entry.isIntersecting) return;

      // Marca o elemento para disparar a animação CSS.
      entry.target.classList.add('ativo');

      // Evita observar novamente (melhor performance e animação apenas uma vez).
      currentObserver.unobserve(entry.target);
    });
  },
  {
    // threshold 0.25: considera "entrou" quando 25% do elemento estiver visível.
    threshold: 0.25,
  }
);

// Começa a observar todos os elementos do tipo 'reveal' para animação de aparecer.
revealElements.forEach((element) => observer.observe(element));

// Começa a observar todos os elementos do tipo 'lift' para animação de elevar.
liftElements.forEach((element) => observer.observe(element));

// Listener de scroll para controlar classe 'scrolled' no header.
window.addEventListener('scroll', () => {
  // window.scrollY > 0 significa: a página foi rolada.
  header.classList.toggle('scrolled', window.scrollY > 0);
});

