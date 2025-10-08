import React, { useState } from 'react'
import QRScanner from '../components/QRScanner'

const ScannerPage = () => {
  const [lastScan, setLastScan] = useState(null)
  const [scanHistory, setScanHistory] = useState([])

  const handleScanSuccess = (decodedText, decodedResult) => {
    const scanData = {
      id: Date.now(),
      text: decodedText,
      timestamp: new Date().toLocaleString('fr-FR'),
      result: decodedResult
    }
    
    setLastScan(scanData)
    setScanHistory(prev => [scanData, ...prev.slice(0, 4)]) // Keep only last 5 scans
    
    // 🔥 Ici tu pourras ajouter la logique pour:
    // 1. Chercher le produit dans Supabase
    // 2. Mettre à jour le stock
    // 3. Enregistrer la transaction
    console.log('🎯 Produit scanné:', decodedText)
  }

  const handleScanError = (error) => {
    console.warn('⚠️ Erreur de scan:', error)
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            📱 Scanner QR Code
          </h1>
          <p className="text-gray-600">
            Pointez la caméra vers un QR code pour scanner un produit
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Scanner Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <QRScanner 
              onScanSuccess={handleScanSuccess}
              onScanError={handleScanError}
            />
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {/* Last scan */}
            {lastScan && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4 text-green-600">
                  ✅ Dernier scan
                </h3>
                <div className="space-y-2">
                  <p><strong>Code:</strong> {lastScan.text}</p>
                  <p><strong>Heure:</strong> {lastScan.timestamp}</p>
                </div>
                
                {/* Action buttons */}
                <div className="flex space-x-2 mt-4">
                  <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    📦 Voir produit
                  </button>
                  <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                    ➕ Ajouter stock
                  </button>
                  <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                    ➖ Retirer stock
                  </button>
                </div>
              </div>
            )}

            {/* Scan history */}
            {scanHistory.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4">📝 Historique des scans</h3>
                <div className="space-y-3">
                  {scanHistory.map(scan => (
                    <div key={scan.id} className="border-l-4 border-blue-400 pl-4 py-2">
                      <p className="font-mono text-sm">{scan.text}</p>
                      <p className="text-xs text-gray-500">{scan.timestamp}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">
                💡 Instructions
              </h3>
              <ul className="space-y-2 text-blue-700 text-sm">
                <li>• Assurez-vous que la caméra est autorisée</li>
                <li>• Pointez directement vers le QR code</li>
                <li>• Maintenez stable pendant quelques secondes</li>
                <li>• Le scan se fera automatiquement</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ScannerPage