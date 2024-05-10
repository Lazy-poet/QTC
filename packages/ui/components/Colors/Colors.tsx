interface TypographyProps {
  color: string;
  backgroundColor: string;
}

const Colors: React.FC<TypographyProps> = ({ color, backgroundColor }) => {
  return (
    <button
      type="button"
      className={`${color} ${backgroundColor} min-w-[200px]	p-4	 text-3xl rounded-3xl dark:text-white`}
      style={{ color: color, backgroundColor: backgroundColor }}
    >
      Button
    </button>
  );
};

export default Colors;
