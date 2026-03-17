import React from 'react'
import HeroSaction from '../Home/heroSection'
import CustomHamper from '../Home/customerHamper'
import Seller from '../Home/seller'
import PromoGrid from '../Home/promoGrid'
import ShopByPrice from '../Home/NewArrivals'
import Feedback from '../Home/feedback'
import FestivalCategory from '../Home/festivcalCategory'



const Home = () => {
  return (
    <>
   <HeroSaction/>
   <FestivalCategory/>
   <CustomHamper/>
   <ShopByPrice/>
   
   <PromoGrid/>
   <Seller/>
   
    <Feedback/>
    </>
  )
}

export default Home
