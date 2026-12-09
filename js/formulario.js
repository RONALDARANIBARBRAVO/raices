/* =========================================================
   formulario.js  -  Validación del formulario de contacto
   con JavaScript y EXPRESIONES REGULARES
   ========================================================= */

$(function () {

	// ----- Expresiones regulares -----
	var reglas = {
		// Letras (con tildes y ñ) y espacios, de 3 a 60 caracteres, al menos 2 palabras
		nombre: {
			regex: /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+(\s+[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+)+$/,
			mensaje: "Escribe tu nombre y apellido, solo con letras."
		},
		// usuario@dominio.extensión
		correo: {
			regex: /^[\w.+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,
			mensaje: "Escribe un correo válido, por ejemplo nombre@correo.com"
		},
		// Celular peruano: 9 dígitos que empiezan con 9 (opcional +51 delante)
		telefono: {
			regex: /^(\+?51\s?)?9\d{8}$/,
			mensaje: "Escribe un celular de 9 dígitos que empiece con 9."
		},
		// Que se haya elegido una opción
		asunto: {
			regex: /^.+$/,
			mensaje: "Elige un asunto."
		},
		// Entre 20 y 500 caracteres (incluye saltos de línea)
		mensaje: {
			regex: /^[\s\S]{20,500}$/,
			mensaje: "El mensaje debe tener entre 20 y 500 caracteres."
		}
	};

	// Valida un campo y muestra u oculta su mensaje de error
	function validarCampo(nombreCampo) {
		var $campo = $("#" + nombreCampo);
		var valor = $.trim($campo.val());
		var regla = reglas[nombreCampo];
		var esValido = regla.regex.test(valor);

		$campo.toggleClass("invalido", !esValido).toggleClass("valido", esValido);
		$campo.siblings(".error").text(esValido ? "" : regla.mensaje);
		return esValido;
	}

	// Valida mientras la persona escribe (después de salir del campo)
	$.each(reglas, function (nombreCampo) {
		var $campo = $("#" + nombreCampo);
		$campo.on("blur change", function () { validarCampo(nombreCampo); });
		$campo.on("input", function () {
			if ($campo.hasClass("invalido") || $campo.hasClass("valido")) validarCampo(nombreCampo);
		});
	});

	// Al enviar: valida todo
	$("#form-contacto").on("submit", function (e) {
		e.preventDefault();

		var todoBien = true;
		$.each(reglas, function (nombreCampo) {
			if (!validarCampo(nombreCampo)) todoBien = false;
		});

		if (!todoBien) {
			// Sacude el formulario y lleva al primer error
			$(this).addClass("sacudir");
			setTimeout(function () { $("#form-contacto").removeClass("sacudir"); }, 500);
			$(".invalido").first().trigger("focus");
			return;
		}

		// Como el sitio está en GitHub Pages (sin servidor), aquí solo
		// mostramos la confirmación. Para recibir los mensajes de verdad
		// se puede conectar un servicio como Formspree.
		var nombre = $.trim($("#nombre").val()).split(/\s+/)[0];
		$("#form-exito")
			.text("¡Gracias, " + nombre + "! Recibimos tu mensaje y te responderemos pronto.")
			.removeAttr("hidden").hide().slideDown(300);

		this.reset();
		$("#form-contacto .valido").removeClass("valido");
	});
});
