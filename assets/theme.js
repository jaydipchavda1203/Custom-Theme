document.documentElement.classList.remove('no-js');

document.addEventListener('DOMContentLoaded', () => {
  const variantSelect = document.querySelector('[data-variant-select]');
  const addToCartBtn = document.querySelector('[data-add-to-cart]');

  if (variantSelect && addToCartBtn) {
    variantSelect.addEventListener('change', (event) => {
      const selectedOption = event.target.selectedOptions[0];
      if (!selectedOption) return;

      const available = selectedOption.dataset.available === 'true';
      addToCartBtn.disabled = !available;
      addToCartBtn.textContent = available
        ? addToCartBtn.dataset.addText
        : addToCartBtn.dataset.soldOutText;
    });
  }
});
