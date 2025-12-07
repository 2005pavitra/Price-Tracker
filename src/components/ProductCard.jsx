import React from 'react'
import { toast } from 'react-toastify'
import './ProductCard.css'

const ProductCard = ({ product, onCheckPrice, onDelete, loading }) => {
  const { name, url, platforms, desiredPrice, prices, currentPrice, lastChecked } = product

  const formatPrice = (price) => {
    if (price === null || price === undefined || isNaN(price)) return 'N/A'
    return `₹${Number(price).toLocaleString('en-IN')}`
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Never'
    const date = new Date(dateString)
    return date.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getPriceStatus = () => {
    if (!currentPrice || !desiredPrice || isNaN(currentPrice) || isNaN(desiredPrice)) return null
    
    const current = Number(currentPrice)
    const desired = Number(desiredPrice)
    
    if (current <= desired) {
      return 'alert'
    } else if (current <= desired * 1.1) {
      return 'close'
    }
    return 'normal'
  }

  const priceStatus = getPriceStatus()

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to remove this product from tracking?')) {
      onDelete(product.id)
      toast.success('Product removed from tracking')
    }
  }

  return (
    <div className={`product-card ${priceStatus ? `product-card-${priceStatus}` : ''}`}>
      <div className="product-card-header">
        <h3 className="product-name">{name}</h3>
        <button className="btn-delete" onClick={handleDelete} title="Delete">
          ×
        </button>
      </div>

      <div className="product-url">
        <a href={url} target="_blank" rel="noopener noreferrer" className="product-link">
          View Product →
        </a>
      </div>

      <div className="platforms-badges">
        {platforms.map(platform => (
          <span key={platform} className={`platform-badge platform-${platform}`}>
            {platform.charAt(0).toUpperCase() + platform.slice(1)}
          </span>
        ))}
      </div>

      <div className="price-section">
        <div className="price-row">
          <span className="price-label">Desired Price:</span>
          <span className="price-value desired">{formatPrice(desiredPrice)}</span>
        </div>

        <div className="price-row">
          <span className="price-label">Current Price:</span>
          <span className={`price-value current ${priceStatus}`}>
            {formatPrice(currentPrice)}
          </span>
        </div>

        {platforms.length > 1 ? (
          <div className="platform-prices">
            {platforms.map(platform => (
              <div key={platform} className="platform-price-row">
                <span className="platform-name">{platform.charAt(0).toUpperCase() + platform.slice(1)}:</span>
                <span className="platform-price">
                  {formatPrice(prices?.[platform] || null)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          platforms.length === 1 && prices?.[platforms[0]] && (
            <div className="platform-prices">
              <div className="platform-price-row">
                <span className="platform-name">{platforms[0].charAt(0).toUpperCase() + platforms[0].slice(1)}:</span>
                <span className="platform-price">
                  {formatPrice(prices[platforms[0]])}
                </span>
              </div>
            </div>
          )
        )}

        {priceStatus === 'alert' && (
          <div className="price-alert">
            🎉 Price is below your desired price!
          </div>
        )}

        {priceStatus === 'close' && (
          <div className="price-close">
            ⚠️ Price is close to your desired price
          </div>
        )}
      </div>

      <div className="product-card-footer">
        <div className="last-checked">
          Last checked: {formatDate(lastChecked)}
        </div>
        <button
          className="btn-check-price"
          onClick={onCheckPrice}
          disabled={loading}
        >
          {loading ? 'Checking...' : 'Check Price'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard

