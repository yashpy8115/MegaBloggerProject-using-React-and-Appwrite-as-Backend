import React from 'react'

/**
 * Container Component
 * A layout wrapper component that centers content and limits its maximum width.
 * Useful for maintaining consistent spacing across different screen sizes.
 *
 * @param {node} children - The content to be wrapped inside the container.
 */
function Container({children}) {
  return (
    // 'w-full max-w-7xl mx-auto px-4' classes ensure the container spans full width 
    // but stops expanding at 7xl breakpoint, centers itself, and has horizontal padding.
    <div className='w-full max-w-7xl mx-auto px-4'>
        {children}
    </div>
  )
}

export default Container