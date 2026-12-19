const API_URL = 'https://dummyjson.com/products';

async function checkResponse(res) {
  if (!res.ok) {
    if (res.status === 404) {
      throw new Error('404 - Data not found');
    }
    if (res.status >= 500) {
      throw new Error(`Server error (${res.status})`);
    }
    throw new Error(`Request failed: ${res.status}`);
  }
  return await res.json();
}

export async function getProducts() {
  try {
    const res = await fetch(API_URL);
    const data = await checkResponse(res);
    return data.products;
  } catch (err) {
    throw err;
  }
}

export async function getProductById(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    return await checkResponse(res);
  } catch (err) {
    throw err;
  }
}