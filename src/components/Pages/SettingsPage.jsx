import React from 'react'
import ThemeOption from '../UI/ThemeOption'
import Button from '../UI/Button'

export default function settings() {
  return (
    <div className='weather'>
      {/* <h1 className='settings'>Settings</h1> */}
      <h2 className='change-theme'>Change theme</h2>

      <div className='theme-options'>
        <ThemeOption theme="blue"/>
        <ThemeOption theme="orange"/>
        <ThemeOption theme="purple"/> 
        <ThemeOption theme="red"/>
        <ThemeOption theme="yellow"/> 
      </div>
      <div><br></br></div>
      
      <Button
        buttonName={'Reset'}
        func={() => {
          localStorage.clear();
          window.location.reload();
        }}
        />

 

      {/* <ThemeOption/> */}
      
    </div>
  )
}
