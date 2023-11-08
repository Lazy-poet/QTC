import { useEffect, useState, useRef, ChangeEvent, FocusEvent } from "react";
import { FormControl, MenuItem, Select } from "@mui/material";
import { SelectChangeEvent } from "@mui/material/Select";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useSystemValues } from "@/contexts/ValueContext";
import { isValid, parse } from "postcode";
import InputHelper from "../InputHelper";

const Address = ({ offscreen }: { offscreen?: boolean }) => {
  const {
    showPulse,
    setShowPulse,
    addressList,
    setAddressList,
    userData: data,
    handleFormChange,
    firstEvents,
    setFirstEvents,
    setUserData,
    setManualAddr,
    useManualAddr: useManualAddress,
    setUseManualAddr,
    selectedAddress,
    setSelectedAddress,
    scrollToTop,
    setUseAutoComplete,
  } = useSystemValues();

  const useManualAddr = offscreen || useManualAddress;
  const [postCodeFocus, setPostCodeFocus] = useState(false);
  const manualAddrCleanup = () => {
    setFirstEvents((prev) => ({
      ...prev,
      addressLine1: true,
      addressLine2: true,
      townOrCity: true,
      postCode: true,
    }));
    setManualAddr((prev) => ({
      addressLine1: "",
      addressLine2: "",
      townOrCity: "",
      postCode: "",
    }));
    setUserData((prev) => ({ ...prev, postCode: "", address: "" }));
    setShowPulse(false);
    currentAddressListPostCode!.current = "";
  };

  const clearAddresses = () => {
    manualAddrCleanup();
    setSelectedAddress("");
    setAddressList([]);
    setFirstEvents((prev) => ({ ...prev, address: true, postCode: true }));
    currentAddressListPostCode.current = "";
    setUserData({ ...data, postCode: "", address: "" });
  };
  // keep track of postcode whose address is currently being shown so we don't refetch unneccessarily
  const currentAddressListPostCode = useRef<string>(
    parse(data.postCode)?.postcode || ""
  );

  useEffect(() => {
    scrollToTop();
    currentAddressListPostCode.current = data.postCode;
    if (data.postCode && isValid(data.postCode) && !addressList.length) {
      setShowPulse(true);
    }
  }, []);

  // Turn off pulse if addresses have been fetched
  useEffect(() => {
    if (addressList.length) {
      setShowPulse(false);
    }
  }, [addressList]);

  useEffect(() => {
    setSelectedAddress(data.address);
  }, [data.address]);

  const isAddressValid = addressList.some(
    (addr) =>
      data.address ===
      addr.suggestion.substr(0, addr.suggestion.lastIndexOf(","))
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;
    switch (name) {
      case "postCode":
        value = value.substr(0, 8).replace(".", "");
        if (isValid(value.trim())) {
          value = parse(value.trim()).postcode!;
        }
        if (value !== currentAddressListPostCode.current) {
          const show = !!value && !!isValid(value);
          setShowPulse(show);
        }
        break;
    }
    if (offscreen) {
      setUseAutoComplete(true);
    }
    handleFormChange(name, value);
  };
  /**
   * stop pulsing when address has been selected
   */
  useEffect(() => {
    if (data.address && data.postCode === currentAddressListPostCode.current) {
      setShowPulse(false);
    }
  }, [data.address]);

  useEffect(() => {
    if (!data.postCode) {
      setAddressList([]);
      setFirstEvents((prev) => ({ ...prev, address: true }));
      setShowPulse(false);
    }
  }, [data.postCode]);

  const handleMUISelectChange = (e: SelectChangeEvent) => {
    const value = e.target.value;
    handleFormChange(e.target.name, value);
  };

  // /**
  //  * discard the prefilled address if it is invalid
  //  */
  // useEffect(() => {
  //   if (
  //     data.address &&
  //     addressList.length &&
  //     !isAddressValid &&
  //     !useManualAddr
  //   ) {
  //     handleFormChange("address", "");
  //   }

  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [data.address, isAddressValid, addressList]);
  const searchAddressByPostcode = (e: string) => {
    if (!e || !isValid(e)) {
      return;
    }
    const endpoint = `https://api.ideal-postcodes.co.uk/v1/autocomplete/addresses?api_key=ak_ku4e95aqGky1uIIQZMefHVykARiTn&q=${e}`;

    fetch(endpoint, { method: "GET", redirect: "follow" })
      .then((response) => response.json())
      .then((res) => {
        if (res.result && res.result.hits) {
          setAddressList(res.result.hits);
          currentAddressListPostCode.current = e;
        } else {
          setAddressList([]);
        }
      })
      .catch((error) => console.log("error", error));
  };

  useEffect(() => {
    if (data && data.postCode) {
      if (!addressList.length) {
        searchAddressByPostcode(data.postCode);
      }
    }
  }, []);

  return (
    <>
      <div className="grid gap-5 my-5 sm:grid-cols-2">
        <>
          {" "}
          {!selectedAddress && !useManualAddr && (
            <div
              className={`form-group sm:col-span-2 ${
                firstEvents.postCode && !data.postCode
                  ? ""
                  : addressList.length > 0 &&
                    data.postCode &&
                    isValid(data.postCode)
                  ? "success"
                  : postCodeFocus
                  ? ""
                  : "error"
              }`}
            >
              <label
                htmlFor="postCode"
                className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
              >
                Postcode
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <svg
                    aria-hidden="true"
                    className="w-5 h-5 text-gray-500 dark:text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    ></path>
                  </svg>
                </div>
                <input
                  type="text"
                  id="postCode"
                  name="postCode"
                  className=" block w-full p-4 pl-10 sm:text-lg text-gray-900 border-2 border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="e.g. CH5 3UZ"
                  required
                  value={
                    isValid(data.postCode)
                      ? (parse(data.postCode).postcode as string)
                      : data.postCode
                  }
                  onChange={(e) => handleInputChange(e)}
                  onFocus={() => setPostCodeFocus(true)}
                  onBlur={() => setPostCodeFocus(false)}
                />
                <button
                  type="button"
                  className={`${
                    showPulse ? "search-pulse" : ""
                  } absolute right-2.5 bottom-2.5 text-white bg-slate-900 hover:bg-slate-950 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-slate-900 dark:hover:bg-slate-950 dark:focus:ring-blue-800`}
                  onClick={() => {
                    searchAddressByPostcode(data.postCode);
                    if (showPulse) {
                      // pulse should disappear after addresses have been fetched
                      setShowPulse(false);
                    }
                  }}
                >
                  Find My Address
                </button>
              </div>
              {firstEvents.postCode ? (
                <InputHelper text="Enter a UK postcode to search for your address. <strong>We do not use this information to send any paperwork</strong>" />
              ) : !postCodeFocus &&
                !(data.postCode && isValid(data.postCode)) ? (
                <InputHelper text="Please enter a valid postcode" error />
              ) : addressList.length === 0 ? (
                <InputHelper
                  text="Click the button to find your address"
                  error
                />
              ) : (
                <InputHelper text="Enter a UK postcode to search for your address. <strong>We do not use this information to send any paperwork</strong>" />
              )}
            </div>
          )}
          {!useManualAddr &&
          !selectedAddress &&
          data.postCode &&
          addressList?.length > 0 ? (
            <>
              <div
                className={`form-group max-w-full sm:col-span-2 ${
                  firstEvents.address
                    ? ""
                    : isAddressValid
                    ? "success"
                    : "error"
                }`}
              >
                <label
                  htmlFor="address"
                  className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
                >
                  Select your address
                </label>
                <div className="icon-input">
                  <FormControl className="w-full mui-select">
                    <Select
                      id="address"
                      name="address"
                      className="bg-gray-50 border-2 border-gray-300 text-gray-900 sm:text-lg rounded-lg focus:ring-blue-500 focus:border-blue-500 block dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                      value={data.address}
                      onChange={(e) => handleMUISelectChange(e)}
                      displayEmpty
                      IconComponent={ExpandMoreIcon}
                    >
                      <MenuItem value="" disabled>
                        {`${addressList.length} address${
                          addressList.length > 1 ? "es" : ""
                        } found`}
                      </MenuItem>
                      {addressList.map((item: any, index: number) => (
                        <MenuItem
                          key={index}
                          value={item.suggestion.substr(
                            0,
                            item.suggestion.lastIndexOf(",")
                          )}
                        >
                          {item.suggestion.substr(
                            0,
                            item.suggestion.lastIndexOf(",")
                          )}
                        </MenuItem>
                      ))}
                    </Select>
                    <span className="form-icon"></span>
                  </FormControl>
                </div>
                {!firstEvents.address && !data.address && (
                  <InputHelper
                    text="Please select your address from the list"
                    error
                  />
                )}
                <a
                  href="#"
                  className="font-medium block text-blue-600 dark:text-blue-500 hover:underline mt-2"
                  onClick={(e) => {
                    e.preventDefault();
                    setUseManualAddr(true);
                    setFirstEvents((prev) => ({ ...prev, postCode: true }));
                  }}
                >
                  or enter your address manually instead
                </a>
              </div>
            </>
          ) : null}
          {selectedAddress && (
            <div className="sm:col-span-2">
              <label className="block mb-2 text-lg font-bold text-green-600">
                Current Address
              </label>
              <blockquote className=" p-4  rounded-lg bg-green-50 dark:bg-gray-700 text-green-700 dark:text-green-500">
                <svg
                  className="w-5 h-5 mr-2 bottom-0 text-gray-500 float-left align-bottom dark:text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
                </svg>
                {selectedAddress.split(",").map((address, i) => (
                  <p key={i} className="sm:text-lg leading-relaxed ">
                    {address}
                  </p>
                ))}
                <p className="sm:text-lg leading-relaxed ">{data.postCode}</p>
              </blockquote>
            </div>
          )}
          {useManualAddr && !selectedAddress && (
            <ManualAddress
              offscreen={!!offscreen}
              cleanup={manualAddrCleanup}
            />
          )}
        </>
      </div>
      {data.postCode && selectedAddress ? (
        <div
          onClick={clearAddresses}
          className="flex gap-2 items-center text-gray-500 dark:text-gray-400 cursor-pointer"
        >
          <svg
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            width="20"
            height="20"
          >
            <path
              clipRule="evenodd"
              fillRule="evenodd"
              d="M7.793 2.232a.75.75 0 01-.025 1.06L3.622 7.25h10.003a5.375 5.375 0 010 10.75H10.75a.75.75 0 010-1.5h2.875a3.875 3.875 0 000-7.75H3.622l4.146 3.957a.75.75 0 01-1.036 1.085l-5.5-5.25a.75.75 0 010-1.085l5.5-5.25a.75.75 0 011.06.025z"
            />
          </svg>
          <a
            href="#"
            className="font-medium block text-blue-600 dark:text-blue-500 hover:underline"
            onClick={(e) => e.preventDefault()}
          >
            Search again
          </a>
        </div>
      ) : null}
    </>
  );
};

