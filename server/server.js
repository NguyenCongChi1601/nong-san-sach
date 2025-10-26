const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 Nông Sản Sạch API đang chạy!',
    timestamp: new Date().toISOString()
  });
});

// Products API
app.get('/api/products', (req, res) => {
  res.json({ 
    message: 'Danh sách sản phẩm',
    products: [
      { id: 1, name: 'Rau sạch', price: 15000 },
      { id: 2, name: 'Trái cây', price: 25000 }
    ] 
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    server: 'Nông Sản Sạch API',
    time: new Date().toISOString()
  });
});

// Khởi chạy server
app.listen(PORT, () => {
  console.log(`✅ Server đang chạy tại: http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});