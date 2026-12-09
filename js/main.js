/* =========================================================
   main.js  -  Código común a todas las páginas de Raíces
   (menú responsivo, animaciones, botón "subir" y funciones
   para cargar las noticias con AJAX)
   ========================================================= */

// Marca que JavaScript está activo (las animaciones de aparición solo se usan entonces)
document.documentElement.className += " js";

// Ruta del archivo de datos. Para publicar una noticia nueva
// solo hay que agregarla en este JSON.
var RUTA_NOTICIAS = "data/noticias.json";

// Escapa texto para insertarlo en el HTML sin riesgos
function escaparHTML(texto) {
	return $("<div>").text(texto == null ? "" : texto).html();
}

// Convierte "2026-11-18" en "18 de noviembre de 2026"
function formatearFecha(fechaISO) {
	var meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
		"agosto", "septiembre", "octubre", "noviembre", "diciembre"];
	var partes = fechaISO.split("-");
	return parseInt(partes[2], 10) + " de " + meses[parseInt(partes[1], 10) - 1] + " de " + partes[0];
}

// Pide las noticias al servidor con AJAX (jQuery) y las devuelve
// ordenadas de la más reciente a la más antigua.
function cargarNoticias() {
	return $.ajax({
		url: RUTA_NOTICIAS,
		dataType: "json",
		cache: false
	}).then(function (datos) {
		return datos.noticias.sort(function (a, b) {
			return b.fecha.localeCompare(a.fecha);
		});
	});
}

// Crea la tarjeta HTML de una noticia
function crearTarjeta(noticia) {
	var enlace = "noticia.html?id=" + encodeURIComponent(noticia.id);
	return $(
		'<article class="tarjeta">' +
			'<a href="' + enlace + '" class="tarjeta-imagen">' +
				'<img src="' + escaparHTML(noticia.imagen) + '" alt="' + escaparHTML(noticia.titulo) + '" loading="lazy">' +
			'</a>' +
			'<div class="tarjeta-cuerpo">' +
				'<span class="etiqueta">' + escaparHTML(noticia.categoria) + '</span>' +
				'<h3><a href="' + enlace + '">' + escaparHTML(noticia.titulo) + '</a></h3>' +
				'<p class="fecha">' + formatearFecha(noticia.fecha) + '</p>' +
				'<p>' + escaparHTML(noticia.resumen) + '</p>' +
				'<a class="leer-mas" href="' + enlace + '">Leer más →</a>' +
			'</div>' +
		'</article>'
	);
}

// Llena el aside "Noticias destacadas"
function pintarDestacadas(noticias) {
	var $lista = $("#lista-destacadas").empty();
	$.each(noticias, function (i, n) {
		if (!n.destacada) return;
		var enlace = "noticia.html?id=" + encodeURIComponent(n.id);
		$lista.append(
			'<li><a href="' + enlace + '">' + escaparHTML(n.titulo) +
			'<img src="' + escaparHTML(n.imagen) + '" alt="" loading="lazy"></a></li>'
		);
	});
}

// Mensaje cuando no se pudo leer el JSON
function mostrarErrorCarga($contenedor) {
	$contenedor.html(
		'<p class="error-carga">No se pudieron cargar los datos. ' +
		'Si abriste el archivo con doble clic, usa Live Server o publica el sitio en GitHub Pages.</p>'
	);
}

$(function () {

	// ----- Menú responsivo: en celular se abre/cierra con animación -----
	$(".boton-menu").on("click", function () {
		var abierto = $(this).attr("aria-expanded") === "true";
		$(this).attr("aria-expanded", !abierto);
		$(".menu").stop(true, true).slideToggle(250);
	});

	// Al elegir una opción en el celular, se cierra el menú
	$(".menu a").on("click", function () {
		if ($(".boton-menu").is(":visible")) {
			$(".menu").slideUp(250);
			$(".boton-menu").attr("aria-expanded", "false");
		}
	});

	// Si se agranda la ventana, el menú vuelve a mostrarse siempre
	$(window).on("resize", function () {
		if (!$(".boton-menu").is(":visible")) $(".menu").removeAttr("style");
	});

	// ----- Desplazamiento suave a las secciones (#noticias, #galeria...) -----
	$('a[href^="#"]').on("click", function (e) {
		var destino = $(this).attr("href");
		if (destino.length > 1 && $(destino).length) {
			e.preventDefault();
			$("html, body").animate({ scrollTop: $(destino).offset().top - 10 }, 600);
		}
	});

	// ----- Botón "volver arriba" -----
	var $subir = $("#subir");
	$(window).on("scroll", function () {
		if ($(this).scrollTop() > 400) $subir.fadeIn(200);
		else $subir.fadeOut(200);
	});
	$subir.on("click", function () {
		$("html, body").animate({ scrollTop: 0 }, 600);
	});

	// ----- Animación de aparición al hacer scroll -----
	revisarAnimaciones();
	$(window).on("scroll resize", revisarAnimaciones);

	// Año actual en el pie de página
	$(".anio").text(new Date().getFullYear());
});

// Agrega la clase "visible" a los elementos .animar que entran en pantalla
function revisarAnimaciones() {
	var limite = $(window).scrollTop() + $(window).height() - 60;
	$(".animar:not(.visible)").each(function () {
		if ($(this).offset().top < limite) $(this).addClass("visible");
	});
}
