interface Shade {
  num: number;
  color: string;
  shadeClass: string;
}

interface ThemeData {
  paletteName: string;
  shades: Shade[];
}

interface ThemeColorsProps {
  data: ThemeData;
}

const ThemeColors: React.FC<ThemeColorsProps> = ({ data }) => {
  const { shades, paletteName } = data || {};

  return (
    <div className="flex gap-4 p-4	">
      <div className="flex items-center	 w-32">
        <h2 className="font-bold m-0 text-6xl">{paletteName}:</h2>
      </div>
      <div className="flex-initial w-full">
        <div className="grid grid-cols-5 gap-4">
          {shades?.map(({ shadeClass, num, color }) => (
            <div key={num}>
              <div className={`${shadeClass} p-6 rounded-lg`}></div>
              <div className="flex justify-between">
                <span className="text-sm">{num}</span>
                <span className="text-sm">{color}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ThemeColors;
