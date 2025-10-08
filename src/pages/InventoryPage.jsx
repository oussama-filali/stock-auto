import React, { useState, useEffect } from 'react'

// Simulateur de base de données locale
const mockProducts = [
  {
    id: 'BEEF001',
    name: 'Entrecôte de bœuf',
    category: 'Frais',
    unit: 'kg',
    stock: 12.5,
    minStock: 5,
    maxTemp: 4,
    expiryDate: '2025-10-12',
    supplier: 'Boucherie Centrale',
    price: 28.50
  },
  {
    id: 'FRZN001', 
    name: 'Frites surgelées',
    category: 'Surgelé',
    unit: 'kg',
    stock: 25,
    minStock: 10,
    maxTemp: -18,
    expiryDate: '2025-12-15',
    supplier: 'McCain',
    price: 3.20
  },
  {
    id: 'VEG001',
    name: 'Salade iceberg',
    category: 'Légumes',
    unit: 'pièce',
    stock: 8,
    minStock: 5,
    maxTemp: 4,
    expiryDate: '2025-10-10',
    supplier: 'Maraîcher Local',
    price: 1.80
  },
  {
    id: 'DRINK001',
    name: 'Coca-Cola 1.5L',
    category: 'Boissons',
    unit: 'bouteille',
    stock: 24,
    minStock: 12,
    maxTemp: 20,
    expiryDate: '2026-03-15',
    supplier: 'Coca-Cola France',
    price: 2.10
  }
]

const InventoryPage = () => {
  const [products, setProducts] = useState(mockProducts)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = ['all', 'Frais', 'Surgelé', 'Légumes', 'Boissons', 'Épicerie']

  const filteredProducts = products.filter(product => {
    const matchesCategory = filter === 'all' || product.category === filter
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.id.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getStockStatus = (product) => {
    if (product.stock <= product.minStock) return 'critical'
    if (product.stock <= product.minStock * 1.5) return 'warning'
    return 'good'
  }

  const getStockColor = (status) => {
    switch (status) {
      case 'critical': return 'bg-red-100 text-red-800'
      case 'warning': return 'bg-yellow-100 text-yellow-800'
      case 'good': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const updateStock = (id, newStock) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, stock: Math.max(0, newStock) } : p
    ))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          📦 Inventaire Stock
        </h1>
        <p className="text-gray-600">
          Gestion en temps réel du stock restaurant
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="🔍 Rechercher un produit..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {cat === 'all' ? 'Tout' : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <div className="text-2xl font-bold text-blue-600">{products.length}</div>
          <div className="text-gray-600">Total Produits</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <div className="text-2xl font-bold text-red-600">
            {products.filter(p => getStockStatus(p) === 'critical').length}
          </div>
          <div className="text-gray-600">Stock Critique</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <div className="text-2xl font-bold text-yellow-600">
            {products.filter(p => getStockStatus(p) === 'warning').length}
          </div>
          <div className="text-gray-600">Stock Faible</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <div className="text-2xl font-bold text-green-600">
            {products.filter(p => getStockStatus(p) === 'good').length}
          </div>
          <div className="text-gray-600">Stock OK</div>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Produit
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Catégorie
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Péremption
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map(product => {
                const status = getStockStatus(product)
                return (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {product.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          ID: {product.id}
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full">
                        {product.category}
                      </span>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateStock(product.id, product.stock - 1)}
                          className="bg-red-500 text-white w-6 h-6 rounded-full text-xs hover:bg-red-600"
                        >
                          -
                        </button>
                        <span className="text-sm font-medium min-w-[60px] text-center">
                          {product.stock} {product.unit}
                        </span>
                        <button
                          onClick={() => updateStock(product.id, product.stock + 1)}
                          className="bg-green-500 text-white w-6 h-6 rounded-full text-xs hover:bg-green-600"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStockColor(status)}`}>
                        {status === 'critical' ? '🔴 Critique' : 
                         status === 'warning' ? '🟡 Faible' : '🟢 OK'}
                      </span>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(product.expiryDate).toLocaleDateString('fr-FR')}
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-3">
                        📝 Modifier
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        🛒 Commander
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default InventoryPage