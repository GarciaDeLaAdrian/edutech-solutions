$(function () { // cuando la página ha cargado, se ejecuta todo lo de dentro
    $(".pregunta-titulo").on("click", function(){ // al hacer clic en una pregunta...
        $(this).next(".respuesta").slideToggle(300); // ... abre o cierra la respuesta que tiene justo debajo, en 300 ms
        $(this).toggleClass("abierta"); // ... y pone o quita la clase abierta (cambia + por −)
    });
});