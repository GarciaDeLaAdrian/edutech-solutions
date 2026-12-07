$(function () {

  let planes = {
    basico:      { nombre: "Plan Básico",      precio: 49 },
    profesional: { nombre: "Plan Profesional", precio: 99 },
    premium:     { nombre: "Plan Premium",     precio: 199 }
  };

  let parametros = new URLSearchParams(window.location.search);
  let clave = parametros.get("plan");
  if (!planes[clave]) {
    clave = "profesional";
  }

  let plan = planes[clave];
  let iva = plan.precio * 0.21;
  let total = plan.precio + iva;

  function formatoEuros(numero) {
    return numero.toFixed(2).replace(".", ",") + " €";
  }

  $("#nombre-plan").text(plan.nombre);
  $("#precio").text(formatoEuros(plan.precio));
  $("#iva").text(formatoEuros(iva));
  $("#total").text(formatoEuros(total));
  
  $("#form-contratar").on("submit", function (evento) {
    evento.preventDefault();

    let errores = [];
    $(".error").removeClass("error");

    // --- Datos del centro ---
    if ($("#centro").val().trim() === "") {
      errores.push("Escribe el nombre del centro.");
      $("#centro").addClass("error");
    }
    if ($("#tipo").val() === "") {
      errores.push("Selecciona el tipo de centro.");
      $("#tipo").addClass("error");
    }
    if ($("#cif").val().trim() === "") {
      errores.push("Escribe el CIF del centro.");
      $("#cif").addClass("error");
    }
    let usuarios = Number($("#usuarios").val());
    if (!(usuarios >= 1)) {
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
    let formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formatoEmail.test($("#email").val().trim())) {
      errores.push("Escribe un correo electrónico válido.");
      $("#email").addClass("error");
    }
    if ($("#telefono").val().trim() === "") {
      errores.push("Escribe un teléfono de contacto.");
      $("#telefono").addClass("error");
    }

    // --- Pago y condiciones ---
    if (!$("input[name='pago']").is(":checked")) {
      errores.push("Elige una forma de pago.");
    }
    if (!$("#condiciones").is(":checked")) {
      errores.push("Debes aceptar las condiciones de contratación.");
    }

    // --- Mostrar el resultado ---
    if (errores.length > 0) {
      $("#aviso").removeClass("aviso-exito").addClass("aviso-error")
                 .html(errores.join("<br>"));
    } else {
      $("#aviso").removeClass("aviso-error").addClass("aviso-exito")
                 .text("¡Contratación confirmada! Te enviaremos el contrato a tu correo electrónico.");
      this.reset();
      $("#condiciones").prop("checked", false);
    }
  });
});