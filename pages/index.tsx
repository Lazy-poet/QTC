import { useEffect, useState, lazy, Suspense } from "react";
import { DBData } from "@/libs/constants";
import supabase from "utils/client";
import { useSystemValues } from "@/contexts/ValueContext";
import HeroSection from "@/components/HeroSection";
// import ReviewSection from "@/components/ReviewSection";
import Testimonials from "@/components/Testimonials";
// import Banner from "@/components/Banner";
import { GetServerSidePropsContext } from "next";
import Spinner from "@/components/Spinner";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import PdfViewer from "@/components/PdfViewer";
import { Worker } from "@react-pdf-viewer/core";
import Features from "@/components/Features";
import Layout from "@/components/Layout";
import Loading from "@/components/Loading";
import LoadScripts from "@/components/Scripts";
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
    setUserData,
    setFirstEvents,
    firstEvents,
    setTaxYears,
    setDevice,
  } = useSystemValues();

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

    setUserData({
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
      insurance: data?.[0]?.insurance || "",
    });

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
    if (props.data?.[0]) {
      setDbData((_) => ({ ...props.data[0] }));
      setAmount(props.data[0]?.estimated_total);
      setUserEmail(props.data[0].email);
      setUserPhone(props.data[0].phone);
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
  }, []);

  return (
    <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.2.146/build/pdf.worker.min.js">
      <Layout>
        <div className="relative">
          {/* <Banner />  */}
          <LoadScripts />
          <PdfViewer />
          {showLoadingPage && <Loading />}
          {ready ? (
            <Claim setReady={setReady} data={props.data} />
          ) : (
            <>
              <HeroSection
                handleStart={() => {
                  setReady(true);
                }}
              />
              <Features />
              {/* <ReviewSection /> */}
              <Testimonials />
              <Faq />
            </>
          )}
        </div>
      </Layout>
    </Worker>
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
    const { data: result, error } = await supabase
      .from("PPI_Claim_Form")
      .select()
      .match({ link_code })
      .select();
    if (result?.[0] && result[0].insurance) {
      link_code = undefined;
    } else {
      data = result;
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
