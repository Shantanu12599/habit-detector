import './App.css'
import FeatureCard from './components/FeatureCard'
import PricingCard from './components/PricingCard'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'

function App() {

  const plans = [
    {
      plan: 'Free',
      price: '₹0',
      description: 'Track up to 3 habits'
    },
    {
      plan: 'Pro',
      price: '₹99/month',
      description: 'Unlimited habits and streaks'
    },
    {
      plan: 'Premium',
      price: '₹199/month',
      description: 'Analytics and premium features'
    }
  ]

return (
  <BrowserRouter>

    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/login">Login</Link>
    </nav>

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
    </Routes>

  </BrowserRouter>
)
}

export default App