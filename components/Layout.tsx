import getConfig from "next/config";
import Head from "next/head";
import {useRouter} from "next/router";
import Footer from "./Footer";
import dynamic from "next/dynamic";
import MarketingBanner from "./MarketingBanner";
import {useSystemValues, font} from "@/contexts/ValueContext";
import {STEP} from "@/libs/constants";
import {createTheme, ThemeProvider} from "@mui/material";

const theme = createTheme({
    typography: {
        fontFamily: font.style.fontFamily,
    }
})
const Header = dynamic(() => import("@/components/Header"), {
    ssr: false,
});

const {publicRuntimeConfig} = getConfig();

type LayoutProps = {
    title?: string;
    description?: string;
    date?: string;
    socialPreview?: string;
    children: React.ReactNode;
};

const Layout = ({children, ...customMeta}: LayoutProps) => {
    const router = useRouter();
    const {asPath} = router;
    const {name, url, title, description, socialPreview} =
        publicRuntimeConfig.site;

    const meta = {
        name,
        url,
        title,
        description,
        socialPreview,
        ...customMeta,
    };
    const {step} = useSystemValues();
    return (
        <div className={`${font.variable} font-sans flex flex-col justify-start min-h-screen `}>
            <Head>
                <link rel="icon" href="/images/favicon120.png" key="favicon"/>
                <link rel="canonical" href={`${url}${asPath}`} key="canonical"/>
                <link
                    rel="apple-touch-icon"
                    sizes="120x120"
                    href="/images/favicon120.png"
                />
                <link
                    rel="apple-touch-icon"
                    sizes="152x152"
                    href="/images/favicon120.png"
                />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0"
                />
                {/* Twitter */}
                <meta
                    name="twitter:card"
                    content="summary_large_image"
                    key="twitter_card"
                />
                <meta name="twitter:title" content={meta.title} key="twitter_title"/>
                <meta
                    name="twitter:description"
                    content={meta.description}
                    key="twitter_description"
                />
                <meta
                    name="twitter:image"
                    content={`${url}${socialPreview}`}
                    key="twitter_image"
                />
                {/* Open Graph */}
                <meta property="og:url" content={`${url}${asPath}`} key="og_url"/>
                <meta property="og:site_name" content={meta.name} key="og_site_name"/>
                <meta property="og:title" content={meta.title} key="og_title"/>
                <meta
                    property="og:description"
                    content={meta.description}
                    key="og_description"
                />
                <meta
                    property="og:image"
                    content={`${url}${socialPreview}`}
                    key="og_image"
                />
                <meta property="og:image:width" content={`1200`} key="og_image_width"/>
                <meta
                    property="og:image:height"
                    content={`630`}
                    key="og_image_height"
                />
                <meta name="description" content={meta.description} key="description"/>
                {meta.date && (
                    <meta property="article:published_time" content={meta.date}/>
                )}
                <title key="title">{meta.title}</title>
            </Head>
            <ThemeProvider theme={theme}>

                {step === STEP.INIT && (
                    <>
                        {/* <Banner /> */}
                        <Header/>
                    </>
                )}
                <div
                    className="flex flex-col flex-grow justify-between min-h-[100%] bg-gradient-to-b from-gray-50 to-transparent dark:from-gray-900 dark:to-gray-900">
                    <main className="relative w-screen max-w-screen  overflow-x-hidden">
                        <MarketingBanner/>
                        {children}
                    </main>
                    <Footer/>
                </div>
            </ThemeProvider>
        </div>
    );
};

export default Layout;
