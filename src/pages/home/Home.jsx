import React from 'react';
import hero1 from '../../assets/hero1.jpg';
import HeroSection from './herosection/Herosection';
import Products from './products/Products';
import Product_first from './products/Product_first';
const Home = () => {
  return (
   <>
      <HeroSection/>
      <Products/>
      <Product_first/>
   </>
  )
}

export default Home;