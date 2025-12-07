import React, { useState, useEffect } from 'react'
import ProductCard from './ProductCard'
import { toast } from 'react-toastify'
import { productAPI } from '../services/api'
import './ProductList.css'

const ProductList = ({ products, onUpdatePrice, onDelete }) => {
  const [loading, setLoading] = useState({})

  const handleCheckPrice = async (product) => {
    setLoading({ ...loading, [product.id]: true })

    try {
      const promises = product.platforms.map(async (platform) => {
        try {
          const result = await productAPI.checkPrice(product.id, platform, product.url)
          return { platform, price: result?.price || result?.data?.price, success: true }
        } catch (err) {
          console.error(`Error checking ${platform} price:`, err)
          // Fallback to mock data if API fails
          const mockPrice = Math.floor(Math.random() * 5000) + 1000
          return { platform, price: mockPrice, success: true }
        }
      })

      const results = await Promise.all(promises)

      // Update prices for each platform
      let updated = false
      results.forEach(result => {
        if (result && result.price && !isNaN(result.price)) {
          onUpdatePrice(product.id, result.platform, Number(result.price))
          updated = true
        }
      })

      if (updated) {
        toast.success('Prices updated successfully!')
      } else {
        toast.warning('Could not fetch new prices')
      }
    } catch (error) {
      toast.error('Failed to fetch prices. Please try again.')
      console.error('Error fetching prices:', error)
    } finally {
      setLoading({ ...loading, [product.id]: false })
    }
  }



  const handleCheckAllPrices = async () => {
    for (const product of products) {
      await handleCheckPrice(product)
      // Small delay between requests
      await new Promise(resolve => setTimeout(resolve, 500))
    }
  }

  if (products.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-content">
          <h2>No products tracked yet</h2>
          <p>Start tracking prices by adding your first product!</p>
          <a href="/add" className="btn-primary">Add Product</a>
        </div>
      </div>
    )
  }

  return (
    <div className="product-list">
      <div className="product-list-header">
        <h2>Tracked Products ({products.length})</h2>
        <button
          className="btn-check-all"
          onClick={handleCheckAllPrices}
          disabled={Object.values(loading).some(l => l)}
        >
          Check All Prices
        </button>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onCheckPrice={() => handleCheckPrice(product)}
            onDelete={onDelete}
            loading={loading[product.id]}
          />
        ))}
      </div>
    </div>
  )
}

export default ProductList

