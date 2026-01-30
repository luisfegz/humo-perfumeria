import React, { useContext } from 'react';
import Center from './Center';
import Wrapper from './Featured/Wrapper';
import Link from 'next/link';


function Slider() {
  
  return (
    // Carousel -> Group -> Card
    // Carousel -> Group -> Card
    <div className="my-[100px] mx-auto w-[90%] border-[5px] border-red-500 flex overflow-hidden">
        <div className='flex items-center animate-slider'>
            <div className='flex-[0_0_5em] h-[5em] p-[1em] bg-[cornflowerblue] text-[3rem] rounded-[0.2em] text-center content-center'>1</div>
            <div className='flex-[0_0_5em] h-[5em] p-[1em] bg-[cornflowerblue] text-[3rem] rounded-[0.2em] text-center content-center'>2</div>
            <div className='flex-[0_0_5em] h-[5em] p-[1em] bg-[cornflowerblue] text-[3rem] rounded-[0.2em] text-center content-center'>3</div>
            <div className='flex-[0_0_5em] h-[5em] p-[1em] bg-[cornflowerblue] text-[3rem] rounded-[0.2em] text-center content-center'>4</div>
            <div className='flex-[0_0_5em] h-[5em] p-[1em] bg-[cornflowerblue] text-[3rem] rounded-[0.2em] text-center content-center'>5</div>
            <div className='flex-[0_0_5em] h-[5em] p-[1em] bg-[cornflowerblue] text-[3rem] rounded-[0.2em] text-center content-center'>6</div>
        </div>
        <div 
            aria-hidden="true"
            className='flex items-center animate-slider'
        >
            <div className='flex-[0_0_5em] h-[5em] p-[1em] bg-[cornflowerblue] text-[3rem] rounded-[0.2em] text-center content-center'>1</div>
            <div className='flex-[0_0_5em] h-[5em] p-[1em] bg-[cornflowerblue] text-[3rem] rounded-[0.2em] text-center content-center'>2</div>
            <div className='flex-[0_0_5em] h-[5em] p-[1em] bg-[cornflowerblue] text-[3rem] rounded-[0.2em] text-center content-center'>3</div>
            <div className='flex-[0_0_5em] h-[5em] p-[1em] bg-[cornflowerblue] text-[3rem] rounded-[0.2em] text-center content-center'>4</div>
            <div className='flex-[0_0_5em] h-[5em] p-[1em] bg-[cornflowerblue] text-[3rem] rounded-[0.2em] text-center content-center'>5</div>
            <div className='flex-[0_0_5em] h-[5em] p-[1em] bg-[cornflowerblue] text-[3rem] rounded-[0.2em] text-center content-center'>6</div>
        </div>
    </div>
  );
}

export default Slider;
