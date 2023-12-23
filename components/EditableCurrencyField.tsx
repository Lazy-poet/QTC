import React, {useEffect, useRef, useState} from "react";
import AutoNumeric from "autonumeric";

type Props = {
    [key: string]: any;
    id: string;
    value: string;
};

const CurrencyTextField = (props: Props) => {
    const input = useRef<HTMLInputElement>(null);
    const autonumeric = useRef<any>();

    const [inputWidth, setInputWidth] = useState(3)
    useEffect(() => {
        if (!input.current) return;
        autonumeric.current = new AutoNumeric(input.current, null, {
            ...props.preDefined,
            onChange: undefined,
            onFocus: undefined,
            onBlur: undefined,
            onKeyPress: undefined,
            onKeyUp: undefined,
            onKeyDown: undefined,
            watchExternalChanges: true,
            unformatOnHover: false,
            maximumValue: "100000",
            minimumValue: "0",
            modifyValueOnWheel: false,
            selectOnFocus: false,
            caretPositionOnFocus: "decimalLeft",
            emptyInputBehavior: "null",
        });

        return () => {
            if (autonumeric.current) {
                autonumeric.current.remove();
            }
        };
    }, []);

    useEffect(() => {
        if (!props.value) {
            autonumeric.current.set(null);
        }
    }, [props.value]);

    const callEventHandler = (event: any, eventName: string) => {
        if (!props[eventName]) return;
        props[eventName](event, getValue(true));
    };
    const getValue = (formatted?: boolean) => {
        if (!autonumeric.current) return;
        return formatted ? autonumeric.current.getFormatted() : autonumeric.current.getNumber();
    };
    useEffect(() => {

        setInputWidth(getValue(true).length + 2)
    }, []);
    return (
        <>
            <div
                className={`w-fit mx-auto ${props.errorClass}
        `}
            >
                <input
                    style={{
                        width: (inputWidth || 2) + 'ch',
                        minWidth: '5ch',
                        padding: 5
                    }}
                    type="tel"
                    name="currency"
                    id={props.id}
                    className="
              border-2 border-gray-300 text-gray-900
              rounded-lg focus:ring-primary-600 focus:border-primary-600
              bg-transparent dark:border-gray-600
              block text-center
              dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white
              text-[14px]
              "
                    required
                    maxLength={64}
                    ref={input}
                    value={props.value}
                    onChange={(e) => {
                        setInputWidth(getValue(true).length + 2)
                        callEventHandler(e, "onChange")
                    }}
                    onFocus={(e) => callEventHandler(e, "onFocus")}
                    onBlur={(e) => {
                        setInputWidth(getValue(true).length + 2)
                        console.log('value', getValue(true).length, e.target.value)
                        callEventHandler(e, "onBlur")
                    }}
                    onKeyUp={(e) => callEventHandler(e, "onKeyUp")}
                    autoComplete="off"
                />
            </div>
        </>
    );
};

export default CurrencyTextField;
