"use client";

import { useAuth } from "@/hooks/useAuth";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const [isAccepted, setIsAccepted] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false); // State สำหรับเปิด/ปิดกล่องเงื่อนไข
  
  const { user, profile, loading, error, signInWithGoogle } = useAuth();
  const router = useRouter();

  useEffect(() => {
    console.log("On mounted");
    if (!loading && user && profile) {
      if (!profile.year) {
        console.log("Push to year select screen");
        router.push("/year-select");
      } else {
        console.log("Push to home screen");
        router.push("/");
      }
    }
  }, [user, profile, loading, router]);

  // ฟังก์ชันจัดการเมื่อกดยอมรับจากใน Modal
  const handleAcceptFromModal = () => {
    setIsAccepted(true);
    setIsModalOpen(false);
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/assets/background.png')" }}
    >
      {/* Main Content */}
      <div className="z-10 flex flex-col items-center">
        {/* LOGO Area */}
        <div className="text-center">
          <Image alt="logo" src="/assets/logo.png" width={1000} height={1000} />
        </div>

        {/* Login Area */}
        <div className="flex flex-col items-center gap-6 mt-4">
          
          {/* Google Button Container */}
          <div className="relative group w-full max-w-xs">
            <div
              className={`
                absolute top-2 left-0 w-full h-full rounded-full 
                transition-all duration-300 transform origin-top
                ${isAccepted ? "bg-indigo-100 shadow-md translate-y-1 scale-100" : "bg-gray-100 translate-y-0 scale-95 opacity-50"}
              `}
            ></div>
            {/* Google Button */}
            <button
              onClick={signInWithGoogle}
              disabled={!isAccepted}
              className={`
                relative w-full flex items-center justify-center gap-4 px-8 py-4 bg-white rounded-full 
                border border-slate-100 shadow-sm
                transition-all duration-200
                ${
                  isAccepted
                    ? "hover:-translate-y-1 hover:shadow-lg active:translate-y-0 cursor-pointer text-[#008CC9]"
                    : "opacity-60 cursor-not-allowed text-slate-400 grayscale bg-gray-50"
                }
              `}
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.61.81-.23z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span className="font-bold tracking-wide text-sm md:text-base whitespace-nowrap">
                LOGIN WITH GOOGLE
              </span>
            </button>
          </div>
          
          <span className="mt-2 text-gray-500 text-sm">
            Login with @kkumail.com only
          </span>

          {/* Checkbox & Terms Link */}
          <div className="flex items-center gap-3">
            <label className="relative flex items-center justify-center w-5 h-5 cursor-pointer">
              <input
                type="checkbox"
                checked={isAccepted}
                onChange={(e) => setIsAccepted(e.target.checked)}
                className="peer w-5 h-5 cursor-pointer appearance-none rounded border-2 border-slate-300 transition-all checked:border-[#008CC9] checked:bg-[#008CC9] hover:border-blue-400 focus:ring-2 focus:ring-blue-200 focus:outline-none"
              />
              <svg
                className="pointer-events-none absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200 ease-in-out"
                viewBox="0 0 12 10"
                fill="none"
              >
                <path d="M1 5L4.5 8.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </label>
            <span className="text-sm text-slate-500 font-medium">
              ฉันยอมรับ{" "}
              <button 
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="text-[#008CC9] hover:underline font-bold focus:outline-none"
              >
                เงื่อนไขการใช้งาน
              </button>
            </span>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-6 text-center">
              {error}
            </div>
          )}
        </div>
      </div>

      {/* Modal: เงื่อนไขการใช้งาน (Terms and Conditions Box) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[80vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
            
            {/* Header Modal */}
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="text-lg font-bold text-[#008CC9]">เงื่อนไขการใช้งาน (Terms and Conditions)</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 focus:outline-none text-2xl leading-none"
              >
                &times;
              </button>
            </div>

            {/* Content Modal (รอเนื้อหาจริงมาใส่ตรงนี้) */}

            <div className="px-6 py-4 overflow-y-auto flex-grow text-sm text-gray-700 space-y-6">
  
  <p className="text-center font-medium">
    กรุณาอ่านและทำความเข้าใจเงื่อนไขการใช้งานก่อนเข้าสู่ระบบแอปพลิเคชัน Lung Sound Learn
  </p>
  
  <div className="bg-blue-50 p-6 rounded-xl text-[#008CC9] border border-blue-100 shadow-sm leading-relaxed">
    <h3 className="font-bold text-center text-base mb-3 pb-3 border-b border-blue-200">
      เงื่อนไขการขออนุญาตเก็บรวบรวมและใช้ข้อมูลส่วนบุคคล (Consent)
    </h3>
    
    <p className="mb-5 text-center text-sm">
      ก่อนเข้าใช้งานเว็บไซต์นี้ กรุณาอ่านรายละเอียดดังต่อไปนี้อย่างละเอียด
    </p>
    
    <div className="space-y-5 text-left text-sm">
      {/* ข้อ 1 */}
      <div>
        <p className="font-semibold">1. วัตถุประสงค์ในการเก็บข้อมูล</p>
        <p className="ml-4 mt-1">
          เว็บไซต์นี้มีความจำเป็นต้องเก็บรวบรวมข้อมูลบางส่วนของผู้ใช้งาน เพื่อวัตถุประสงค์ดังต่อไปนี้:
        </p>
        <ul className="list-disc ml-10 mt-2 space-y-1.5">
          <li>เพื่อพัฒนา Web game ซึ่งจะส่งเสริมให้นักศึกษาพยาบาลมีความรู้ ความเข้าใจ และมีความสามารถในการจำแนกเสียงปอดที่ผิดปกติได้อย่างถูกต้อง แม่นยำ</li>
          <li>เพื่อเปรียบเทียบระดับความรู้และระดับความมั่นใจในการประเมิน lung sounds ของนักศึกษาพยาบาลก่อน และหลังการใช้ Lung sounds Tutor</li>
          <li>เพื่อประเมินระดับความพึงพอใจของนักศึกษาพยาบาลต่อการใช้ Lung sounds Tutor</li>
        </ul>
      </div>

      {/* ข้อ 2 */}
      <div>
        <p className="font-semibold">2. ประเภทของข้อมูลที่เก็บรวบรวม</p>
        <p className="ml-4 mt-1">
          เว็บไซต์อาจมีการเก็บข้อมูลทั่วไป ได้แก่ ชื่อ–นามสกุล ชั้นปี และอีเมล
        </p>
      </div>

      {/* ข้อ 3 */}
      <div>
        <p className="font-semibold">3. การเก็บรักษาและความปลอดภัยของข้อมูล</p>
        <p className="ml-4 mt-1">
          ข้อมูลของท่านจะถูกเก็บรักษาอย่างเหมาะสม และมีมาตรการป้องกันการเข้าถึงโดยไม่ได้รับอนุญาต ทั้งนี้จะเก็บข้อมูลไว้เท่าที่จำเป็นตามวัตถุประสงค์ที่กำหนด
        </p>
      </div>

      {/* ข้อ 4 */}
      <div>
        <p className="font-semibold">4. การให้ความยินยอม</p>
        <p className="ml-4 mt-1">
          เมื่อท่านกดปุ่ม “ยอมรับ” หรือเข้าใช้งานเว็บไซต์ ถือว่าท่านได้อ่าน ทำความเข้าใจ และให้ความยินยอมในการเก็บรวบรวม และใช้ข้อมูลตามเงื่อนไขที่ระบุไว้ข้างต้น
        </p>
      </div>
    </div>
  </div>
  
  <p className="text-gray-500 text-xs text-center">
    * ข้อมูลการใช้งานของท่านจะถูกจัดเก็บเพื่อนำไปใช้ในการวิเคราะห์และปรับปรุงประสิทธิภาพของสื่อการสอนเท่านั้น การเข้าสู่ระบบถือว่าท่านยินยอมให้เราเก็บรวบรวมข้อมูลดังกล่าว
  </p>

