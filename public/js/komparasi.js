/* ==========================================================================
   Garazi - Komparasi Mobil Berdasarkan Tahun (komparasi.html)
   Year-based car unit comparison using the shared garaziData dataset
   ========================================================================== */

function initKomparasi() {
  const data = window.garaziData;
  const modelSelect = document.getElementById('komparasiModelSelect');
  const yearChips = document.getElementById('komparasiYearChips');
  const tableBody = document.getElementById('komparasiTableBody');
  const emptyState = document.getElementById('komparasiEmptyState');

  if (!data || !data.carModels || !modelSelect || !tableBody) return;

  const models = data.carModels;
  const dealers = data.dealers || [];

  // Collect all units with dealer metadata
  const units = [];
  models.forEach(model => {
    model.dealers.forEach(unit => {
      units.push({
        modelId: model.id,
        modelName: model.name,
        brand: model.brand,
        bodyType: model.bodyType,
        image: model.image,
        unitYear: unit.unitYear || null,
        mileageKM: unit.mileageKM || '-',
        condition: unit.condition || '-',
        price: unit.price || 0,
        priceDisplay: unit.priceDisplay || formatIDR(unit.price || 0),
        warrantyNotes: unit.warrantyNotes || '',
        dealerName: unit.dealerName || 'Dealer',
        location: unit.location || '',
        isVerified: unit.isVerified !== undefined ? unit.isVerified : false,
        dealerId: unit.dealerId || ''
      });
    });
  });

  // Hero stats
  const yearsSet = new Set(units.filter(u => u.unitYear).map(u => u.unitYear));
  const yearRange = yearsSet.size ? Math.min(...yearsSet) + ' - ' + Math.max(...yearsSet) : '-';
  const heroUnitCount = document.getElementById('heroUnitCount');
  const heroModelCount = document.getElementById('heroModelCount');
  const heroYearRange = document.getElementById('heroYearRange');
  if (heroUnitCount) heroUnitCount.textContent = units.length + ' Unit';
  if (heroModelCount) heroModelCount.textContent = models.length + ' Model';
  if (heroYearRange) heroYearRange.textContent = yearRange;

  let selectedModelId = '';
  let selectedYear = 'all';

  // Populate model select
  models.forEach(model => {
    const opt = document.createElement('option');
    opt.value = model.id;
    opt.textContent = `${model.brand} ${model.name}`;
    modelSelect.appendChild(opt);
  });

  function buildYearChips() {
    const years = [...yearsSet].sort((a, b) => b - a);
    yearChips.innerHTML = '<span style="font-size:0.82rem; color:var(--text-muted);">Tahun:</span>';

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'komparasi-chip active';
    allBtn.textContent = 'Semua';
    allBtn.dataset.year = 'all';
    allBtn.addEventListener('click', () => {
      selectedYear = 'all';
      renderTable();
    });
    yearChips.appendChild(allBtn);

    years.forEach(y => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'komparasi-chip';
      btn.textContent = y;
      btn.dataset.year = y;
      btn.addEventListener('click', () => {
        selectedYear = String(y);
        renderTable();
      });
      yearChips.appendChild(btn);
    });
  }

  function renderTable() {
    let filtered = units.filter(u => u.modelId === selectedModelId);
    if (selectedYear !== 'all') {
      filtered = filtered.filter(u => String(u.unitYear) === selectedYear);
    }
    filtered.sort((a, b) => (b.unitYear || 0) - (a.unitYear || 0));

    tableBody.innerHTML = '';
    [...yearChips.querySelectorAll('.komparasi-chip')].forEach(c => {
      c.classList.toggle('active', c.dataset.year === selectedYear);
    });

    if (filtered.length === 0) {
      emptyState.style.display = 'block';
      emptyState.innerHTML = `
        <i class="bi bi-car-front"></i>
        <strong>Tidak ada unit untuk filter ini.</strong>
        <p style="margin-top:6px; font-size:0.85rem;">Coba pilih tahun lain atau model yang berbeda.</p>`;
      return;
    }

    emptyState.style.display = 'none';
    filtered.forEach(unit => {
      const tr = document.createElement('tr');
      tr.style.cursor = 'pointer';
      tr.addEventListener('click', () => {
        window.location.href = `detail.html?id=${unit.modelId}`;
      });

      tr.innerHTML = `
        <td>
          <div class="komparasi-model-cell">
            <img src="${unit.image}" alt="${unit.modelName}" loading="lazy">
            <div>
              <div class="komparasi-model-name">${unit.modelName}</div>
              <div class="komparasi-model-brand">${unit.brand} · ${unit.bodyType || ''}</div>
            </div>
          </div>
        </td>
        <td>
          <span class="komparasi-year-badge"><i class="bi bi-calendar-event"></i>${unit.unitYear || '-'}</span>
        </td>
        <td>
          <div class="komparasi-model-name">${unit.dealerName}</div>
          <div class="komparasi-muted">${unit.isVerified ? '<i class="bi bi-patch-check-fill"></i> Terverifikasi' : ''}</div>
        </td>
        <td><span class="komparasi-muted"><i class="bi bi-geo-alt"></i> ${unit.location}</span></td>
        <td><span class="komparasi-muted"><i class="bi bi-speedometer2"></i> ${unit.mileageKM}</span></td>
        <td>
          <span class="komparasi-muted">${unit.condition}</span>
          <div class="komparasi-muted" style="font-size:0.75rem;">${unit.warrantyNotes}</div>
        </td>
        <td><span class="komparasi-price">${unit.priceDisplay}</span></td>
      `;
      tableBody.appendChild(tr);
    });
  }

  modelSelect.addEventListener('change', () => {
    selectedModelId = modelSelect.value;
    selectedYear = 'all';
    buildYearChips();
    renderTable();
  });

  buildYearChips();
  renderTable();
}

function formatIDR(value) {
  if (!value) return 'Rp 0';
  return 'Rp ' + Math.round(value).toLocaleString('id-ID');
}

// Runs after script.js DOMContentLoaded populates window.garaziData
if (document.readyState === 'complete') {
  initKomparasi();
} else {
  window.addEventListener('load', initKomparasi);
}