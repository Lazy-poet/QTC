import {useEffect, useState, useRef, ChangeEvent, FocusEvent} from "react";
import {FormControl, MenuItem, Select} from "@mui/material";
import {SelectChangeEvent} from "@mui/material/Select";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {useSystemValues} from "@/contexts/ValueContext";
import {isValid, parse} from "postcode";
import InputHelper from "../InputHelper";
import {toast} from "sonner";
import {STEP, ToastError} from "@/libs/constants";
import Utils from "@/libs/utils";

const Address = ({offscreen = false}: { offscreen?: boolean }) => {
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
        manualAddr,
        useManualAddr: useManualAddress,
        setUseManualAddr,
        selectedAddress,
        setSelectedAddress,
        scrollToTop,
        setUseAutoComplete,
        setStepValid
    } = useSystemValues();

    const useManualAddr = offscreen || useManualAddress;
    const [postCodeFocus, setPostCodeFocus] = useState(false);
    const [fetchingAddresses, setFetchingAddresses] = useState(false);
    const manualAddrCleanup = () => {
        setFirstEvents((prev) => ({
            ...prev,
            addressLine1: true,
            addressLine2: true,
            townOrCity: true,
            postCode: true,
        }));
        setManualAddr({
            addressLine1: "",
            addressLine2: "",
            townOrCity: "",
            postCode: "",
        });
        setUserData((prev) => ({...prev, postCode: "", address: ""}));
        setShowPulse(false);
        currentAddressListPostCode!.current = "";
    };

    const clearAddresses = () => {
        manualAddrCleanup();
        setSelectedAddress("");
        setAddressList([]);
        setFirstEvents((prev) => ({...prev, address: true, postCode: true}));
        currentAddressListPostCode.current = "";
        setUserData({...data, postCode: "", address: ""});
    };
    // keep track of postcode whose address is currently being shown so we don't refetch unneccessarily
    const currentAddressListPostCode = useRef<string>(
        parse(data.postCode)?.postcode || ""
    );

    const step_valid = !!selectedAddress || (useManualAddr ? Utils.isObjectFilled(manualAddr, ["postCode", 'addressLine1', 'townOrCity']) : !!data.postCode && isValid(data.postCode) && !!data.address)
    useEffect(() => {
        setStepValid(prev => ({...prev, [STEP.ADDRESS]: step_valid}))
        // eslint-disable-next-line
    }, [step_valid]);
    useEffect(() => {
        if (useManualAddr) {
            const {addressLine1, townOrCity,} =
                manualAddr;
            if (isValid(data.postCode)) {
                toast.dismiss(ToastError.POSTCODE);
            }
            if (townOrCity) {
                toast.dismiss(ToastError.TOWN);
            }
            if (addressLine1) {
                toast.dismiss(ToastError.ADDRESS_LINE_1);
            }

        } else {
            if (addressList?.length > 0) {
                toast.dismiss(ToastError.ADDRESS_PULSE);
                if (selectedAddress) {
                    toast.dismiss(ToastError.SELECTED_ADDRESS);
                }
            }
        }
    }, [manualAddr, useManualAddr, data.postCode, addressList, selectedAddress]);
    useEffect(() => {
        toast.dismiss(ToastError.POSTCODE);
        toast.dismiss(ToastError.ADDRESS_PULSE);
        toast.dismiss(ToastError.SELECTED_ADDRESS);
        toast.dismiss(ToastError.ADDRESS_LINE_1);
        toast.dismiss(ToastError.TOWN);
    }, [useManualAddr]);
    useEffect(() => {
        if (isValid(data.postCode)) {
            toast.dismiss(ToastError.POSTCODE);
        } else {
            toast.dismiss(ToastError.SELECTED_ADDRESS)
        }
    }, [data.postCode]);
    // handles  setting the values of autocompleted inputs from homescreen
    useEffect(() => {
        const {addressLine1, addressLine2, townOrCity, postCode} = manualAddr;
        if (postCode) {
            setUserData((prev) => ({...prev, postCode}));
        }
        if (!addressLine1 || !townOrCity) {
            return;
        } else {
            const address = `${addressLine1}, ${
                addressLine2 ? addressLine2 + ", " : ""
            }${townOrCity}`;
            setSelectedAddress(address);
            setUserData((prev) => ({...prev, address}));
        }
        //eslint-disable-next-line
    }, []);

    useEffect(() => {
        scrollToTop();
        currentAddressListPostCode.current = data.postCode;
        //eslint-disable-next-line
    }, []);

    useEffect(() => {
        if (data.postCode && isValid(data.postCode) && !addressList.length) {
            setShowPulse(true);
        }
        //eslint-disable-next-line
    }, [addressList.length, data.postCode]);

    // Turn off pulse if addresses have been fetched
    useEffect(() => {
        if (addressList.length) {
            setShowPulse(false);
        }
        //eslint-disable-next-line
    }, [addressList]);

    useEffect(() => {
        setSelectedAddress(data.address);
        //eslint-disable-next-line
    }, [data.address]);

    const isAddressValid = addressList.some(
        (addr) =>
            data.address ===
            addr.suggestion.substr(0, addr.suggestion.lastIndexOf(","))
    );

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let {name, value} = e.target;
        switch (name) {
            case "postCode":
                value = value.substr(0, 8).replace(".", "");
                if (isValid(value.trim())) {
                    value = parse(value.trim()).postcode!;
                }
                if (value !== currentAddressListPostCode.current) {
                    const show = !!value && isValid(value);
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
        //eslint-disable-next-line
    }, [data.address]);

    useEffect(() => {
        if (!data.postCode) {
            setAddressList([]);
            setFirstEvents((prev) => ({...prev, address: true}));
            setShowPulse(false);
        }
        //eslint-disable-next-line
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
        setFetchingAddresses(true);
        fetch(endpoint, {method: "GET", redirect: "follow"})
            .then((response) => response.json())
            .then((res) => {
                if (res.result && res.result.hits) {
                    setAddressList(res.result.hits);
                    currentAddressListPostCode.current = e;
                } else {
                    setAddressList([]);
                }
            })
            .catch((error) => console.log("error", error.message))
            .finally(() => {
                setFetchingAddresses(false);
            });
    };

    useEffect(() => {
        if (data && data.postCode) {
            if (!addressList.length) {
                searchAddressByPostcode(data.postCode);
            }
        }
        //eslint-disable-next-line
    }, []);

    return (
        <>
            <div className="grid gap-5 sm:grid-cols-2">
                <>
                    {" "}
                    {!selectedAddress && !useManualAddr && (
                        <div
                            className={`form-group sm:col-span-2 ${
                                firstEvents.postCode && !data.postCode
                                    ? ""
                                    : data.postCode && isValid(data.postCode)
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
                                    } inline-flex items-center gap-2 absolute right-2.5 bottom-2.5 text-white bg-slate-900 hover:bg-slate-950 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-slate-900 dark:hover:bg-slate-950 dark:focus:ring-blue-800`}
                                    onClick={() => {
                                        searchAddressByPostcode(data.postCode);
                                        if (showPulse) {
                                            // pulse should disappear after addresses have been fetched
                                            setShowPulse(false);
                                        }
                                    }}
                                >
                                    {fetchingAddresses ? (
                                        <>
                                            <svg
                                                aria-hidden="true"
                                                role="status"
                                                className="inline w-4 h-4 me-3 text-gray-200 animate-spin dark:text-gray-600"
                                                viewBox="0 0 100 101"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                                                    fill="currentColor"
                                                />
                                                <path
                                                    d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                                                    fill="#1C64F2"
                                                />
                                            </svg>
                                            Loading...
                                        </>
                                    ) : (
                                        "Search"
                                    )}
                                </button>
                            </div>
                            <InputHelper noIcon>
                                <span className={"font-medium text-base"}>or</span>{" "}
                                <a
                                    href="#"
                                    className="inline-block font-medium text-base text-blue-600 dark:text-blue-500 underline "
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setUseManualAddr(true);
                                        setFirstEvents((prev) => ({...prev, postCode: true}));
                                    }}
                                >
                                    enter your address manually instead
                                </a>
                            </InputHelper>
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
                            </div>
                        </>
                    ) : null}
                    {selectedAddress && (
                        <div className="sm:col-span-2">
                            <label className="block mb-2 text-lg font-bold text-green-600">
                                Current address
                            </label>
                            <blockquote
                                className="block text-gray-700 dark:text-gray-400 relative p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                <span
                    onClick={clearAddresses}
                    className="absolute right-2.5 top-2.5 cursor-pointer inline-flex items-center justify-center w-10 h-10 text-sm font-semibold text-blue-800 bg-blue-100 rounded-full dark:bg-gray-900  dark:text-blue-400 hover:opacity-90"
                >
                  <svg
                      className="w-5 h-5"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 20 18"
                  >
                    <path
                        d="M12.687 14.408a3.01 3.01 0 0 1-1.533.821l-3.566.713a3 3 0 0 1-3.53-3.53l.713-3.566a3.01 3.01 0 0 1 .821-1.533L10.905 2H2.167A2.169 2.169 0 0 0 0 4.167v11.666A2.169 2.169 0 0 0 2.167 18h11.666A2.169 2.169 0 0 0 16 15.833V11.1l-3.313 3.308Zm5.53-9.065.546-.546a2.518 2.518 0 0 0 0-3.56 2.576 2.576 0 0 0-3.559 0l-.547.547 3.56 3.56Z"/>
                    <path
                        d="M13.243 3.2 7.359 9.081a.5.5 0 0 0-.136.256L6.51 12.9a.5.5 0 0 0 .59.59l3.566-.713a.5.5 0 0 0 .255-.136L16.8 6.757 13.243 3.2Z"/>
                  </svg>
                </span>
                                {selectedAddress.split(",").map((address, i) => (
                                    <p key={i} className="sm:text-lg leading-relaxed ">
                                        {address}
                                    </p>
                                ))}
                                <p className="sm:text-lg leading-relaxed ">{data.postCode}</p>
                            </blockquote>
                        </div>
                    )}
                    <div className={"sm:col-span-2 grid gap-5 sm:grid-cols-2"}
                         style={{
                             ...(!(useManualAddr && !selectedAddress) && {
                                 maxHeight: 0,
                                 overflow: 'hidden',
                                 position: 'absolute'
                             })
                         }}>
                        <ManualAddress
                            offscreen={offscreen}
                            cleanup={manualAddrCleanup}
                        />
                    </div>
                </>
            </div>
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
        setManualAddr,
        setFirstEvents,
        useManualAddr,
        setUseManualAddr,
        setUseAutoComplete,
        setSelectedAddress,
        setUserData,
        selectedAddress
    } = useSystemValues();

    useEffect(() => {
        if (useManualAddr && !selectedAddress) return;
        const {addressLine1, addressLine2, townOrCity, postCode} = manualAddr;
        if (postCode && isValid(postCode) && addressLine1 && townOrCity) {
            let address = `${addressLine1}, ${
                addressLine2 ? addressLine2 + ", " : ""
            }${townOrCity}`
            setSelectedAddress(address);
            setUserData((prev) => ({...prev, address, postCode}))
        }
        // eslint-disable-next-line
    }, [manualAddr]);
    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        let {name: key, value} = e.target;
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
        const {name} = e.target;
        setInputFocused((prev) => ({...prev, [name]: true}));
    };
    const handleInputBlur = (e: FocusEvent<HTMLInputElement>) => {
        const {name} = e.target;
        setInputFocused((prev) => ({...prev, [name]: false}));
    };
    const idPrefix = offscreen ? 'offscreen-' : ''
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
                    htmlFor={`${idPrefix}addressLine1`}
                    className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
                >
                    Address line 1
                </label>
                <div className="relative">
                    <input
                        type="text"
                        id={`${idPrefix}addressLine1`}
                        name={`${idPrefix}addressLine1`}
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
                    htmlFor={`${idPrefix}addressLine2`}
                    className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
                >
                    Address line 2
                </label>
                <div className="relative">
                    <input
                        type="text"
                        id={`${idPrefix}addressLine2`}
                        name={`${idPrefix}addressLine2`}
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
                    htmlFor={`${idPrefix}townOrCity`}
                    className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
                >
                    Town or city
                </label>
                <div className="relative">
                    <input
                        type="text"
                        id={`${idPrefix}townOrCity`}
                        name={`${idPrefix}townOrCity`}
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
                    htmlFor={`${idPrefix}postCode`}
                    className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
                >
                    Postcode
                </label>
                <div className="relative">
                    <input
                        type="text"
                        id={`${idPrefix}postCode`}
                        name={`${idPrefix}postCode`}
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
                className="font-medium text-blue-600 dark:text-blue-500 underline -mt-4"
            >
                Try the lookup again
            </a>
        </>
    );
};
export default Address;
