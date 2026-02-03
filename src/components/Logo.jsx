import React from 'react'
import reactLogo from '../assets/react.svg'

/**
 * Logo Component
 * Displays the application logo (React logo from assets).
 * 
 * @param {string} width - Optional width for the logo. Default is '100px'.
 */
function Logo({width = '100px'}) {
  return (
    <img 
      src={reactLogo} 
      alt="Logo" 
      style={{ width }} 
      className="hover:opacity-80 transition-opacity"
    />
  )
}

export default Logo