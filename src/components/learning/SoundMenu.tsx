interface SoundMenuProps {
  items: string[];
  activeItem: string;
  onSelect: (item: string) => void;
}

const SoundMenu: React.FC<SoundMenuProps> = ({
  items,
  activeItem,
  onSelect,
}) => {
  return (
    /* - ใช้ w-full เพื่อให้เต็มพื้นที่ใน Mobile 
       - ใช้ md:max-w-[240px] เพื่อจำกัดความกว้างใน iPad/Desktop ไม่ให้กว้างจนไปเบียดโมเดล 
       - mx-auto เพื่อจัดกึ่งกลางกรณีที่มีพื้นที่เหลือ
    */
    <div className="flex flex-col gap-2 lg:gap-4 w-full md:max-w-[240px] lg:max-w-[240px] mx-auto">
      {items.map((item) => {
        const isActive = activeItem === item;
        return (
          <button
            key={item}
            onClick={() => onSelect(item)}
            className={`
                w-full py-2 px-3 lg:py-3 lg:px-6 rounded-full text-center lg:text-left font-semibold text-[11px] lg:text-lg leading-tight transition-all duration-200 border-2
                ${
                  isActive
                    ? "bg-[#2D8CBA] border-[#2D8CBA] text-white lg:shadow-lg lg:scale-105"
                    : "bg-white border-[#2D8CBA] text-[#2D8CBA] hover:bg-blue-50"
                }
              `}
          >
            {/* ใช้ truncate หรือ whitespace-nowrap ถ้าต้องการให้ตัวหนังสืออยู่บรรทัดเดียว หรือปล่อยให้ wrap ตามความเหมาะสม */}
            <span className="block truncate lg:whitespace-normal">{item}</span>
          </button>
        );
      })}
    </div>
  );
};

export default SoundMenu;
