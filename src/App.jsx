import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Features from './pages/Features'
import Pricing from './pages/Pricing'
import Dashboard from './pages/Dashboard'
import Register from './pages/Register'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

function App() {


return (
  <BrowserRouter>
   <AuthProvider>
<nav className="navbar">
  <h2 className="logo">Habit Detector</h2>

    <div className="nav-links">
    <Link to="/">Home</Link>
    <Link to="/features">Features</Link>
    <Link to="/pricing">Pricing</Link>
    <Link to="/dashboard">Dashboard</Link>
    <Link to="/login">Login</Link>
  </div>
</nav>

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/features" element={<Features />} />
  <Route path="/pricing" element={<Pricing />} />
  <Route path="/login" element={<Login />} />
  <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
  <Route path="/register" element={<Register />} />
</Routes>
   </AuthProvider>
  </BrowserRouter>
)
}

export default App