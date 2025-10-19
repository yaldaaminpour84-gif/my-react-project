const HomeSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9.75L12 3l9 6.75V21a1 1 0 01-1 1h-5.25v-5.25H9.25V22H4a1 1 0 01-1-1V9.75z" />
  </svg>
);

const StoreSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7.5h18M5.25 7.5V19.5H18.75V7.5M5.25 7.5l3-3h7.5l3 3" />
  </svg>
);

const TicketSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16v10H4V7zm0 0L2 9v6l2 2M20 7l2 2v6l-2 2" />
  </svg>
);

const ChartSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3v18h18M9 17V9m6 8V5" />
  </svg>
);

const UserSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12c2.5 0 4.5-2 4.5-4.5S14.5 3 12 3 7.5 5 7.5 7.5 9.5 12 12 12zm0 0c-4 0-7 3-7 7v1h14v-1c0-4-3-7-7-7z" />
  </svg>
);

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 flex justify-center z-50">
      <div className="bg-white max-w-2xl w-full flex justify-between px-5 py-2">
        <button className="flex flex-col items-center text-[#ea435c]">
          <HomeSVG />
          <span className="text-xs mt-1 font-[Vazirmatn]">خانه</span>
        </button>
        <button className="flex flex-col items-center text-gray-500 hover:text-[#ea435c]">
          <StoreSVG />
          <span className="text-xs mt-1 font-[Vazirmatn]">فروشگاه‌ها</span>
        </button>
        <button className="flex flex-col items-center text-gray-500 hover:text-[#ea435c]">
          <TicketSVG />
          <span className="text-xs mt-1 font-[Vazirmatn]">کوپن‌ها</span>
        </button>
        <button className="flex flex-col items-center text-gray-500 hover:text-[#ea435c]">
          <ChartSVG />
          <span className="text-xs mt-1 font-[Vazirmatn]">فعالیت</span>
        </button>
        <button className="flex flex-col items-center text-gray-500 hover:text-[#ea435c]">
          <UserSVG />
          <span className="text-xs mt-1 font-[Vazirmatn]">حساب</span>
        </button>
      </div>
    </nav>
  );
}
