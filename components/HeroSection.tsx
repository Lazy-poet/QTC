import {useEffect, useState, MouseEvent} from "react";
import {useSystemValues} from "@/contexts/ValueContext";
import SslSecure from "./SslSecure";
import {FormControl, MenuItem, Select, useAutocomplete} from "@mui/material";
import {SelectChangeEvent} from "@mui/material/Select";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Trustpilot from "./Trustpilot";
import InputHelper from "./InputHelper";
import TempDetails from "./TempDetails";
import Image from "next/image";
import Utils, {toast as customToast} from "../libs/utils";
import supabase from "utils/client";
import CTAImage from "@/public/images/tax-refund-hmrc.jpeg";
import {STEP, ToastError} from "@/libs/constants";
import {nanoid} from "nanoid";
import Features from "./Features";
import {toast} from "sonner";

const HeroSection: React.FC<{
    handleStart: () => void;
}> = ({handleStart}) => {
    const {
        step,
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
        getNextStep,
        setSelectedAddress,
        manualAddr,
        useAutoComplete,
        linkCode,
        userIp,
    } = useSystemValues();
    const [Dates, setDates] = useState<string[]>([]);
    const [Months, setMonths] = useState<string[]>([
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ]);
    const [Years, setYears] = useState<string[]>([]);
    const [inputFocused, setInputFocused] = useState({
        firstName: false,
        lastName: false,
        day: false,
        month: false,
        year: false,
    });
    const handleMUISelectChange = (e: SelectChangeEvent) => {
        const value = e.target.value;
        handleFormChange(e.target.name, value);
    };

    useEffect(() => {
        const _dates = [];
        for (let d = 1; d <= 31; d++) {
            _dates.push(("0" + d).slice(-2));
        }
        setDates(_dates);
        const _years = [];
        for (let y = 2005; y >= 1923; y--) {
            _years.push(y.toString());
        }
        setYears(_years);
    }, []);

    const isPageComplete =
        userData &&
        userData.firstName?.length > 1 &&
        userData.lastName?.length > 1 &&
        userData.day &&
        userData.month &&
        userData.year;

    useEffect(() => {
        if (isPageComplete) {
            toast.dismiss(ToastError.HERO_DETAILS)
        }
    }, [isPageComplete]);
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
            customToast(ToastError.HERO_DETAILS)
            return;
        }

        if (userData.email) {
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
                            link: `https://ppitaxrefund.uk?c=${link_code}`,
                            user_ip: userIp,
                            device,
                            domain: "https://ppitaxrefund.uk",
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
        handleStart();
    };
    const handleFormChange = (key: string, value: string) => {
        const data = {
            ...userData,
            [key]: value,
        };
        setUserData(data);
        setFirstEvents({
            ...firstEvents,
            [key]: false,
        });
        localStorage.setItem("usr_data", JSON.stringify(data));
    };
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let {name, value} = e.target;
        switch (name) {
            case "firstName":
            case "lastName":
                value = value
                    .replace(/\s+(\S)/g, "-$1") //replace spaces with '-'
                    .replace(/\-+/g, "-") //enforce the occurence of only one consecutive hyphen
                    .replace(/[^a-z\-\s]/gi, "")
                    .replace(/^\-+/, "");
                value = value.charAt(0).toUpperCase() + value.slice(1);
                break;
        }
        handleFormChange(name, value);
    };
    const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        let {name, value} = e.target;
        setInputFocused({...inputFocused, [name]: false});
        if (!value) return;
        value = value.replace(/\-$/g, "").replace(/\s+$/g, "");
        handleFormChange(name, value);
    };
    return (
        <>
            <section className="bg-gradient-to-b from-gray-50 to-transparent dark:from-gray-900 dark:to-gray-900">
                <div className="py-8 px-4 mx-auto max-w-screen-lg lg:py-16 lg:px-12">
                    <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-center leading-none text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
                        Claim Your PPI Tax Refund Today!
                    </h1>
                    <p className="mb-8 lg:mb-10 text-lg font-normal text-gray-500 lg:text-xl text-center sm:px-16 xl:px-24 dark:text-gray-400">
                        Now you can see if you qualify for a tax refund in 60 seconds…
                        <i>Guaranteed!</i> – simply enter your details below to get started!
                    </p>
                    {step === STEP.INIT && (
                        <div className="mt-2 mb-10">
                            <Trustpilot/>
                        </div>
                    )}
                    <form
                        className="max-w-2xl grid grid-cols-1 gap-5  p-5 mx-auto bg-white rounded-lg border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700 sm:grid-cols-2">
                        <div
                            className={`form-group ${
                                firstEvents.firstName
                                    ? ""
                                    : userData.firstName.length > 1
                                        ? "success"
                                        : inputFocused.firstName
                                            ? ""
                                            : "error"
                            }`}
                        >
                            <label
                                htmlFor="first-name"
                                className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
                            >
                                First name(s)
                            </label>
                            <div className="icon-input">
                                <input
                                    type="text"
                                    name="firstName"
                                    id="first-name"
                                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 sm:text-lg rounded-lg block w-full p-4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white"
                                    placeholder="e.g. Joe"
                                    required
                                    maxLength={64}
                                    value={userData.firstName}
                                    onFocus={() =>
                                        setInputFocused((prev) => ({...prev, firstName: true}))
                                    }
                                    onBlur={handleInputBlur}
                                    onChange={handleInputChange}
                                    autoComplete="given-name"
                                />
                                <span className="form-icon"></span>
                            </div>
                            {firstEvents.firstName ? (
                                ""
                            ) : !userData.firstName && !inputFocused.firstName ? (
                                <InputHelper text="Please let us know your first name" error/>
                            ) : (
                                userData.firstName.length === 1 &&
                                !inputFocused.firstName && (
                                    <InputHelper text="Please enter a valid name" error/>
                                )
                            )}
                        </div>
                        <div
                            className={`form-group ${
                                firstEvents.lastName
                                    ? ""
                                    : userData.lastName.length > 1
                                        ? "success"
                                        : inputFocused.lastName
                                            ? ""
                                            : "error"
                            }`}
                        >
                            <label
                                htmlFor="last-name"
                                className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
                            >
                                Last name
                            </label>
                            <div className="icon-input">
                                <input
                                    type="text"
                                    name="lastName"
                                    id="last-name"
                                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white"
                                    placeholder="e.g. Bloggs"
                                    required
                                    maxLength={64}
                                    value={userData.lastName}
                                    onBlur={handleInputBlur}
                                    onFocus={() =>
                                        setInputFocused((prev) => ({...prev, lastName: true}))
                                    }
                                    onChange={handleInputChange}
                                    autoComplete="family-name"
                                />
                                <span className="form-icon"></span>
                            </div>
                            {firstEvents.lastName ? (
                                ""
                            ) : !userData.lastName && !inputFocused.lastName ? (
                                <InputHelper text="Please let us know your last name" error/>
                            ) : (
                                userData.lastName.length === 1 &&
                                !inputFocused.lastName && (
                                    <InputHelper text="Please enter a valid name" error/>
                                )
                            )}
                        </div>
                        <div className="form-group w-full sm:col-span-2">
                            <div
                                className={`w-full mb-2 ${
                                    firstEvents.day && firstEvents.month && firstEvents.year
                                        ? ""
                                        : userData.day && userData.month && userData.year
                                            ? "success"
                                            : inputFocused.day ||
                                            inputFocused.month ||
                                            inputFocused.year
                                                ? ""
                                                : "error"
                                }`}
                            >
                                <label
                                    htmlFor="birthday"
                                    className="block text-lg font-bold text-gray-900 dark:text-white"
                                >
                                    Date of birth
                                </label>
                            </div>

                            <div id="birthday" className="grid gap-5 sm:grid-cols-3">
                                <div className="grid gap-5 grid-cols-2 sm:col-span-2">
                                    <div
                                        className={
                                            firstEvents.day
                                                ? ""
                                                : userData.day
                                                    ? "success"
                                                    : inputFocused.day
                                                        ? ""
                                                        : "error"
                                        }
                                    >
                                        <div className="icon-input">
                                            <FormControl className="w-full mui-select">
                                                <Select
                                                    id="day"
                                                    name="day"
                                                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                                    value={userData.day}
                                                    onChange={(e) => handleMUISelectChange(e)}
                                                    displayEmpty
                                                    IconComponent={ExpandMoreIcon}
                                                    onFocus={() =>
                                                        setInputFocused((prev) => ({...prev, day: true}))
                                                    }
                                                    onBlur={() =>
                                                        setInputFocused({...inputFocused, day: false})
                                                    }
                                                >
                                                    <MenuItem value="" disabled>
                                                        Select...
                                                    </MenuItem>
                                                    {Dates &&
                                                        Dates.map((item: string, index: number) => (
                                                            <MenuItem key={index} value={item}>
                                                                {item}
                                                            </MenuItem>
                                                        ))}
                                                </Select>
                                                <span className="form-icon"></span>
                                            </FormControl>
                                        </div>
                                        {!userData.day && !firstEvents.day && !inputFocused.day ? (
                                            <InputHelper text="Select day" error/>
                                        ) : (
                                            <InputHelper text="Day"/>
                                        )}
                                    </div>
                                    <div
                                        className={
                                            firstEvents.month
                                                ? ""
                                                : userData.month
                                                    ? "success"
                                                    : inputFocused.month
                                                        ? ""
                                                        : "error"
                                        }
                                    >
                                        <div className="icon-input">
                                            <FormControl className="w-full mui-select">
                                                <Select
                                                    id="month"
                                                    name="month"
                                                    className="bg-gray-50 border-2 border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                                    value={userData.month}
                                                    onChange={(e) => handleMUISelectChange(e)}
                                                    onFocus={() =>
                                                        setInputFocused((prev) => ({
                                                            ...prev,
                                                            month: true,
                                                        }))
                                                    }
                                                    onBlur={() =>
                                                        setInputFocused({...inputFocused, month: false})
                                                    }
                                                    displayEmpty
                                                    IconComponent={ExpandMoreIcon}
                                                >
                                                    <MenuItem value="" disabled>
                                                        Select...
                                                    </MenuItem>
                                                    {Months &&
                                                        Months.map((item: string, index: number) => (
                                                            <MenuItem
                                                                key={index}
                                                                value={("0" + (index + 1)).slice(-2)}
                                                            >
                                                                {item}
                                                            </MenuItem>
                                                        ))}
                                                </Select>
                                                <span className="form-icon"></span>
                                            </FormControl>
                                        </div>
                                        {!userData.month &&
                                        !firstEvents.month &&
                                        !inputFocused.month ? (
                                            <InputHelper text="Select month" error/>
                                        ) : (
                                            <InputHelper text="Month"/>
                                        )}
                                    </div>
                                </div>

                                <div
                                    className={
                                        firstEvents.year
                                            ? ""
                                            : userData.year
                                                ? "success"
                                                : inputFocused.year
                                                    ? ""
                                                    : "error"
                                    }
                                >
                                    <div className="icon-input">
                                        <FormControl className="w-full mui-select">
                                            <Select
                                                id="year"
                                                name="year"
                                                className="bg-gray-50 border-2 border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                                value={userData.year}
                                                onChange={(e) => handleMUISelectChange(e)}
                                                onFocus={() =>
                                                    setInputFocused((prev) => ({...prev, year: true}))
                                                }
                                                onBlur={() =>
                                                    setInputFocused({...inputFocused, year: false})
                                                }
                                                displayEmpty
                                                IconComponent={ExpandMoreIcon}
                                            >
                                                <MenuItem value="" disabled>
                                                    Select...
                                                </MenuItem>
                                                {Years &&
                                                    Years.map((item: string, index: number) => (
                                                        <MenuItem key={index} value={item}>
                                                            {item}
                                                        </MenuItem>
                                                    ))}
                                            </Select>
                                            <span className="form-icon"></span>
                                        </FormControl>
                                    </div>
                                    {!userData.year && !firstEvents.year && !inputFocused.year ? (
                                        <InputHelper text="Select year" error/>
                                    ) : (
                                        <InputHelper text="Year"/>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="w-full text-sm text-gray-500 mt-5 sm:col-span-2">
                            <ul className="grid gap-6 w-full md:grid-cols-2">
                                <li className="md:col-span-2">
                                    <div className="text-center">
                                        <button
                                            className="inline-flex justify-between items-center p-5 w-full focus:outline-none text-white bg-[#00A400] hover:bg-[#00A100] focus:ring-4 focus:ring-green-300 font-medium rounded-lg dark:bg-[#00A400] dark:hover:bg-[#00A100] dark:focus:ring-green-800"
                                            onClick={handleClick}
                                        >
                                            <div/>
                                            <div className="block">
                                                <div className="w-full font-semibold text-center text-lg">
                                                    Start now
                                                </div>
                                                <div className="w-full flex flex-row justify-center items-center">
                                                    <div className="flex justify-center items-center space-x-2 ">
                                                        <svg
                                                            width="14"
                                                            height="14"
                                                            viewBox="0 0 24 24"
                                                            fill="currentColor"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path
                                                                fillRule="evenodd"
                                                                clipRule="evenodd"
                                                                d="M5.11409 6H8V8H2V1.99121H4V4.25645C6.23708 1.91056 8.78663 1 12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12H3C3 16.9706 7.02944 21 12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C9.15922 3 7.04466 3.79137 5.11409 6ZM13 11H17V13H11V6H13V11Z"
                                                            />
                                                        </svg>
                                                        <span>It only takes a minute!</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <svg
                                                aria-hidden="true"
                                                className="ml-3 w-6 h-6"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                                                    clipRule="evenodd"
                                                ></path>
                                            </svg>
                                        </button>
                                        <SslSecure/>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <TempDetails/>
                    </form>
                </div>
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
