(function(){var h=document.querySelector('.hd'),b=document.querySelector('.hamburger');if(!h||!b)return;
b.addEventListener('click',function(){var o=h.classList.toggle('nav-open');b.setAttribute('aria-expanded',o?'true':'false');});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('nav-open')){h.classList.remove('nav-open');b.setAttribute('aria-expanded','false');b.focus();}});
})();
