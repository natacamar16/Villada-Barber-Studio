/* =====================================================
   VILLADA BARBER STUDIO — JavaScript compartido
   Este archivo contiene todas las funciones del sitio.
   ===================================================== */


/* =========================================
   FUNCIONES DE REGISTRO / LOGIN
   (usadas en registro.html)
========================================= */

/* Cambia a la vista de Login */
function mostrarLogin() {
  document.getElementById('vista-registro').classList.remove('activa');
  document.getElementById('vista-login').classList.add('activa');
}

/* Cambia a la vista de Registro */
function mostrarRegistro() {
  document.getElementById('vista-login').classList.remove('activa');
  document.getElementById('vista-registro').classList.add('activa');
}

/* Muestra u oculta la contraseña
   idInput: el id del campo de contraseña
   ojito: el elemento del ícono ojo */
function verPassword(idInput, ojito) {
  var input = document.getElementById(idInput);
  if (input.type === 'password') {
    input.type = 'text';
    ojito.textContent = '🙈';
  } else {
    input.type = 'password';
    ojito.textContent = '👁';
  }
}

/* Valida el formulario de Registro
   Verifica que todos los campos estén llenos */
function validarRegistro() {
  var nombre   = document.getElementById('nombre').value;
  var correo   = document.getElementById('correo-registro').value;
  var celular  = document.getElementById('celular').value;
  var password = document.getElementById('password-registro').value;
  var error    = document.getElementById('error-registro');

  /* Si algún campo está vacío, muestra el mensaje de error */
  if (nombre === '' || correo === '' || celular === '' || password === '') {
    error.style.display = 'block';
    return;  /* detiene la función aquí */
  }

  /* Todo bien: oculta el error y muestra éxito */
  error.style.display = 'none';
  alert('¡Cuenta creada exitosamente! Bienvenido a Villada Barber Studio.');
}

/* Valida el formulario de Login */
function validarLogin() {
  var correo   = document.getElementById('correo-login').value;
  var password = document.getElementById('password-login').value;
  var error    = document.getElementById('error-login');

  if (correo === '' || password === '') {
    error.style.display = 'block';
    return;
  }

  error.style.display = 'none';
  alert('¡Sesión iniciada correctamente!');
}


/* =========================================
   FUNCIONES DE CITAS
   (usadas en citas.html)
========================================= */

/* Variables del calendario */
var mesActual = new Date().getMonth();
var anioActual = new Date().getFullYear();
var diaSeleccionado = null;

var nombresMeses = [
  'Enero','Febrero','Marzo','Abril','Mayo','Junio',
  'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'
];

/* Construye el calendario en pantalla
   mes, anio: qué mes mostrar
   idGrid: el id del elemento HTML donde dibujar los días */
function construirCalendario(mes, anio, idGrid) {
  var grid = document.getElementById(idGrid);
  if (!grid) return;

  /* Actualiza el título del mes */
  var titulo = document.getElementById('cal-titulo');
  if (titulo) titulo.textContent = nombresMeses[mes] + ' ' + anio;

  /* Calcula el primer día de la semana (ajustado a lunes) */
  var primerDia = new Date(anio, mes, 1).getDay();
  primerDia = primerDia === 0 ? 6 : primerDia - 1;

  var totalDias = new Date(anio, mes + 1, 0).getDate();
  var hoy = new Date();

  /* Limpia el grid */
  grid.innerHTML = '';

  /* Celdas vacías antes del día 1 */
  for (var i = 0; i < primerDia; i++) {
    var vacio = document.createElement('div');
    vacio.className = 'cal-dia otro-mes';
    grid.appendChild(vacio);
  }

  /* Días del mes */
  for (var d = 1; d <= totalDias; d++) {
    var div = document.createElement('div');
    div.className = 'cal-dia';
    div.textContent = d;

    /* Resalta el día de hoy */
    if (d === hoy.getDate() && mes === hoy.getMonth() && anio === hoy.getFullYear()) {
      div.classList.add('hoy');
    }

    /* Guardamos mes y año en el div para usarlos en el clic */
    div.dataset.mes = mes;
    div.dataset.anio = anio;

    div.addEventListener('click', function() {
      /* Quita selección anterior */
      var anterior = grid.querySelector('.seleccionado');
      if (anterior) anterior.classList.remove('seleccionado');

      this.classList.add('seleccionado');

      /* Guarda la fecha como texto legible */
      diaSeleccionado = this.textContent + ' de ' +
                        nombresMeses[this.dataset.mes] + ' de ' +
                        this.dataset.anio;
      actualizarResumen();
    });

    grid.appendChild(div);
  }
}

