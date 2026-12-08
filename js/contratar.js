$(function () {
  // cuando la página ha cargado, se ejecuta todo lo de dentro

  let planes = {
    // objeto con los tres planes: nombre y precio sin IVA
    basico: { nombre: "Plan Básico", precio: 49 },
    profesional: { nombre: "Plan Profesional", precio: 99 },
    premium: { nombre: "Plan Premium", precio: 199 },
  };

  function formatoEuros(numero) {
    // función que da formato de euros: 2 decimales y coma
    return numero.toFixed(2).replace(".", ",") + " €"; // toFixed(2) deja 2 decimales; replace cambia el punto por coma
  }

  function actualizarResumen() {
    // calcula y escribe el resumen del plan elegido
    let clave = $("#plan").val(); // lee el plan del desplegable (basico, profesional, premium o "")
    if (clave === "") {
      // si no hay ningún plan elegido...
      $("#precio").text("—"); // ... el resumen muestra un guion
      $("#iva").text("—");
      $("#total").text("—");
    } else {
      // si hay un plan elegido...
      let plan = planes[clave]; // ... busca su precio en el objeto planes
      let iva = plan.precio * 0.21; // IVA del 21 %
      let total = plan.precio + iva; // precio total con IVA
      $("#precio").text(formatoEuros(plan.precio)); // escribe el precio sin IVA
      $("#iva").text(formatoEuros(iva)); // escribe el IVA
      $("#total").text(formatoEuros(total)); // escribe el total
    }
  }

  actualizarResumen(); // deja el resumen de acuerdo con el desplegable al cargar la página
  $("#plan").on("change", actualizarResumen); // al cambiar de plan en el desplegable, vuelve a calcular el resumen

  $("#form-contratar").on("submit", function (evento) {
    // cuando se pulsa Enviar en el formulario...
    evento.preventDefault(); // ... evita que la página se recargue

    let errores = []; // lista donde se van guardando los errores
    $(".error").removeClass("error"); // quita el borde rojo de un intento anterior

    // --- Plan ---
    if ($("#plan").val() === "") { // si no hay ningún plan elegido...
      errores.push("Selecciona un plan."); // ... añade el error
      $("#plan").addClass("error"); // ... y marca el desplegable en rojo
    }

    // --- Datos del centro ---
    if ($("#centro").val().trim() === "") {
      // val() lee lo escrito; trim() quita los espacios; si está vacío...
      errores.push("Escribe el nombre del centro."); // ... añade el mensaje a la lista de errores
      $("#centro").addClass("error"); // ... y marca el campo en rojo
    }
    if ($("#tipo").val() === "") {
      // desplegable sin elegir
      errores.push("Selecciona el tipo de centro.");
      $("#tipo").addClass("error");
    }
    if ($("#cif").val().trim() === "") {
      errores.push("Escribe el CIF del centro.");
      $("#cif").addClass("error");
    }
    let usuarios = Number($("#usuarios").val()); // convierte el número de usuarios a número
    if (!(usuarios >= 1)) {
      // error si no es 1 o más
      errores.push("Indica un número de usuarios mayor que 0.");
      $("#usuarios").addClass("error");
    }
    if ($("#plataforma").val() === "") {
      errores.push("Selecciona una plataforma.");
      $("#plataforma").addClass("error");
    }

    // --- Persona de contacto ---
    if ($("#nombre").val().trim() === "") {
      errores.push("Escribe el nombre de la persona de contacto.");
      $("#nombre").addClass("error");
    }
    let formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // patrón de un correo válido: texto@texto.texto
    if (!formatoEmail.test($("#email").val().trim())) {
      // test() comprueba si el correo cumple el patrón
      errores.push("Escribe un correo electrónico válido.");
      $("#email").addClass("error");
    }
    if ($("#telefono").val().trim() === "") {
      errores.push("Escribe un teléfono de contacto.");
      $("#telefono").addClass("error");
    }

    // --- Pago y condiciones ---
    if (!$("input[name='pago']").is(":checked")) {
      // is(':checked') comprueba si hay alguna forma de pago marcada
      errores.push("Elige una forma de pago.");
    }
    if (!$("#condiciones").is(":checked")) {
      // comprueba la casilla de condiciones
      errores.push("Debes aceptar las condiciones de contratación.");
    }

    // --- Mostrar el resultado ---
    if (errores.length > 0) {
      // si hay errores...
      $("#aviso")
        .removeClass("aviso-exito")
        .addClass("aviso-error") // ... quita el estilo de éxito y pone el de error
        .html(errores.join("<br>")); // ... y muestra todos los errores, uno por línea (<br>)
    } else {
      // si no hay errores...
      $("#aviso")
        .removeClass("aviso-error")
        .addClass("aviso-exito") // ... pone el estilo de éxito
        .text(
          "¡Contratación confirmada! Te enviaremos el contrato a tu correo electrónico.",
        ); // ... muestra el mensaje de confirmación
      this.reset(); // vacía el formulario
      $("#condiciones").prop("checked", false); // desmarca la casilla de condiciones (está fuera del form)
      $("#plan").val(""); // vuelve a dejar el desplegable sin plan
      actualizarResumen(); // y el resumen con guiones
    }
  });
});
