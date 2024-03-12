import "@/styles/globals.css";
import Bugsnag from "@bugsnag/js";

import "core-js";
import type {AppProps} from "next/app";
import {ValueProvider} from "@/contexts/ValueContext";
import {ThemeProvider} from "@/contexts/ThemeContext";
import React, {useEffect} from "react";
import getConfig from "next/config";
import PasswordProtectionProvider from "@/contexts/PasswordProtectionContext";

// start();
export const ErrorBoundary = Bugsnag.isStarted()
    ? Bugsnag.getPlugin("react")!.createErrorBoundary(React)
    : () => null;
export default function App({Component, pageProps}: AppProps) {
    const {publicRuntimeConfig} = getConfig();

    const {domain} = publicRuntimeConfig.site;
    useEffect(() => {
        try {
            if (process.env.NODE_ENV === "production") {
                document.domain = domain;
            }
        } catch {
        }
    }, [domain]);
    return (
        <ValueProvider>
            <ThemeProvider>
                <PasswordProtectionProvider>
                    <Component {...pageProps} />
                </PasswordProtectionProvider>
            </ThemeProvider>
        </ValueProvider>
    );
}
