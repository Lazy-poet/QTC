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
  console.log(text, font, fontWeight, color, fontFamily, "dsfgh");
  const textStyle = `text ${font} ${fontWeight} ${color}`;
  return (
    <div style={{ fontFamily }} className={textStyle}>
      {text}
    </div>
  );
};

export default Typography;
