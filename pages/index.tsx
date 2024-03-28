import {useEffect, useState} from "react";
import {DBData, STEP} from "@/libs/constants";
import supabase from "utils/client";
import {LendersData, REFUNDS, UserData, useSystemValues} from "@/contexts/ValueContext";
import {GetServerSidePropsContext} from "next";
import Spinner from "@/components/Spinner";
import dynamic from "next/dynamic";
import {useRouter} from "next/router";
import Layout from "@/components/Layout";
import {TAX_YEARS} from "@/components/steps/Refunds";
import {parse} from "postcode";
import utils from "@/libs/utils";
import {isMobile, isTablet, mobileModel, mobileVendor,} from "react-device-detect";
import {useEmailValidator} from "@/hooks/useEmailValidator";
import {Toaster} from "sonner";

const deviceType = isMobile ? "mobile" : isTablet ? "tablet" : "desktop";
const Claim = dynamic(() => import("@/components/Claim"), {
    loading: () => (
        <div
            className="w-screen h-screen bg-white dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-white ">
            <Spinner/>
        </div>
    ),
});
const Faq = dynamic(() => import("@/components/Faq"), {
    loading: () => (
        <div
            className="w-screen h-screen bg-white dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-white ">
            <Spinner/>
        </div>
    ),
});
const Loading = dynamic(() => import("@/components/Loading"), {
    loading: () => (
        <div
            className="w-screen h-screen bg-white dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-white ">
            <Spinner/>
        </div>
    ),
});
const HeroSection = dynamic(() => import("@/components/HeroSection"), {
    loading: () => (
        <div
            className="w-screen h-screen bg-white dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-white ">
            <Spinner/>
        </div>
    ),
});
const PdfViewer = dynamic(() => import("@/components/PdfViewer"));

