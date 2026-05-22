const express = require('express');
const fs = require('fs');
const path = require('path');
const session = require('express-session');

const app = express();
const PORT = 3000;

// Archivo donde se guardan las citas
const ARCHIVO_CITAS = path.join(__dirname, 'data', 'citas.json');

// Usuario del sistema
const USUARIO = { nombre: 'juanma', password: '12345' };

// Lista de servicios disponibles en el taller
const SERVICIOS = [
  { id: 1, nombre: 'Cambio de aceite',         duracion: '30 min',  precio: '$25.000' },
  { id: 2, nombre: 'Mantenimiento general',     duracion: '2 horas', precio: '$80.000' },
  { id: 3, nombre: 'Mantenimiento de motor',    duracion: '3 horas', precio: '$150.000' },
  { id: 4, nombre: 'Cambio de frenos',          duracion: '1 hora',  precio: '$45.000' },
  { id: 5, nombre: 'Revisión de suspensión',    duracion: '1 hora',  precio: '$40.000' },
  { id: 6, nombre: 'Cambio de llantas',         duracion: '45 min',  precio: '$35.000' },
  { id: 7, nombre: 'Lavado y engrase',          duracion: '1 hora',  precio: '$20.000' },
  { id: 8, nombre: 'Diagnóstico eléctrico',     duracion: '1 hora',  precio: '$50.000' },
];

// ── Configuración ──
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// ── Sesiones ──
app.use(session({
  secret: 'mototaller-secreto-123',
  resave: false,
  saveUninitialized: false
}));

// ── Middleware: proteger rutas ──
// Si el usuario no ha iniciado sesión, lo manda al login
function verificarSesion(req, res, next) {
  if (req.session.usuario) {
    next(); // tiene sesión, puede continuar
  } else {
    res.redirect('/login'); // no tiene sesión, al login
  }
}

// ── Funciones JSON ──
function leerCitas() {
  if (!fs.existsSync(ARCHIVO_CITAS)) return [];
  const contenido = fs.readFileSync(ARCHIVO_CITAS, 'utf-8');
  return JSON.parse(contenido);
}

function guardarCitas(citas) {
  fs.writeFileSync(ARCHIVO_CITAS, JSON.stringify(citas, null, 2));
}

// ══════════════════════════════
// RUTAS DE LOGIN
// ══════════════════════════════

// Mostrar formulario de login
app.get('/login', (req, res) => {
  if (req.session.usuario) return res.redirect('/'); // ya está logueado
  res.render('login', { error: null });
});

// Recibir formulario de login
app.post('/login', (req, res) => {
  const { usuario, password } = req.body;

  if (usuario === USUARIO.nombre && password === USUARIO.password) {
    req.session.usuario = usuario; // guardamos el usuario en la sesión
    res.redirect('/');
  } else {
    res.render('login', { error: 'Usuario o contraseña incorrectos.' });
  }
});

// Cerrar sesión
app.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

// ══════════════════════════════
// RUTAS PROTEGIDAS
// ══════════════════════════════

// Página principal
app.get('/', verificarSesion, (req, res) => {
  const citas = leerCitas();
  citas.sort((a, b) => new Date(a.fecha + ' ' + a.hora) - new Date(b.fecha + ' ' + b.hora));
  res.render('index', { citas, usuario: req.session.usuario });
});

// Formulario nueva cita
app.get('/nueva', verificarSesion, (req, res) => {
  res.render('nueva', { servicios: SERVICIOS, error: null, usuario: req.session.usuario });
});

// Guardar nueva cita
app.post('/guardar', verificarSesion, (req, res) => {
  const { nombre, telefono, moto, placa, fecha, hora, servicio_ids, observaciones } = req.body;

  if (!nombre || !telefono || !moto || !fecha || !hora || !servicio_ids) {
    return res.render('nueva', {
      servicios: SERVICIOS,
      error: 'Por favor completa todos los campos obligatorios y elige al menos un servicio.',
      usuario: req.session.usuario
    });
  }

  const idsSeleccionados = Array.isArray(servicio_ids) ? servicio_ids : [servicio_ids];
  const serviciosSeleccionados = idsSeleccionados.map(id =>
    SERVICIOS.find(s => s.id === parseInt(id))
  );

  const precioTotal = serviciosSeleccionados.reduce((total, s) => {
    const numero = parseInt(s.precio.replace(/\D/g, ''));
    return total + numero;
  }, 0);

  const citas = leerCitas();

  const nuevaCita = {
    id: Date.now(),
    nombre, telefono, moto,
    placa: placa || 'No indicada',
    fecha, hora,
    servicios: serviciosSeleccionados.map(s => ({
      nombre: s.nombre,
      duracion: s.duracion,
      precio: s.precio
    })),
    precioTotal: '$' + precioTotal.toLocaleString('es-CO'),
    observaciones: observaciones || '',
    estado: 'Pendiente'
  };

  citas.push(nuevaCita);
  guardarCitas(citas);
  res.redirect('/');
});

// Cambiar estado
app.post('/estado/:id', verificarSesion, (req, res) => {
  const id = parseInt(req.params.id);
  const { estado } = req.body;
  const citas = leerCitas();
  const cita = citas.find(c => c.id === id);
  if (cita) cita.estado = estado;
  guardarCitas(citas);
  res.redirect('/');
});

// Eliminar cita
app.post('/eliminar/:id', verificarSesion, (req, res) => {
  const id = parseInt(req.params.id);
  let citas = leerCitas();
  citas = citas.filter(c => c.id !== id);
  guardarCitas(citas);
  res.redirect('/');
});

// Detalle de cita
app.get('/detalle/:id', verificarSesion, (req, res) => {
  const id = parseInt(req.params.id);
  const citas = leerCitas();
  const cita = citas.find(c => c.id === id);
  if (!cita) return res.redirect('/');
  res.render('detalle', { cita, usuario: req.session.usuario });
});

// ── Iniciar servidor ──
app.listen(PORT, () => {
  console.log(`🔧 Taller Motos corriendo en http://localhost:${PORT}`);
});
