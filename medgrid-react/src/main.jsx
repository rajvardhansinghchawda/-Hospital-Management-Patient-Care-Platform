import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import './style.css'
import App from './App.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import PatientPortal from './pages/PatientPortal/PatientPortal.jsx'
import AdminPortal from './pages/AdminPortal/AdminPortal.jsx'
import SupervisorPortal from './pages/SupervisorPortal/SupervisorPortal.jsx'
import ReceptionPortal from './pages/ReceptionPortal/ReceptionPortal.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/patient-portal" element={<PatientPortal />} />
        <Route path="/admin-portal" element={<AdminPortal />} />
        <Route path="/supervisor-portal" element={<SupervisorPortal />} />
        <Route path="/reception-portal" element={<ReceptionPortal />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
