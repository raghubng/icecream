import React, { useEffect } from 'react'
import Bgimage from '../assets/herobanner-D00dzXuB.jpg'
import Gallery1 from '../assets/gallery1.jpg'
import Gallery2 from '../assets/gallery2.jpg'
import Gallery3 from '../assets/gallery3.jpg'
import Gallery4 from '../assets/gallery4.jpg'
import Gallery5 from '../assets/gallery5.jpg'
import Gallery6 from '../assets/gallery6.jpg'

const Banner = () => {
  useEffect(() => {
    // Initialize AOS library
 
      AOS.init({
        offset: 200,
        duration: 600,
        easing: 'ease-in-sine',
        delay: 100,
      });
   
  }, []);

  return (
<div id="hero" class="w-full bg-cover bg-center" style={{backgroundImage: `url(${Bgimage})`}}>
 <div class="lg:w-[80%] w-[90%] m-auto lg:h-[800px] lg:py-[0px] py-[40px] h-fit flex flex-col justify-center lg:items-start items-center gap-6">
  <h1 class="lg:text-[80px] text-[60px] font-Lobster text-red-600 font-semibold leading-[70px] aos-init" data-aos="zoom-in" data-aos-delay="200">Ice Cream Shop</h1>
  <h1 class="text-[30px] uppercase aos-init" data-aos="zoom-in" data-aos-delay="400">ICE CREAM MENU</h1>
<div class="grid lg:grid-cols-3 grid-cols-1 gap-3 lg:w-[60%] w-full mt-3 aos-init" data-aos="slide-up" data-aos-delay="500">
  <img src={Gallery1} alt="gallery img" class="lg:w-[400px] w-full lg:h-[200px]"/>
  <img src={Gallery2} alt="gallery img" class="lg:w-[400px] w-full lg:h-[200px]"/>
  <img src={Gallery3} alt="gallery img" class="lg:w-[400px] w-full lg:h-[200px]"/>
  <img src={Gallery4} alt="gallery img" class="lg:w-[400px] w-full lg:h-[200px]"/>
  <img src={Gallery5} alt="gallery img" class="lg:w-[400px] w-full lg:h-[200px]"/>
  <img src={Gallery6} alt="gallery img" class="lg:w-[400px] w-full lg:h-[200px]"/>
  </div>

  </div>
  </div>
  )
}

export default Banner