import Link from "next/link";
import React from "react";
import Img from "../public/images/favicon.png";
import Image from "next/image";

type Props = {};

const Logo = (props: Props) => {
  return (
    <Link
      href="/"
      className=" flex justify-start items-center text-2xl font-semibold text-gray-900 dark:text-white gap-1   sm:gap-2"
    >
        <Image
          src={Img}
          className="w-10 h-10 sm:w-14 sm:h-14 "
          alt="Logo"
        />
      <span className="text-lg sm:text-xl lg:text-2xl">PPI Tax Refund™</span>
    </Link>
  );
};

export default Logo;