type HomeProps = {
    link_code: string;
    data: DBData[];
};
export default function Home(props: HomeProps) {
    const {
        setLinkCode,
        setDbData,
        setUserIp,
        setUserEmail,
        setUserPhone,
        showLoadingPage,
        userData,
        setUserData,
        setFirstEvents,
        firstEvents,
        setTaxYears,
        setDevice,
        setSelectedAddress,
        step,
        setStep,
        getNextStep,
        fileURL,
        setBrand,
        setLendersData,
        setRefunds,
        setPayoutDone,
        setDetailsChecked
    } = useSystemValues();

    const {ValidateEmail} = useEmailValidator();
    const [init, setInit] = useState(true);

    const router = useRouter();
    const getPrevData = async (data: Array<DBData>) => {
        if (!data?.length) {
            return;
        }
        let dob = {day: "", month: "", year: ""};
        if (data?.[0].birthdate_str) {
            const separator = data[0].birthdate_str.includes("/")
                ? "/"
                : data[0].birthdate_str.includes("-")
                    ? "-"
                    : " ";
            const [day, month, year] = data?.[0].birthdate_str.split(separator);
            dob = {day, month, year};
        }
        let signatureData = "";
        if (data[0].signatureUrl) {
            signatureData = await utils.getBase64Image(data[0].signatureUrl);
        }

        if (data[0].refunds_breakdown) {
            const selectedLenders = Object.keys(data[0].refunds_breakdown)
            setLendersData({
                firstEvent: false,
                selectedLenders,
            });
            setRefunds(data[0].refunds_breakdown)
        }
        /* update the form data with existing user data */

        const user_data = {
            firstName: data?.[0]?.firstName ? data?.[0].firstName : "",
            lastName: data?.[0].lastName ? data?.[0].lastName : "",
            email: data?.[0].email ? data?.[0].email : "",
            postCode: data?.[0].postCode
                ? (parse(data?.[0].postCode).postcode as string)
                : "",
            address: data?.[0].address ? data?.[0].address : "",
            day: dob.day,
            month: dob.month,
            year: dob.year,
            phone: data?.[0]?.phone || "",
            signatureData,
            earnings: data?.[0]?.earnings || "",
            employment_status: data?.[0]?.employment_status || "",
            insurance: data?.[0]?.insurance || "",
        };
        setUserData(user_data);
        if (user_data.email) {
            await ValidateEmail(user_data.email);
        }

        if (user_data.address) {
            setSelectedAddress(user_data.address);
        }
        setFirstEvents(
            (Object.keys(firstEvents) as (keyof typeof firstEvents)[]).reduce(
                (obj, ev) => {
                    obj[ev] = false;
                    return obj;
                },
                {} as typeof firstEvents
            )
        );
        setTaxYears({
            tax_years: Object.keys(TAX_YEARS).reduce((obj, key) => {
                obj[key] = data?.[0]?.tax_years?.[key];
                return obj;
            }, {} as Record<string, string>),
            // if a key in tax_years has been previously filled, set its firstEvent to false and vice-versa

            firstEvents: Object.keys(TAX_YEARS).reduce((obj, key) => {
                obj[key] = !data?.[0]?.tax_years?.[key];
                return obj;
            }, {} as Record<string, boolean>),
        });
    };

    useEffect(() => {
        const minutes = new Date().getMinutes();
        const brand = Math.floor(minutes / 10) % 2;
        setBrand(brand);
        if (!props.link_code) {
            const usr_dat = localStorage.getItem("usr_data");
            if (usr_dat) {
                const data = JSON.parse(usr_dat) as UserData;
                setUserData(data);
                for (const item in data) {
                    if (data[item as keyof UserData]) {
                        firstEvents[item as keyof UserData] = false;
                    }
                }
                if (data.email) {
                    void ValidateEmail(data.email);
                }
                setFirstEvents({...firstEvents});
            }
            const lendersData = localStorage.getItem("lenders_data")
            if (lendersData) {
                const data = JSON.parse(lendersData) as LendersData;
                setLendersData({...data, firstEvent: false});
            }
            const refundsData = localStorage.getItem("refunds_data")
            if (refundsData) {
                const data = JSON.parse(refundsData) as REFUNDS;
                setRefunds({...data});
            }
            const payoutDone = localStorage.getItem('payout_done');
            if (payoutDone) {
                const data = JSON.parse(payoutDone) as Record<string, boolean>
                setPayoutDone({...data});
            }
            const checked = localStorage.getItem('details_checked');
            setDetailsChecked(checked === 'true')

        }
        if (router.query.c && !props.link_code) {
            void router.push("/");
        }
        setLinkCode(props.link_code);
        const data = props.data?.[0];
        if (data) {
            setDbData((_) => ({...data}));
            setUserEmail(data.email);
            setUserPhone(data.phone);
        }
        setDevice(`${mobileVendor} ${mobileModel} (${deviceType})`);
        (async () => {
            const {userIp} = await (await fetch("/api/ip")).json();
            // const currentHour = new Date().getHours();
            // const brand = Number(currentHour > 12);
            setUserIp(userIp);
            if (props.link_code) {
                await getPrevData(props.data);
                await supabase
                    .from("PPI_Claim_Form")
                    .update({
                        user_ip: userIp,
                    })
                    .match({link_code: props.link_code});
            }
        })();
        setInit(false);
        //eslint-disable-next-line
    }, []);

    useEffect(() => {
        if (init || !router.query.c) return;
        if (
            userData &&
            userData.firstName?.length > 1 &&
            userData.lastName?.length > 1 &&
            userData.day &&
            userData.month &&
            userData.year
        ) {
            const nextStep = getNextStep();
            setStep(nextStep);
            setInit(true);
        }
        //eslint-disable-next-line
    }, [init, userData]);

    return (
        <Layout>
            {fileURL && <PdfViewer/>}
            {showLoadingPage && <Loading/>}
            {step > STEP.INIT ? (
                <Claim/>
            ) : (
                <>
                    <HeroSection/>
                    {/* <ReviewSection /> */}
                    {/* <Testimonials /> */}
                    <Faq/>
                    {/* <section className="bg-white dark:bg-gray-900">
            <div className="py-8 px-4 mx-auto max-w-screen-xl sm:py-16 lg:px-6">
              <div className="mx-auto max-w-screen-md text-center">
                <h2 className="mb-4 text-4xl tracking-tight font-extrabold leading-tight text-gray-900 dark:text-white">
                  Claim back what&apos;s rightfully yours
                </h2>
                <p className="mb-6 font-light text-gray-500 dark:text-gray-400 md:text-lg">
                  Join thousands of other successful claimants today
                </p>
                <button
                  onClick={scrollToTop}
                  className=" px-6 py-3.5 text-base font-medium text-white bg-[#00A400] hover:bg-[#00A100] focus:ring-4 focus:ring-green-300 rounded-lg dark:bg-[#00A400] dark:hover:bg-[#00A100] dark:focus:ring-green-800 rounded-lg mr-2 mb-2 focus:outline-none"
                >
                  Start now
                </button>
              </div>
            </div>
          </section> */}
                </>
            )}
            <Toaster richColors position="top-right" visibleToasts={5}/>
        </Layout>
        // </Worker>
    );
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
    context.res.setHeader(
        "Cache-Control",
        "public, s-maxage=10, stale-while-revalidate=59"
    );
    let {c: link_code} = context.query;

    let data = [] as any;

    const fetchRow = async (table: string) => {
        const {data: result} = await supabase
            .from(table)
            .select()
            .match({link_code})
            .select();
        if (result?.[0]) {
            if (result[0].signatureUrl) {
                link_code = undefined;
            } else {
                data = result;
            }
            return result;
        }
    };
    const tables_to_check = [
        "Incomplete_Entries",
        "PPI_Claim_Form",
        "PPI_Claim_Form_1993_2005",
        "AutoComplete",
    ];

    if (link_code) {
        let found = false;
        for (const entry of tables_to_check) {
            if (found) break;
            if (await fetchRow(entry)) {
                found = true;
            }
        }
    }
    return {
        props: {
            link_code: link_code && data?.length ? link_code : null,
            data,
        },
    };
}

// Workaround for issues with function size limit
export const config = {
    unstable_excludeFiles: ["public/**/*", "node_modules/canvas/**/*"],
};
