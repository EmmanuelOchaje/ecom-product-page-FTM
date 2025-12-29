"use client";
import React from "react";
import { useState, useEffect } from "react";
import Image from "next/image";
import image1 from "../../images/image-product-1.jpg";
import image2 from "../../images/image-product-2.jpg";
import image3 from "../../images/image-product-3.jpg";
import image4 from "../../images/image-product-4.jpg";
import next from "../../images/icon-next.svg";
import previous from "../../images/icon-previous.svg";
import close from "../../images/icon-close.svg";

const carousel = [image1, image2, image3, image4];

const LightBox = ({ isOpen, setIsOpen }) => {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const goNext = () => {
    setSlide((prev) => (prev + 1) % carousel.length);
  };

  const goPrev = () => {
    setSlide((prev) => (prev - 1 + carousel.length) % carousel.length);
  };
  return (
    <div className="bg-black/50 z-10 [#000000ff] flex justify-center items-center inset-0  fixed w-screen h-screen">
      {/* cancel */}
      <button onClick={() => setIsOpen(false)}>
        <Image
          src={close}
          className={`w-10 p-3 top-[5%] cursor-pointer right-[35%] brightness-0 invert h-10 rounded-full absolute z-10`}
        />
      </button>
      <div className="max-w-sm relative overflow-hidden">
        <div
          className="flex transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${slide * 100}%)` }}
        >
          {carousel.map((image, index) => (
            <Image
              key={index}
              src={image}
              alt={`Slide ${index}`}
              className="object-cover md:rounded-xl shrink-0 w-full md:w-fit"
            />
          ))}
        </div>
        <div className="flex justify-between my-4">
          {carousel.map((img, index) => (
            <div className={`relative `}>
              <Image
                src={img}
                key={index}
                alt="Next"
                className={`w-20 p-0.5 h-20 rounded-xl`}
              />
              <div
                onClick={() => setSlide(index)}
                className={`${
                  slide === index
                    ? " bg-white/50 border border-[#ff7d1aff] rounded-xl"
                    : ""
                } absolute cursor-pointer inset-0`}
              ></div>
            </div>
          ))}
        </div>
      </div>
      <button
        className="bg-white rounded-full p-3 w-10 flex items-center justify-center absolute top-[42.5%] left-[34.5%] h-10 cursor-pointer -translate-y-1/2 z-10"
        onClick={goPrev}
      >
        <Image src={previous} alt="Previous" />
      </button>
      <button
        className="bg-white rounded-full p-3 w-10 flex items-center justify-center absolute top-[42.5%] right-[34.5%] h-10 cursor-pointer -translate-y-1/2 z-10"
        onClick={goNext}
      >
        <Image src={next} alt="Next" />
      </button>
    </div>
  );
};

export default LightBox;
