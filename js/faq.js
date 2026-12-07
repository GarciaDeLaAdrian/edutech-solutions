$(function () {
    $(".pregunta-titulo").on("click", function(){
        $(this).next(".respuesta").slideToggle(300);
        $(this).toggleClass("abierta");
    });
});