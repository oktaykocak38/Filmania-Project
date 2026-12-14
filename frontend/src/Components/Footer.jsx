import React from 'react'

const Footer = () => {
  return (
    <footer className='border-t border-white/5 py-8 text-center text-sm text-zinc-500'>
        &copy; {new Date().getFullYear()} Filmania • Node.js ile geliştirildi

    </footer>
  )
}

export default Footer