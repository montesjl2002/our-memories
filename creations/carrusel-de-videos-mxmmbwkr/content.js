window.TEMPLATE_CONTENT = {"titulo":"Feliz cumpleaños ❤️","saludo":"Feliz cumpleaños, amor 🤍","pista":"toca la foto ✨","regalo":"tienes un regalito","carta_titulo":"Para ti ❤️","carta_p1":"Es momento de demostrar lo mucho que me gustas...","carta_p2":"Hoy quiero que te la pases muy bien. Tal vez no a lo grande, pero quiero que sepas que cuentas conmigo, el que siempre está al pendiente de ti... aunque sea bien pesado a veces 😅","carta_firma":"Con cariño, tu persona favorita 🤍","color_fondo":"#E8C79B"};
[].forEach(function (f) {
  if (f.pageTitle) document.title = f.value;
  if (f.cssVar) document.documentElement.style.setProperty(f.cssVar, f.value);
  if (f.type === 'color') return;
  document.querySelectorAll('[data-key="' + f.key + '"]').forEach(function (el) {
    el.textContent = f.value;
  });
});