/* Navega entre meses: -1 atrás, +1 adelante */
function cambiarMes(direccion) {
  mesActual += direccion;
  if (mesActual > 11) { mesActual = 0; anioActual++; }
  if (mesActual < 0)  { mesActual = 11; anioActual--; }
  construirCalendario(mesActual, anioActual, 'cal-grid');
}

/* Selecciona una hora en la pestaña Reservar */
function seleccionarHora(boton) {
  var botones = document.querySelectorAll('#seccion-reservar .hora-btn');
  botones.forEach(function(b) { b.classList.remove('seleccionada'); });
  boton.classList.add('seleccionada');
  actualizarResumen();
}

/* Selecciona una hora en la pestaña Gestionar */
function seleccionarHoraGestionar(boton) {
  var botones = document.querySelectorAll('#seccion-gestionar .hora-btn');
  botones.forEach(function(b) { b.classList.remove('seleccionada'); });
  boton.classList.add('seleccionada');
}

/* Actualiza el bloque de Resumen con los valores seleccionados */
function actualizarResumen() {
  var servicio = document.getElementById('servicio-sel').value || 'Sin seleccionar';
  var barbero  = document.getElementById('barbero-sel').value  || 'Sin seleccionar';
  var fecha    = diaSeleccionado || 'Sin seleccionar';
  var horaBtn  = document.querySelector('#seccion-reservar .hora-btn.seleccionada');
  var hora     = horaBtn ? horaBtn.textContent : 'Sin seleccionar';

  document.getElementById('res-servicio').textContent = servicio;
  document.getElementById('res-barbero').textContent  = barbero;
  document.getElementById('res-fecha').textContent    = fecha;
  document.getElementById('res-hora').textContent     = hora;
}

/* Confirma la cita validando que todos los campos estén llenos */
function confirmarCita() {
  var servicio = document.getElementById('servicio-sel').value;
  var barbero  = document.getElementById('barbero-sel').value;
  var nombre   = document.getElementById('nombre-cita').value;
  var horaBtn  = document.querySelector('#seccion-reservar .hora-btn.seleccionada');

  if (!servicio || !barbero || !diaSeleccionado || !horaBtn || nombre === '') {
    alert('Por favor completa todos los campos: servicio, barbero, fecha, hora y nombre.');
    return;
  }

  alert('¡Cita confirmada! Te enviaremos la confirmación por correo o WhatsApp.');
}

/* Guarda los cambios en Gestionar cita */
function guardarCambios() {
  alert('¡Cambios guardados! Tu cita ha sido actualizada.');
}

/* Cancela la cita con confirmación previa */
function cancelarCita() {
  var confirmar = confirm('¿Estás seguro de que deseas cancelar tu cita?');
  if (confirmar) {
    alert('Tu cita ha sido cancelada.');
  }
}

/* Cambia entre las pestañas Reservar / Gestionar */
function mostrarSeccion(cual, pestanaClickeada) {
  document.getElementById('seccion-reservar').classList.remove('activa');
  document.getElementById('seccion-gestionar').classList.remove('activa');

  document.querySelectorAll('.pestana').forEach(function(p) {
    p.classList.remove('activa');
  });

  document.getElementById('seccion-' + cual).classList.add('activa');
  pestanaClickeada.classList.add('activa');

  var subtitulo = document.getElementById('subtitulo-cabecera');
  if (cual === 'gestionar') {
    subtitulo.textContent = 'Aquí puedes modificar, cancelar tu cita agendada o añadir servicios adicionales.';
  } else {
    subtitulo.textContent = 'Selecciona el servicio, barbero, fecha y hora que mejor se adapte a ti.';
  }
}
