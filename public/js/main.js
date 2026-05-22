
const campoFecha = document.getElementById('fecha');
if (campoFecha) {
  const hoy = new Date().toISOString().split('T')[0];
  campoFecha.min = hoy;
}

document.querySelectorAll('.servicio-opcion input[type="checkbox"]').forEach(cb => {
  cb.addEventListener('change', () => {
    const card = cb.nextElementSibling;
    if (cb.checked) {
      card.style.borderColor = '#f97316';
      card.style.background = '#fff7ed';
      card.style.boxShadow = '0 0 0 2px rgba(249,115,22,0.2)';
    } else {
      card.style.borderColor = '';
      card.style.background = '';
      card.style.boxShadow = '';
    }
  });
});

const formulario = document.querySelector('form.formulario');
if (formulario) {
  formulario.addEventListener('submit', (e) => {
    const checkboxes = formulario.querySelectorAll('input[name="servicio_ids"]');
    const alguno = Array.from(checkboxes).some(cb => cb.checked);
    if (!alguno) {
      e.preventDefault();
      alert('Por favor selecciona al menos un servicio.');
    }
  });
}
