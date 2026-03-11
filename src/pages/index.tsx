
import Image from "next/image";
import React from "react";


import GMN from "../../public/GMN.png";
import proscience from "../../public/proscience.png";

import { GetServerSideProps } from "next";
import { Button } from "../../components/ui/button";

import {  VelocityScroll } from "../../components/global/scroll-based-velocity";
import { LampComponent } from "../../components/global/lamp";
import { ContainerScroll } from "../../components/global/container-scroll-animation";
import Navbar from "../../components/global/Navbar";
import Slider from "../../components/global/Slider";
import CarouselSlider from "../../components/global/CarouselSlider";
import Footer from "../../components/global/Footer.jsx";
import Featured from "../../components/global/Featured";
import { mongooseConnect } from "../../lib/mongoose";
import { Product } from "../../models/Product";
import NewProducts from '../../components/global/NewProducts';
import { Vortex } from "../../components/ui/vortex";
import { MacbookScroll } from '../../components/ui/macbook-scroll';
import Link from "next/link";
import { Badge } from "lucide-react";
import { FlipWords } from "../../components/ui/flip-words";
import { Carousel, Card } from "../../components/ui/apple-cards-carousel";
import { BgBeam } from "../../components/global/BgBeam.js";
import PromoPopup from "../../components/global/PromoPopup";


interface HomeProps {
  featuredProduct: typeof Product;
  newProducts: typeof Product[];
}


export default function Home({ featuredProduct, newProducts }: HomeProps) {
  const words = ["Proteínas", "Creatinas", "Pre-entrenos"];
  const DummyContent = () => {
    return (
      <>
        {[...new Array(3).fill(1)].map((_, index) => {
          return (
            <div
              key={"dummy-content" + index}
              className="bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4"
            >
              <p className="text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
                <span className="font-bold text-neutral-200">
                  The first rule of Apple club is that you boast about Apple club.
                </span>{" "}
                Keep a journal, quickly jot down a grocery list, and take amazing
                class notes. Want to convert those notes to text? No problem.
                Langotiya jeetu ka mara hua yaar is ready to capture every
                thought.
              </p>
              <Image
                src="https://assets.aceternity.com/macbook.png"
                alt="Macbook mockup from Aceternity UI"
                height="500"
                width="500"
                className="md:w-1/2 md:h-1/2 h-full w-full mx-auto object-contain"
              />
            </div>
          );
        })}
      </>
    );
  };
  const DummyContent2 = () => {
    return (
      <>
        {[...new Array(3).fill(1)].map((_, index) => {
          return (
            <div
              key={"dummy-content" + index}
              className="bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4"
            >
              <p className="text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
                <span className="font-bold text-neutral-200">
                  The firstt rule of Apple club is that you boast about Apple club.
                </span>{" "}
                Keep a journal, quickly jot down a grocery list, and take amazing
                class notes. Want to convert those notes to text? No problem.
                Langotiya jeetu ka mara hua yaar is ready to capture every
                thought.
              </p>
              <Image
                src="https://assets.aceternity.com/macbook.png"
                alt="Macbook mockup from Aceternity UI"
                height="500"
                width="500"
                className="md:w-1/2 md:h-1/2 h-full w-full mx-auto object-contain"
              />
            </div>
          );
        })}
      </>
    );
  };
  const data = [
    {
      category: "Proteínas",
      title: "Mejora tus músculos.",
      src: "/proteina-mockup.jpg",
      content: <DummyContent />,
    },
    {
      category: "Plan de entrenamiento",
      title: "Crea tu rutina semanal perfecta.",
      src: "/2.jpeg",
      content: <DummyContent2 />,
    },
    {
      category: "Product",
      title: "Launching the new Apple Vision Pro.",
      src: "https://images.unsplash.com/photo-1713869791518-a770879e60dc?q=80&w=2333&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      content: <DummyContent />,
    },
   
    {
      category: "Product",
      title: "Maps for your iPhone 15 Pro Max.",
      src: "https://images.unsplash.com/photo-1599202860130-f600f4948364?q=80&w=2515&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      content: <DummyContent />,
    },
    {
      category: "iOS",
      title: "Photography just got better.",
      src: "https://images.unsplash.com/photo-1602081957921-9137a5d6eaee?q=80&w=2793&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      content: <DummyContent />,
    },
    {
      category: "Hiring",
      title: "Hiring for a Staff Software Engineer",
      src: "https://images.unsplash.com/photo-1511984804822-e16ba72f5848?q=80&w=2048&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      content: <DummyContent />,
    },
  ];
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));
  
  
  return (
    <main className="">
      <PromoPopup />
      <section className="flex bg-[#000000] items-center justify-center flex-col">
        <Navbar />
        {/*<--------------------------------- First Section: Experimental ---------------------------------> */}
          <section className="w-full bg-white">
            <CarouselSlider />
          </section>
        {/*<--------------------------------- First Section: Experimental ---------------------------------> 
          <section className="w-full bg-white">
            <Slider />
          </section>*/}
        {/*<--------------------------------- Third Section: Experimental ---------------------------------> 
          <section className="w-full mt-0 inset-0">
            <Featured featuredProduct={featuredProduct}/>
          </section>*/}
        {/*<--------------------------------- Third Section: Experimental : bg-black mt-[-20px] md:mt-[-95px] ---------------------------------> */}
          <section className="bg-black ">
            <NewProducts newProducts={newProducts} />
          </section>
        {/* <------------------------------- Second Section: Lamp Component (Maybe in this home page it's better hide this ) --------------------------------> */}
          <section className="w-full mt-0 inset-0">
            <div className="w-full h-full py-20">
              <h2 className="max-w-7xl pl-4 mx-auto text-center text-xl md:text-5xl font-bold text-neutral-200 font-sans">
                Sabías que con el asesoramiento adecuado puedes progresar más rápido...
              </h2>
              {/*<Carousel items={cards} />*/}
            </div>
          </section> 
        
    </section>
    <Footer />
  </main>
  );
}


export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  const featuredProductId = '69026c765eb0a6fa433f20e6';
  await mongooseConnect();
  const featuredProduct = await Product.findById(featuredProductId);
  {/* Limits of elements of NewProducts section is located here -----------> * */}
  const newProducts = await Product.find({}, null, {sort: {'_id': -1}, limit:12 });
  return {
    props: { 
      featuredProduct: JSON.parse(JSON.stringify(featuredProduct)),
      newProducts : JSON.parse(JSON.stringify(newProducts)),
    },
  };
};