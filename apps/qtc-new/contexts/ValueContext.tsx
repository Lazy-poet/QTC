import {Earnings, EmploymentStatus} from "@/components/steps/Income";
import {Brands, DBData, SectionIds, STEP} from "@/libs/constants";
import {useRouter} from "next/router";
import React, {
    createContext,
    Dispatch,
    RefObject,
    SetStateAction,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";
import Utils from "../libs/utils";
import {Inter} from 'next/font/google'

import supabase from "utils/client";

export type UserData = {
    firstName: string;
    lastName: string;
    email: string;
    postCode: string;
    address: string;
    phone: string;
    day: string;
    month: string;
    year: string;
    earnings: Earnings;
    employment_status: EmploymentStatus;
    signatureData: string;
    insurance: string;
};

export type ManualAddr = {
    addressLine1: string;
    addressLine2?: string;
    townOrCity: string;
    postCode: string;
};
export type FirstEvents = {
    [key in keyof UserData]: boolean;
} & { [key in keyof ManualAddr]: boolean } & {
    lendersData: boolean;
    otherLender: boolean;
    amount: boolean;
    refunds: boolean;
    signatureTermsChecked: boolean;
    summary: boolean;
    details: boolean;
};

export type REFUNDS = Record<
    string,
    {
        year: string;
        amount: string;
        tax_deduction: string;
        firstEvent: {
            [key: string]: boolean;
        };
    }[]
>;
export type LendersData = {
    selectedLenders: string[];
    firstEvent: boolean;
};

export const font = Inter({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-inter',
})
const useValue = () => {
    const router = useRouter();

    const [checkedYears, setCheckedYears] = useState<string[]>([]);
    const [claimValue, setClaimValue] = useState<number>(0);
    const [showPulse, setShowPulse] = useState<boolean>(false);
    const [addressList, setAddressList] = useState([] as object[]);
    const [linkCode, setLinkCode] = useState<any>(null);
    const [dbData, setDbData] = useState({} as DBData);
    const [userEmail, setUserEmail] = useState<any>(null);
    const [userPhone, setUserPhone] = useState<any>(null);
    const [userIp, setUserIp] = useState<string>("");
    const [open, setOpen] = useState<boolean>(false);
    const [fileURL, setFileURL] = useState<string | null>(null);
    const [ready, setReady] = useState(false);
    const [showLoadingPage, setShowLoadingPage] = useState(false);
    const [signatureTermsChecked, setSignatureTermsChecked] = useState(true);
    const titleRef = useRef<HTMLDivElement>(null);
    const nextButtonRef = useRef<HTMLButtonElement>(null);
    const [step, setStep] = useState<STEP>(STEP.INIT);
    const [utmParams, setUtmParams] = useState({} as Record<string, string>);
    const [device, setDevice] = useState("");
    const [selectedAddress, setSelectedAddress] = useState("");
    const [useAutoComplete, setUseAutoComplete] = useState(false);
    const [showBanner, setShowBanner] = React.useState(true);
    const [currentStepHeight, setCurrentStepHeight] = useState(0);
    const [emailValidation, setEmailValidation] = useState<
        Record<"loading" | "isValid" | "proceed", boolean>
    >({
        loading: false,
        isValid: false,
        proceed: false,
    });
    const [summaryConfirmed, setSummaryConfirmed] = useState(false);
    const [stepLoading, setStepLoading] = useState(false);
    const [refunds, setRefunds] = useState({} as REFUNDS);
    const [brand, setBrand] = useState<Brands | null>(null);
    const [lendersData, setLendersData] = useState<LendersData>({
        selectedLenders: [],
        firstEvent: true,
    });
    const [tableMenuPosition, setTableMenuPosition] = useState({
        x: 0,
        y: 0,
        show: false,
        id: "",
    });
    const [userData, setUserData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        postCode: "",
        address: "",
        phone: "",
        day: "",
        month: "",
        year: "",
        signatureData: "",
        earnings: "" as Earnings,
        insurance: "",
        amount: "",
        employment_status: "" as EmploymentStatus,
    } as UserData);
    const [firstEvents, setFirstEvents] = useState({
        firstName: true,
        lastName: true,
        email: true,
        postCode: true,
        address: true,
        phone: true,
        day: true,
        month: true,
        year: true,
        earnings: true,
        signatureData: true,
        insurance: true,
        amount: true,
        signatureTermsChecked: true,
        addressLine1: true,
        townOrCity: true,
        employment_status: true,
        lendersData: true,
        otherLender: true,
        summary: true,
        details: true,
        refunds: true,
    });
    const [manualAddr, setManualAddr] = useState({
        addressLine1: "",
        addressLine2: "",
        townOrCity: "",
        postCode: "",
    } as ManualAddr);
    const [detailsChecked, setDetailsChecked] = useState(false);
    const [stepValid, setStepValid] = useState({} as Record<STEP, boolean>);
    const [useManualAddr, setUseManualAddr] = useState(false);
    const [taxYears, setTaxYears] = useState<any>({
        firstEvents: {
            APR062018_APR052019: true,
            APR062019_APR052020: true,
            APR062020_APR052021: true,
            APR062021_APR052022: true,
        },
        tax_years: {},
    });
    const [editingSummary, setEditingSummary] = useState(false);
    const [payoutDone, setPayoutDone] = useState<Record<string, boolean>>(
        lendersData.selectedLenders.reduce(
            (obj, key) => ({
                ...obj,
                [key]: false,
            }),
            {}
        )
    );
    const [showBackdrop, setShowBackdrop] = useState(true);
    const [submittingClaims, setSubmittingClaims] = useState(false);
    const TABLE_NAME = useAutoComplete
        ? "AutoComplete"
        : userData.employment_status === EmploymentStatus.SELF_EMPLOYED
            ? "Self_Employed"
            : userData.earnings === Earnings.MoreThan50271
                ? "Earnings>50k"
                : "Incomplete_Entries";

    const COMPLETED_TABLE_NAME =
        +userData.year > 1992
            ? "PPI_Claim_Form_Completed_1993_2005"
            : "PPI_Claim_Form_Completed";

    // this is a table based off the completed table but with a fewer columns
    const DUPLICATE_COMPLETED_TABLE_NAME = "PPI_Claim_Form_Completed_Duplicate";

    const DUPLICATE_COMPLETED_COLUMN_NAMES = [
        "createdAt",
        "estimated_total_difference",
        "tax_years",
        "postCode",
        "address",
        "insurance",
        "utm_source",
        "signatureUrl",
        "birthdate_str",
        "estimated_total",
        "earnings",
        "phone",
        "APR062018_APR052019",
        "APR062019_APR052020",
        "APR062020_APR052021",
        "APR062021_APR052022",
        "user_ip",
        "domain",
        "firstName",
        "lastName",
        "email",
    ];

    useEffect(() => {
        if (!!router.query) {
            let utmParams: any = {};
            Object.keys(router.query).forEach((key) => {
                if (key.startsWith("utm_")) {
                    utmParams[key] = router.query[key];
                }
                if (key === "s") {
                    utmParams["utm_source"] = router.query[key];
                }
                if (key === "open-pdf") {
                    openPdf(`${router.query[key] as string}.pdf`);
                }
                setUtmParams(utmParams);
            });
        }
    }, [router.query, router]);

    const scrollToIncompleteSection = () => {
        const getElementTop = (id: string) => {
            const element = document.getElementById(id);
            if (element) {
                const {top} = element.getBoundingClientRect();
                return top + window.scrollY - 20; // allow 20px space at top of page
            }
            return 0;
        };
        switch (step) {
            case STEP.EARNINGS:
                if (!userData.employment_status) {
                    scrollToTop();
                } else if (!userData.earnings) {
                    scrollToTop(getElementTop(SectionIds.EARNINGS));
                }
                break;
            case STEP.REFUNDS:
                parentLoop: for (const i in [...lendersData.selectedLenders]) {
                    const lender = lendersData.selectedLenders[i];
                    for (let j = 0; j < refunds[lender].length; j++) {
                        if (
                            !(
                                refunds[lender][j]?.amount &&
                                Number(refunds[lender][j].amount.replace(/,/g, "")) > 0 &&
                                Number(refunds[lender][j].tax_deduction.replace(/,/g, "")) >
                                0 &&
                                refunds[lender][j]?.year
                            )
                        ) {
                            scrollToTop(
                                getElementTop(lender + "-" + j + "-" + SectionIds.REFUNDS)
                            );
                            break parentLoop;
                        }
                        if (j === refunds[lender].length - 1 && !payoutDone[lender]) {
                            scrollToTop(
                                getElementTop(lender + "-" + j + "-" + SectionIds.REFUNDS)
                            );
                            break parentLoop;
                        }
                    }
                }
                break;
            case STEP.CONTACT:
                const {firstName, lastName, email, phone, address, day, month, year} =
                    userData;
                if (!firstName || !lastName) {
                    if (brand === Brands.QTC) scrollToTop(getElementTop(SectionIds.NAME));
                } else if (!day || !year || !month) {
                    scrollToTop(getElementTop(SectionIds.DOB));
                } else if (!phone) {
                    scrollToTop(getElementTop(SectionIds.PHONE));
                } else if (!email) {
                    scrollToTop(getElementTop(SectionIds.EMAIL));
                } else if (!address) {
                    scrollToTop(getElementTop(SectionIds.ADDRESS));
                } else if (!detailsChecked) {
                    scrollToTop(getElementTop(SectionIds.CONTACT_CONFIRM));
                }
                break;
            case STEP.SUMMARY:
                if (!summaryConfirmed) {
                    scrollToTop(getElementTop(SectionIds.SUMMARY_CONFIRM));
                }
                break;
            default:
                scrollToTop();
        }
    };
    const cleanupTable = async (email: string) => {
        await supabase.from(TABLE_NAME).delete().match({email});
    };
    /**
     * This function updates the PPI_Claim_Form_Completed table with data from the primary table after the user has completed the signature step
     */
    const updateSecondaryTable = async (record: Record<string, any>) => {
        if (
            userData.employment_status === EmploymentStatus.SELF_EMPLOYED ||
            userData.earnings === Earnings.MoreThan50271 ||
            !record.insurance ||
            !record.signatureUrl
        )
            return;
        const {createdAt, id, ...data} = record;
        const {error: secondary_table_error, data: secondary_table_response} =
            await supabase
                .from(COMPLETED_TABLE_NAME)
                .upsert(
                    {
                        ...data,
                        ...(userEmail && !data.email && {email: userEmail}),
                        ...(userPhone && !data.phone && {phone: userPhone}),
                        ...(linkCode &&
                            !data.link_code && {
                                link_code: linkCode,
                                link: `https://quicktaxclaims.co.uk?c=${linkCode}`,
                            }),
                    },
                    {
                        ignoreDuplicates: false,
                        onConflict: userEmail || data.email ? "email" : "link_code",
                    }
                )
                .select();
        if (secondary_table_response && secondary_table_response[0]) {
            const data = DUPLICATE_COMPLETED_COLUMN_NAMES.reduce((obj, col) => {
                if (col in secondary_table_response[0]) {
                    obj[col] = secondary_table_response[0][col];
                }
                return obj;
            }, {} as Record<string, any>);

            const {error: error} = await supabase
                .from(DUPLICATE_COMPLETED_TABLE_NAME)
                .upsert(data, {
                    ignoreDuplicates: false,
                    onConflict: "email",
                });

            if (error) {
                catchError(error);
            }
        }
        await cleanupTable(data.email);
        if (secondary_table_error) {
            catchError(secondary_table_error);
        }
    };

    const catchError = (_e: any) => {
        // Bugsnag.notify(new Error(e.message), function (event) {
        //   event.severity = "error";
        //   event.context = "Step Error";
        //   event.addMetadata("step", { step: Object.keys(STEP)[step] });
        // });
    };
    const openPdf = (path: string) => {
        setFileURL(path);
    };
    const handleFormChange = (key: string, value: string) => {
        let data = {
            ...userData,
            [key]: value,
        };
        setUserData(data);
        if (key === "day" || key === "month" || key === "year") {
            setFirstEvents({
                ...firstEvents,
                day: false,
                month: false,
                year: false,
            });
        } else {
            setFirstEvents({
                ...firstEvents,
                [key]: false,
            });
        }
        localStorage.setItem("usr_data", JSON.stringify(data));
        localStorage.setItem("step_valid", JSON.stringify(stepValid));
    };

    const checkStepCompleteness = (step: STEP) => {
        switch (step) {
            case STEP.INIT:
                return (
                    brand === Brands.QTC ? !!localStorage.getItem('usr_data') : (stepValid[STEP.NAME] && stepValid[STEP.DOB])
                );
            case STEP.EARNINGS:
                return stepValid[STEP.EARNINGS];
            case STEP.LENDERS:
                return stepValid[STEP.LENDERS];
            case STEP.REFUNDS:
                return stepValid[STEP.REFUNDS];
            case STEP.CONTACT:
                return (
                    stepValid[STEP.PHONE] &&
                    emailValidation.isValid &&
                    stepValid[STEP.ADDRESS] &&
                    detailsChecked
                );
            case STEP.ADDRESS:
                return stepValid[STEP.ADDRESS]
            case STEP.NAME:
                return (
                    userData &&
                    userData.firstName?.length > 1 &&
                    userData.lastName?.length > 1
                );
            case STEP.EMAIL:
                return Utils.validateEmail(userData.email) && emailValidation.isValid;
            case STEP.PHONE:
                return (
                    userData.phone?.length === 11 && userData.phone?.startsWith("07")
                );
            case STEP.DOB:
                return !!(userData.day && userData.month && userData.year);
            case STEP.INSURANCE:
                return stepValid[STEP.INSURANCE];
            case STEP.SUMMARY:
                return summaryConfirmed;
            default:
                return false;
        }
    };
    const getNextStep = () => {
        let i = step;
        while (i < Object.keys(STEP).length * 0.5) {
            if (
                (brand === Brands.QTC && i === STEP.CONTACT) ||
                (brand === Brands.ACG && i >= STEP.NAME && i <= STEP.ADDRESS)
            ) {
                i++;
                continue;
            }
            if (!checkStepCompleteness(i)) {
                break;
            }
            i++;
        }
        return i;
    };

    const scrollToTop = (top?: number) => {
        setTimeout(
            () => window.scrollTo({top: top ?? 0, behavior: "smooth"}),
            100
        );
    };
    return {
        scrollToIncompleteSection,
        checkedYears,
        setCheckedYears,
        taxYears,
        setTaxYears,
        showPulse,
        setShowPulse,
        addressList,
        setAddressList,
        claimValue,
        setClaimValue,
        linkCode,
        setLinkCode,
        dbData,
        setDbData,
        userEmail,
        setUserEmail,
        userIp,
        setUserIp,
        userPhone,
        setUserPhone,
        fileURL,
        setFileURL,
        open,
        setOpen,
        openPdf,
        ready,
        setReady,
        userData,
        setUserData,
        firstEvents,
        setFirstEvents,
        showLoadingPage,
        setShowLoadingPage,
        handleFormChange,
        signatureTermsChecked,
        setSignatureTermsChecked,
        titleRef,
        step,
        setStep,
        updateSecondaryTable,
        catchError,
        TABLE_NAME,
        utmParams,
        setUtmParams,
        device,
        setDevice,
        manualAddr,
        setManualAddr,
        useManualAddr,
        setUseManualAddr,
        selectedAddress,
        setSelectedAddress,
        getNextStep,
        scrollToTop,
        useAutoComplete,
        setUseAutoComplete,
        showBanner,
        setShowBanner,
        currentStepHeight,
        setCurrentStepHeight,
        nextButtonRef,
        emailValidation,
        setEmailValidation,
        stepLoading,
        setStepLoading,
        refunds,
        setRefunds,
        lendersData,
        setLendersData,
        summaryConfirmed,
        setSummaryConfirmed,
        brand,
        setBrand,
        detailsChecked,
        setDetailsChecked,
        stepValid,
        setStepValid,
        editingSummary,
        setEditingSummary,
        tableMenuPosition,
        setTableMenuPosition,
        payoutDone,
        setPayoutDone,
        submittingClaims,
        setSubmittingClaims,
        showBackdrop,
        setShowBackdrop
    };
};

