import {Earnings, EmploymentStatus} from "@/components/steps/Income";

export enum TAX_TYPE {
    NONE,
    LAST_YEAR,
    CURRENT_YEAR,
    BOTH,
}

export enum STEP {
    INIT = -1,
    EARNINGS,
    LENDERS,
    REFUNDS,
    CONTACT,
    ADDRESS,
    INSURANCE,
    SUMMARY,
    SIGNATURE,
    ALL_DONE,
}

export enum ToastError {
    SIGNATURE = "signature-toast",
    INSURANCE = "insurance-toast",
    TELEPHONE = "telephone-toast",
    EMAIL = "email-toast",
    POSTCODE = "postcode-toast",
    SELECTED_ADDRESS = "selected-address-toast",
    ADDRESS_LINE_1 = 'address-line-1-toast',
    TOWN = "town-toast",
    DETAILS_CONFIRMATION = "details-confirmation-toast",
    SUMMARY_TERMS = "summary-terms-toast",
    LENDER = "lender-toast",
    FIRST_NAME = "first-name-toast",
    LAST_NAME = "last-name-toast",
    BIRTH_DAY = "birth-day-toast",
    BIRTH_MONTH = "birth-month-toast",
    BIRTH_YEAR = "birth-year-toast",
    CONTACT_DETAILS = "contact-details-toast",
    EmploymentStatus = "employment-status-toast",
    Income = 'income-toast',
    ADDRESS_PULSE = "address-pulse-toast",
    CUSTOM = "custom-toast"
}

export enum SectionIds {
    EMPLOYMENT_STATUS = "employment-status-section",
    EARNINGS = "earnings-section",
    NAME = "name-section",
    DOB = "dob-section",
    PHONE = "phone-section",
    EMAIL = "email-section",
    REFUNDS = "refunds-section",
    CONTACT_CONFIRM = "contact-confirm-section",
}

export type DBData = {
    id?: string;
    createdAt: Date;
    firstName: string;
    lastName: string;
    email: string;
    postCode: string;
    address: string;
    birthdate: string;
    insurance: string;
    utm_source: string;
    utm_medium: string;
    utm_campaign: string;
    utm_content: string;
    utm_term: string;
    link: string;
    signatureUrl: string;
    birthdate_str: string;
    estimated_total: string;
    earnings: Earnings;
    tax_years: Record<string, string>;
    phone: string;
    APR062018_APR052019: string;
    APR062019_APR052020: string;
    APR062020_APR052021: string;
    APR062021_APR052022: string;
    estimated_total_difference: number;
    imported: boolean;
    link_code: string;
    employment_status: EmploymentStatus;
    refunds: {
        [x: string]: {
            year: string;
            amount: number;
        };
    };
};

export const DATA8_TOKEN =
    "Bearer eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJEYXRhOCIsInN1YiI6ImVtbWFudWVsaGVtYXJ4eWxsQGdtYWlsLmNvbSIsImV4cCI6MTczMzA1NDQwMCwiY24iOiJDbGFpbWluZyBNYWRlIEVhc3kiLCJhdWQiOlsiRW1haWxWYWxpZGF0aW9uIiwiSW50ZXJuYXRpb25hbFRlbGVwaG9uZVZhbGlkYXRpb24iXX0.dvM7qv6Htmy0dr4eeBvNUcvO30e11WxNnqgugTXHTGc";

export enum Brands {
    QTC,
    ACG,
}