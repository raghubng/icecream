import React from 'react'
import classic from '../assets/about1.png'
import cakes from '../assets/about2.png'
import vegan from '../assets/about3.png'

const Experts = () => {
  return (
    <>
   <div id="about" class="w-full lg:px-[120px] px-[20px] py-[80px] bg-gray-600 flex lg:flex-row flex-col justify-center items-start gap-[70px]">
    <div class="flex flex-col justify-center items-start gap-[30px]">
    <h1 class="text-white text-[45px] font-semibold font-Lobster">What We Do</h1>
    <p class="text-[18px] text-white text-justify">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem officiis libero deleniti ad atque? Molestias ab ea itaque nobis ex. <br/>Odit consequuntur nobis facilis itaque, tempore eos quas ratione corporis.</p>
    <button className="bg-red-600 px-10 py-3 text-white rounded-full font-semibold">REACH US</button>
    </div>

     <div class="flex flex-col justify-center items-center gap-4 aos-init aos-animate" data-aos="zoom-in" data-aos-delay="400"><img src={classic} alt="about img" class="rounded-full w-[150px]"/><h1 class="text-white text-3xl font-Lobster">Classic</h1><p class="text-[18px] text-white text-center">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptate, maiores!</p></div>
    <div class="flex flex-col justify-center items-center gap-4 aos-init aos-animate" data-aos="zoom-in" data-aos-delay="600"><img src={cakes} alt="about img" class="rounded-full w-[150px]"/><h1 class="text-white text-3xl font-Lobster">Cakes</h1><p class="text-[18px] text-white text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor, accusamus?</p></div>
   <div class="flex flex-col justify-center items-center gap-4 aos-init aos-animate" data-aos="zoom-in" data-aos-delay="800"><img src={vegan} alt="about img" class="rounded-full w-[150px]"/><h1 class="text-white text-3xl font-Lobster">Vegan</h1><p class="text-[18px] text-white text-center">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor, accusamus?</p></div>
  </div>
 </> 
  
  )
}

export default Experts