</div>

            {/* Footer Modal */}
            <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                ปิดหน้าต่าง
              </button>
              <button 
                onClick={handleAcceptFromModal}
                className="px-6 py-2 text-sm font-medium text-white bg-[#008CC9] rounded-lg hover:bg-[#007bb5] transition-colors shadow-sm"
              >
                ฉันอ่านเข้าใจและยอมรับเงื่อนไข
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// "use client";

// import { useAuth } from "@/hooks/useAuth";
// import { signInWithGoogle } from "@/lib/firebase/auth";
// import { useAuthStore } from "@/store/authStore";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";

// export default function LoginPage() {
//   const [isAccepted, setIsAccepted] = useState<boolean>(false);
//   const { user, profile, loading, error, signInWithGoogle } = useAuth();
//   const router = useRouter();

//   useEffect(() => {
//     console.log("On mounted");
//     if (!loading && user && profile) {
//       if (!profile.year) {
//         console.log("Push to year select screen");
//         router.push("/year-select");
//       } else {
//         console.log("Push to home screen");
//         router.push("/");
//       }
//     }
//   }, [user, profile, loading, router]);

//   console.log("User: ", user);
//   return (
//     <div
//       className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden bg-cover bg-center bg-no-repeat"
//       style={{ backgroundImage: "url('/assets/background.png')" }}
//     >
//       {" "}
//       {/* Main Content */}
//       <div className="z-10 flex flex-col items-center">
//         {/* LOGO Area */}
//         <div className="text-center">
//           <Image alt="logo" src="/assets/logo.png" width={1000} height={1000} />
//         </div>

