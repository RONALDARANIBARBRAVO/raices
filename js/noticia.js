/* =========================================================
   noticia.js  -  Página de una noticia (noticia.html?id=...)
   Lee el id de la dirección, busca la noticia en el JSON
   con AJAX y la dibuja.
   ========================================================= */

$(function () {

	// Lee el parámetro ?id= de la dirección
	var id = new URLSearchParams(window.location.search).get("id");

	cargarNoticias()
		.done(function (noticias) {
			var noticia = $.grep(noticias, function (n) { return n.id === id; })[0];

			if (!noticia) {
				$("#noticia").html(
					'<h1>Noticia no encontrada</h1>' +
					'<p><a href="index.html">← Volver al inicio</a></p>'
				);
			} else {
				mostrarNoticia(noticia);
			}

			// "Otras noticias": todas menos la actual
			var $otras = $("#otras-noticias");
			$.each(noticias, function (i, n) {
				if (n.id !== id) crearTarjeta(n).appendTo($otras);
			});
			if ($otras.children().length === 0) $(".relacionadas").hide();

			pintarDestacadas(noticias);
		})
		.fail(function () {
			mostrarErrorCarga($("#noticia"));
		});

	function mostrarNoticia(n) {
		document.title = n.titulo + " | Raíces";

		var html =
			'<p><a href="index.html">← Volver al inicio</a></p>' +
			'<span class="etiqueta">' + escaparHTML(n.categoria) + '</span>' +
			'<h1>' + escaparHTML(n.titulo) + '</h1>' +
			'<p class="fecha">' + formatearFecha(n.fecha) + ' · ' + escaparHTML(n.autor) + '</p>' +
			'<img class="grande" src="' + escaparHTML(n.imagen) + '" alt="' + escaparHTML(n.titulo) + '">';

		// Cada bloque del contenido puede ser párrafo, subtítulo o imagen
		$.each(n.contenido, function (i, bloque) {
			if (bloque.tipo === "parrafo") {
				html += '<p>' + escaparHTML(bloque.texto) + '</p>';
			} else if (bloque.tipo === "subtitulo") {
				html += '<h3>' + escaparHTML(bloque.texto) + '</h3>';
			} else if (bloque.tipo === "imagen") {
				html += '<img class="grande" src="' + escaparHTML(bloque.src) + '" alt="" loading="lazy">';
			}
		});

		html += '<p><a href="index.html">← Volver al inicio</a></p>';

		$("#noticia").hide().html(html).fadeIn(500);

		// Si alguna foto todavía no se subió al repositorio, se oculta
		$("#noticia img").on("error", function () { $(this).hide(); });
	}
});
