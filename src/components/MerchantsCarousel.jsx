import starbucks from "../assets/images.png";
import mcdonalds from "../assets/img.png";
import hermes from "../assets/hermes.png";
import burgerking from "../assets/bk.png";
import gucci from "../assets/gucci.png";
import dior from "../assets/dior.png";
import domino from "../assets/do.png";

const merchants = [
  { name: "استارباکس", img: starbucks },
  { name: "مک‌دونالد", img: mcdonalds },
  { name: "هرمز", img: hermes },
  { name: "برگرکینگ", img: burgerking },
  { name: "دومینو", img: domino },
  { name: "دیور", img: dior },
  { name: "گوچی", img: gucci },
];

export default function MerchantsCarousel() {
  return (
    <div className="mt-72" dir="rtl">
      <div className="flex items-center justify-between">
         <h2 className="text-lg font-semibold text-gray-800 font-[Vazirmatn]">
          بازرگانان محبوب
        </h2>
        <button className="flex items-center gap-0.5 text-sm text-[#ea435c] font-[Vazirmatn]"> 
         مشاهده همه 
          <svg 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke-width="1.5" 
          stroke="currentColor" 
          class="h-4 w-4">
          <path 
          stroke-linecap="round" 
          stroke-linejoin="round" 
          d="M15.75 19.5 8.25 12l7.5-7.5" />
         </svg>
        </button>
      </div>

      <div className="overflow-x-auto">
        <div className="flex gap-4">
          {merchants.map((m) => (
            <div key={m.name} className="flex-shrink-0 w-24 text-center">
              <div className=" rounded-2xl p-2 flex flex-col items-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src={m.img}
                    alt={m.name}
                    className="w-14 h-14 object-contain rounded-full "
                  />
                </div>
                <div className="text-xs text-gray-700 mt- font-[Vazirmatn]">{m.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
