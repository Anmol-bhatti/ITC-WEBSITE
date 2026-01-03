import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'
const AppLayout = () => {
  return (
    <>
      <div>
        <Header/>
      </div>
      <div className=''>
        <Outlet/>
      </div>
      <div className=''>
        <Footer/>
      </div>
    </>
  )
}

export default AppLayout
