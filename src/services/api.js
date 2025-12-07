import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const productAPI = {
  // Get all tracked products
  getProducts: async () => {
    const response = await api.get('/products')
    return response.data
  },

  // Add a new product to track
  addProduct: async (product) => {
    const response = await api.post('/products', product)
    return response.data
  },

  // Update product price
  updateProductPrice: async (productId, platform, price) => {
    const response = await api.put(`/products/${productId}/price`, {
      platform,
      price
    })
    return response.data
  },

  // Check price for a product
  checkPrice: async (productId, platform, url) => {
    // Call our backend scraping service
    const response = await api.post('/scrape', {
      url,
      platform
    })
    return response.data
  },

  // Delete a product
  deleteProduct: async (productId) => {
    const response = await api.delete(`/products/${productId}`)
    return response.data
  }
}

export default api

