
import './App.css'
import './Dashboard.css'
import './Pricing.css'
import './Responsive.css'
import './Legal.css'
import Footer from './components/Footer'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Features from './pages/Features'
import Pricing from './pages/Pricing'
import Dashboard from './pages/Dashboard'
import Register from './pages/Register'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'

import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/features" element={<Features />} />

          <Route path="/pricing" element={<Pricing />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/privacy" element={<Privacy />} />

          <Route path="/terms" element={<Terms />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
         <Footer />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
