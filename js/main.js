import { getProducts, getProductById } from './api.js';
import {
  showLoading,
  showError,
  showEmpty,
  renderProducts,
  showModal,
  hideModal,
} from './ui.js';

const modalEl = document.getElementById('product-modal');

async function init() {
  showLoading();
  try {
    const products = await getProducts();
    if (!products || products.length === 0) {
      showEmpty();
      return;
    }
    renderProducts(products, openDetails);
  } catch (err) {
    showError(err.message);
    const retryBtn = document.getElementById('retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', init);
    }
  }
}

async function openDetails(id) {
  try {
    const product = await getProductById(id);
    showModal(product);
  } catch (err) {
    alert(err.message);
  }
}

modalEl.addEventListener('click', (e) => {
  if (e.target === modalEl) {
    hideModal();
  }
});

init();