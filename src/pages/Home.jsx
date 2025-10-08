import React from 'react'

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🚀 Stock Auto - Gestion Intelligente
          </h1>
          <p className="text-xl text-gray-600">
            Scannez, gérez et automatisez votre inventaire avec des QR codes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold mb-2">Scanner QR</h3>
            <p className="text-gray-600">
              Scannez les codes QR de vos produits pour mettre à jour automatiquement le stock
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">📦</div>
            <h3 className="text-xl font-semibold mb-2">Gestion Stock</h3>
            <p className="text-gray-600">
              Suivez en temps réel les quantités, les entrées et les sorties de stock
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-xl font-semibold mb-2">Rapports PDF</h3>
            <p className="text-gray-600">
              Générez automatiquement des rapports de stock et des bons de commande
            </p>
          </div>
        </div>

        <div className="mt-12 bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-center mb-6">🎯 Prochaines étapes</h2>
          <ul className="space-y-3">
            <li className="flex items-center">
              <span className="text-green-500 mr-3">✅</span>
              <span>Configuration React + Vite + Tailwind terminée</span>
            </li>
            <li className="flex items-center">
              <span className="text-yellow-500 mr-3">🔄</span>
              <span>Configurer Supabase (base de données)</span>
            </li>
            <li className="flex items-center">
              <span className="text-gray-400 mr-3">⏳</span>
              <span>Créer la table des produits</span>
            </li>
            <li className="flex items-center">
              <span className="text-gray-400 mr-3">⏳</span>
              <span>Implémenter la logique de scan et mise à jour</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Home