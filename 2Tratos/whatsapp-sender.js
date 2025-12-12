// whatsapp-sender.js
// Código para enviar datos del formulario a WhatsApp



document.addEventListener('DOMContentLoaded', function() {
    // Agregar evento al botón de envío
    const submitBtn = document.getElementById('submit-btn');
    
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault(); // Prevenir el comportamiento por defecto
            enviarSolicitudWhatsApp();
        });
    }
});

function enviarSolicitudWhatsApp() {
    // Obtener el formulario
    const form = document.getElementById('rental-form');
    
    // Validar que todos los campos requeridos estén llenos
    if (!validarFormulario()) {
        return;
    }
    
    // Obtener valores específicos del formulario
    const nombre = document.getElementById('responsable').value;
    const tipoDocumento = document.getElementById('tipo-documento').value;
    const documento = document.getElementById('DNI').value;
    const telefono = document.getElementById('Telefono').value;
    const evento = document.getElementById('Evento').value;
    const lugar = document.getElementById('Lugar').value;
    const equipo = document.getElementById('Equipo').value;
    const fecha = document.getElementById('preferred-delivery-date').value;
    
    // Obtener el valor del soporte técnico
    const soporteTecnico = document.querySelector('input[name="delivery-method"]:checked').value;
    
    // Crear el mensaje para WhatsApp
    const message = crearMensajeWhatsApp({
        nombre,
        tipoDocumento,
        documento,
        telefono,
        evento,
        lugar,
        equipo,
        fecha,
        soporteTecnico
    });
    
    // Generar y abrir el enlace de WhatsApp
    abrirWhatsApp(message);
}

function validarFormulario() {
    const form = document.getElementById('rental-form');
    const requiredFields = form.querySelectorAll('[required]');
    let allFieldsValid = true;
    
    // Resetear estilos de validación
    requiredFields.forEach(field => {
        field.style.borderColor = '#ddd';
    });
    
    // Validar campos requeridos
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            allFieldsValid = false;
            field.style.borderColor = 'red';
            
            // Agregar animación de shake para campos inválidos
            field.style.animation = 'shake 0.5s';
            setTimeout(() => {
                field.style.animation = '';
            }, 500);
        }
    });
    
    // Validar fecha (no puede ser anterior a hoy)
    const fechaInput = document.getElementById('preferred-delivery-date');
    if (fechaInput.value) {
        const fechaSeleccionada = new Date(fechaInput.value);
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        
        if (fechaSeleccionada < hoy) {
            allFieldsValid = false;
            fechaInput.style.borderColor = 'red';
            alert('La fecha no puede ser anterior al día de hoy.');
        }
    }
    
    if (!allFieldsValid) {
        alert('Por favor, complete todos los campos obligatorios correctamente.');
        return false;
    }
    
    return true;
}

function crearMensajeWhatsApp(datos) {
    // Formatear la fecha para mejor legibilidad
    const fechaFormateada = new Date(datos.fecha).toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Crear el mensaje estructurado
    let message = "¡Hola! Quiero solicitar un alquiler con los siguientes datos:\n";

    message += `• Nombre completo: ${datos.nombre}\n`;
    message += `• Tipo de documento: ${datos.tipoDocumento}\n`;
    message += `• Número de documento: ${datos.documento}\n`;
    message += `• Teléfono de contacto: ${datos.telefono}\n`;
    message += `• Tipo de evento: ${datos.evento}\n`;
    message += `• Lugar: ${datos.lugar}\n`;
    message += `• Equipo: ${datos.equipo}\n`;
    message += `• Fecha requerida: ${fechaFormateada}\n`;
    message += `• Soporte técnico: ${datos.soporteTecnico}\n`;
    message += "¡Quedo atento a su confirmación! Gracias. 😊 \n";
    message += "Enviado desde el formulario web de RAЯ BACKLINE";
    
    return message;
}

function abrirWhatsApp(mensaje) {
    // Codificar el mensaje para URL (doble codificación para WhatsApp)
    const mensajeCodificado = encodeURIComponent(mensaje);
    
    // Usar el enlace directo de WhatsApp Web
    const whatsappURL = `https://web.whatsapp.com/send?phone=51977710310&text=${mensajeCodificado}`;
    
    // También crear una versión para WhatsApp móvil
    const whatsappMobileURL = `https://web.whatsapp.com/send?phone=51977710310&text=${mensajeCodificado}`;
    
    console.log('Intentando abrir WhatsApp...');
    console.log('URL:', whatsappURL);
    
    // Intentar diferentes métodos para abrir WhatsApp
    try {
        // Método 1: Abrir en nueva ventana/pestaña
        const nuevaVentana = window.open(whatsappURL, '_blank');
        
        // Verificar si se bloqueó la ventana emergente
        if (!nuevaVentana || nuevaVentana.closed || typeof nuevaVentana.closed === 'undefined') {
            console.log('Ventana emergente bloqueada, intentando método 2...');
            
            // Método 2: Redireccionar en la misma ventana
            window.location.href = whatsappMobileURL;
        } else {
            console.log('WhatsApp abierto en nueva ventana');
        }
        
    } catch (error) {
        console.error('Error al abrir WhatsApp:', error);
        
        // Método 3: Redirección de respaldo
        window.location.href = whatsappMobileURL;
    }
}

// Función alternativa usando el enlace directo que proporcionaste
function abrirWhatsAppDirecto(mensaje) {
    // Codificar el mensaje
    const mensajeCodificado = encodeURIComponent(mensaje);
    
    // Usar el enlace directo que proporcionaste
    const whatsappDirectURL = `https://wa.me/message/WVOE4EFVKXWQC1?text=${mensajeCodificado}`;
    
    console.log('Usando enlace directo de WhatsApp');
    console.log('URL:', whatsappDirectURL);
    
    // Redireccionar directamente
    window.location.href = whatsappDirectURL;
}

// Agregar estilos CSS para la animación de shake
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    .campo-invalido {
        border-color: red !important;
        animation: shake 0.5s;
    }
    
    /* Estilo para el botón mientras procesa */
    .submit-btn.processing {
        background-color: #666 !important;
        cursor: not-allowed !important;
    }
`;
document.head.appendChild(style);