document.addEventListener('DOMContentLoaded', function() {
      const form = document.getElementById('rental-form');
      const submitBtn = document.getElementById('submit-btn');
      const successMessage = document.getElementById('success-message');
      
      submitBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Validar formulario
        if (!form.checkValidity()) {
          alert('Por favor, complete todos los campos obligatorios.');
          return;
        }
        
        // Mostrar mensaje de éxito
        successMessage.style.display = 'block';
        
        // Obtener datos del formulario
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Construir mensaje para WhatsApp
        let message = "Solicitud de Alquiler - RAR Backline%0A%0A";
        message += "*Detalles del arrendador:*%0A";
        message += `• Nombre: ${data.responsable}%0A`;
        message += `• Tipo de documento: ${data['tipo-documento']}%0A`;
        message += `• Documento: ${data.DNI}%0A`;
        message += `• Teléfono: ${data.Telefono}%0A`;
        message += `• Tipo de evento: ${data.Evento}%0A`;
        message += `• Lugar: ${data.Lugar}%0A%0A`;
        
        message += "*Detalles de entrega:*%0A";
        message += `• Fecha requerida: ${data['preferred-delivery-date']}%0A`;
        message += `• Soporte técnico: ${data['delivery-method']}%0A%0A`;
        
        message += "*Método de pago:*%0A";
        message += "• Transferencia bancaria: Nequi 3059272296%0A";
        message += "• Efectivo: En el evento con efectivo";
        
        // Usar el enlace de WhatsApp proporcionado
        const whatsappUrl = `https://wa.me/qr/X35XES5YL2AGK1?text=${message}`;
        
        // Redirigir a WhatsApp después de un breve retraso
        setTimeout(function() {
          window.open(whatsappUrl, '_blank');
        }, 2000);
      });
    });