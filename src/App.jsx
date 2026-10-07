import './App.css'
import FeatureCard from './components/FeatureCard'
import PricingCard from './components/PricingCard'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Features from './pages/Features'
import Pricing from './pages/Pricing'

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
  <Link to="/features">Features</Link> |{" "}
  <Link to="/pricing">Pricing</Link> |{" "}
  <Link to="/login">Login</Link>
   </nav>

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/features" element={<Features />} />
  <Route path="/pricing" element={<Pricing />} />
  <Route path="/login" element={<Login />} />
</Routes>

  </BrowserRouter>
)
}

export default App