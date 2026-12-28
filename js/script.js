// Menu mobile acessível
document.addEventListener('DOMContentLoaded',function(){
  var btn=document.querySelector('.menu-btn');
  var nav=document.getElementById('menu');
  if(!btn||!nav)return;
  btn.addEventListener('click',function(){
    var aberto=nav.classList.toggle('aberto');
    btn.setAttribute('aria-expanded',aberto?'true':'false');
    btn.setAttribute('aria-label',aberto?'Fechar menu':'Abrir menu');
  });
});
