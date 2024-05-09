interface TypographyProps {
  text: string;
  font: string;
  fontWeight: string;
  color: string;
}

const Typography: React.FC<TypographyProps> = ({
  text,
  font,
  fontWeight,
  color,
}) => {
  return (
    <div
      className={`${font} ${fontWeight} ${color} dark:text-white`}
      style={{ color: color }}
    >
      {text}
    </div>
  );
};

export default Typography;
