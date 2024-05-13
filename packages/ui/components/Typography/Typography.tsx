interface TypographyProps {
  text: string;
  font: string;
  fontWeight: string;
  color: string;
  fontFamily: string;
}

const Typography: React.FC<TypographyProps> = ({
  text,
  font,
  fontWeight,
  color,
  fontFamily,
}) => {
  return (
    <div
      className={`${font} ${fontWeight} ${color} ${fontFamily} dark:text-white`}
      style={{ color: color }}
    >
      {text}
    </div>
  );
};

export default Typography;
