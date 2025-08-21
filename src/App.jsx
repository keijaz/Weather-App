import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar/Navbar'
import SavedCities from './components/Pages/SavedCities';
import SettingsPage from './components/Pages/SettingsPage';
import HomePage from './components/Pages/HomePage';
import { useTheme } from './components/CustomHooks/useTheme';

const App = () => {
  useTheme()
  return (
    <div className='app'>
    <Navbar/>  
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/saved" element={<SavedCities />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>

    </div>
   
  )
}

export default App 