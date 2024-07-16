interface Shade {
  num: number
  color: string
  shadeClass: string
}

interface ThemeData {
  paletteName: string
  shades: Shade[]
}

interface ThemeColorsProps {
  data: ThemeData
}

const ThemeColors: React.FC<ThemeColorsProps> = ({ data }) => {
  const { shades, paletteName } = data || {}

  return (
    <div className="flex gap-4 p-4	">
      <div className="flex w-32	 items-center">
        <h2 className="m-0 text-6xl font-bold">{paletteName}:</h2>
      </div>
      <div className="w-full flex-initial">
        <div className="grid grid-cols-5 gap-4">
          {shades?.map(({ shadeClass, num, color }) => (
            <div key={num}>
              <div className={`${shadeClass} rounded-lg p-6`}></div>
              <div className="flex justify-between">
                <span className="text-sm">{num}</span>
                <span className="text-sm">{color}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ThemeColors
