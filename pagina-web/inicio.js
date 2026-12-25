/* Pantalla de carga: va justo después de #loader en index.html, para que nada se vea antes de tiempo. */
(function(){
  var d = document, h = d.documentElement, L = d.getElementById("loader"), img = d.getElementById("loaderLogo");
  h.classList.add("js");
  setTimeout(function(){ h.classList.add("is-loaded"); }, 5000); /* red de seguridad: a los 5 s se muestra todo igual */
  if(!L || !img) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MIN = reduce ? 150 : 650, closed = false;
  function close(){ if(closed) return; closed = true; h.classList.add("is-loaded"); setTimeout(function(){ if(L.parentNode) L.parentNode.removeChild(L); }, 800); }
  setTimeout(close, 3000); /* tope de seguridad */
  function raf2(cb){ requestAnimationFrame(function(){ requestAnimationFrame(cb); }); }
  function start(){
    L.classList.add("is-on");
    raf2(function(){ /* logo ya pintado */
      var go = function(){ raf2(function(){ setTimeout(close, MIN); }); };
      if(d.readyState === "loading") d.addEventListener("DOMContentLoaded", go); else go();
    });
  }
  if(img.complete && img.naturalWidth) start();
  else { img.addEventListener("load", start); img.addEventListener("error", close); }
})();
