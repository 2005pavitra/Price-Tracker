import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import './AddProduct.css'

const AddProduct = ({ onAdd }) => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    platforms: [],
    desiredPrice: ''
  })

  const [errors, setErrors] = useState({})

  const handlePlatformChange = (platform) => {
    setFormData(prev => {
      const platforms = prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
      
      return { ...prev, platforms }
    })
  }

  const validateUrl = (url) => {
    try {
      const urlObj = new URL(url)
      const hostname = urlObj.hostname.toLowerCase()
      
      if (hostname.includes('amazon')) {
        return 'amazon'
      } else if (hostname.includes('flipkart')) {
        return 'flipkart'
      }
      return null
    } catch {
      return null
    }
  }

  const handleUrlChange = (url) => {
    setFormData(prev => ({ ...prev, url }))
    
    // Auto-detect platform from URL
    const detectedPlatform = validateUrl(url)
    if (detectedPlatform) {
      setFormData(prev => ({
        ...prev,
        platforms: prev.platforms.includes(detectedPlatform)
          ? prev.platforms
          : [...prev.platforms, detectedPlatform]
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required'
    }

    if (!formData.url.trim()) {
      newErrors.url = 'Product URL is required'
    } else {
      const detectedPlatform = validateUrl(formData.url)
      if (!detectedPlatform) {
        newErrors.url = 'Please enter a valid Amazon or Flipkart URL'
      }
    }

    if (formData.platforms.length === 0) {
      newErrors.platforms = 'Please select at least one platform'
    }

    if (!formData.desiredPrice || parseFloat(formData.desiredPrice) <= 0) {
      newErrors.desiredPrice = 'Please enter a valid desired price'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error('Please fix the errors in the form')
      return
    }

    const product = {
      name: formData.name.trim(),
      url: formData.url.trim(),
      platforms: formData.platforms,
      desiredPrice: parseFloat(formData.desiredPrice),
      prices: {}
    }

    onAdd(product)
    toast.success('Product added successfully!')
    navigate('/')
  }

  return (
    <div className="add-product">
      <div className="add-product-container">
        <h2>Add Product to Track</h2>
        <p className="subtitle">Track prices on Amazon, Flipkart, or both</p>

        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-group">
            <label htmlFor="name">Product Name *</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., iPhone 15 Pro"
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="url">Product URL *</label>
            <input
              type="url"
              id="url"
              value={formData.url}
              onChange={(e) => handleUrlChange(e.target.value)}
              placeholder="https://www.amazon.in/... or https://www.flipkart.com/..."
              className={errors.url ? 'error' : ''}
            />
            {errors.url && <span className="error-message">{errors.url}</span>}
            <small className="form-hint">
              Enter the product URL from Amazon or Flipkart. The platform will be auto-detected.
            </small>
          </div>

          <div className="form-group">
            <label>Platforms to Track *</label>
            <div className="platforms-selector">
              <label className="platform-checkbox">
                <input
                  type="checkbox"
                  checked={formData.platforms.includes('amazon')}
                  onChange={() => handlePlatformChange('amazon')}
                />
                <span className="checkbox-label">
                  <span className="platform-icon amazon">A</span>
                  Amazon
                </span>
              </label>
              <label className="platform-checkbox">
                <input
                  type="checkbox"
                  checked={formData.platforms.includes('flipkart')}
                  onChange={() => handlePlatformChange('flipkart')}
                />
                <span className="checkbox-label">
                  <span className="platform-icon flipkart">F</span>
                  Flipkart
                </span>
              </label>
            </div>
            {errors.platforms && <span className="error-message">{errors.platforms}</span>}
            <small className="form-hint">
              You can track the same product on both platforms simultaneously
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="desiredPrice">Desired Price (₹) *</label>
            <input
              type="number"
              id="desiredPrice"
              value={formData.desiredPrice}
              onChange={(e) => setFormData({ ...formData, desiredPrice: e.target.value })}
              placeholder="e.g., 50000"
              min="0"
              step="0.01"
              className={errors.desiredPrice ? 'error' : ''}
            />
            {errors.desiredPrice && (
              <span className="error-message">{errors.desiredPrice}</span>
            )}
            <small className="form-hint">
              You'll be notified when the price drops to or below this amount
            </small>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => navigate('/')}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddProduct

