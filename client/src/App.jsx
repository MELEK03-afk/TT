import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import HeaderBar from './pages/HeaderBar'
import HomePage from './pages/HomePage'
import RegisterPage from './pages/RegisterPage'
import ProfilePage from './pages/ProfilePage'
import DashboardPage from './pages/ManagementDashboard'
import DashboardHome from './pages/MangmenetHome'
import './App.css'
import TicketsPage from './pages/TicketsPage'
import ReclamationPage from './pages/ReclamationPage'
import UserBord from './pages/UserBord'

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const user=JSON.parse(localStorage.getItem('user'))
  

  
  if (!user) {
    return <Navigate to="/login" replace />
  }
  
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />
  }
  
  return children
}

function App() {
  return (
    <Router>
      <Toaster />
      <HeaderBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<RegisterPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/tickets" element={<TicketsPage />}/> 
        <Route path="/profile" element={<ProfilePage />}/>
        {/* Add more routes as needed */}
        <Route path='/dashboard' element={<DashboardPage/>}>
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<DashboardHome />} />
          <Route path='user' element={<UserBord/>}/>
          <Route path='reclamation' element={<ReclamationPage/>}/>
        </Route>

        
      </Routes>
    </Router>
  )
}

export default App