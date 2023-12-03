import { REFUNDS, UserData, useSystemValues } from "@/contexts/ValueContext";
import { useEffect, useState } from "react";
import Utils from "@/libs/utils";
type Props = {
  title: string;
  fields: { key: string; value: string }[];
};
const SummarySection = ({ title, fields }: Props) => {
  return (
    <>
      <h3 className="font-semibold text-gray-900 text-lg dark:text-white">
        {title}
      </h3>
      <div className="grid gap-4 mb-4 sm:gap-6 sm:mb-5">
        <dl className="p-4 border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600">
          {fields.map((field, index) => (
            <div key={`${field.key}-${index}`}>
              <dt className="mb-2 leading-none text-gray-500 dark:text-gray-400">
                {field.key}
              </dt>
              <dd className="mb-4 font-medium text-gray-900 sm:mb-5 dark:text-white ">
                {field.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
};

const USER_DETAILS = (details: UserData) => {
  const { firstName, lastName, address, day, month, year, insurance } = details;
  const initial_obj = {
    "Full name": `${firstName} ${lastName}`,
    Address: address,
    "Date of birth": `${day}/${month}/${year}`,
    "NI Number": insurance,
  };

  return Object.entries(initial_obj).map((entry) => ({
    key: entry[0],
    value: entry[1],
  }));
};

const CLAIM_DETAILS = (details: REFUNDS) => {
  return (Object.keys(details) as (keyof REFUNDS)[]).reduce((acc, lender) => {
    const { year, amount, tax_deduction } = details[lender];
    return acc.concat(
      { key: "Bank/lender", value: lender },
      { key: "Compensation amount", value: amount },
      { key: "Tax deducted", value: tax_deduction },
      { key: "Tax year", value: year }
    );
  }, [] as { key: string; value: string }[]);
};
const Summary = () => {
  const [checkedboxes, setCheckedboxes] = useState({
    1: true,
    2: true,
    3: true,
    4: true,
  });
  const allChecked =
    checkedboxes[1] && checkedboxes[2] && checkedboxes[3] && checkedboxes[4];
  const { userData, refunds, openPdf, firstEvents, setSummaryConfirmed } =
    useSystemValues();

  useEffect(() => {
    setSummaryConfirmed(allChecked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allChecked]);

  return (
    <div className="grid gap-5 mt-6 mb-5 ">
      <SummarySection title="Your details" fields={USER_DETAILS(userData)} />
      {Utils.isObjectFilled(refunds) && (
        <SummarySection
          title="Your PPI tax claim"
          fields={CLAIM_DETAILS(refunds)}
        />
      )}
      <div className="p">
        <h3 className="font-semibold text-gray-900 text-lg dark:text-white mb-5">
          Your consent
        </h3>
        <div className="flex items-start mb-4">
          <input
            id="checkbox-1"
            type="checkbox"
            value=""
            checked={checkedboxes[1]}
            className={`w-4 h-4 text-blue-600 bg-gray-100 ${
              !firstEvents.summary && !checkedboxes[1]
                ? "border-red-600 "
                : "border-gray-300 dark:border-gray-600"
            } rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}
            onChange={(e) =>
              setCheckedboxes({ ...checkedboxes, 1: e.target.checked })
            }
          />
          <label
            htmlFor="checkbox-1"
            className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
          >
            You confirm that the details submitted in this form are truthful and
            comprehensive to the best of your understanding
          </label>
        </div>
        {/* <div className="flex items-start mb-4">
          <input
            id="checkbox-2"
            type="checkbox"
            value=""
            checked={checkedboxes[2]}
            className={`w-4 h-4 text-blue-600 bg-gray-100 ${
              !firstEvents.summary && !checkedboxes[2]
                ? "border-red-600 "
                : "border-gray-300 dark:border-gray-600"
            } rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}
            onChange={(e) =>
              setCheckedboxes({ ...checkedboxes, 2: e.target.checked })
            }
          />
          <label
            htmlFor="checkbox-2"
            className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
          >
            By checking this box, you authorise Quick Tax Claims Limited and any
            appointed agent to submit your claim on a No Win No Fee basis.
          </label>
        </div> */}
        {/* <div className="flex items-start mb-4">
          <input
            id="checkbox-3"
            type="checkbox"
            value=""
            checked={checkedboxes[3]}
            className={`w-4 h-4 text-blue-600 bg-gray-100 ${
              !firstEvents.summary && !checkedboxes[3]
                ? "border-red-600 "
                : "border-gray-300 dark:border-gray-600"
            } rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}
            onChange={(e) =>
              setCheckedboxes({ ...checkedboxes, 3: e.target.checked })
            }
          />
          <label
            htmlFor="checkbox-3"
            className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
          >
            In the event of a successful claim, you acknowledge and accept a fee
            of 48%, inclusive of all charges, on all rebates received from HMRC
          </label>
        </div> */}
        {/* <div className="flex items-start mb-4">
          <input
            id="checkbox-4"
            type="checkbox"
            value=""
            checked={checkedboxes[4]}
            className={`w-4 h-4 text-blue-600 bg-gray-100 ${
              !firstEvents.summary && !checkedboxes[4]
                ? "border-red-600 "
                : "border-gray-300 dark:border-gray-600"
            } rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700`}
            onChange={(e) =>
              setCheckedboxes({ ...checkedboxes, 4: e.target.checked })
            }
          />
          <label
            htmlFor="checkbox-4"
            className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
          >
            You acknowledge your right to cancel the contract within 14 days.
            This can be done via email or mail.
          </label>
        </div> */}
      </div>
    </div>
  );
};

export default Summary;
