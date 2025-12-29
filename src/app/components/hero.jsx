"use client";

import { useState } from "react";
import Image from "next/image";
import image1 from "../../images/image-product-1.jpg";
import image2 from "../../images/image-product-2.jpg";
import image3 from "../../images/image-product-3.jpg";
import image4 from "../../images/image-product-4.jpg";
import next from "../../images/icon-next.svg";
import previous from "../../images/icon-previous.svg";
import plus from "../../images/icon-plus.svg";
import minus from "../../images/icon-minus.svg";
import cart from "../../images/icon-cart.svg";
import LightBox from "./lighBox";

// import image5 from "../../images/image-product-5.jpg";

const carousel = [image1, image2, image3, image4];

const Hero = (props) => {
  const [slide, setSlide] = useState(0);
  const [isOpen, setisOpen] = useState(false);

  const goNext = () => {
    setSlide((prev) => (prev + 1) % carousel.length);
    console.log("current slide:", slide);
  };

  const goPrev = () => {
    setSlide((prev) => (prev - 1 + carousel.length) % carousel.length);
  };

  return (
    <section className="md:flex justify-center items-center">
      {isOpen ? <LightBox isOpen={isOpen} setIsOpen={setisOpen} /> : ""}
      <div className="max-w-4xl md:flex items-center gap-10">
        {/* carousel component */}
        <div className="w-full relative overflow-hidden">
          <div
            className="flex transition-transform duration-1000 ease-in-out"
            style={{ transform: `translateX(-${slide * 100}%)` }}
          >
            {carousel.map((image, index) => (
              <Image
                key={index}
                src={image}
                alt={`Slide ${index}`}
                className="object-cover cursor-pointer md:rounded-xl shrink-0 w-full md:w-fit"
                onClick={() => setisOpen(true)}
              />
            ))}
          </div>
          <button
            className="bg-white rounded-full p-3 w-10 flex items-center justify-center absolute top-1/2 left-[5%] h-10 md:hidden -translate-y-1/2 z-10"
            onClick={goPrev}
          >
            <Image src={previous} alt="Previous" />
          </button>
          <button
            className="bg-white rounded-full p-3 w-10 flex items-center justify-center absolute top-1/2 right-[5%] h-10 md:hidden -translate-y-1/2 z-10"
            onClick={goNext}
          >
            <Image src={next} alt="Next" />
          </button>
          <div className="hidden md:flex justify-between my-4">
            {carousel.map((img) => (
              <Image src={img} alt="Next" className="w-20 h-20 rounded-lg" />
            ))}
          </div>
        </div>
        {/* about product */}
        <div className="px-4 flex gap-3 py-5 flex-col">
          <h2 className="text-[#68707dff] text-sm md:text-xs tracking-widest uppercase font-bold">
            sneaker company
          </h2>
          <h1 className="text-[#1d2025ff] max-w-sm text-3xl capitalize font-bold">
            Fall limited edition sneakers
          </h1>
          <p className="text-[#68707dff] md:text-sm md:my-3 font-medium leading-8 md:leading-5">
            These low-profile are your perfect casual wear companion, featuring
            a durable rubber outer sole, they'll withstand everything the
            weather can offer.
          </p>
          <div className="flex justify-between md:flex-col md:my-2 w-full">
            <p className="text-[#1d2025ff] text-3xl font-extrabold flex items-center justify-betwee gap-7 md:gap-4">
              $125.00{" "}
              <span className="bg-[#1d2025ff] text-sm  font-semibold text-white py-1 px-2 rounded-md">
                50%
              </span>
            </p>
            <p className="text-[#68707dff] md:mt-2 line-through font-bold">
              $250.00
            </p>
          </div>
          <div className="md:flex gap-5">
            <div className="flex justify-between p-4 md:flex-4 mb-5 md:mb-0 h-fit rounded-lg bg-[#f7f8fdff] w-full">
              <button>
                <Image src={minus} alt="Minus" />
              </button>
              <button className="font-semibold">0</button>
              <button>
                <Image src={plus} alt="PLus" />
              </button>
            </div>
            <button className="bg-[#ff7d1aff] shadow-md md:mb-0 flex-9 mb-10 shadow-[#ff7d1aff] w-full text-[#1d2025ff] py-4 flex items-center gap-3.5 rounded-lg justify-center font-bold">
              <Image src={cart} className="brightness-0 w-4 h-4" alt="PLus" />
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
