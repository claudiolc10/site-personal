async function loadAgendamentos() {
  const status = document.getElementById('status');
  const list = document.getElementById('list');

  try {
    status.textContent = 'Carregando...';
    list.innerHTML = '';

    const res = await fetch('/api/agendamentos', { headers: { 'Accept': 'application/json' } });
    if (!res.ok) {
      const msg = await res.text().catch(() => 'Erro');
      throw new Error(msg);
    }

    const data = await res.json();
    const agendamentos = data?.agendamentos || [];

    if (agendamentos.length === 0) {
      status.textContent = 'Nenhum agendamento ainda.';
      return;
    }

    status.textContent = `${agendamentos.length} agendamento(s) encontrado(s).`;

    for (const a of agendamentos) {
      const item = document.createElement('div');
      item.className = 'item';

      const dia = a.dia || '';
      const horario = a.horario || '';
      const dataHuman = [dia, horario].filter(Boolean).join(' • ');

      item.innerHTML = `
        <div style="display:flex; gap:10px; justify-content:space-between; align-items:flex-start;">
          <div>
            <div class="k">Cliente</div>
            <div class="v">${escapeHtml(a.nome || '')}</div>
            <div class="meta">WhatsApp: ${escapeHtml(a.whatsapp || '')}</div>
          </div>
          <div>
            <span class="badge">${escapeHtml(dataHuman)}</span>
          </div>
        </div>

        <div class="row" style="margin-top:10px;">
          <div>
            <div class="k">Objetivo</div>
            <div class="v">${escapeHtml(a.objetivo || '')}</div>
          </div>
          <div>
            <div class="k">Experiência</div>
            <div class="v">${escapeHtml(a.experiencia || '')}</div>
          </div>
          <div>
            <div class="k">Turno</div>
            <div class="v">${escapeHtml(a.turno || '')}</div>
          </div>
          <div>
            <div class="k">Idade</div>
            <div class="v">${a.idade ?? ''}</div>
          </div>
        </div>

        ${a.observacoes ? `<div class="meta" style="margin-top:10px;">Observações: ${escapeHtml(a.observacoes)}</div>` : ''}
      `;

      list.appendChild(item);
    }
  } catch (err) {
    console.error(err);
    status.textContent = 'Erro ao carregar agendamentos.';
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '<')
    .replaceAll('>', '>')
    .replaceAll('"', '"')
    .replaceAll("'", '&#039;');
}

document.getElementById('refresh-btn').addEventListener('click', loadAgendamentos);
window.addEventListener('DOMContentLoaded', loadAgendamentos);