const ManualAddress = ({
  cleanup,
  offscreen,
}: {
  cleanup: () => void;
  offscreen: boolean;
}) => {
  const [inputFocused, setInputFocused] = useState({
    addressLine1: false,
    addressLine2: false,
    townOrCity: false,
    postCode: false,
  });

  const {
    firstEvents,
    manualAddr,
    useManualAddr,
    setManualAddr,
    setFirstEvents,
    setUseManualAddr,
    setUseAutoComplete,
  } = useSystemValues();

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    let { name: key, value } = e.target;
    if (key === "postCode") {
      value = value.substr(0, 8).replace(".", "");
      if (isValid(value.trim())) {
        value = parse(value.trim()).postcode!;
      }
    }
    setManualAddr((prev) => ({
      ...prev,
      [key]: value,
    }));

    setFirstEvents((prev) => ({
      ...prev,
      [key]: false,
    }));
    if (offscreen) {
      setUseAutoComplete(true);
    }
  };

  const handleInputFocus = (e: FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputFocused((prev) => ({ ...prev, [name]: true }));
  };
  const handleInputBlur = (e: FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputFocused((prev) => ({ ...prev, [name]: false }));
  };
  return (
    <>
      <div
        className={`form-group sm:col-span-2 ${
          firstEvents.addressLine1 || inputFocused.addressLine1
            ? ""
            : manualAddr.addressLine1
            ? "success"
            : "error"
        }`}
      >
        <label
          htmlFor="addressLine1"
          className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
        >
          Address line 1
        </label>
        <div className="relative">
          <input
            type="text"
            id="addressLine1"
            name="addressLine1"
            className=" block w-full p-4 sm:text-lg text-gray-900 border-2 border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            // placeholder="e.g. CH5 3UZ"
            autoComplete="address-line1"
            required
            value={manualAddr.addressLine1}
            onChange={(e) => {
              handleInputChange(e);
            }}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
          />
        </div>
      </div>
      <div
        className={`form-group sm:col-span-2 ${
          firstEvents.addressLine2 || inputFocused.addressLine2
            ? ""
            : manualAddr.addressLine2
            ? "success"
            : ""
        }`}
      >
        <label
          htmlFor="addressLine2"
          className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
        >
          Address line 2
        </label>
        <div className="relative">
          <input
            type="text"
            id="addressLine2"
            name="addressLine2"
            autoComplete="address-line2"
            className=" block w-full p-4 sm:text-lg text-gray-900 border-2 border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            // placeholder="e.g. CH5 3UZ"
            required
            value={manualAddr.addressLine2}
            onChange={(e) => handleInputChange(e)}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
          />
        </div>
      </div>
      <div
        className={`form-group sm:col-span-2 ${
          firstEvents.townOrCity || inputFocused.townOrCity
            ? ""
            : manualAddr.townOrCity
            ? "success"
            : "error"
        }`}
      >
        <label
          htmlFor="townOrCity"
          className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
        >
          Town or city
        </label>
        <div className="relative">
          <input
            type="text"
            id="townOrCity"
            name="townOrCity"
            autoComplete="address-level2"
            className=" block w-full p-4 sm:text-lg text-gray-900 border-2 border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            // placeholder="e.g. CH5 3UZ"
            required
            value={manualAddr.townOrCity}
            onChange={(e) => handleInputChange(e)}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
          />
        </div>
      </div>
      <div
        className={`form-group sm:col-span-2 ${
          firstEvents.postCode || inputFocused.postCode
            ? ""
            : manualAddr.postCode && isValid(manualAddr.postCode)
            ? "success"
            : "error"
        }`}
      >
        <label
          htmlFor="postCode"
          className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
        >
          Postcode
        </label>
        <div className="relative">
          <input
            type="text"
            id="postCode"
            name="postCode"
            autoComplete="postal-code"
            className=" block w-full p-4 sm:text-lg text-gray-900 border-2 border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="e.g. CH5 3UZ"
            required
            value={manualAddr.postCode}
            onChange={(e) => handleInputChange(e)}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
          />
        </div>
      </div>
      <a
        onClick={(e) => {
          e.preventDefault();
          cleanup();
          setUseManualAddr(false);
        }}
        href="#"
        className="font-medium text-blue-600 dark:text-blue-500 hover:underline -mt-4"
      >
        Try the lookup again
      </a>
    </>
  );
};
export default Address;
