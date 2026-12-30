/* Mensagem de Ano Novo do Malote: abre um cartao de "Feliz 2027" por cima da tela,
   uma unica vez em cada aparelho. Liga sozinho de 28 de dezembro a 7 de janeiro e
   desliga sozinho depois. Para testar fora da epoca: acrescente ?anonovo=1 no
   endereco (aparece de novo mesmo que ja tenha sido fechado); para desligar: ?anonovo=0. */
(function(){
  try {
    var busca = location.search || '';
    var forcar = /[?&]anonovo=1(&|$)/.test(busca);
    var desligar = /[?&]anonovo=0(&|$)/.test(busca);
    var agora = new Date();
    var mes = agora.getMonth(), dia = agora.getDate();
    var epoca = (mes === 11 && dia >= 28) || (mes === 0 && dia <= 7);
    if (desligar || !(epoca || forcar)) return;

    var CHAVE = 'malote_anonovo_2027';
    if (!forcar){
      try { if (localStorage.getItem(CHAVE)) return; } catch (e) {}
    }

    var sindico = /\/sindico\//.test(location.pathname);
    var frase = sindico
      ? 'O Malote deseja a voc\u00ea e a todos do seu condom\u00ednio um ano novo cheio de paz, sa\u00fade e boas conquistas.'
      : 'O Malote deseja a voc\u00ea e a toda a equipe da portaria um ano novo cheio de paz, sa\u00fade e boas conquistas.';
    var obrigado = 'Que 2027 chegue como as melhores encomendas: no prazo, inteiro e cheio de boas surpresas.';

    var css = document.createElement('style');
    css.textContent =
      '.ny-fundo{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(6,11,36,.78);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .45s ease;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;}' +
      '.ny-fundo.ny-on{opacity:1;}' +
      '.ny-card{position:relative;width:100%;max-width:380px;overflow:hidden;border-radius:26px;padding:34px 26px 26px;text-align:center;color:#fff;background:radial-gradient(120% 80% at 50% 0%,#2B3FA0 0%,rgba(43,63,160,0) 60%),linear-gradient(165deg,#0A1745 0%,#15286E 52%,#2E1A63 100%);box-shadow:0 0 0 1.5px rgba(246,200,95,.55),0 30px 70px rgba(0,0,0,.55),0 0 90px rgba(246,200,95,.18);transform:translateY(18px) scale(.94);transition:transform .55s cubic-bezier(.2,.9,.25,1.15);}' +
      '.ny-on .ny-card{transform:none;}' +
      '.ny-fogos{position:absolute;inset:0;pointer-events:none;}' +
      '.ny-fogos svg{position:absolute;width:150px;height:150px;opacity:.9;}' +
      '.ny-f1{left:-34px;top:-30px;}.ny-f2{right:-40px;top:6px;transform:scale(.85);}' +
      '.ny-brilho{transform-origin:center;animation:nyPisca 2.6s ease-in-out infinite;}' +
      '.ny-f2 .ny-brilho{animation-delay:1.1s;}' +
      '@keyframes nyPisca{0%,100%{opacity:.35;transform:scale(.92);}50%{opacity:1;transform:scale(1.04);}}' +
      '.ny-logo{position:relative;width:54px;height:54px;border-radius:14px;margin:0 auto 14px;display:block;box-shadow:0 6px 18px rgba(0,0,0,.4);}' +
      '.ny-feliz{position:relative;margin:0;font-size:15px;font-weight:700;letter-spacing:.42em;text-indent:.42em;text-transform:uppercase;color:#F6C85F;}' +
      '.ny-ano{position:relative;margin:2px 0 6px;font-size:92px;line-height:1;font-weight:900;letter-spacing:-.02em;background:linear-gradient(180deg,#FFF3C4 0%,#F6C85F 48%,#D9962B 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:#F6C85F;filter:drop-shadow(0 4px 14px rgba(246,200,95,.35));}' +
      '.ny-sep{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;margin:2px auto 16px;color:#F6C85F;font-size:15px;}' +
      '.ny-sep:before,.ny-sep:after{content:"";height:1px;width:56px;background:linear-gradient(90deg,rgba(246,200,95,0),rgba(246,200,95,.9));}' +
      '.ny-sep:after{transform:scaleX(-1);}' +
      '.ny-txt{position:relative;margin:0 0 10px;font-size:16.5px;line-height:1.5;color:#E8ECFF;}' +
      '.ny-obg{position:relative;margin:0 0 14px;font-size:14.5px;line-height:1.45;color:#B9C3F2;font-style:italic;}' +
      '.ny-ass{position:relative;margin:0 0 20px;font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#F6C85F;}' +
      '.ny-btn{position:relative;width:100%;border:0;cursor:pointer;border-radius:14px;padding:15px 18px;font:inherit;font-size:16px;font-weight:800;color:#2A1B00;background:linear-gradient(180deg,#FFE08A 0%,#F6C85F 55%,#E3A73A 100%);box-shadow:0 8px 22px rgba(246,200,95,.35),inset 0 1px 0 rgba(255,255,255,.6);}' +
      '.ny-btn:active{transform:translateY(1px);}' +
      '.ny-btn:focus-visible{outline:3px solid #fff;outline-offset:3px;}' +
      '.ny-conf{position:absolute;top:-14px;width:8px;height:12px;border-radius:2px;opacity:0;pointer-events:none;animation:nyCai linear forwards;}' +
      '@keyframes nyCai{0%{opacity:0;transform:translateY(0) rotate(0);}10%{opacity:1;}100%{opacity:0;transform:translateY(520px) rotate(540deg);}}' +
      '@media (max-height:560px){.ny-ano{font-size:68px;}.ny-card{padding:24px 22px 20px;}}' +
      '@media (prefers-reduced-motion:reduce){.ny-brilho{animation:none;}.ny-conf{display:none;}.ny-fundo,.ny-card{transition:none;}}';
    document.head.appendChild(css);

    function rojao(cx, cy){
      var raios = '', i, a, x1, y1, x2, y2;
      for (i = 0; i < 14; i++){
        a = i * Math.PI * 2 / 14;
        x1 = cx + Math.cos(a) * 16; y1 = cy + Math.sin(a) * 16;
        x2 = cx + Math.cos(a) * (i % 2 ? 40 : 56); y2 = cy + Math.sin(a) * (i % 2 ? 40 : 56);
        raios += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>';
        raios += '<circle cx="' + (x2 + Math.cos(a) * 7).toFixed(1) + '" cy="' + (y2 + Math.sin(a) * 7).toFixed(1) + '" r="2.2" stroke="none"/>';
      }
      return raios;
    }
    var FOGO1 = '<svg class="ny-brilho" viewBox="0 0 150 150" fill="#F6C85F" stroke="#F6C85F" stroke-width="2.4" stroke-linecap="round">' + rojao(75, 75) + '</svg>';
    var FOGO2 = '<svg class="ny-brilho" viewBox="0 0 150 150" fill="#FF8FB1" stroke="#FF8FB1" stroke-width="2.4" stroke-linecap="round">' + rojao(75, 75) + '</svg>';

    var fundo = document.createElement('div');
    fundo.className = 'ny-fundo';
    fundo.setAttribute('role', 'dialog');
    fundo.setAttribute('aria-modal', 'true');
    fundo.setAttribute('aria-label', 'Feliz 2027');
    fundo.innerHTML =
      '<div class="ny-card">' +
        '<div class="ny-fogos" aria-hidden="true"><span class="ny-f1">' + FOGO1 + '</span><span class="ny-f2">' + FOGO2 + '</span></div>' +
        '<img class="ny-logo" src="/icons/icon-192.png" alt="" width="54" height="54">' +
        '<p class="ny-feliz">Feliz</p>' +
        '<p class="ny-ano">2027</p>' +
        '<div class="ny-sep" aria-hidden="true">\u2726</div>' +
        '<p class="ny-txt">' + frase + '</p>' +
        '<p class="ny-obg">' + obrigado + '</p>' +
        '<p class="ny-ass">Com carinho, equipe Malote</p>' +
        '<button type="button" class="ny-btn">Feliz 2027! \ud83c\udf86</button>' +
      '</div>';
    // os dois .ny-f* sao spans: viram caixas posicionadas pelo CSS
    var spans = fundo.querySelectorAll('.ny-fogos > span');
    for (var s = 0; s < spans.length; s++){ spans[s].style.cssText = 'position:absolute;width:150px;height:150px;'; }

    function fechar(){
      try { localStorage.setItem(CHAVE, '1'); } catch (e) {}
      fundo.classList.remove('ny-on');
      document.removeEventListener('keydown', tecla);
      setTimeout(function(){ if (fundo.parentNode) fundo.parentNode.removeChild(fundo); }, 480);
    }
    function tecla(ev){ if (ev.key === 'Escape') fechar(); }

    function abrir(){
      if (document.querySelector('.ny-fundo')) return;
      document.body.appendChild(fundo);
      var card = fundo.querySelector('.ny-card');
      var cores = ['#F6C85F', '#FF8FB1', '#7FD8FF', '#FFFFFF', '#B79CFF'];
      if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)){
        for (var i = 0; i < 26; i++){
          var c = document.createElement('i');
          c.className = 'ny-conf';
          c.style.left = (Math.random() * 100).toFixed(1) + '%';
          c.style.background = cores[i % cores.length];
          c.style.animationDuration = (3.2 + Math.random() * 2.6).toFixed(2) + 's';
          c.style.animationDelay = (0.4 + Math.random() * 2.2).toFixed(2) + 's';
          card.appendChild(c);
        }
      }
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ fundo.classList.add('ny-on'); }); });
      fundo.querySelector('.ny-btn').addEventListener('click', fechar);
      fundo.addEventListener('click', function(ev){ if (ev.target === fundo) fechar(); });
      document.addEventListener('keydown', tecla);
    }

    function iniciar(){ setTimeout(abrir, 700); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  } catch (e) { /* mensagem de enfeite: nunca pode atrapalhar o sistema */ }
})();
