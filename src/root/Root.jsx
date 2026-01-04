import React from 'react'
import Navbar from '../component/header/Navbar'
import { Outlet } from 'react-router'
import Footer from '../component/footer/Footer'

export default function Root() {
  return (
    <div>
        <Navbar></Navbar>
        <Outlet></Outlet>
        <Footer></Footer>
    </div>
  )
}


