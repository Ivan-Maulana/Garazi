/* ==========================================================================
   Garazi - Asuransi Halaman (asuransi.html)
   Small interactive handlers
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const btnKonsultasi = document.getElementById('btnKonsultasiAsuransi');
  const toastContainer = document.getElementById('toastContainer');

  if (btnKonsultasi && toastContainer) {
    btnKonsultasi.addEventListener('click', (e) => {
      e.preventDefault();
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = `<i class="bi bi-info-circle-fill"></i> Terima kasih! Tim asuransi Garazi akan segera menghubungi Anda.`;
      toastContainer.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
      }, 3500);
    });
  }
});