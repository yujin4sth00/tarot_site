import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import TarotReadingPage from './pages/TarotReadingPage'
import FortunePage from './pages/FortunePage'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/reading" element={<TarotReadingPage />} />
        <Route path="/fortune" element={<FortunePage />} />
      </Routes>
    </BrowserRouter>
  )
}
