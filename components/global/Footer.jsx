import React from "react";
import ItemsContainer from "./ItemsContainer";

const Footer = () => {
    return (
        <footer className="border-t-2 border-x-0 border-zinc-700 bg-black text-white w-full">
            <div className="md:flex md:justify-between md:items-center sm:px-12 px-4 bg-black py-7">
                <h1 className="lg:text-4xl text-3xl md:mb-0 mb-6 lg:leading-normal font-semibold md:w-2/5">
                    <span className="text-teal-400">Free</span> until you're ready to launch
                </h1>
                <div>
                    <input
                        type="text"
                        placeholder="Enter Your ph.no"
                        className="text-gray-100 bg-zinc-800
                    sm:w-72 w-full sm:mr-5 mr-1 lg:mb-0 mb-4 py-2.5 rounded px-2 focus:outline-none"
                    />
                    <button
                        className="bg-teal-400 hover:bg-teal-500 duration-300 px-5 py-2.5 
                    rounded-md text-white md:w-auto w-full"
                    >
                        Request Code
                    </button>
                </div>
            </div>
            {/* <ItemsContainer /> */}
        </footer>
    );
}

export default Footer;

const LabelInputContainer = ({ children, className }) => {
  return (
    <div className={cn("flex flex-col space-y-2 lg:w-[380px] lg:py-[40px] md:w-[320px] md:py-[36px] sm:w-[280px] sm:py-[28px] ", className)}>
      {children}
    </div>
  );
};
