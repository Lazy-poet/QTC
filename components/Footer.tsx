import {useSystemValues} from "@/contexts/ValueContext";
import Link from "next/link";
import Logo from "./Logo";
import {Brands} from "@/libs/constants";

const Footer = () => {
    const {openPdf, brand} = useSystemValues();
    return (
        <footer className="px-4 py-16 bg-white dark:bg-gray-800 relative z-20">
            <div className="mx-auto max-w-screen-xl text-center">
                <div className="w-max mx-auto">
                    <Logo/>
                </div>
                <div className="flex flex-col justify-start items-center gap-8 mt-6 text-center text-sm">
                    {brand === Brands.ACG ? (
                        <>
                            <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
                                Quick Tax Claims Limited | Company Number: 14377745 | Address:
                                61 Mosley Street, Manchester, England, M2 3HZ.{" "}
                                <span className="inline">
                  <a
                      href="#"
                      className="underline"
                      onClick={(e) => {
                          e.preventDefault();
                          openPdf("privacy-policy.pdf");
                      }}
                  >
                    Terms, Conditions & Privacy.{" "}
                  </a>
                </span>
                            </p>
                            <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
                                As an introducer, we connect you with trusted Partners
                                experienced in pursuing taxpayer repayments. When you submit an
                                inquiry, your claim may be securely transferred to a Partner as
                                per our{" "}
                                <span className="inline">
                  <a
                      href="#"
                      className="underline"
                      onClick={(e) => {
                          e.preventDefault();
                          openPdf("Terms & Conditions.pdf");
                      }}
                  >
                    Terms & Conditions
                  </a>
                </span>
                                . We receive payment from our Partners, but it does not affect
                                the service quality you receive.
                            </p>
                        </>
                    ) : (
                        <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
                            Quick Tax Claims Limited | Company Number: 14377745 | Address:
                            Woolwich House, 61 Mosley Street, Manchester, England, M2 3HZ. We
                            provide our service on a no-win-no-fee basis. If your claim is
                            successful, we will charge a fee of 48% (inclusive of VAT where
                            applicable) of all rebates received from HMRC.{" "}
                            <span className="inline">
                <a
                    href="#"
                    className="underline"
                    onClick={(e) => {
                        e.preventDefault();
                        openPdf("privacy-policy.pdf");
                    }}
                >
                  Terms, Conditions & Privacy.{" "}
                </a>
              </span>
                        </p>
                    )}
                    <span className="w-full text-gray-500 sm:text-center dark:text-gray-400">
            © 2023&nbsp;
                        <Link href="/" className="hover:underline">
              QuickTaxClaims™
            </Link>
            . All Rights Reserved.
          </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
