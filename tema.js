// Aplica o tema antes de desenhar a tela (evita "piscar" de cores ao abrir).
// Fica num arquivo separado (e não dentro do HTML) para a política de segurança (CSP)
// poder proibir scripts embutidos — a principal defesa contra ataques XSS.
(function () {
  try {
    var modo = localStorage.getItem('tema') || 'sistema';
    var escuro = modo === 'escuro' || (modo === 'sistema' && matchMedia('(prefers-color-scheme: dark)').matches);
    if (escuro) document.documentElement.classList.add('dark');
    var visual = localStorage.getItem('tema-visual') || 'classico';
    if (['classico', 'salvia', 'pastel', 'aurora'].indexOf(visual) < 0) visual = 'classico';
    document.documentElement.setAttribute('data-tema', visual);
  } catch (e) { /* modo privado sem localStorage: segue no padrão */ }
})();
