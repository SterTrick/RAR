// Inicializar EmailJS con tu User ID

console.log("EmailJS está cargado:", typeof emailjs !== 'undefined');
console.log("Botón encontrado:", document.getElementById('sendBtn') !== null);

(function() {
  emailjs.init("Pz8IxDVjfjPjBpvqN"); // ← REEMPLAZA ESTO CON TU USER ID
})();

document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('sendBtn').addEventListener('click', function () {
    const nombre = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('message').value;
    const btn = document.getElementById('sendBtn');
    const btnText = document.getElementById('btnText');
    const btnLoader = document.getElementById('btnLoader');
    const messageStatus = document.getElementById('messageStatus');

    // Validación
    if (!nombre || !email || !mensaje) {
      showMessage('Por favor, complete todos los campos.', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showMessage('Por favor, ingrese un correo electrónico válido.', 'error');
      return;
    }

    // Mostrar loading
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline';
    btn.classList.add('btn-loading');
    btn.disabled = true;
    showMessage('Enviando mensaje...', 'loading');

    // Datos para el correo
    const templateParams = {
      from_name: nombre,
      from_email: email,
      message: mensaje,
      date: new Date().toLocaleDateString('es-ES')
    };

    // Enviar correo
    emailjs.send(
      'service_iph3cop',    // Service ID
      'template_22aq7q1',   // Template ID
      templateParams
    )
      .then(function (response) {
        showMessage('¡Mensaje enviado correctamente! Te contactaremos pronto.', 'success');
        // Limpiar formulario
        document.getElementById('contactForm').reset();
      })
      .catch(function (error) {
        showMessage('Error al enviar el mensaje. Por favor, inténtalo de nuevo.', 'error');
        console.error('Error EmailJS:', error);
      })
      .finally(function () {
        // Restaurar botón
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
        btn.classList.remove('btn-loading');
        btn.disabled = false;
      });
  });

  function showMessage(text, type) {
    const messageStatus = document.getElementById('messageStatus');
    messageStatus.textContent = text;
    messageStatus.className = `message-status ${type}`;

    // Limpiar mensaje después de 5 segundos (excepto loading)
    if (type !== 'loading') {
      setTimeout(() => {
        messageStatus.textContent = '';
        messageStatus.className = 'message-status';
      }, 5000);
    }
  }
});