import { useSystemValues } from "@/contexts/ValueContext";
import Link from "next/link";
import Logo from "./Logo";

const Footer = () => {
  const { openPdf } = useSystemValues();
  return (
    <footer className="px-4 py-16 bg-white dark:bg-gray-800 relative z-20">
      <div className="mx-auto max-w-screen-xl text-center">
        <div className="w-max mx-auto">
          <Logo />
        </div>
        <div className="flex flex-col justify-start items-center gap-8 mt-6 text-center text-sm">
          <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
            PPI Tax Refund™ is a trading style of Ortex Marketing Ltd | Company
            Number: 11760703 | Address: Universal Square, Manchester, M12 6JH.
            We provide our service on a no-win-no-fee basis. If your claim is
            successful, we will charge a fee of 48% (inclusive of VAT where
            applicable) of all rebates received from HMRC.{" "}
            <span className="inline">
              <a
                href="#"
                className="hover:underline"
                onClick={(e) => {
                  e.preventDefault();
                  openPdf("terms-of-service.pdf");
                }}
              >
                Terms & Conditions{" "}
              </a>
              |{" "}
              <a
                href="#"
                className="hover:underline"
                onClick={(e) => {
                  e.preventDefault();
                  openPdf("privacy-policy.pdf");
                }}
              >
                Privacy Policy
              </a>
            </span>
          </p>
          <span className="w-full text-gray-500 sm:text-center dark:text-gray-400">
            © 2023&nbsp;
            <Link href="/" className="hover:underline">
            PPI Tax Refund™
            </Link>
            . All Rights Reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
