import React from 'react'
import whyus from '../assets/whyus.jpg'
import frame from '../assets/frame.png'
import contact from '../assets/contact.png'


const NewsLetter = () => {
  return (
    <>
   <div id="whyus" class="w-full lg:px-[170px] px-[20px] py-[80px] bg-gray-300 flex lg:flex-row flex-col justify-center items-start">
    <div data-aos="slide-right" data-aos-delay="200" class="lg:w-[50%] w-full flex flex-col justify-center items-start lg:p-[60px] p-[30px] gap-8 bg-white lg:h-[550px] h-fit aos-init aos-animate"><h1 class="text-[55px] font-semibold font-Lobster">Why Us</h1><p class="text-[18px] text-justify">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit maiores inventore repudiandae ipsam doloribus aliquam ex rerum, quos tempora, cumque commodi, voluptatem eum architecto. Pariatur voluptatum harum at esse, ea consectetur doloremque adipisci ipsam dolorem nihil? Explicabo harum maxime molestiae.</p><button class="bg-red-600 px-10 py-3 text-white rounded-full font-semibold">REACH US</button></div>
    <div data-aos="slide-left" data-aos-delay="200" class="lg:w-[50%] w-full lg:h-[550px] h-[400px] aos-init aos-animate"><img src={whyus} alt="" class="bg-cover bg-center w-full lg:h-[550px] h-auto"/></div>
    </div>

    <div id="shop" class="w-full lg:px-[170px] px-[20px] lg:pt-[150px] pt-[60px] pb-[0px] bg-gray-300 flex lg:flex-row flex-col justify-center items-start"><div class="lg:w-[50%] w-full"><img data-aos="slide-right" data-aos-delay="200" src={frame} alt="" class="z-10 aos-init"/></div>
    <div class="lg:w-[50%] w-full z-20 flex flex-col justify-center items-start lg:gap-[100px] gap-[70px] lg:ml-[-50px] lg:mt-[-60px]"><div data-aos="slide-down" data-aos-delay="400" class="bg-red-600 p-12 lg:w-[70%] w-full flex flex-col justify-center items-start gap-5 aos-init"><h1 class="text-white text-[30px] font-Lobster">Online Shop</h1><p class="text-white text-[50px] font-light leading-[50px]">Ice cream delivery to all 50 states</p></div><div data-aos="slide-up" data-aos-delay="400" class="bg-white lg:p-12 p-8 lg:w-[90%] w-full flex flex-col justify-center items-start gap-[45px] aos-init"><h1 class="text-[65px] font-Lobster leading-[65px]">Ice cream &amp; vegan ice cream</h1><p class="text-[20px]">Massa ultricies mi quis hendrerit. Ac ut consequat semper viverra nam. Libero id faucibus nisl tincidunt eget nullam non nisi est. Arcu odio ut sem nulla. Amet tellus cras adipiscing enim. Et magnis dis parturient montes. Imperdiet sed euismod nisi porta lorem mollis.</p><button class="bg-red-600 px-10 py-3 text-white rounded-full font-semibold">REACH US</button></div></div>
    </div>
    <div id="contact" class="w-full bg-gray-300 lg:px-[170px] px-[20px] lg:pt-[150px] pt-[70px] pb-[100px] flex flex-col justify-center items-center gap-[150px]">
    <div class="lg:w-[60%] w-full flex flex-col justify-center items-center gap-6 aos-init aos-animate"><h1 class="font-Lobster text-[55px] leading-[60px] text-center">Order Preparation</h1>
    <div class="bg-red-600 h-2 w-[100px]"></div>
    <p class="text-[20px] text-center mb-[30px] leading-[40px]">Pick-up orders made before 4 p.m. can be ready for SAME DAY PICK UP. Please indicate your preferred pick-up date and time prior to checking out. We will send a notification as soon as your order is ready for pick up. </p>
    <div class="flex justify-center items-center gap-4"><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" class="fill-red-600 lg:size-10 size-7" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M280 0C408.1 0 512 103.9 512 232c0 13.3-10.7 24-24 24s-24-10.7-24-24c0-101.6-82.4-184-184-184c-13.3 0-24-10.7-24-24s10.7-24 24-24zm8 192a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm-32-72c0-13.3 10.7-24 24-24c75.1 0 136 60.9 136 136c0 13.3-10.7 24-24 24s-24-10.7-24-24c0-48.6-39.4-88-88-88c-13.3 0-24-10.7-24-24zM117.5 1.4c19.4-5.3 39.7 4.6 47.4 23.2l40 96c6.8 16.3 2.1 35.2-11.6 46.3L144 207.3c33.3 70.4 90.3 127.4 160.7 160.7L345 318.7c11.2-13.7 30-18.4 46.3-11.6l96 40c18.6 7.7 28.5 28 23.2 47.4l-24 88C481.8 499.9 466 512 448 512C200.6 512 0 311.4 0 64C0 46 12.1 30.2 29.5 25.4l88-24z"></path></svg><h1 class="lg:text-4xl text-3xl  font-Lobster text-center">+91 890 989 1029</h1>
    </div>
    </div>
    <div class="w-full flex lg:flex-row flex-col justify-center items-start mt-[40px] lg:gap-[0px] gap-[60px]"><div data-aos="zoom-in" data-aos-delay="400" class="lg:w-[40%] w-full bg-white lg:p-12 p-7 flex flex-col justify-center items-start gap-6 lg:h-[520px] h-fit z-20 aos-init aos-animate"><h1 class="text-[50px] font-Lobster leading-[50px]">Ice Cream layer cakes!</h1><p class="text-[20px]">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p><button class="bg-red-600 px-10 py-3 text-white rounded-full font-semibold">REACH US</button></div><div data-aos="zoom-in" data-aos-delay="400" class="lg:w-[80%] w-full z-10 aos-init aos-animate"><img src={contact} alt="" class="lg:mt-[-190px] lg:ml-[-50px] bg-cover bg-center"/></div></div>

    </div>
    </>
  )
}

export default NewsLetter