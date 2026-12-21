/* Enfeite de Natal do Malote: coloca um gorro de Papai Noel no canto da logo do
   topo das telas. Liga sozinho de 1º de dezembro a 2 de janeiro e desliga
   sozinho depois. Para testar fora da época: acrescente ?natal=1 no endereço;
   para desligar na hora: ?natal=0. */
(function(){
  try {
    var busca = location.search || '';
    var forcar = /[?&]natal=1(&|$)/.test(busca);
    var desligar = /[?&]natal=0(&|$)/.test(busca);
    var agora = new Date();
    var mes = agora.getMonth(), dia = agora.getDate();
    var epoca = (mes === 11) || (mes === 0 && dia <= 2);
    if (desligar || !(epoca || forcar)) return;

    var GORRO =
      '<svg viewBox="0 0 64 56" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" focusable="false">' +
      '<path d="M5 42 C 8 17, 30 4, 53 12 C 45 22, 44 32, 52 42 Z" fill="#D8212A"/>' +
      '<path d="M12 36 C 14 24, 26 14, 40 12" fill="none" stroke="#F0636A" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>' +
      '<rect x="1" y="38" width="58" height="14" rx="7" fill="#FFFFFF" stroke="#D5DAE3" stroke-width="1"/>' +
      '<circle cx="55" cy="12" r="7.5" fill="#FFFFFF" stroke="#D5DAE3" stroke-width="1"/>' +
      '</svg>';

    var css = document.createElement('style');
    css.textContent =
      '.natal-gorro{position:absolute;left:-6px;top:-12px;width:28px;height:24px;transform:rotate(-18deg);transform-origin:bottom left;pointer-events:none;z-index:5;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.35));}' +
      '.natal-gorro svg{display:block;}';
    document.head.appendChild(css);

    function aplicar(){
      var alvos = document.querySelectorAll('.topbar .mark, .topbar .brand');
      for (var i = 0; i < alvos.length; i++){
        var el = alvos[i];
        if (el.querySelector('.natal-gorro')) continue;
        if (el.classList.contains('brand') && el.querySelector('.mark')) continue; // já tem no .mark
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        var s = document.createElement('span');
        s.className = 'natal-gorro';
        s.setAttribute('aria-hidden', 'true');
        s.innerHTML = GORRO;
        el.appendChild(s);
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', aplicar); else aplicar();
    // as telas redesenham o topo (logo do condomínio); recoloca o gorro se sumir
    if (window.MutationObserver){
      var espera = null;
      new MutationObserver(function(){ clearTimeout(espera); espera = setTimeout(aplicar, 150); })
        .observe(document.documentElement, { childList: true, subtree: true });
    }
  } catch (e) { /* enfeite: nunca pode atrapalhar o sistema */ }
})();
