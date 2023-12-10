import Link from "next/link";
import React from "react";
import Img from "../public/images/favicon.png";
import Image from "next/image";
import { useSystemValues } from "@/contexts/ValueContext";
import { STEP } from "@/libs/constants";

type Props = {
  textSize?: string
};

const Logo = ({ textSize }: Props) => {
  const { setReady, step, setStep } = useSystemValues();
  return (
    <Link
      href="/"
      onClick={() => {
        if (step === STEP.ALL_DONE) return;
        setStep(STEP.INIT);
      }}
      className=" flex justify-start items-center text-2xl font-semibold text-gray-900 dark:text-white gap-1   sm:gap-2"
    >
      <Image
        src={Img}
        className="w-14 h-14 sm:w-[70px] sm:h-[70px] "
        alt="Logo"
      />
      <span
        className={
          textSize ? `text-${textSize}` : "text-lg sm:text-xl lg:text-2xl"
        }
      >
        Quick Tax Claims™
      </span>
    </Link>
  );
};

export default Logo;
