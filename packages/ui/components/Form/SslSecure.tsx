import Image from "next/image";
import SslImg from "@qtc-repo/assets/images/ssl-secure.svg";
import InputHelper from "./InputHelper";

const SslSecure = () => {
    return (
        <>
            <InputHelper text="This form is encrypted to ensure your data is safe"/>
            <Image className="w-28 md:w-32 mt-5 sm:mx-0" src={SslImg} alt="Secure"/>
        </>
    );
};

export default SslSecure;
