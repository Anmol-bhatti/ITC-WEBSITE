import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout'
import Home from '../pages/home/Home'
import Blogs from '../pages/home/Blog/Blogs'
import Shop from '../pages/home/ShopProduct/ShopByProduct'
import Contact from '../pages/home/contactus/Contact'
import Sensors from '../pages/home/products/Sensors'
import Microcontrollers from '../pages/home/products/microcontrollers'
import Connectivity from '../pages/home/products/Connectivity'
import Industrial from '../pages/home/products/Industrial'
import Display from '../pages/home/products/Display'
import Biometrics from '../pages/home/products/Biometrics'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Home />
      },

      {
        path: "/blog",
        element: <Blogs />
      },

      {
        path: "/shop",
        element: <Shop />
      },

      {
        path: "/contact",
        element: <Contact />
      },

      {
        path: "/sensors",
        element: <Sensors />
      },

      {
        path: "/microcontrollers",
        element: <Microcontrollers />
      },

      {
        path: "/connectivity",
        element: <Connectivity />
      },

      {
        path: "/industrial",
        element: <Industrial />
      },

      {
        path: "/displays",
        element: <Display />
      },

      {
          path : "/biometrics",
          element :<Biometrics/>
        },
    ]
  }
])
export default router

