/* ==========================================================================
   Garazi - Jual Mobil Halaman (jual-mobil.html)
   Estimate form year population & submit handling
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const yearSelect = document.getElementById('smYear');
  const form = document.getElementById('jualMobilForm');
  const toastContainer = document.getElementById('toastContainer');

  if (yearSelect) {
    const currentYear = new Date().getFullYear();
    for (let y = currentYear; y >= currentYear - 20; y--) {
      const opt = document.createElement('option');
      opt.value = y;
      opt.textContent = y;
      yearSelect.appendChild(opt);
    }
  }

  if (form && toastContainer) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = `<i class="bi bi-check-circle-fill"></i> Permintaan estimasi terkirim! Tim Garazi akan menghubungi Anda.`;
      toastContainer.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
      }, 3500);
      form.reset();
    });
  }
});