interface Value {
    openPdf: (path: string) => void;
    showPulse: boolean;
    setShowPulse: Dispatch<SetStateAction<boolean>>;
    claimValue: number;
    setClaimValue: Dispatch<SetStateAction<number>>;
    taxYears: {
        firstEvents: {
            APR062018_APR052019: boolean;
            APR062019_APR052020: boolean;
            APR062020_APR052021: boolean;
            APR062021_APR052022: boolean;
        };
        tax_years: Record<string, string>;
    };
    setTaxYears: Dispatch<SetStateAction<{ [x: string]: any }>>;
    addressList: Record<string, any>[];
    setAddressList: Dispatch<SetStateAction<Record<string, any>[]>>;
    linkCode: string;
    setLinkCode: Dispatch<SetStateAction<string>>;
    dbData: DBData;
    setDbData: Dispatch<SetStateAction<DBData>>;
    userEmail: string;
    setUserEmail: Dispatch<SetStateAction<string>>;
    userPhone: string;
    setUserPhone: Dispatch<SetStateAction<string>>;
    userIp: string;
    setUserIp: Dispatch<SetStateAction<string>>;
    fileURL: string | null;
    setFileURL: Dispatch<SetStateAction<string | null>>;
    open: boolean;
    setOpen: Dispatch<SetStateAction<boolean>>;
    ready: boolean;
    setReady: Dispatch<SetStateAction<boolean>>;
    userData: UserData;
    setUserData: Dispatch<SetStateAction<UserData>>;
    manualAddr: ManualAddr;
    setManualAddr: Dispatch<SetStateAction<ManualAddr>>;
    firstEvents: FirstEvents;
    setFirstEvents: Dispatch<SetStateAction<FirstEvents>>;
    showLoadingPage: boolean;
    setShowLoadingPage: Dispatch<SetStateAction<boolean>>;
    signatureTermsChecked: boolean;
    setSignatureTermsChecked: Dispatch<SetStateAction<boolean>>;
    handleFormChange: (key: string, value: string) => void;
    titleRef: RefObject<HTMLDivElement>;
    nextButtonRef: RefObject<HTMLButtonElement>;
    step: STEP;
    setStep: Dispatch<SetStateAction<STEP>>;
    updateSecondaryTable: (r: Record<string, any>) => Promise<void>;
    catchError: (e: any) => void;
    TABLE_NAME: string;
    utmParams: Record<string, string>;
    setUtmParams: Dispatch<SetStateAction<Record<string, string>>>;
    device: string;
    setDevice: Dispatch<SetStateAction<string>>;
    selectedAddress: string;
    setSelectedAddress: Dispatch<SetStateAction<string>>;
    useManualAddr: boolean;
    setUseManualAddr: Dispatch<SetStateAction<boolean>>;
    useAutoComplete: boolean;
    setUseAutoComplete: Dispatch<SetStateAction<boolean>>;
    getNextStep: () => STEP;
    scrollToTop: (top?: number) => void;
    scrollToIncompleteSection: () => void;
    showBanner: boolean;
    setShowBanner: Dispatch<SetStateAction<boolean>>;
    stepLoading: boolean;
    setStepLoading: Dispatch<SetStateAction<boolean>>;
    currentStepHeight: number;
    setCurrentStepHeight: Dispatch<SetStateAction<number>>;
    emailValidation: Record<"loading" | "isValid" | "proceed", any>;
    setEmailValidation: Dispatch<SetStateAction<Record<string, any>>>;
    refunds: REFUNDS;
    setRefunds: Dispatch<SetStateAction<REFUNDS>>;
    lendersData: LendersData;
    setLendersData: Dispatch<SetStateAction<LendersData>>;
    summaryConfirmed: boolean;
    setSummaryConfirmed: Dispatch<SetStateAction<boolean>>;
    setBrand: Dispatch<SetStateAction<Brands | null>>;
    brand: Brands | null;
    setDetailsChecked: Dispatch<SetStateAction<boolean>>;
    detailsChecked: boolean;
    stepValid: Record<STEP, boolean>;
    setStepValid: Dispatch<SetStateAction<Record<STEP, boolean>>>;
    editingSummary: boolean;
    setEditingSummary: Dispatch<SetStateAction<boolean>>;
    tableMenuPosition: { x: number; y: number; show: boolean; id: string };
    setTableMenuPosition: Dispatch<
        SetStateAction<{ x: number; y: number; show: boolean; id: string }>
    >;
    payoutDone: Record<string, boolean>;
    setPayoutDone: Dispatch<SetStateAction<Record<string, boolean>>>;
    showBackdrop: boolean;
    setShowBackdrop: Dispatch<SetStateAction<boolean>>;
    submittingClaims: boolean;
    setSubmittingClaims: Dispatch<SetStateAction<boolean>>;
}

export const ValueContext = createContext({} as Value);

export const ValueProvider = ({children}: React.PropsWithChildren) => {
    const value = useValue();

    return (
        <ValueContext.Provider value={value}>{children}</ValueContext.Provider>
    );
};

export const useSystemValues = () => useContext(ValueContext);
