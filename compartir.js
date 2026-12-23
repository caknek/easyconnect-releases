/* EasyConnect · enlaces compartidos: /i/<n>.html (idea) y /r/<n>.html (recurso); con «n» al final, tarjeta negra. */
(function () {
  var m = location.pathname.match(/\/(i|r)\/(\d+)n?\.html$/), idea = m && m[1] === "i";
  document.body.innerHTML = '<main class="card"><picture class="brand"><source srcset="../logo-white.png" media="(prefers-color-scheme: light)"><img src="../logo-black.png" alt="EasyConnect" width="176"></picture><h1 id="t"></h1><p id="p">Ábrelo en la app para verlo completo.</p><a class="btn" id="b" href="#">Abrir en EasyConnect</a><p class="hint">Si no pasa nada al tocar el botón, instala EasyConnect y vuelve a abrir este enlace.</p><div class="foot"><a href="../privacidad.html">Privacidad</a> · <a href="../terminos.html">Términos</a></div></main>';
  var t = document.getElementById("t"), b = document.getElementById("b"), p = document.getElementById("p");
  t.textContent = idea ? "Mira esta idea en EasyConnect" : "Mira este recurso en EasyConnect";
  if (!m) { b.style.display = "none"; return; }
  fetch("https://gogpplmslgihfsvnhbkj.supabase.co/functions/v1/tarjeta60?f=json&k=" + m[1] + "&n=" + m[2]).then(function (r) { return r.json(); }).then(function (d) {
    if (!d.id) { t.textContent = idea ? "Esta idea ya no está publicada" : "Este recurso ya no está publicado"; p.textContent = "Entra a EasyConnect para ver más ideas y recursos."; b.style.display = "none"; return; }
    b.href = "easyconnect://" + (idea ? "idea/" : "recurso/") + d.id;
    if (/Android/i.test(navigator.userAgent)) location.href = b.href;
  }).catch(function () { p.textContent = "Revisa tu conexión e intenta de nuevo."; });
})();
