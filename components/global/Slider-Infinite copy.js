import React, { useContext } from 'react';
import Center from './Center';
import Wrapper from './Featured/Wrapper';
import Link from 'next/link';
import Image from 'next/image';

function Slider() {
  
  return (
    // Carousel -> Group -> Card
    // Carousel -> Group -> Card
    <div className="w-full flex overflow-hidden">
        <div className='flex items-center animate-slider'>
            <div className='relative flex-[0_0_280px] h-[140px] overflow-hidden object-cover md:flex-[0_0_420px] md:h-[180px] lg:flex-[0_0_520px] lg:h-[220px]'>
                <Image
                    src="/Slide1.png"
                    alt="Product 1"
                    
                    className="object-cover"
                    fill
                    priority
                />
            </div>
            <div className='relative flex-[0_0_280px] h-[140px] overflow-hidden object-cover md:flex-[0_0_420px] md:h-[180px] lg:flex-[0_0_520px] lg:h-[220px]'>
                <Image
                    src="/Slide1.png"
                    alt="Product 1"
                    
                    className="object-cover"
                    fill
                    priority
                />
            </div>
            <div className='relative flex-[0_0_280px] h-[140px] overflow-hidden object-cover md:flex-[0_0_420px] md:h-[180px] lg:flex-[0_0_520px] lg:h-[220px]'>
                <Image
                    src="/Slide1.png"
                    alt="Product 1"
                    
                    className="object-cover"
                    fill
                    priority
                />
            </div>
            <div className='relative flex-[0_0_280px] h-[140px] overflow-hidden object-cover md:flex-[0_0_420px] md:h-[180px] lg:flex-[0_0_520px] lg:h-[220px]'>
                <Image
                    src="/Slide1.png"
                    alt="Product 1"
                    
                    className="object-cover"
                    fill
                    priority
                />
            </div>
            <div className='relative flex-[0_0_280px] h-[140px] overflow-hidden object-cover md:flex-[0_0_420px] md:h-[180px] lg:flex-[0_0_520px] lg:h-[220px]'>
                <Image
                    src="/Slide1.png"
                    alt="Product 1"
                    
                    className="object-cover"
                    fill
                    priority
                />
            </div>
            <div className='relative flex-[0_0_280px] h-[140px] overflow-hidden object-cover md:flex-[0_0_420px] md:h-[180px] lg:flex-[0_0_520px] lg:h-[220px]'>
                <Image
                    src="/Slide1.png"
                    alt="Product 1"
                    
                    className="object-cover"
                    fill
                    priority
                />
            </div>
        </div>
        <div 
            aria-hidden="true"
            className='flex items-center animate-slider'
       >
            <div className='relative flex-[0_0_280px] h-[140px] overflow-hidden object-cover md:flex-[0_0_420px] md:h-[180px] lg:flex-[0_0_520px] lg:h-[220px]'>
                <Image
                    src="/Slide1.png"
                    alt="Product 1"
                    
                    className="object-cover"
                    fill
                    priority
                />
            </div>
            <div className='relative flex-[0_0_280px] h-[140px] overflow-hidden object-cover md:flex-[0_0_420px] md:h-[180px] lg:flex-[0_0_520px] lg:h-[220px]'>
                <Image
                    src="/Slide1.png"
                    alt="Product 1"
                    
                    className="object-cover"
                    fill
                    priority
                />
            </div>
            <div className='relative flex-[0_0_280px] h-[140px] overflow-hidden object-cover md:flex-[0_0_420px] md:h-[180px] lg:flex-[0_0_520px] lg:h-[220px]'>
                <Image
                    src="/Slide1.png"
                    alt="Product 1"
                    
                    className="object-cover"
                    fill
                    priority
                />
            </div>
            <div className='relative flex-[0_0_280px] h-[140px] overflow-hidden object-cover md:flex-[0_0_420px] md:h-[180px] lg:flex-[0_0_520px] lg:h-[220px]'>
                <Image
                    src="/Slide1.png"
                    alt="Product 1"
                    
                    className="object-cover"
                    fill
                    priority
                />
            </div>
            <div className='relative flex-[0_0_280px] h-[140px] overflow-hidden object-cover md:flex-[0_0_420px] md:h-[180px] lg:flex-[0_0_520px] lg:h-[220px]'>
                <Image
                    src="/Slide1.png"
                    alt="Product 1"
                    
                    className="object-cover"
                    fill
                    priority
                />
            </div>
            <div className='relative flex-[0_0_280px] h-[140px] overflow-hidden object-cover md:flex-[0_0_420px] md:h-[180px] lg:flex-[0_0_520px] lg:h-[220px]'>
                <Image
                    src="/Slide1.png"
                    alt="Product 1"
                    
                    className="object-cover"
                    fill
                    priority
                />
            </div>
        </div>
    </div>
  );
}

export default Slider;
