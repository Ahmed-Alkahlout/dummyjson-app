const listEl = document.getElementById('products-list');
const statusEl = document.getElementById('status-box');
const modalEl = document.getElementById('product-modal');
const modalBody = document.getElementById('modal-body');

export function showLoading() {
  listEl.innerHTML = '';
  statusEl.innerHTML = `
    <div class="py-16 text-center text-gray-500">
      <div class="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      <p class="mt-3 text-sm">Loading products...</p>
    </div>
  `;
}

export function showError(msg) {
  listEl.innerHTML = '';
  statusEl.innerHTML = `
    <div class="mx-auto max-w-md rounded-lg border border-red-200 bg-red-50 p-5 text-center text-red-700">
      <p class="font-bold">Something went wrong</p>
      <p class="mt-1 text-sm">${msg}</p>
      <button id="retry-btn" class="mt-4 rounded bg-red-600 px-4 py-1.5 text-sm text-white hover:bg-red-700">
        Try Again
      </button>
    </div>
  `;
}

export function showEmpty() {
  listEl.innerHTML = '';
  statusEl.innerHTML = `
    <p class="py-16 text-center text-gray-500">No products found.</p>
  `;
}

export function renderProducts(products, onClickItem) {
  statusEl.innerHTML = '';

  const html = products
    .map(
      (item) => `
      <div data-id="${item.id}" class="item-card cursor-pointer overflow-hidden rounded-lg border bg-white shadow-sm hover:shadow-md transition">
        <img src="${item.thumbnail}" alt="${item.title}" class="h-44 w-full object-cover" loading="lazy" />
        <div class="p-4">
          <span class="text-xs text-blue-600 font-medium">${item.category}</span>
          <h2 class="mt-1 truncate font-semibold text-gray-800">${item.title}</h2>
          <p class="mt-2 font-bold text-gray-900">$${item.price}</p>
        </div>
      </div>
    `
    )
    .join('');

  listEl.innerHTML = html;

  document.querySelectorAll('.item-card').forEach((card) => {
    card.addEventListener('click', () => {
      onClickItem(card.dataset.id);
    });
  });
}

export function showModal(product) {
  modalBody.innerHTML = `
    <div class="grid gap-5 md:grid-cols-2">
      <img src="${product.thumbnail}" alt="${product.title}" class="h-60 w-full rounded object-cover bg-gray-100" />
      <div class="flex flex-col justify-between">
        <div>
          <p class="text-xs font-medium uppercase text-blue-600">${product.category}</p>
          <h3 class="mt-1 text-xl font-bold text-gray-900">${product.title}</h3>
          <p class="mt-3 text-sm text-gray-600">${product.description}</p>
        </div>
        <div class="mt-5 flex items-center justify-between border-t pt-4">
          <div>
            <p class="text-xl font-bold text-gray-900">$${product.price}</p>
            <p class="text-xs text-gray-500">Rating: ${product.rating} / 5</p>
          </div>
          <button id="close-btn" class="rounded bg-gray-800 px-4 py-1.5 text-sm text-white hover:bg-gray-700">
            Close
          </button>
        </div>
      </div>
    </div>
  `;

  modalEl.classList.remove('hidden');
  modalEl.classList.add('flex');

  document.getElementById('close-btn').addEventListener('click', hideModal);
}

export function hideModal() {
  modalEl.classList.add('hidden');
  modalEl.classList.remove('flex');
}