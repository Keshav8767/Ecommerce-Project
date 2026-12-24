import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import axios from 'axios';
import { AuthProvider } from './contexts/AuthContext';
import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import { OrdersPage } from './pages/orders/OrdersPage'
import { TrackingPage } from './pages/TrackingPage'
import { LoginPage } from './pages/auth/LoginPage'
import { SignupPage } from './pages/auth/SignupPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { Footer } from './components/Footer'
import './App.css'

window.axios = axios;

function App() {
  const [cart, setCart] = useState([]);

  const loadCart = async () => {
    const response = await axios.get('/api/cart-items?expand=product')
    setCart(response.data);
  }

  useEffect(() => {
    loadCart();
  }, [])

  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<HomePage cart={cart} loadCart={loadCart} />}></Route>
        <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />}></Route>
        <Route path="orders" element={<OrdersPage cart={cart} loadCart={loadCart} />}></Route>
        <Route path="tracking/:orderId/:productId" element={<TrackingPage cart={cart} />}></Route>
        <Route path="login" element={<LoginPage cart={cart} />}></Route>
        <Route path="signup" element={<SignupPage cart={cart} />}></Route>
        <Route path="*" element={<NotFoundPage cart={cart} />}></Route>
      </Routes>
      <Footer />
    </AuthProvider>
  )
}

export default App
