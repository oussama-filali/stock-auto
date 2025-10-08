import React, { useState, useRef, useEffect } from 'react'
import { Html5QrcodeScanner } from 'html5-qrcode'

const QRScanner = ({ onScanSuccess, onScanError }) => {
  const [scanResult, setScanResult] = useState(null)
  const qrCodeRegionId = "qr-reader"

  useEffect(() => {
    const html5QrcodeScanner = new Html5QrcodeScanner(
      qrCodeRegionId,
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0,
      },
      false
    )

    const onScanSuccessHandler = (decodedText, decodedResult) => {
      setScanResult(decodedText)
      if (onScanSuccess) {
        onScanSuccess(decodedText, decodedResult)
      }
      html5QrcodeScanner.clear()
    }

    const onScanErrorHandler = (error) => {
      if (onScanError) {
        onScanError(error)
      }
    }

    html5QrcodeScanner.render(onScanSuccessHandler, onScanErrorHandler)

    return () => {
      html5QrcodeScanner.clear().catch(error => {
        console.error("Failed to clear html5QrcodeScanner.", error)
      })
    }
  }, [onScanSuccess, onScanError])

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Scanner QR Code</h2>
      <div id={qrCodeRegionId} className="border rounded-lg"></div>
      
      {scanResult && (
        <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
          <strong>Résultat:</strong> {scanResult}
        </div>
      )}
    </div>
  )
}

export default QRScanner