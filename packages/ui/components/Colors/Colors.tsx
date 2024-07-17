interface TypographyProps {
  color: string
  backgroundColor: string
}

const Colors: React.FC<TypographyProps> = ({ color, backgroundColor }) => {
  return (
    <button
      type="button"
      className={`${color} ${backgroundColor} min-w-[200px]	rounded-3xl	 p-4 text-3xl`}
      style={{ color, backgroundColor }}
    >
      Button
    </button>
  )
}

export default Colors
