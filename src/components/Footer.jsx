import React from 'react'

export default function Footer() {
  return (
    <div className='bg-black px-5 lg:px-28 py-3 lg:py-6 flex items-center justify-between mt-16'>
      <img className='invert h-8 lg:h-12' src="/assets/houn-logo.png" alt="Houn Punreay Logo" />

      <div className='text-white lg:font-semibold lg:text-sm font-normal text-[10px] text-right lg:space-y-3'>
        <p>@ 2026 Houn Punreay</p>
        <p>Made by -HP</p>
      </div>
    </div>
  )
}
