import { useEffect, useState } from "react";
import { DBData, STEP } from "@/libs/constants";
import supabase from "utils/client";
import { useSystemValues } from "@/contexts/ValueContext";
import HeroSection from "@/components/HeroSection";
import Testimonials from "@/components/Testimonials";
import { GetServerSidePropsContext } from "next";
import Spinner from "@/components/Spinner";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import Features from "@/components/Features";
import Layout from "@/components/Layout";
import Loading from "@/components/Loading";
import { TAX_YEARS } from "@/components/steps/Refunds";
import { parse } from "postcode";
import utils from "@/libs/utils";
import {
  mobileVendor,
  mobileModel,
  isMobile,
  isTablet,
} from "react-device-detect";
import Faq from "@/components/Faq";

const deviceType = isMobile ? "mobile" : isTablet ? "tablet" : "desktop";
const Claim = dynamic(() => import("@/components/Claim"), {
  loading: () => (
    <div className="w-screen h-screen bg-white dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-white ">
      <Spinner />
    </div>
  ),
});

type HomeProps = {
  link_code: string;
  data: DBData[];
};
const PdfViewer = dynamic(() => import("@/components/PdfViewer"), {
  loading: () => <Spinner />,
});
export default function Home(props: HomeProps) {
  const {
    setAmount,
    setClaimValue,
    setLinkCode,
    setDbData,
    setUserIp,
    setUserEmail,
    setUserPhone,
    ready,
    setReady,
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
    scrollToTop,
    fileURL,
  } = useSystemValues();

  const [init, setInit] = useState(true);

  const router = useRouter();
  const getPrevData = async (data: Array<DBData>) => {
    if (!data?.length) {
      return;
    }
    let dob = { day: "", month: "", year: "" };
    if (data?.[0].birthdate) {
      dob =
        typeof data?.[0].birthdate === "string"
          ? JSON.parse(data?.[0]?.birthdate)
          : data?.[0].birthdate;
    } else if (data?.[0].birthdate_str) {
      const separator = data[0].birthdate_str.includes("/")
        ? "/"
        : data[0].birthdate_str.includes("-")
        ? "-"
        : " ";
      const [day, month, year] = data?.[0].birthdate_str.split(separator);
      dob = { day, month, year };
    }
    let signatureData = "";
    if (data[0].signatureUrl) {
      signatureData = await utils.getBase64Image(data[0].signatureUrl);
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
    if (router.query.c && !props.link_code) {
      router.push("/");
    }
    setLinkCode(props.link_code);
    const data = props.data?.[0];
    if (data) {
      setDbData((_) => ({ ...data }));
      setAmount(data?.estimated_total);
      setUserEmail(data.email);
      setUserPhone(data.phone);
    }
    setDevice(`${mobileVendor} ${mobileModel} (${deviceType})`);
    (async () => {
      const { userIp } = await (await fetch("/api/ip")).json();
      setUserIp(userIp);
      if (props.link_code) {
        await getPrevData(props.data);
        await supabase
          .from("PPI_Claim_Form")
          .update({
            user_ip: userIp,
          })
          .match({ link_code: props.link_code });
      }
    })();
    setInit(false);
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
  }, [init, userData]);

  return (
    <Layout>
      <div className="relative">
        {/* <LoadScripts /> */}
        {fileURL && <PdfViewer />}
        {showLoadingPage && <Loading />}
        {step > STEP.INIT ? (
          <Claim setReady={setReady} data={props.data} />
        ) : (
          <>
            <HeroSection
              handleStart={() => {
                setStep(getNextStep());
                setReady(true);
              }}
            />
            <Features />
            {/* <ReviewSection /> */}
            <Testimonials />
            <Faq />
            <section className="bg-white dark:bg-gray-900">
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
            </section>
          </>
        )}
      </div>
    </Layout>
    // </Worker>
  );
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  context.res.setHeader(
    "Cache-Control",
    "public, s-maxage=10, stale-while-revalidate=59"
  );
  let { c: link_code } = context.query;

  let data = [] as any;

  if (link_code) {
    const { data: result } = await supabase
      .from("PPI_Claim_Form")
      .select()
      .match({ link_code })
      .select();
    if (result?.[0] && result[0].insurance) {
      link_code = undefined;
    } else {
      data = result;
    }
    if (!result?.length) {
      // CHECK SECOND TABLE
      const { data: result2 } = await supabase
        .from("PPI_Claim_Form_1993_2005")
        .select()
        .match({ link_code })
        .select();
      if (result2?.[0] && result2[0].insurance) {
        link_code = undefined;
      } else {
        data = result2;
      }
    }
    if (!result?.length) {
      // CHECK THIRD TABLE
      const { data: result3 } = await supabase
        .from("AutoComplete")
        .select()
        .match({ link_code })
        .select();
      if (result3?.[0] && result3[0].insurance) {
        link_code = undefined;
      } else {
        data = result3;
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
