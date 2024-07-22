import React from 'react';

export type Props = {
  onClear: VoidFunction;
  address: string;
  postCode: string;
  city: string; 
  country: string;      
};

const AddressCard = (props: Props) => {
  return (
    <div className="sm:col-span-2">
      <label className="mb-2 block text-lg font-bold text-green-600">Current address</label>
      <blockquote className="relative block rounded-lg border border-gray-200 bg-white p-6 text-gray-700 shadow hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700">
        <span
          onClick={props.onClear}
          className="absolute right-2.5 top-2.5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-800 hover:opacity-90 dark:bg-gray-900 dark:text-blue-400"
          role="button"
          aria-label="Edit address"
        >
          <svg
            className="h-5 w-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 20 18"
          >
            {/* SVG paths */}
          </svg>
        </span>
        {props.address.split(',').map((addressPart, index) => (
          <p key={index} className="text-lg leading-relaxed">
            {addressPart.trim()}
          </p>
        ))}
        <p className="text-lg leading-relaxed">{props.postCode}</p>
        <p className="text-lg leading-relaxed">{props.city}</p>       {/* Render city */}
        <p className="text-lg leading-relaxed">{props.country}</p>    {/* Render country */}
      </blockquote>
    </div>
  );
};

export default AddressCard;