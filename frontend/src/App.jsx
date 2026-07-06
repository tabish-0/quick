import { useState, useEffect } from 'react'

function App() {
  const [backendNumber, setBackendNumber] = useState(null)

  useEffect(() => {
    // Page load hote hi backend se data fetch karega
    fetch('http://localhost:8000/api/number')
      .then(response => response.json())
      .then(data => setBackendNumber(data.number))
      .catch(error => console.error("Error fetching data:", error))
  }, []) // Khali array matlab sirf ek baar chalega

  return (
    <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'sans-serif' }}>
      <h1>Backend Se Aaya Number:</h1>
      
      {/* Jab tak data nahi aata, loading dikhayega */}
      {backendNumber !== null ? (
        <h2 style={{ fontSize: '80px', color: '#007BFF', margin: '20px 0' }}>
          {backendNumber}
        </h2>
      ) : (
        <p>Data load ho raha hai...</p>
      )}
    </div>
  )
}

export default App