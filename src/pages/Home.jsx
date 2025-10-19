import { useState } from "react";
import PointsCard from "../components/PointCard";
import ActionsGrid from "../components/ActionsGrid";
import MerchantsCarousel from "../components/MerchantsCarousel";
import PromoList from "../components/PromoList";
import BottomNav from "../components/BottomNav";

export default function Home() {
  const [notiActive, setNotiActive] = useState(false);

  return (
    <div className="relative min-h-screen bg-gray-100 font-shabnam" dir="rtl">
      <div
        className="relative h-80 bg-[#ea435c] overflow-hidden"
        style={{
          clipPath: "ellipse(100% 80% at 50% 20%)",
        }}
      >
        <div className="absolute top-4 w-full flex items-center justify-between px-6 text-white">
          <button
            onClick={() => setNotiActive((prev) => !prev)}
            className="p-2 rounded-full transition-all duration-300"
          >
            {notiActive ? (
              <div className="w-6 h-6 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                  />
                </svg>
              </div>
            ) : (
              <div className="w-6 h-6 text-white hover:text-yellow-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0M3.124 7.5A8.969 8.969 0 0 1 5.292 3m13.416 0a8.969 8.969 0 0 1 2.168 4.5"
                  />
                </svg>
              </div>
            )}
          </button>
          <h1 className="text-3xl font-[Lalezar] text-center flex-1">
            وفاداری
          </h1>
          <div className="w-8 h-8 flex items-center justify-center">
            <span className="text-lg">
            <svg
            version="1.1"
            id="Layer_1"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
            x="0px"
            y="0px"
            viewBox="0 0 119.72 122.88"
            style={{ enableBackground: "new 0 0 119.72 122.88" }}
            xmlSpace="preserve"
            className="w-6 h-6 fill-white"
          >
            <path d="M40.06,0.37c9.4,0,17.03,11.69,17.03,26.1s-7.63,26.1-17.03,26.1c-9.4,0-17.03-11.68-17.03-26.1 C23.04,12.06,30.66,0.37,40.06,0.37L40.06,0.37z M61.71,63.55c19.94,0.04,22.42,13.25,39.23,35.86 c8.38,16.45-2.5,26.82-21.15,22.38c-8.46-4.31-14.41-5.83-20.38-5.63c-10.34,0.36-12.95,7.18-24.98,6.7 c-9.28-0.25-13.46-4.14-14.27-10.07c-0.87-6.3,1.56-10.28,4.52-15.49C36.18,77.02,48.07,61.01,61.71,63.55L61.71,63.55L61.71,63.55 z M7.17,39.08C0.14,41.86-2.1,52.85,2.16,63.62C6.42,74.39,15.57,80.87,22.6,78.09c7.03-2.78,9.27-13.77,5.01-24.54 C23.35,42.78,14.2,36.3,7.17,39.08L7.17,39.08z M112.55,39.08c7.03,2.78,9.27,13.77,5.01,24.54 c-4.26,10.77-13.42,17.25-20.44,14.47c-7.03-2.78-9.27-13.77-5.01-24.54C96.37,42.78,105.52,36.3,112.55,39.08L112.55,39.08z M79.35,0c9.4,0,17.03,11.69,17.03,26.1s-7.63,26.1-17.03,26.1c-9.4,0-17.03-11.68-17.03-26.1C62.33,11.69,69.95,0,79.35,0L79.35,0 z" />
          </svg>
            </span>
          </div>  
        </div>
        <div className="absolute top-12 w-full px-5">
        <PointsCard/>
        </div>
      </div>
      <div className="absolute top-36 w-full px-5">
       <ActionsGrid />
      </div>
      <div className="absolute top-36 w-full px-5">
      <MerchantsCarousel />
      <PromoList />
      </div>
      <BottomNav />
    </div>
    
  );
}