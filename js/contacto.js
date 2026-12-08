$(function () { // cuando la página ha cargado, se ejecuta todo lo de dentro
    
  $("#form-contacto").on("submit", function (evento) { // cuando se pulsa Enviar en el formulario...
    evento.preventDefault(); // ... evita que la página se recargue

    let errores = []; // lista donde se van guardando los errores
    $(".error").removeClass("error"); // quita el borde rojo de un intento anterior

    let nombre = $("#nombre").val().trim(); // lee el nombre sin espacios sobrantes
    if (nombre === "") { // si está vacío...
      errores.push("Escribe tu nombre y apellidos."); // ... añade el mensaje a la lista de errores
      $("#nombre").addClass("error"); // ... y marca el campo en rojo
    }

    let centroEducativo = $("#centro-educativo").val().trim();
    if (centroEducativo === "") {
      errores.push("Escribe el nombre de tu centro educativo.");
      $("#centro-educativo").addClass("error");
    }

    let email = $("#email").val().trim();
    let formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // patrón de un correo válido: texto@texto.texto
    if (!formatoEmail.test(email)) { // si el correo no cumple el patrón...
      errores.push("Escribe un correo electrónico válido.");
      $("#email").addClass("error");
    }

    let motivo = $("#motivo").val().trim(); // motivo del desplegable
    if (motivo === "") {
      errores.push("Selecciona el motivo de tu consulta.");
      $("#motivo").addClass("error");
    }

    let mensaje = $("#mensaje").val().trim();
    if (mensaje === "") {
      errores.push("Escribe tu mensaje.");
      $("#mensaje").addClass("error");
    }

    if (!$("#privacidad").is(":checked")) { // comprueba la casilla de privacidad
      errores.push("Debes aceptar la política de privacidad.");
    }

    if (errores.length > 0) { // si hay errores...
      $("#aviso") // ... en la caja de aviso
        .removeClass("aviso-exito") // ... quita el estilo de éxito
        .addClass("aviso-error") // ... pone el estilo de error
        .html(errores.join("<br>")); // ... y muestra todos los errores, uno por línea (<br>)
    } else { // si no hay errores...
      $("#aviso")
        .removeClass("aviso-error")
        .addClass("aviso-exito") // ... pone el estilo de éxito
        .text("Mensaje enviado. Te responderemos en menos de 24 horas."); // ... y muestra la confirmación
      this.reset(); // vacía el formulario
    }
  });
});
