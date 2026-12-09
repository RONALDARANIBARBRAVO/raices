/* =========================================================
   noticias.js  -  Página de noticias (noticias.html)
   Carga todas las noticias con AJAX + JSON y permite
   buscar y filtrar sin recargar la página.
   ========================================================= */

$(function () {

	var todasLasNoticias = [];

	cargarNoticias()
		.done(function (noticias) {
			todasLasNoticias = noticias;
			llenarCategorias(noticias);
			mostrarNoticias(noticias);
			pintarDestacadas(noticias);
		})
		.fail(function () {
			mostrarErrorCarga($("#lista-noticias"));
			$("#lista-destacadas").empty();
		});

	// Llena el <select> con las categorías que existen en el JSON
	function llenarCategorias(noticias) {
		var categorias = [];
		$.each(noticias, function (i, n) {
			if ($.inArray(n.categoria, categorias) === -1) categorias.push(n.categoria);
		});
		$.each(categorias.sort(), function (i, c) {
			$("#filtro-categoria").append($("<option>").val(c).text(c));
		});
	}

	// Dibuja las tarjetas con una pequeña animación escalonada
	function mostrarNoticias(lista) {
		var $contenedor = $("#lista-noticias").empty();
		if (lista.length === 0) {
			$contenedor.html('<p class="sin-resultados">No hay noticias que coincidan con tu búsqueda.</p>');
			return;
		}
		$.each(lista, function (i, noticia) {
			crearTarjeta(noticia).hide().appendTo($contenedor).delay(i * 120).fadeIn(400);
		});
	}

	// Buscador + filtro por categoría (se ejecutan al escribir o elegir)
	function filtrar() {
		var texto = $.trim($("#buscador").val()).toLowerCase();
		var categoria = $("#filtro-categoria").val();

		var resultado = $.grep(todasLasNoticias, function (n) {
			var coincideTexto = (n.titulo + " " + n.resumen).toLowerCase().indexOf(texto) !== -1;
			var coincideCategoria = categoria === "todas" || n.categoria === categoria;
			return coincideTexto && coincideCategoria;
		});
		mostrarNoticias(resultado);
	}
	$("#buscador").on("input", filtrar);
	$("#filtro-categoria").on("change", filtrar);
});
