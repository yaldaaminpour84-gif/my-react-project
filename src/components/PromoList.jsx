import coffeeImg from "../assets/coffee.jpg";
import bagsImg from "../assets/bags.jpg";
import gucci from "../assets/Sh.jpg";
import ham from "../assets/hanbur.jpg";

const promos = [
  {
    title: "کوپن ۱ فنجان قهوه",
    points: "3",
    store: "Starbucks",
    image: coffeeImg,
  },
  {
    title: "تخفیف کیف چرمی",
    points: "300",
    store: "Hermes",
    image: bagsImg,
  },
   {
    title: "تخفیف کفش گوچی",
    points: "450",
    store: "Gucci",
    image: gucci,
  },
   {
    title: "تخفیف همبرگر",
    points: "20",
    store: "Burger King",
    image: ham,
  },
];

export default function PromoList() {
  return (
    <div className="mt-4 pb-20">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800 font-[Vazirmatn]">
          کوپن‌های محبوب
        </h2>
        <button className="text-sm font-[Vazirmatn] text-[#ea435c] flex items-center gap-0.5">
           مشاهده همه
           <svg 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke-width="1.5" 
          stroke="currentColor" 
          class="w-4 h-4">
          <path 
          stroke-linecap="round" 
          stroke-linejoin="round" 
          d="M15.75 19.5 8.25 12l7.5-7.5" />
         </svg>
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
        {promos.map((p, i) => (
          <div
            key={i}
            className="min-w-[220px] bg-white rounded-xl shadow-md overflow-hidden"
          >
          
            <div className="h-28 bg-gray-100 flex items-center justify-center overflow-hidden">
              <img
                src={p.image}
                alt={p.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-3">
              <div className="text-sm font-[Vazirmatn]">{p.title}</div>
              <div className="text-xs text-gray-500 mt-1 font-[Vazirmatn]">
                {p.points} امتیاز • {p.store}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
