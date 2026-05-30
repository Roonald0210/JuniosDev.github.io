// ============================================
// FUNCIONES COMPARTIDAS - SISTEMA INTELIGENTE BERNABÉU
// ============================================

// Mostrar nombre del usuario en cualquier página
function mostrarUsuario() {
    const usuario = localStorage.getItem('usuario_bernabeu');
    if (usuario) {
        const elementoUsuario = document.getElementById('nombreUsuario');
        const elementoHeader = document.getElementById('usuarioDisplay');
        if (elementoUsuario) elementoUsuario.innerText = usuario;
        if (elementoHeader) elementoHeader.innerHTML = `👤 ${usuario}`;
    }
}

// Cerrar sesión
function cerrarSesion() {
    localStorage.removeItem('usuario_bernabeu');
    window.location.href = '../index.html';
}

// Generar alerta simple (puedes reemplazar con toast/sweet alert después)
function mostrarAlerta(mensaje, tipo = 'info') {
    if (tipo === 'error') {
        alert(`❌ ${mensaje}`);
    } else if (tipo === 'exito') {
        alert(`✅ ${mensaje}`);
    } else {
        alert(`ℹ️ ${mensaje}`);
    }
}

// Formatear fecha actual para reportes
function fechaActual() {
    const ahora = new Date();
    return ahora.toLocaleString('es-ES');
}

// Guardar acción en log local (simulado)
function registrarLog(accion, modulo) {
    const logs = JSON.parse(localStorage.getItem('logs_bernabeu') || '[]');
    logs.unshift({
        fecha: fechaActual(),
        usuario: localStorage.getItem('usuario_bernabeu') || 'Anónimo',
        modulo: modulo,
        accion: accion
    });
    // Mantener solo últimos 100 registros
    if (logs.length > 100) logs.pop();
    localStorage.setItem('logs_bernabeu', JSON.stringify(logs));
}

// Simular petición a API IoT (para sensores simulados)
async function simularLecturaSensor(tipo) {
    const sensores = {
        temperatura: () => (15 + Math.random() * 15).toFixed(1),
        humedad: () => (30 + Math.random() * 50).toFixed(0),
        consumoElectrico: () => (100 + Math.random() * 400).toFixed(0),
        estadoBandeja: () => ['OK', 'OK', 'OK', 'OK', 'OK', 'OK'][Math.floor(Math.random() * 6)]
    };
    
    if (sensores[tipo]) {
        return sensores[tipo]();
    }
    return 'N/A';
}

// Cargar header y menú dinámicamente (opcional, para no repetir código)
// Esta función puede usarse si quieres unificar el header en todas las páginas
function cargarHeaderYMenu() {
    // Esta función es opcional, prefiero que cada HTML tenga su estructura visible
    // para que puedas modificar fácilmente sin depender de JS
    console.log('Sistema Bernabéu - Interfaz lista');
}

// Inicializar cuando la página carga
document.addEventListener('DOMContentLoaded', function() {
    mostrarUsuario();
    cargarHeaderYMenu();
});