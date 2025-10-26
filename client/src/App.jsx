import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(response => response.json())
      .then(data => setMessage(data.message))
      .catch(error => {
        console.error('Lỗi kết nối API:', error)
        setMessage('Lỗi kết nối API')
      })
  }, [])

  return (
    <div className="App">
      <header className="App-header">
        <h1>🌱 Nông Sản Sạch</h1>
        <p>Website bán nông sản chất lượng cao</p>
        <div className="card">
          <p>API Status: {message}</p>
        </div>
      </header>
    </div>
  )
}

export default App