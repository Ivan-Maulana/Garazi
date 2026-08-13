/* ==========================================================================
   Garazi - Kredit Mobil Simulasi (kredit.html)
   Interactive loan calculator
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const priceInput = document.getElementById('calcPrice');
  const dpInput = document.getElementById('calcDp');
  const tenorInput = document.getElementById('calcTenor');

  const priceVal = document.getElementById('calcPriceVal');
  const dpVal = document.getElementById('calcDpVal');
  const tenorVal = document.getElementById('calcTenorVal');

  const angsuranEl = document.getElementById('calcAngsuran');
  const totalTagihanEl = document.getElementById('calcTotalTagihan');
  const dpNominalEl = document.getElementById('calcDpNominal');
  const pokokEl = document.getElementById('calcPokok');

  const btnAjukan = document.getElementById('btnAjukanKredit');

  if (!priceInput) return;

  const ANNUAL_RATE = 0.0699;

  function formatIDR(value) {
    return 'Rp ' + Math.round(value).toLocaleString('id-ID');
  }

  function calculate() {
    const price = parseInt(priceInput.value, 10);
    const dpPct = parseInt(dpInput.value, 10);
    const tenorMonths = parseInt(tenorInput.value, 10);

    const dpNominal = (price * dpPct) / 100;
    const principal = price - dpNominal;

    const monthlyRate = ANNUAL_RATE / 12;
    const angsuran = principal * (monthlyRate * Math.pow(1 + monthlyRate, tenorMonths)) /
      (Math.pow(1 + monthlyRate, tenorMonths) - 1);
    const totalTagihan = angsuran * tenorMonths;

    priceVal.textContent = formatIDR(price);
    dpVal.textContent = dpPct + '%';
    tenorVal.textContent = tenorMonths + ' Bulan';

    dpNominalEl.textContent = formatIDR(dpNominal);
    pokokEl.textContent = formatIDR(principal);
    angsuranEl.textContent = formatIDR(angsuran || 0);
    totalTagihanEl.textContent = 'Total ' + formatIDR(totalTagihan);
  }

  [priceInput, dpInput, tenorInput].forEach(input => {
    input.addEventListener('input', calculate);
  });

  calculate();

  if (btnAjukan) {
    btnAjukan.addEventListener('click', () => {
      const total = document.querySelector('.toast-container');
      if (!total) return;
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = `<i class="bi bi-info-circle-fill"></i> Pengajuan kredit berhasil dikirim, tim Garazi akan menghubungi Anda.`;
      total.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
      }, 3500);
    });
  }
});