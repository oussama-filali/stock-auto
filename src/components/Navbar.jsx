import React from 'react'

const Navbar = ({ currentPage, setCurrentPage }) => {
  const menuItems = [
    { id: 'home', label: 'Accueil', icon: '🏠' },
    { id: 'scanner', label: 'Scanner', icon: '📱' },
    { id: 'inventory', label: 'Stock', icon: '📦' },
    { id: 'orders', label: 'Commandes', icon: '📋' }
  ]

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold">📊 Stock Auto</span>
          </div>
          
          <div className="flex space-x-4">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-100 hover:bg-blue-500 hover:text-white'
                }`}
              >
                <span className="mr-1">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar