import React from 'react';
import google from '../../assets/google-play.png';
import app from '../../assets/app-store.png'
import hero from '../../assets/hero.png'

const Banner = () => {
    return (
      <div className="bg-[#f5f4f4]">
        <div className="w-11/12 mx-auto pt-8">
          {/* section top */}
          <div>
            <h2 className='text-7xl text-center font-bold p-4'>
              We Build <br /> <span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Productive</span> Apps
            </h2>
            <p className='text-center text-md text-gray-500'>
              At HERO.IO , we craft innovative apps designed to make everyday
              life simpler, smarter, and more exciting. <br /> Our goal is to turn your
              ideas into digital experiences that truly make an impact.
            </p>
            <div className='flex justify-center items-center gap-5 m-10'>
                <a className='flex justify-center items-center rounded-xl p-3 border-2 border-r-orange-300' href="">
              <img src={google} alt="google play stor logo" />
              <span className='font-semibold text-xl px-2'> Google Play</span>
            </a>
            <a className='flex justify-center items-center  rounded-xl p-3 border-2 border-r-orange-300' href="">
              <img src={app} alt=" app store logo" />
              <span className='font-semibold text-xl px-2'> App Store</span>
            </a>
            </div>
          </div>
          {/* section Bottom */}
          <div className=' grid justify-center pt-4'>
            <img src={hero} alt="banner hero img" />
          </div>
        </div>
      </div>
    );
};

export default Banner;