//         {/* Login Area */}
//         <div className="flex flex-col items-center gap-6 ">
//           {/* Google Button Container */}
//           <div className="relative group w-full max-w-xs">
//             {" "}
//             <div
//               className={`
//                 absolute top-2 left-0 w-full h-full rounded-full 
//                 transition-all duration-300 transform origin-top
//                 ${isAccepted ? "bg-indigo-100 shadow-md translate-y-1 scale-100" : "bg-gray-100 translate-y-0 scale-95 opacity-50"}
//               `}
//             ></div>
//             {/* Google Button */}
//             <button
//               onClick={signInWithGoogle}
//               disabled={!isAccepted}
//               className={`
//                 relative w-full flex items-center justify-center gap-4 px-8 py-4 bg-white rounded-full 
//                 border border-slate-100 shadow-sm
//                 transition-all duration-200
//                 ${
//                   isAccepted
//                     ? "hover:-translate-y-1 hover:shadow-lg active:translate-y-0 cursor-pointer text-slate-700"
//                     : "opacity-60 cursor-not-allowed text-slate-400 grayscale bg-gray-50"
//                 }
//               `}
//             >
//               {/* Google Icon (SVG) */}
//               <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
//                 <path
//                   fill="#4285F4"
//                   d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
//                 />
//                 <path
//                   fill="#34A853"
//                   d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
//                 />
//                 <path
//                   fill="#FBBC05"
//                   d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.61.81-.23z"
//                 />
//                 <path
//                   fill="#EA4335"
//                   d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
//                 />
//               </svg>

//               <span className="font-bold tracking-wide text-sm md:text-base whitespace-nowrap">
//                 LOGIN WITH GOOGLE
//               </span>
//             </button>
//           </div>
//           <span className="mt-2 text-gray-700">
//             Login with @kkumail.com only
//           </span>
//           {/* Checkbox */}
//           <label className="flex items-center gap-3 cursor-pointer group select-none ">
//             <div className="relative flex items-center justify-center w-5 h-5">
//               <input
//                 type="checkbox"
//                 checked={isAccepted}
//                 onChange={(e) => setIsAccepted(e.target.checked)}
//                 className="peer w-5 h-5 cursor-pointer appearance-none rounded border-2 border-slate-300 transition-all checked:border-blue-500 checked:bg-blue-500 hover:border-blue-400 focus:ring-2 focus:ring-blue-200 focus:outline-none"
//               />
//               <svg
//                 className="pointer-events-none absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200 ease-in-out"
//                 viewBox="0 0 12 10"
//                 fill="none"
//               >
//                 <path
//                   d="M1 5L4.5 8.5L11 1.5"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//             </div>
//             <span className="text-sm text-slate-500 group-hover:text-slate-700 transition-colors font-medium">
//               ฉันยอมรับเงื่อนไขการใช้งาน
//             </span>
//           </label>
//           {error && (
//             <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-6 text-center">
//               {error}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
