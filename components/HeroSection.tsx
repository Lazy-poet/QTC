import React, {MouseEvent} from "react";
import {useSystemValues} from "@/contexts/ValueContext";
import Utils, {toast as customToast} from "@/libs/utils";
import supabase from "utils/client";
import {Brands, STEP, ToastError} from "@/libs/constants";
import {nanoid} from "nanoid";
import NextButton from "@/components/NextButton";
import BasicInfo from "@/components/BasicInfo/BasicInfo";
import dynamic from "next/dynamic";
import Spinner from "@/components/Spinner";

const QtcHero = dynamic(() => import("@/components/QtcHero"), {
    loading: () => <Spinner/>,
});
const Features = dynamic(() => import("@/components/Features"), {
    loading: () => <Spinner/>,
});
const TempDetails = dynamic(() => import("@/components/TempDetails"), {
    loading: () => <Spinner/>,
});

const HeroSection = () => {
    const {
        userData,
        setUserData,
        firstEvents,
        setFirstEvents,
        dbData,
        updateSecondaryTable,
        TABLE_NAME,
        catchError,
        utmParams,
        setDbData,
        setUserEmail,
        device,
        scrollToTop,
        setSelectedAddress,
        manualAddr,
        useAutoComplete,
        linkCode,
        userIp,
        setStepLoading,
        brand,
        setStep,
        setReady,
        getNextStep,
        editingSummary
    } = useSystemValues();


    const isPageComplete =
        userData &&
        userData.firstName?.length > 1 &&
        userData.lastName?.length > 1 &&
        userData.day &&
        userData.month &&
        userData.year;

    const handleClick = async (e: MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        setFirstEvents({
            ...firstEvents,
            firstName: false,
            lastName: false,
            day: false,
            month: false,
            year: false,
        });

        if (!isPageComplete) {
            scrollToTop();
            if (!userData.year) {
                customToast(ToastError.BIRTH_YEAR)
            }
            if (!userData.month) {
                customToast(ToastError.BIRTH_MONTH)
            }
            if (!userData.day) {
                customToast(ToastError.BIRTH_DAY)
            }
            if (!userData.lastName.length) {
                customToast(ToastError.LAST_NAME)
            }
            if (!userData.firstName.length) {
                customToast(ToastError.FIRST_NAME)
            }

            return;
        }

        if (userData.email) {
            setStepLoading(true);
            let details = {...userData};
            if (useAutoComplete) {
                const {addressLine1, addressLine2, townOrCity, postCode} = manualAddr;
                if (!addressLine1 || !townOrCity) {
                    details.address = ""; //prevent proceeding
                } else {
                    Object.assign(details, {
                        address: `${addressLine1}, ${
                            addressLine2 ? addressLine2 + ", " : ""
                        }${townOrCity}`,
                        postCode,
                    });
                    setSelectedAddress(details.address);
                    setUserData((prev) => ({...prev, ...details}));
                }
            }

            const formattedDetails = Utils.formatUserDetails(
                Utils.excludeEmptyFields(details)
            );

            if (Utils.hasObjectValueChanged(formattedDetails, dbData)) {
                if (dbData?.birthdate_str) {
                    const old_year = +dbData.birthdate_str.substr(
                        dbData.birthdate_str.lastIndexOf("/") + 1,
                        4
                    );

                    const new_year = +formattedDetails.birthdate_str.substr(
                        formattedDetails.birthdate_str.lastIndexOf("/") + 1,
                        4
                    );
                    if (
                        (old_year >= 1993 && new_year < 1993) ||
                        (old_year < 1993 && new_year >= 1993)
                    ) {
                        if (old_year >= 1993) {
                            await supabase
                                .from("PPI_Claim_Form_1993_2005")
                                .delete()
                                .match({email: userData.email});
                        }
                        if (new_year >= 1993) {
                            await supabase
                                .from("PPI_Claim_Form")
                                .delete()
                                .match({email: userData.email});
                        }
                    }
                }
                const link_code = linkCode || nanoid(9);
                const {data, error} = await supabase
                    .from(TABLE_NAME)
                    .upsert(
                        {
                            ...utmParams,
                            ...formattedDetails,
                            link_code,
                            link: `https://quicktaxclaims.co.uk?c=${link_code}`,
                            user_ip: userIp,
                            device,
                            domain: "https://quicktaxclaims.co.uk",
                        },
                        {
                            ignoreDuplicates: false,
                            onConflict: "email",
                        }
                    )
                    .select();

                if (data?.[0]) {
                    if (data[0].signatureUrl) {
                        await updateSecondaryTable(data[0]);
                    }
                    setDbData(data[0]);
                    setUserEmail(userData.email);
                }
                if (error) {
                    catchError(error);
                }
            }
        }
        setStepLoading(false);
        setStep(editingSummary ? STEP.SUMMARY : getNextStep());
        setReady(true);
    };

    return (
        <>
            <section className="bg-gradient-to-b from-gray-50 to-transparent dark:from-gray-900 dark:to-gray-900">
                {brand === Brands.QTC ? <QtcHero/> :
                    <div className="py-8 px-4 mx-auto max-w-screen-lg lg:py-16 lg:px-12"
                         style={{opacity: Number(brand !== null)}}>
                        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-center leading-none text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
                            Claim Your PPI Tax Refund Today!
                        </h1>
                        <p className="mb-8 lg:mb-10 text-lg font-normal text-gray-500 lg:text-xl text-center sm:px-16 xl:px-24 dark:text-gray-400">
                            Now you can claim a tax refund in 60 seconds…
                            <i>Guaranteed!</i> – simply enter your details below to get started!
                        </p>
                        {/*{step === STEP.INIT && (*/}
                        {/*    <div className="mt-2 mb-10">*/}
                        {/*        <Trustpilot/>*/}
                        {/*    </div>*/}
                        {/*)}*/}
                        <form
                            className="max-w-2xl grid grid-cols-1 gap-5  p-5 mx-auto bg-white rounded-lg border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700 sm:grid-cols-2">
                            <BasicInfo/>
                            <div className={"sm:col-span-2 mt-1"}>
                                <NextButton
                                    onClick={handleClick}
                                    timer={"It only takes a minute!"}
                                    label={"Start now"}
                                    noRef
                                />
                            </div>
                            <TempDetails/>
                        </form>
                    </div>}
            </section>
            <Features/>

            {/* <section className="bg-white dark:bg-gray-900">
        <div className="gap-8 items-center py-8 px-4 mx-auto max-w-screen-xl xl:gap-16 md:grid md:grid-cols-2 sm:py-16 lg:px-6">
          <Image src={CTAImage} className="w-full h-full object-cover" alt="" />
          <div className="mt-4 md:mt-0">
            <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">
              If you&apos;ve received a PPI payout in the last five years, you
              may qualify for a tax refund
            </h2>
            <p className="mb-3 font-light text-gray-500 md:text-lg dark:text-gray-400">
              On 6 April 2016, the government introduced the Personal Savings
              Allowance (PSA) rules, enabling individuals to earn up to £1,000
              in savings interest annually, completely tax-free.
            </p>
            <p className="mb-3 font-light text-gray-500 md:text-lg dark:text-gray-400">
              The statutory interest component of your PPI payout is classified
              as savings interest, making it eligible for inclusion within the
              Personal Savings Allowance (PSA) scheme.
            </p>

            <p className="mb-6 font-light text-gray-500 md:text-lg dark:text-gray-400">
              We can help you claim back what&apos;s rightfully yours - and our
              process is simple, fast, and backed by our no-win, no-fee
              guarantee.
            </p>
            <button
              onClick={scrollToTop}
              className="px-6 py-3.5 text-base font-medium inline-flex items-center text-white text-white bg-[#00A400] hover:bg-[#00A100] focus:ring-4 focus:ring-green-300 rounded-lg dark:bg-[#00A400] dark:hover:bg-[#00A100] dark:focus:ring-green-800  rounded-lg  text-center"
            >
              Start now
              <svg
                className="ml-2 -mr-1 w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </section> */}
            {/* <section className="bg-white dark:bg-gray-900">
        <div className="max-w-screen-xl px-4 py-8 mx-auto text-center lg:py-16 lg:px-6">
          <figure className="max-w-screen-md mx-auto">
            <svg
              className="h-12 mx-auto mb-3 text-gray-400 dark:text-gray-600"
              viewBox="0 0 24 27"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z"
                fill="currentColor"
              />
            </svg>
            <blockquote>
              <p className="text-2xl font-medium text-gray-900 dark:text-white">
                &ldquo;If you&apos;ve received a PPI payout since April 2016,
                you may be due a refund on the income tax deducted from the
                interest element of the payout.&rdquo;
              </p>
            </blockquote>
            <figcaption className="flex items-center justify-center mt-6 space-x-3">
              <Image
                src="/images/profile/martin lewis.jpeg"
                className="w-6 h-6 rounded-full"
                width={24}
                height={24}
                alt="profile picture"
              />
              <div className="flex items-center divide-x-2 divide-gray-500 dark:divide-gray-700">
                <div className="pr-3 font-medium text-gray-900 dark:text-white">
                  Martin Lewis
                </div>
                <div className="pl-3 text-sm font-light text-gray-500 dark:text-gray-400">
                  Source: ITV News
                </div>
              </div>
            </figcaption>
          </figure>
        </div>
      </section> */}
        </>
    );
};

export default HeroSection;
