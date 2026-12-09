// LIBRERÍA DE ANIMACIONES
new WOW().init();

$(function () {

  // SLIDE DE FOTOS
  $("#slider").responsiveSlides({
    auto: false,
    pager: false,
    nav: true,
    speed: 500,
    namespace: "flechas",
    prevText: '<i class="fa-solid fa-chevron-left"></i>',
    nextText: '<i class="fa-solid fa-chevron-right"></i>'
  });

  // MENÚ RESPONSIVE MÓVIL
  $("#iconoMenu").click(function () {
    $("#cajaMenu").slideToggle();
  });

  // ACORDEÓN FAQ 
  $("#pregunta1").click(function () {
    $("#respuesta1").slideToggle();
    $("#flecha1").toggleClass("rotarflecha");
  });

  $("#pregunta2").click(function () {
    $("#respuesta2").slideToggle();
    $("#flecha2").toggleClass("rotarflecha");
  });

  $("#pregunta3").click(function () {
    $("#respuesta3").slideToggle();
    $("#flecha3").toggleClass("rotarflecha");
  });

  // FLECHA SUBIR SCROLLTOP
  $("#flechaSubir").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 800);
    return false;
  });

});

// MODAL DE VIDEO
var fondomodal = document.getElementById("modal");
var abrir = document.getElementById("abrirmodal");
var cerrar = document.getElementById("cerrarmodal");
var video = document.getElementById("videoClinica");

abrir.onclick = function () {
  fondomodal.style.display = "flex";
  return false;
};

cerrar.onclick = function () {
  fondomodal.style.display = "none";
  video.pause();
  return false;
};

// VALIDACIÓN DEL FORMULARIO DE CONTACTO
$("#btn_validar").click(function () {
  if ($("#nombreCompleto").val().trim() == "") {
    alert("Escribe tu nombre completo");
    $("#nombreCompleto").focus();
    return 0;
  }

  if ($("#correo").val().trim() == "" || !$("#correo")[0].checkValidity()) {
    alert("Escribe o verifica tu correo electrónico");
    $("#correo").focus();
    return 0;
  }

  if (!$("#celular")[0].checkValidity()) {
    alert("Escribe correctamente tu celular (10 dígitos)");
    $("#celular").focus();
    return 0;
  }

  if ($("#celular").val().trim() == "") {
    alert("Escribe tu celular");
    $("#celular").focus();
    return 0;
  }

  if ($("#interes").val() == "") {
    alert("Selecciona tu área de interés");
    $("#interes").focus();
    return 0;
  }

  alert("Formulario enviado correctamente");
  document.getElementById("formulario_contacto").submit();
});
