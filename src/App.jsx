import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import ProductList from './components/ProductList'
import AddProduct from './components/AddProduct'
import './App.css'

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    // Load products from localStorage on mount
    const savedProducts = localStorage.getItem('trackedProducts')
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts))
    }
  }, [])

  useEffect(() => {
    // Save products to localStorage whenever products change
    localStorage.setItem('trackedProducts', JSON.stringify(products))
    
    // Check for price alerts
    products.forEach(product => {
      checkPriceAlerts(product)
    })
  }, [products])

  const checkPriceAlerts = (product) => {
    const { desiredPrice, currentPrice, name } = product
    
    if (currentPrice && desiredPrice && currentPrice <= desiredPrice) {
      // Check if notification already shown for this price drop
      const alertKey = `${product.id}-${currentPrice}`
      const lastAlert = localStorage.getItem(alertKey)
      
      if (!lastAlert) {
        // Show notification
        const notification = new Notification('Price Alert! 🎉', {
          body: `${name} is now ₹${currentPrice}! Your desired price was ₹${desiredPrice}`,
          icon: '/favicon.ico'
        })
        
        localStorage.setItem(alertKey, Date.now().toString())
      }
    }
  }

  const addProduct = (product) => {
    const newProduct = {
      id: Date.now().toString(),
      ...product,
      prices: product.prices || {},
      addedAt: new Date().toISOString(),
      currentPrice: null,
      lastChecked: null
    }
    setProducts([...products, newProduct])
  }

  const updateProductPrice = (productId, platform, price) => {
    setProducts(products.map(product => {
      if (product.id === productId) {
        const currentPrices = product.prices || {}
        const priceNum = Number(price)
        
        // Only update if price is valid
        if (isNaN(priceNum) || priceNum <= 0) {
          return product
        }
        
        const updatedPrices = { ...currentPrices, [platform]: priceNum }
        const allPrices = Object.values(updatedPrices).filter(p => p !== null && p !== undefined && !isNaN(p) && p > 0)
        
        // If only one platform, use that price. Otherwise, use minimum
        let minPrice = null
        if (allPrices.length === 1) {
          minPrice = allPrices[0]
        } else if (allPrices.length > 1) {
          minPrice = Math.min(...allPrices)
        }
        
        return {
          ...product,
          prices: updatedPrices,
          currentPrice: minPrice,
          lastChecked: new Date().toISOString()
        }
      }
      return product
    }))
  }

  const deleteProduct = (productId) => {
    setProducts(products.filter(product => product.id !== productId))
  }

  const requestNotificationPermission = () => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }

  useEffect(() => {
    requestNotificationPermission()
  }, [])

  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              <h1>💰 Price Tracker</h1>
            </Link>
            <div className="nav-links">
              <Link to="/" className="nav-link">Products</Link>
              <Link to="/add" className="nav-link">Add Product</Link>
            </div>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={
                <ProductList 
                  products={products} 
                  onUpdatePrice={updateProductPrice}
                  onDelete={deleteProduct}
                />
              } 
            />
            <Route 
              path="/add" 
              element={<AddProduct onAdd={addProduct} />} 
            />
          </Routes>
        </main>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </div>
    </Router>
  )
}

export default App

