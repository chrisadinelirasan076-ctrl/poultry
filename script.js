// Smart Poultry Dashboard — front-end prototype interactions.
// Data is stored only in this browser page; no database or IoT hardware is connected.
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add('visible');
  modal.setAttribute('aria-hidden', 'false');
}
function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove('visible');
  modal.setAttribute('aria-hidden', 'true');
}

document.getElementById('addRecordBtn').addEventListener('click', () => openModal('recordModal'));
document.getElementById('editTargetBtn').addEventListener('click', () => openModal('targetModal'));

document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => closeModal(button.dataset.close));
});
document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', event => {
    if (event.target === backdrop) closeModal(backdrop.id);
  });
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') document.querySelectorAll('.modal-backdrop.visible').forEach(m => closeModal(m.id));
});

function updateHarvestStatus(weight, height) {
  const targetWeight = Number(document.querySelector('[name="targetWeight"]').value || 2);
  const targetHeight = Number(document.querySelector('[name="targetHeight"]').value || 28);
  return weight >= targetWeight && height >= targetHeight ? 'Ready for harvest' : 'Not ready';
}

document.getElementById('recordForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const id = form.trackingId.value.trim().replace(/^#?/, '').toUpperCase();
  const weight = Number(form.weight.value);
  const height = Number(form.height.value);
  const status = updateHarvestStatus(weight, height);
  const row = document.createElement('tr');
  row.innerHTML = `
    <td><span class="bird-avatar">🐔</span><strong></strong></td>
    <td></td><td></td><td>Just now</td>
    <td><span class="status"></span></td><td class="row-more">•••</td>`;
  row.querySelector('td strong').textContent = id.startsWith('CHK-') ? `#${id}` : `#CHK-${id}`;
  row.children[1].textContent = `${weight.toFixed(2)} kg`;
  row.children[2].textContent = `${height.toFixed(1)} cm`;
  const statusEl = row.querySelector('.status');
  statusEl.textContent = status;
  statusEl.classList.add(status === 'Ready for harvest' ? 'ready' : 'not-ready');
  document.querySelector('tbody').prepend(row);
  form.reset();
  closeModal('recordModal');
  showToast(`Record ${id} added to this prototype.`);
});

document.getElementById('targetForm').addEventListener('submit', event => {
  event.preventDefault();
  const weight = Number(event.currentTarget.targetWeight.value);
  const height = Number(event.currentTarget.targetHeight.value);
  document.querySelector('.target-box div:nth-child(2) span').textContent =
    `Weight: ${weight.toFixed(2)} kg · Height: ${height.toFixed(1)} cm`;
  // Re-evaluate the visible sample rows using the newly selected targets.
  document.querySelectorAll('tbody tr').forEach(row => {
    const w = Number(row.children[1].textContent);
    const h = Number(row.children[2].textContent);
    const ready = w >= weight && h >= height;
    const badge = row.querySelector('.status');
    badge.textContent = ready ? 'Ready for harvest' : 'Not ready';
    badge.classList.toggle('ready', ready);
    badge.classList.toggle('not-ready', !ready);
  });
  closeModal('targetModal');
  showToast('Harvest requirements updated for the displayed records.');
});

document.getElementById('exportBtn').addEventListener('click', () => {
  const rows = [['Tracking ID','Weight (kg)','Height (cm)','Last detected','Harvest status']];
  document.querySelectorAll('tbody tr').forEach(row => {
    rows.push([
      row.children[0].innerText.trim().replace(/\s+/g, ' '),
      row.children[1].textContent.trim(),
      row.children[2].textContent.trim(),
      row.children[3].textContent.trim(),
      row.querySelector('.status').textContent.trim()
    ]);
  });
  const csv = rows.map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'smart-poultry-records.csv';
  link.click();
  URL.revokeObjectURL(url);
  showToast('Sample records exported as CSV.');
});

document.getElementById('periodSelect').addEventListener('change', event => {
  document.querySelector('.chart-summary small').textContent =
    `Average recorded weight · ${event.target.value.toLowerCase()}`;
  showToast(`Analytics period changed to ${event.target.value}. Chart is illustrative.`);
});

document.getElementById('notificationBtn').addEventListener('click', () => {
  showToast('No new alerts. All demo devices are online.');
});

document.querySelectorAll('.local-action').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    showToast(link.dataset.message || 'This section is a prototype preview.');
  });
});

// Sidebar navigation remains within this single-page prototype and gives feedback.
document.querySelectorAll('.navigation .nav-item').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    document.querySelectorAll('.navigation .nav-item').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
    const label = link.textContent.trim();
    if (label === 'Dashboard') {
      showToast('Dashboard overview selected.');
    } else {
      showToast(`${label} selected — this section can be developed in the next version.`);
    }
  });
});

document.querySelectorAll('.more-button').forEach(button => {
  button.addEventListener('click', () => showToast('More options can be added when the full system is developed.'));
});
