// scripts/agendamento.js
// ----------------------
// Controle do comportamento do formulário de agendamento.

const form = document.getElementById('agendamento-form');
const successMessage = document.getElementById('success-message');

// Mensagem extra para erro (criada dinamicamente para não quebrar layout)
let errorMessage = null;

function ensureErrorMessage() {
  if (errorMessage) return errorMessage;
  errorMessage = document.createElement('div');
  errorMessage.id = 'error-message';
  errorMessage.style.marginTop = '12px';
  errorMessage.style.padding = '14px 16px';
  errorMessage.style.borderRadius = '10px';
  errorMessage.style.border = '1px solid rgba(255, 90, 44, 0.28)';
  errorMessage.style.background = 'rgba(255, 90, 44, 0.08)';
  errorMessage.style.color = '#ffdfd1';
  errorMessage.style.display = 'none';
  errorMessage.textContent = '';
  form.appendChild(errorMessage);
  return errorMessage;
}

function showError(msg) {
  const el = ensureErrorMessage();
  el.textContent = msg;
  el.style.display = 'block';
}

function hideError() {
  if (!errorMessage) return;
  errorMessage.style.display = 'none';
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  // Limpa mensagens
  successMessage.classList.remove('show');
  hideError();

  const data = {
    nome: form.nome.value,
    whatsapp: form.whatsapp.value,
    idade: form.idade.value,
    objetivo: form.objetivo.value,
    experiencia: form.experiencia.value,
    turno: form.turno.value,
    dia: form.dia.value,
    horario: form.horario.value,
    observacoes: form.observacoes.value
  };

  try {
    const res = await fetch('/api/agendamentos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      const payload = await res.json().catch(() => null);
      const msg = payload?.error || 'Falha ao enviar. Tente novamente.';
      throw new Error(msg);
    }

    // Sucesso
    successMessage.classList.add('show');
    form.reset();
  } catch (err) {
    console.error(err);
    showError(err.message || 'Falha ao enviar.');
  }
});


