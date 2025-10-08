import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ScannerPage from './pages/ScannerPage'
import InventoryPage from './pages/InventoryPage'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />
      case 'scanner':
        return <ScannerPage />
      case 'inventory':
        return <InventoryPage />
      case 'orders':
        return <div className="p-8 text-center">
          <h2 className="text-2xl">📋 Commandes - En développement</h2>
        </div>
      default:
        return <Home />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderPage()}
    </div>
  )
}

export default App
