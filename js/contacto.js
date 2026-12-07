$(function () {
  let parametros = new URLSearchParams(window.location.search);
  let motivoUrl = parametros.get("motivo");
  if (motivoUrl) {
    $("#motivo").val(motivoUrl);
  }
  
  $("#form-contacto").on("submit", function (evento) {
    evento.preventDefault();

    let errores = [];
    $(".error").removeClass("error");

    let nombre = $("#nombre").val().trim();
    if (nombre === "") {
      errores.push("Escribe tu nombre y apellidos.");
      $("#nombre").addClass("error");
    }

    let centroEducativo = $("#centro-educativo").val().trim();
    if (centroEducativo === "") {
      errores.push("Escribe el nombre de tu centro educativo.");
      $("#centro-educativo").addClass("error");
    }

    let email = $("#email").val().trim();
    let formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formatoEmail.test(email)) {
      errores.push("Escribe un correo electrónico válido.");
      $("#email").addClass("error");
    }

    let motivo = $("#motivo").val().trim();
    if (motivo === "") {
      errores.push("Selecciona el motivo de tu consulta.");
      $("#motivo").addClass("error");
    }

    let mensaje = $("#mensaje").val().trim();
    if (mensaje === "") {
      errores.push("Escribe tu mensaje.");
      $("#mensaje").addClass("error");
    }

    if (!$("#privacidad").is(":checked")) {
      errores.push("Debes aceptar la política de privacidad.");
    }

    if (errores.length > 0) {
      $("#aviso")
        .removeClass("aviso-exito")
        .addClass("aviso-error")
        .html(errores.join("<br>"));
    } else {
      $("#aviso")
        .removeClass("aviso-error")
        .addClass("aviso-exito")
        .text("Mensaje enviado. Te responderemos en menos de 24 horas.");
      this.reset();
    }
  });
});
