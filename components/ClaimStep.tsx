import React, {useEffect, useRef, useState} from "react";
import Title from "./Title";
import {useSystemValues} from "@/contexts/ValueContext";
import {Brands, STEP, ToastError} from "@/libs/constants";
import {ACG_NEXT_BUTTON_TIMERS, NEXT_BUTTON_HELPERS, NEXT_BUTTON_TEXTS, QTC_NEXT_BUTTON_TIMERS,} from "@/libs/doms";
import NextButton from "./Form/NextButton";
import {nanoid} from "nanoid";
import supabase from "utils/client";
import {Earnings, EmploymentStatus} from "./steps/Income";
import Utils, {toast} from "@/libs/utils";
import {isValid} from "postcode";
import dynamic from "next/dynamic";

type Props = {
    children: React.ReactNode;
    step: STEP;
};
const TempDetails = dynamic(() => import("@/components/TempDetails"), {
    loading: () => null,
});

const ClaimStep = ({children, step}: Props) => {
    const ref = useRef<HTMLDivElement>(null);
    const {
        openPdf,
        step: currStep,
        linkCode,
        setLinkCode,
        dbData,
        setDbData,
        userEmail,
        setUserEmail,
        userIp,
        firstEvents,
        setFirstEvents,
        userData,
        setUserData,
        setStep,
        updateSecondaryTable,
        catchError,
        setShowLoadingPage,
        TABLE_NAME,
        utmParams,
        device,
        useManualAddr,
        manualAddr,
        setSelectedAddress,
        getNextStep,
        setCurrentStepHeight,
        emailValidation,
        setStepLoading,
        lendersData,
        setLendersData,
        refunds,
        setRefunds,
        summaryConfirmed,
        brand,
        detailsChecked,
        stepValid,
        selectedAddress,
        addressList,
        editingSummary,
        setEditingSummary,
        scrollToIncompleteSection,
        payoutDone,
        setEmailValidation,
        setSubmittingClaims,
    } = useSystemValues();

    const [recalibrate, setRecalibrate] = useState(false);

    // recalculate dynamic height when height of element changes
    useEffect(() => {
        setStepLoading(false);
        if (currStep > STEP.SIGNATURE) {
            localStorage.clear();
        }
        if (step === currStep) {
            const resizeObserver = new ResizeObserver((entries) => {
                for (const entry of entries) {
                    if (entry.target === ref.current) {
                        setRecalibrate(true);
                    }
                }
            });
            let currentRef = ref.current;
            if (currentRef) {
                resizeObserver.observe(currentRef);
            }

            // Clean up the observer when the component unmounts
            return () => {
                if (currentRef) {
                    resizeObserver.unobserve(currentRef);
                }
            };
        }

        if (currStep === STEP.SUMMARY) {
            setEditingSummary(false);
        }
        // eslint-disable-next-line
    }, [currStep]);

    useEffect(() => {
        if (!ref.current) {
            return;
        }
        if (step === currStep) {
            if (recalibrate) {
                setTimeout(() => {
                    const el = ref.current?.getBoundingClientRect();
                    if (el?.height) setCurrentStepHeight(el.height);
                    setRecalibrate(false);
                }, 500); // timeout has to be same duration as slide animation
            }
        }
        //eslint-disable-next-line
    }, [currStep, recalibrate, ref.current]);

    const base64ToFile = async (base64String: string) =>
        new File(
            [await fetch(base64String).then((res) => res.blob())],
            `${+new Date()}.png`
        );

    const address_toast = () => {
        if (useManualAddr) {
            const {addressLine1, townOrCity} = manualAddr;
            if (!townOrCity) {
                toast(ToastError.TOWN);
            }
            if (!addressLine1) {
                toast(ToastError.ADDRESS_LINE_1);
            }
        } else {
            if (userData.postCode && addressList?.length > 0 && !selectedAddress) {
                toast(ToastError.SELECTED_ADDRESS);
            }
            if (userData.postCode && addressList?.length === 0 && !selectedAddress) {
                toast(ToastError.ADDRESS_PULSE);
            }
        }
        if (
            !isValid(userData.postCode) ||
            (useManualAddr && !isValid(manualAddr.postCode))
        ) {
            toast(ToastError.POSTCODE);
        }
    };
    //SIMULATE CLICKING THE NEXT BUTTON WHEN MAIL VALIDATION IS DONE
    useEffect(() => {
        if (
            (currStep !== STEP.CONTACT && currStep !== STEP.EMAIL) ||
            !emailValidation.proceed
        )
            return;
        if (!emailValidation.loading && emailValidation.proceed) {
            setTimeout(() => {
                void nextStep();
            }, 0);
            setStepLoading(false);
            setEmailValidation((v) => ({...v, proceed: false}));
        }
    }, [emailValidation.loading, emailValidation.proceed]);

    const INDEXES = ["first", "second", "third", "fourth", "fifth"];

    const nextStep = async () => {
        let proceed = false;
        setStepLoading(true);
        let refund_toast = () => {
            for (const lender of [...lendersData.selectedLenders].reverse()) {
                if (!payoutDone[lender]) {
                    toast(
                        ToastError.CUSTOM,
                        `Please confirm you do not have another payout for "${lender}"`,
                        `${lender}-payout-done-toast`
                    );
                }
                for (let index = refunds[lender].length - 1; index >= 0; index--) {
                    const refund = refunds[lender][index];
                    if (!(+refund?.tax_deduction.replace(/,/g, "") > 0)) {
                        toast(
                            ToastError.CUSTOM,
                            `Please enter the ${INDEXES[index]} tax deduction amount for "${lender}"`,
                            `${lender}-${index}-refund-tax-toast`
                        );
                    }
                    if (!(+refund?.amount.replace(/,/g, "") > 0)) {
                        toast(
                            ToastError.CUSTOM,
                            `Please enter the ${INDEXES[index]} total PPI amount you received from "${lender}"`,
                            `${lender}-${index}-refund-amount-toast`
                        );
                    }
                    if (!refund?.year) {
                        toast(
                            ToastError.CUSTOM,
                            `Please select the year you received a ${INDEXES[index]} refund from "${lender}"`,
                            `${lender}-${index}-refund-year-toast`
                        );
                    }
                }
            }
        };
        switch (currStep) {
            case STEP.EARNINGS:
                setFirstEvents({
                    ...firstEvents,
                    earnings: !userData.employment_status,
                    employment_status: false,
                });
                const is_unemployed =
                    userData.employment_status === EmploymentStatus.UNEMPLOYED;
                if (stepValid[STEP.EARNINGS]) {
                    if (is_unemployed) {
                        userData.earnings = Earnings.LessThan12570;
                        setUserData((prev) => ({
                            ...prev,
                            ...userData,
                        }));
                    }
                    const valueChanged =
                        userData.earnings !== dbData.earnings ||
                        userData.employment_status !== dbData.employment_status;
                    if ((userEmail || linkCode) && valueChanged) {
                        const {data, error} = await supabase
                            .from(TABLE_NAME)
                            .update({
                                employment_status: userData.employment_status,
                                earnings: userData.earnings,
                                brand: Brands[brand!],
                            })
                            .match(userEmail ? {email: userEmail} : {link_code: linkCode})
                            .select();
                        if (data?.length) {
                            await updateSecondaryTable({
                                ...data[0],
                            });
                            setDbData(data[0]);
                        }
                        if (error) {
                            catchError(error);
                        }
                    }
                    proceed = true;
                } else {
                    if (!userData.employment_status) {
                        toast(ToastError.EmploymentStatus);
                    }
                    if (
                        !userData.earnings.length &&
                        userData.employment_status &&
                        userData.employment_status !== EmploymentStatus.UNEMPLOYED
                    ) {
                        toast(ToastError.Income);
                    }
                }
                break;
            case STEP.LENDERS:
                setLendersData({
                    ...lendersData,
                    firstEvent: false,
                });
                if (stepValid[STEP.LENDERS]) {
                    proceed = true;
                    localStorage.setItem("lenders_data", JSON.stringify(lendersData));
                    localStorage.setItem("refunds_data", JSON.stringify(refunds));
                    localStorage.setItem("payout_done", JSON.stringify(payoutDone));
                } else {
                    toast(ToastError.LENDER);
                }
                break;
            case STEP.REFUNDS:
                setFirstEvents({...firstEvents, refunds: false});
                for (const lender in refunds) {
                    refunds[lender] = refunds[lender].map((refund) => ({
                        ...refund,
                        firstEvent: {
                            year: false,
                            amount: false,
                            tax_deduction: false,
                        },
                    }));
                }

                setRefunds({...refunds});

                if (stepValid[STEP.REFUNDS]) {
                    localStorage.setItem("refunds_data", JSON.stringify(refunds));
                    if (editingSummary) {
                        proceed = true;
                    } else {
                        setShowLoadingPage(true);
                        setTimeout(() => {
                            setShowLoadingPage(false);
                            setStep(getNextStep());
                        }, 3000);
                    }
                } else {
                    refund_toast();
                }
                break;
            case STEP.CONTACT:
                setFirstEvents({
                    ...firstEvents,
                    phone: false,
                    email: false,
                    ...(brand === Brands.ACG && {postCode: false}),
                    ...(brand === Brands.QTC
                        ? {}
                        : useManualAddr
                            ? {addressLine1: false, townOrCity: false}
                            : {address: addressList.length === 0}),
                    details: false,
                    ...(brand === Brands.QTC && {
                        firstName: false,
                        lastName: false,
                        day: false,
                        month: false,
                        year: false,
                    }),
                });
                const basicInfoComplete =
                    userData &&
                    userData.firstName?.length > 1 &&
                    userData.lastName?.length > 1 &&
                    userData.day &&
                    userData.month &&
                    userData.year;
                const {insurance, signatureData, ...details} = userData;
                if (useManualAddr) {
                    const {addressLine1, addressLine2, townOrCity, postCode} =
                        manualAddr;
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
                if (emailValidation.loading) {
                    setEmailValidation((v) => ({...v, proceed: true}));
                    return;
                }
                const emailValid =
                    userData.email &&
                    Utils.validateEmail(userData.email) &&
                    !!emailValidation.isValid;

                if (
                    stepValid[STEP.PHONE] &&
                    emailValid &&
                    detailsChecked &&
                    ((brand !== Brands.QTC && stepValid[STEP.ADDRESS]) ||
                        (brand === Brands.QTC && basicInfoComplete))
                ) {
                    const formattedDetails = Utils.formatUserDetails(details);
                    if (Utils.hasObjectValueChanged(formattedDetails, dbData)) {
                        // if email has changed, copy current data to new row, otherwise only update changed fields
                        delete dbData.id;
                        const diff =
                            details.email === userEmail
                                ? Utils.getObjectDifference(dbData, formattedDetails)
                                : Utils.getObjectDifference(
                                    {},
                                    {...dbData, insurance: null, ...formattedDetails}
                                ); // strip out empty fields;
                        // set a new link_code either if there isnt an existing one or when user email has changed
                        const link_code = linkCode
                            ? details.email !== userEmail
                                ? nanoid(9)
                                : linkCode
                            : nanoid(9);
                        const {data, error} = await supabase
                            .from(TABLE_NAME)
                            .upsert(
                                {
                                    ...utmParams,
                                    ...diff,
                                    link_code,
                                    link: `https://quicktaxclaims.co.uk?c=${link_code}`,
                                    email: details.email,
                                    user_ip: userIp,
                                    domain: "https://quicktaxclaims.co.uk",
                                    device,
                                    brand: Brands[brand!],
                                },
                                {
                                    // upserting with these options creates new entry if email doesn't exist or merge existing fields if it does
                                    ignoreDuplicates: false,
                                    onConflict: "email",
                                }
                            )
                            .select();

                        if (data?.[0]) {
                            setDbData(data[0]);
                            await updateSecondaryTable({
                                ...data[0],
                            });
                            setUserEmail(details.email);
                            setLinkCode(link_code);
                        }
                        if (error) {
                            catchError(error);
                        }
                    }
                    proceed = true;
                } else {
                    const field_toasts = () => {
                        if (brand === Brands.ACG) {
                            address_toast();
                        }
                        if (
                            !(Utils.validateEmail(details.email) && !!emailValidation.isValid)
                        ) {
                            toast(ToastError.EMAIL);
                        }
                        if (
                            !(details.phone.length === 11 && details.phone.startsWith("07"))
                        ) {
                            toast(ToastError.TELEPHONE);
                        }
                    };
                    if (!detailsChecked) {
                        toast(ToastError.DETAILS_CONFIRMATION);
                        field_toasts();
                    } else {
                        field_toasts();
                    }
                }
                break;
            case STEP.NAME:
                setFirstEvents({...firstEvents, firstName: false, lastName: false});
                if (stepValid[STEP.NAME]) {
                    proceed = true;
                } else {
                    if (userData?.firstName.length < 2) toast(ToastError.FIRST_NAME);
                    if (userData?.lastName.length < 2) toast(ToastError.LAST_NAME);
                }
                break;
            case STEP.DOB:
                setFirstEvents({
                    ...firstEvents,
                    day: false,
                    year: false,
                    month: false,
                });
                if (stepValid[STEP.DOB]) {
                    proceed = true;
                } else {
                    const valid_year =
                        userData.year && +userData.year >= 1923 && +userData.year <= 2005;
                    if (!valid_year || !userData.month || !userData.day) {
                        toast(ToastError.DOB);
                    }
                }
                break;
            case STEP.EMAIL:
                setFirstEvents({...firstEvents, email: false});
                if (emailValidation.loading) {
                    setEmailValidation((v) => ({...v, proceed: true}));
                    return;
                }
                if (
                    userData.email &&
                    Utils.validateEmail(userData.email) &&
                    !!emailValidation.isValid
                ) {
                    if (!emailValidation.loading) {
                        proceed = true;
                    }
                } else {
                    toast(ToastError.EMAIL);
                }
                break;
            case STEP.PHONE:
                setFirstEvents({...firstEvents, phone: false});
                if (stepValid[STEP.PHONE]) {
                    const formattedDetails = Utils.formatUserDetails(userData);
                    const {firstName, lastName, phone, email, birthdate_str} =
                        formattedDetails;
                    const link_code = linkCode || nanoid(9);
                    const {data, error} = await supabase
                        .from(TABLE_NAME)
                        .upsert(
                            {
                                ...utmParams,
                                link_code,
                                link: `https://quicktaxclaims.co.uk?c=${link_code}`,
                                email,
                                phone,
                                firstName,
                                lastName,
                                user_ip: userIp,
                                domain: "https://quicktaxclaims.co.uk",
                                device,
                                brand: Brands[brand!],
                                birthdate_str,
                            },
                            {
                                ignoreDuplicates: false,
                                onConflict: "email",
                            }
                        )
                        .select();

                    if (data?.[0]) {
                        setDbData(data[0]);
                        await updateSecondaryTable({
                            ...data[0],
                        });
                        setUserEmail(userData.email);
                        setLinkCode(link_code);
                    }
                    if (error) {
                        catchError(error);
                    }
                    proceed = true;
                } else {
                    toast(ToastError.TELEPHONE);
                }
                break;
            case STEP.ADDRESS:
                setFirstEvents({
                    ...firstEvents,
                    postCode: false,
                    ...(useManualAddr
                        ? {addressLine1: false, townOrCity: false}
                        : {address: addressList.length === 0}),
                });
                let {address, postCode} = userData;
                if (useManualAddr) {
                    const {
                        addressLine1,
                        addressLine2,
                        townOrCity,
                        postCode: pc,
                    } = manualAddr;
                    if (!addressLine1 || !townOrCity) {
                        address = ""; //prevent proceeding
                    } else {
                        address = `${addressLine1}, ${
                            addressLine2 ? addressLine2 + ", " : ""
                        }${townOrCity}`;
                        postCode = pc;
                        setSelectedAddress(address);
                        setUserData((prev) => ({...prev, address, postCode: pc}));
                    }
                }
                if (stepValid[STEP.ADDRESS]) {
                    if (address !== dbData.address) {
                        const {data, error} = await supabase
                            .from(TABLE_NAME)
                            .update({
                                address,
                                postCode,
                                brand: Brands[brand!],
                            })
                            .match({email: userEmail})
                            .select();

                        if (data?.length) {
                            setDbData(data[0]);
                            await updateSecondaryTable(data[0]);
                        }
                        if (error) {
                            catchError(error);
                        }
                    }
                    proceed = true;
                } else {
                    address_toast();
                }
                break;
            case STEP.INSURANCE:
                setFirstEvents({...firstEvents, insurance: false});

                if (stepValid[STEP.INSURANCE]) {
                    if (userData.insurance !== dbData.insurance) {
                        const {data, error} = await supabase
                            .from(TABLE_NAME)
                            .update({insurance: userData.insurance, brand: Brands[brand!]})
                            .match({email: userEmail})
                            .select();

                        if (data?.length) {
                            setDbData(data[0]);
                            await updateSecondaryTable(data[0]);
                        }
                        if (error) {
                            catchError(error);
                        }
                    }
                    proceed = true;
                } else {
                    toast(ToastError.INSURANCE);
                }
                break;
            case STEP.SUMMARY: {
                setFirstEvents((prev) => ({...prev, summary: false}));
                if (summaryConfirmed) {
                    const refund_data = {} as {
                        [year: string]: {
                            amount: string;
                            tax_deduction: string;
                            gross: string;
                            net: string;
                        };
                    };
                    for (const lender in refunds) {
                        if (lendersData.selectedLenders.includes(lender)) {
                            for (const refund of refunds[lender]) {
                                const lender_year = refund.year;
                                const prev_data = refund_data[lender_year] || {
                                    amount: 0,
                                    tax_deduction: 0,
                                };
                                const amount = (
                                    +prev_data["amount"] +
                                    Number(refund.amount.replace(/,/g, ""))
                                ).toFixed(2);
                                const tax_deduction = (
                                    +prev_data["tax_deduction"] +
                                    Number(refund.tax_deduction.replace(/,/g, ""))
                                ).toFixed(2);
                                const gross = (+tax_deduction / 0.2).toFixed(2);
                                const net = (+gross - +tax_deduction).toFixed(2);

                                refund_data[lender_year] = {
                                    amount,
                                    tax_deduction,
                                    gross,
                                    net,
                                };
                            }
                        }
                    }
                    if (
                        Utils.hasObjectValueChanged(
                            refund_data,
                            dbData.refunds_summary || {}
                        )
                    ) {
                        const {data, error} = await supabase
                            .from(TABLE_NAME)
                            .update({
                                refunds_summary: refund_data,
                                refunds_breakdown: refunds,
                                brand: Brands[brand!],
                            })
                            .match({email: userEmail})
                            .select();
                        if (data?.length) {
                            setDbData(data[0]);
                            await updateSecondaryTable(data[0]);
                        }
                        if (error) {
                            catchError(error);
                        }
                        proceed = true;
                    }
                } else {
                    if (!summaryConfirmed) {
                        toast(ToastError.SUMMARY_TERMS);
                    }
                    refund_toast();
                }
            }
                break;
            case STEP.SIGNATURE:
                setFirstEvents({
                    ...firstEvents,
                    signatureData: false,
                    signatureTermsChecked: false,
                });
                if (stepValid[STEP.SIGNATURE]) {
                    const signatureUrlPrefix =
                        "https://zkfqakvzqywbqfuvgyzt.supabase.co/storage/v1/object/public/signatures/";

                    const {data: sigData} = await supabase.storage
                        .from("signatures")
                        .upload(
                            `claim-form/${+new Date()}.png`,
                            await base64ToFile(userData.signatureData)
                        );

                    const {data, error} = await supabase
                        .from(TABLE_NAME)
                        .update({
                            signatureUrl: signatureUrlPrefix + sigData?.path,
                            completed: true,
                            brand: Brands[brand!],
                        })
                        .match({email: userEmail})
                        .select();
                    if (data?.length) {
                        setDbData(data[0]);
                        await updateSecondaryTable(data[0]);
                    }
                    if (error) {
                        catchError(error);
                    }
                    setShowLoadingPage(true);
                    setSubmittingClaims(true);
                    setTimeout(() => {
                        setShowLoadingPage(false);
                        setSubmittingClaims(false);
                        setStep(STEP.ALL_DONE);
                    }, 5000);
                } else {
                    toast(ToastError.SIGNATURE);
                }
                break;
            case STEP.ALL_DONE:
                setStep(STEP.INIT);
                break;
            default:
                break;
        }
        document.getElementById("btnNext")?.blur();
        if (proceed) {
            const nextStep = editingSummary
                ? step === STEP.LENDERS && !stepValid[STEP.REFUNDS]
                    ? STEP.REFUNDS
                    : STEP.SUMMARY
                : getNextStep();
            setStep(nextStep);
        } else {
            scrollToIncompleteSection();
        }
        if (!emailValidation.loading) {
            setStepLoading(false);
        }
    };

    return (
        <div
            ref={ref}
            className={`absolute w-full transition-[opacity,left] px-1 ease-in delay-${Math.abs(
                50 * (currStep - step) || 50
            )}  duration-[500ms] ${
                step === currStep
                    ? "left-0 opacity-1"
                    : step < currStep
                        ? `-left-[150%] opacity-0`
                        : `left-[100vw] opacity-0`
            }`}
        >
            <Title step={step}/>
            <form className={"mt-6 mb-10"}>
                {children}
                <TempDetails/>
            </form>
            {step !== STEP.ALL_DONE && (
                <div className={"mb-8 md:mb-20"}>
                    <NextButton
                        onClick={nextStep}
                        timer={
                            brand === Brands.QTC
                                ? QTC_NEXT_BUTTON_TIMERS[step]
                                : ACG_NEXT_BUTTON_TIMERS[step]
                        }
                        label={NEXT_BUTTON_TEXTS[step]}
                        helper={NEXT_BUTTON_HELPERS(step, openPdf)}
                    />
                </div>
            )}
        </div>
    );
};

export default ClaimStep;
