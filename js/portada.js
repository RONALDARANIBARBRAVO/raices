/* =========================================================
   portada.js  -  Página de inicio (index.html)
   Muestra solo las 3 noticias más recientes (AJAX + JSON)
   y las destacadas del aside.
   ========================================================= */

var CANTIDAD_EN_PORTADA = 3;

$(function () {
	cargarNoticias()
		.done(function (noticias) {
			var $contenedor = $("#ultimas-noticias").empty();
			$.each(noticias.slice(0, CANTIDAD_EN_PORTADA), function (i, noticia) {
				crearTarjeta(noticia).hide().appendTo($contenedor).delay(i * 120).fadeIn(400);
			});
			pintarDestacadas(noticias);
		})
		.fail(function () {
			mostrarErrorCarga($("#ultimas-noticias"));
			$("#lista-destacadas").empty();
		});
});
