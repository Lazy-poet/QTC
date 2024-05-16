
type Props = {
    /**
     * Function called when `clear` icon is clicked
     */
    onClear: VoidFunction;
    /**
     * address to display
     */
    address: string
    /**
     * address postcode to display
     */
    postCode: string

}
const AddressCard = (props: Props) => {
    return (
        <div className="sm:col-span-2">
            <label className="mb-2 block text-lg font-bold text-green-600">Current address</label>
            <blockquote
                className="relative block rounded-lg border border-gray-200 bg-white p-6 text-gray-700 shadow hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700">
                <span
                    onClick={props.onClear}
                    className="absolute right-2.5 top-2.5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-800 hover:opacity-90  dark:bg-gray-900 dark:text-blue-400"
                >
                  <svg
                      className="h-5 w-5"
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
                {props.address.split(',').map((address, i) => (
                    <p key={i} className="text-lg leading-relaxed ">
                        {address}
                    </p>
                ))}
                <p className="text-lg leading-relaxed ">{props.postCode}</p>
            </blockquote>
        </div>
    );
};

export default AddressCard;