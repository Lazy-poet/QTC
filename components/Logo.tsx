import Link from "next/link";
import React from "react";
import Img from "@/public/images/favicon.png";
import ImgDark from "@/public/images/favicon-dark.png"
import Image from "next/image";
import { useSystemValues } from "@/contexts/ValueContext";
import { STEP } from "@/libs/constants";

type Props = {
    dark?: boolean
};

const Logo = ({dark}: Props) => {
    const {step, setStep} = useSystemValues();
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
          src={dark ? ImgDark : Img}
          className="w-[220px] sm:w-[300px] "
        alt="Logo"
      />
    </Link>
  );
};

export default Logo;
