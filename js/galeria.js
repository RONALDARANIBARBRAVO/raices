/* =========================================================
   galeria.js  -  Página de galería (galeria.html)
   Carga las fotos con AJAX desde data/galeria.json y
   las abre en grande con un visor animado (jQuery).
   ========================================================= */

$(function () {

	$.getJSON("data/galeria.json")
		.done(function (datos) {
			var $galeria = $("#lista-galeria").empty();
			$.each(datos.fotos, function (i, foto) {
				$('<figure class="foto">' +
					'<img src="' + escaparHTML(foto.src) + '" alt="' + escaparHTML(foto.titulo) + '" loading="lazy">' +
					'<figcaption>' + escaparHTML(foto.titulo) + '</figcaption>' +
				'</figure>')
					.data("foto", foto)
					.hide()
					.appendTo($galeria)
					.delay(i * 100)
					.fadeIn(400);
			});
		})
		.fail(function () {
			mostrarErrorCarga($("#lista-galeria"));
		});

	// Visor: al hacer clic en una foto se abre en grande
	$("#lista-galeria").on("click", ".foto", function () {
		var foto = $(this).data("foto");
		$("#visor img").attr({ src: foto.src, alt: foto.titulo });
		$("#visor .visor-texto").text(foto.titulo + " - " + foto.descripcion);
		$("#visor").removeAttr("hidden").hide().fadeIn(300);
	});
	$("#visor").on("click", function (e) {
		if (e.target === this || $(e.target).hasClass("visor-cerrar")) $(this).fadeOut(300);
	});
	$(document).on("keydown", function (e) {
		if (e.key === "Escape") $("#visor").fadeOut(300);
	});
});
