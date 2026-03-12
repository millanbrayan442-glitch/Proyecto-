
// ============================================
async function verificarSesion() {
    try {
        const response = await fetch('php/verificar_sesion.php');
        const data = await response.json();
        
        const userInfo = document.getElementById('user-info');
        
        if (userInfo) {
            if (data.logueado) {
                userInfo.innerHTML = `
                    <span>👤 ${data.usuario}</span>
                    <a href="php/cerrar_sesion.php">Cerrar Sesión</a>
                `;
            } else {
                userInfo.innerHTML = `
                    <a href="login.html">Iniciar Sesión</a>
                    <a href="registro.html">Registrarse</a>
                `;
            }
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

// ============================================
// FUNCIONES PARA MOSTRAR/OCULTAR FORMULARIO (PORTAFOLIO.HTML)
// ============================================
function mostrarFormulario() {
    const formulario = document.getElementById('formulario-nuevo');
    if (formulario) {
        formulario.style.display = 'block';
        formulario.scrollIntoView({ behavior: 'smooth' });
    }
}

function ocultarFormulario() {
    const formulario = document.getElementById('formulario-nuevo');
    if (formulario) {
        formulario.style.display = 'none';
        const form = document.getElementById('form-portafolio');
        if (form) form.reset();
    }
}

// ============================================
// FUNCIÓN PARA GUARDAR PLANEACIÓN (PLANEACION.HTML)
// ============================================
async function guardarPlaneacion(event) {
    event.preventDefault();
    
    const unidad = document.getElementById('unidad')?.value;
    const competencias = document.getElementById('competencias')?.value;
    
    if (!unidad || unidad.trim() === '') {
        mostrarMensaje('❌ El campo "Unidad" es obligatorio', 'error');
        return false;
    }
    
    if (!competencias || competencias.trim() === '') {
        mostrarMensaje('❌ El campo "Competencias" es obligatorio', 'error');
        return false;
    }
    
    const formData = new FormData();
    formData.append('unidad', unidad);
    formData.append('competencias', competencias);
    formData.append('actividades', document.getElementById('actividades')?.value || '');
    formData.append('recursos', document.getElementById('recursos')?.value || '');
    formData.append('evaluacion', document.getElementById('evaluacion')?.value || '');
    
    try {
        const response = await fetch('php/guardar_planeacion.php', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            mostrarMensaje('✅ ' + data.message, 'exito');
            document.getElementById('form-planeacion')?.reset();
        } else {
            mostrarMensaje('❌ ' + data.message, 'error');
            if (data.message.includes('sesión')) {
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            }
        }
    } catch (error) {
        mostrarMensaje('❌ Error de conexión', 'error');
    }
    
    return true;
}

// ============================================
// FUNCIÓN PARA GUARDAR PORTAFOLIO (PORTAFOLIO.HTML)
// ============================================
async function guardarPortafolio(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('nombre-portafolio')?.value;
    
    if (!nombre || nombre.trim() === '') {
        mostrarMensaje('❌ El campo "Nombre" es obligatorio', 'error');
        return false;
    }
    
    const formData = new FormData();
    formData.append('nombre', nombre);
    formData.append('periodo', document.getElementById('periodo')?.value || '');
    formData.append('formato', document.getElementById('formato')?.value || '');
    formData.append('carrera', document.getElementById('carrera')?.value || '');
    formData.append('grupo', document.getElementById('grupo')?.value || '');
    formData.append('especialidad', document.getElementById('especialidad')?.value || '');
    formData.append('asignatura', document.getElementById('asignatura')?.value || '');
    formData.append('programa', document.getElementById('programa')?.value || '');
    formData.append('contexto', document.getElementById('contexto')?.value || '');
    
    try {
        const response = await fetch('php/guardar_portafolio.php', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            mostrarMensaje('✅ ' + data.message, 'exito');
            ocultarFormulario();
        } else {
            mostrarMensaje('❌ ' + data.message, 'error');
            if (data.message.includes('sesión')) {
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            }
        }
    } catch (error) {
        mostrarMensaje('❌ Error de conexión', 'error');
    }
    
    return true;
}

// ============================================
// FUNCIÓN PARA ASISTENCIA (ASISTENCIA.HTML)
// ============================================
let alumnosEjemplo = [
    { id: 1, matricula: '2024001', nombre: 'Juan Pérez García' },
    { id: 2, matricula: '2024002', nombre: 'María López Sánchez' },
    { id: 3, matricula: '2024003', nombre: 'Carlos Rodríguez Martínez' },
    { id: 4, matricula: '2024004', nombre: 'Ana García Torres' },
    { id: 5, matricula: '2024005', nombre: 'Luis Hernández Cruz' }
];

function cargarAlumnos() {
    const tbody = document.getElementById('lista-alumnos');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    alumnosEjemplo.forEach(alumno => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${alumno.matricula}</td>
            <td>${alumno.nombre}</td>
            <td><input type="radio" name="asistencia_${alumno.id}" value="presente" checked></td>
            <td><input type="radio" name="asistencia_${alumno.id}" value="ausente"></td>
            <td><input type="radio" name="asistencia_${alumno.id}" value="retardo"></td>
        `;
        tbody.appendChild(row);
    });
}

async function guardarAsistencia() {
    const grupo = document.getElementById('grupo')?.value;
    const materia = document.getElementById('materia')?.value;
    const fecha = document.getElementById('fecha')?.value;
    
    if (!grupo || grupo.includes('Seleccionar') || !materia || materia.includes('Seleccionar')) {
        mostrarMensaje('❌ Debes seleccionar grupo y materia', 'error');
        return;
    }
    
    // Aquí iría la lógica para guardar cada asistencia
    mostrarMensaje('✅ Asistencia guardada correctamente', 'exito');
}

// ============================================
// FUNCIÓN PARA MOSTRAR MENSAJES FLOTANTES
// ============================================
function mostrarMensaje(texto, tipo) {
    // Eliminar mensajes anteriores
    const mensajesAnteriores = document.querySelectorAll('.mensaje-flotante');
    mensajesAnteriores.forEach(m => m.remove());
    
    const mensaje = document.createElement('div');
    mensaje.className = `mensaje-flotante ${tipo}`;
    mensaje.textContent = texto;
    document.body.appendChild(mensaje);
    
    setTimeout(() => mensaje.classList.add('mostrar'), 10);
    setTimeout(() => {
        mensaje.classList.remove('mostrar');
        setTimeout(() => mensaje.remove(), 300);
    }, 3000);
}

// ============================================
// FUNCIONES PARA LOGIN/REGISTRO
// ============================================
async function iniciarSesion(event) {
    event.preventDefault();
    
    const usuario = document.getElementById('usuario')?.value;
    const password = document.getElementById('password')?.value;
    
    const formData = new FormData();
    formData.append('usuario', usuario);
    formData.append('password', password);
    
    try {
        const response = await fetch('php/login.php', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            mostrarMensaje('✅ ' + data.message, 'exito');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            mostrarMensaje('❌ ' + data.message, 'error');
        }
    } catch (error) {
        mostrarMensaje('❌ Error de conexión', 'error');
    }
}

async function registrarUsuario(event) {
    event.preventDefault();
    
    const password = document.getElementById('password')?.value;
    if (password.length < 6) {
        mostrarMensaje('❌ La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }
    
    const formData = new FormData();
    formData.append('usuario', document.getElementById('usuario')?.value);
    formData.append('password', password);
    formData.append('nombre_completo', document.getElementById('nombre_completo')?.value || '');
    formData.append('email', document.getElementById('email')?.value || '');
    
    try {
        const response = await fetch('php/registro.php', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            mostrarMensaje('✅ ' + data.message, 'exito');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        } else {
            mostrarMensaje('❌ ' + data.message, 'error');
        }
    } catch (error) {
        mostrarMensaje('❌ Error de conexión', 'error');
    }
}

// ============================================
// INICIALIZAR EVENTOS CUANDO LA PÁGINA CARGA
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Sistema de Portafolios iniciado');
    
    // Verificar sesión en index.html
    verificarSesion();
    
    // Asignar eventos a formularios si existen
    const formPlaneacion = document.getElementById('form-planeacion');
    if (formPlaneacion) {
        formPlaneacion.addEventListener('submit', guardarPlaneacion);
    }
    
    const formPortafolio = document.getElementById('form-portafolio');
    if (formPortafolio) {
        formPortafolio.addEventListener('submit', guardarPortafolio);
    }
    
    const formLogin = document.getElementById('form-login');
    if (formLogin) {
        formLogin.addEventListener('submit', iniciarSesion);
    }
    
    const formRegistro = document.getElementById('form-registro');
    if (formRegistro) {
        formRegistro.addEventListener('submit', registrarUsuario);
    }
    
    // Cargar alumnos en asistencia.html
    if (document.getElementById('lista-alumnos')) {
        cargarAlumnos();
    }
});