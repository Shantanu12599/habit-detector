import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Features from './pages/Features'
import Pricing from './pages/Pricing'

function App() {


return (
  <BrowserRouter>

<nav className="navbar">
  <h2 className="logo">Habit Detector</h2>

    <div className="nav-links">
    <Link to="/">Home</Link>
    <Link to="/features">Features</Link>
    <Link to="/pricing">Pricing</Link>
    <Link to="/login">Login</Link>
  </div>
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