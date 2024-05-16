type Props = {
    text: string;
    onClick: VoidFunction
}
const LinkText = (props: Props) => {
    return (
        <a
            href="#"
            className=" text-blue-600 underline dark:text-blue-500"
            onClick={e => {
                e.preventDefault()
               props.onClick()
            }}
        >
            {props.text}
        </a>
    );
};

export default LinkText;