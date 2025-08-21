import React from 'react'
import ThemeOption from '../UI/ThemeOption'
import Button from '../UI/Button'

export default function settings() {
  return (
    <div className='weather'>
      <div className='change-theme'>Change theme</div>

      <div className='theme-options'>
        <ThemeOption theme="blue"/>
        <ThemeOption theme="orange"/>
        <ThemeOption theme="purple"/> 
        <ThemeOption theme="red"/>
        <ThemeOption theme="yellow"/> 
        <ThemeOption theme="pink"/> 
      </div>
      <div><br></br></div>
      
      <Button
        buttonName={'Reset All'}
        func={() => {
          localStorage.clear();
          window.location.reload();
        }}
        />
      
    </div>
  )
}
