import React, {ChangeEvent, FC} from 'react';

type InputProps = Omit<React.HTMLProps<HTMLInputElement>, 'className' | 'onChange'> & {
    label: string
    name: string;
    id: string;
    value: string;
    icon?: React.ReactNode;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
    loading?: boolean
}
const TextInput: FC<InputProps> = (props) => {
    return (
        <>
            <label
                htmlFor={props.id}
                className="block mb-2 text-lg font-bold text-gray-900 dark:text-white"
            >
                {props.label}
            </label>
            <div className="icon-input w-full">
                {props.icon && <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    {props.icon}
                </div>}
                <input
                    type={"text"}
                    {...props}
                    className={`bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-4 ${props.icon ? 'pl-10' : ''} dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-500 dark:placeholder-opacity-75 dark:text-white`}
                    placeholder={props.placeholder || ''}
                    required
                    maxLength={64}
                />
                <span className="form-icon"></span>
                {props.loading && <span className="form-icon loading"></span>}
            </div>
        </>
    );
};

export default TextInput;