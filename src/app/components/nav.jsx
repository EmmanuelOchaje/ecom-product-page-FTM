import Image from "next/image";
import React from "react";
import menu from "../../images/icon-menu.svg";
import logo from "../../images/logo.svg";
import avatar from "../../images/image-avatar.png";
import cart from "../../images/icon-cart.svg";
import Link from "next/link";

const Nav = () => {
  return (
    <header>
      <nav className="flex px-6 md:px-0 md:py-10 md:mx-40 md:border-b border-gray-300 [#68707dff] md:mb-16 py-8 justify-between items-center">
        <div className="flex gap-4 items-center">
          <Image src={menu} className="w-5 h-5 md:hidden" />
          <Image src={logo} className="w-40 h-6" />
          <div className="md:flex ml-10 hidden gap-4">
            {["collections", "men", "women", "contact", "about"].map(
              (item, index) => (
                <Link
                  className="text-[#68707dff] text-sm cursor-pointer"
                  href={"/"}
                  key={index}
                >
                  {item}
                </Link>
              )
            )}
          </div>
        </div>
        <div className="flex gap-6 items-center">
          <Image src={cart} className="w-5 h-5" />
          <Image src={avatar} className="md:w-12 w-6" />
        </div>
      </nav>
    </header>
  );
};

export default Nav;
