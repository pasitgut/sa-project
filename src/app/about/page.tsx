"use client";

import Navbar from "@/components/layout/Navbar";
import Image from "next/image";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import Footer from "@/components/Footer";

export default function AboutUs() {
  return (
    <ProtectedRoute>
      <div
        className="min-h-screen bg-slate-50 relative overflow-hidden font-sans bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/background.png')" }}
      >
        <div className="absolute inset-0 pointer-events-none opacity-10"></div>

        <Navbar />

        <main className="container mx-auto px-6 lg:px-12 py-12 lg:py-24 relative z-10 mt-15">
          
          {/* ---------------- HERO SECTION ---------------- */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
            
            {/* ฝั่งซ้าย: โลโก้ */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
  {/* ปรับตัวเลขตรงนี้ให้ใหญ่ขึ้น เช่น 600px */}
  <div className="relative w-full max-w-[350px] sm:max-w-[450px] lg:max-w-[600px]">
    <Image
      src={"/assets/logo.png"}
      alt="Lung Sound Learn Logo"
      className="w-full h-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"
      width={10000}
      height={800}
      priority
    />
  </div>
</div>

            {/* ฝั่งขวา: เนื้อหา Text */}
            <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl lg:text-3xl text-[#008CC9] font-medium tracking-wide">
                  About Our Project
                </h2>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl text-[#008CC9] leading-tight">
                  <span className="font-black">Lung Sound</span>{" "}
                  <span className="font-light">Learn</span>
                </h1>
              </div>

              <div className="space-y-4 text-gray-600 leading-relaxed text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
                <p>
                  แอปพลิเคชัน{" "}
                  <strong className="text-[#008CC9] font-semibold">
                    Lung Sound Learn
                  </strong>{" "}
                  ถูกพัฒนาขึ้นมาเพื่อเป็นเครื่องมือช่วยสนับสนุนการเรียนรู้ทางการแพทย์
                  โดยเฉพาะสำหรับนักศึกษาพยาบาลและนักศึกษาแพทย์
                  ในการฝึกฟังและวิเคราะห์เสียงปอด (Lung Sounds) ชนิดต่างๆ
                </p>

                <p>
                  พวกเรามุ่งหวังที่จะสร้างสื่อการเรียนรู้ที่เข้าถึงง่าย
                  จำลองสถานการณ์ได้เสมือนจริง
                  และมีแบบทดสอบที่ช่วยประเมินความเข้าใจ
                  เพื่อยกระดับความแม่นยำในการวินิจฉัยโรคเบื้องต้นของผู้ใช้งาน
                </p>
              </div>
            </div>

          </div>

          {/* ---------------- TEAM & ADVISORS SECTION ---------------- */}
          <div className="mt-24 lg:mt-32">
            <div className="bg-white rounded-3xl shadow-sm border border-blue-100 p-8 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                
                {/* ทีมผู้พัฒนา */}
                <div>
                  <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-[#008CC9]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">
                      ทีมผู้พัฒนา <span className="text-sm font-normal text-gray-500 block sm:inline sm:ml-2">นักศึกษาพยาบาลศาสตร์ชั้นปีที่ 3</span>
                    </h3>
                  </div>
                  
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-gray-600">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาวกนกวรรณ โพโน</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาวกฤติยาภรณ์ จงประเสริฐ</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาวกานต์ทิชา บุญโส</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาวจิรัชญา คำมา</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาวมณีรัตน์ ศิริราช</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาววรรณพร ภาวงค์</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาววรรณ์นภา ตัดสมัย</li>
                  </ul>
                </div>

                {/* อาจารย์ที่ปรึกษา */}
                <div>
                  <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-[#008CC9]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">
                      อาจารย์ที่ปรึกษา <span className="text-sm font-normal text-gray-500 block sm:inline sm:ml-2">โครงการพัฒนานวัตกรรม</span>
                    </h3>
                  </div>
                  
                  <ul className="space-y-4 text-gray-600">
                    <li className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded bg-gray-50 flex items-center justify-center text-xs font-bold text-[#008CC9] shrink-0">1</div>
                      <span className="mt-1">รศ.ดร.วาสนา รวยสูงเนิน</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded bg-gray-50 flex items-center justify-center text-xs font-bold text-[#008CC9] shrink-0">2</div>
                      <span className="mt-1">อ.ดร. จีรวรรณ เอกอุ</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded bg-gray-50 flex items-center justify-center text-xs font-bold text-[#008CC9] shrink-0">3</div>
                      <span className="mt-1">อ.ดร. สุพันธ์ อุ่นใจ</span>
                    </li>
                  </ul>
                </div>

              </div>
            </div>
          </div>

          {/* ---------------- REFERENCES SECTION ---------------- */}
          <div className="mt-12 mb-10">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
              เอกสารอ้างอิง
            </h3>
            
            <div className="bg-white/80 rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm">
              <div className="max-h-80 overflow-y-auto pr-4 space-y-3 text-sm text-gray-500 break-words custom-scrollbar">
                <ul className="list-decimal pl-5 space-y-3">
                  <li>Bohadana, A., Izbicki, G., & Kraman, S. S. (2014). Fundamentals of lung auscultation. New England Journal of Medicine, 370(8), 745–751.</li>
                  <li>Hayes, K. (2025). Rhonchi and rales. Verywell Health. https://www.verywellhealth.com/rhonchi-and-rales-5084515</li>
                  <li>Boston Children’s Hospital. (n.d.). Stridor. Search 27 December 2025, from https://share.google/SzLpsEOhk8ufbY7DC</li>
                  <li>Cleveland Clinic. (2022). Stridor (noisy breathing). Search 27 December 2025, from https://share.google/aseimur7ZIDhBZcHu</li>
                  <li>Cooper University Health Care. (n.d.). Stridor. Search 27 December 2025, from https://share.google/UV5PhALFh2DUfU5cy</li>
                  <li>Kallet RH. Bedside assessment of the patient. In: Kacmarek RM, Stoller JK, Heuer AJ, editors. EGAN’S Fundamentals of respiratory care. 12th edition Elsevier, 2021: p. 336.</li>
                  <li>Landry, J. (2025). Lung sounds: Types and causes during auscultation. Respiratory Therapy Zone. https://www.respiratorytherapyzone.com/lung-sounds</li>
                  <li>Nationwide Children’s Hospital. (n.d.). Noisy breathing (stertor, stridor, wheezing): Diagnosis & treatment. Search 27 December 2025, from https://share.google/vkWy4RU0UXUKd6jRa</li>
                  <li>Pediatric Pulmonologists. (n.d.). Stridor (noisy breathing). Search 27 December 2025, from https://share.google/fxIAE1SGwhOEqUmWX</li>
                  <li>Poh, H. J., Thamboo, A., Walters, E. H., & Burgess, J. K. (2016). Wheezes, crackles and rhonchi: Simplifying description of lung sounds increases the agreement on their classification. BMJ Open Respiratory Research, 3(1), e000136.</li>
                  <li>RegisteredNurseRN. (2021). Coarse crackles nursing review. https://www.registerednursern.com/coarse-crackles-nursing-review</li>
                  <li>Sherrell, Z. (2021). What to know about bronchial breath sounds. Medical News Today. https://www.medicalnewstoday.com/articles/bronchial-breath-sounds</li>
                  <li>จิตสิริ รุ่นใหม่, เสริมศรี สันตติ, และเรณู พุกบุญมี. (2552). แนวปฏิบัติการพยาบาลเพื่อลดการคั่งค้างของเสมหะในผู้ป่วยเด็กวัยรุ่นที่เป็นโรคหลอดลมโป่งพอง.</li>
                  <li>วันวิสา อุทุมโภค. (2567). การพยาบาลผู้ป่วยปอดอุดกั้นเรื้อรังกำเริบเฉียบพลันที่มีภาวะปอดอักเสบร่วม. สืบค้นเมื่อวันที่ 1 มกราคม 2569.</li>
                  <li>สกาวรัตน์ เตชทวีทรัพย์. (2567). ฟื้นฟูปอด หลังน้ำท่วม … ปอด. สืบค้นเมื่อ 31 ธันวาคม 2568.</li>
                  <li>สุชาดา ศรีทิพยวรรณ. (2567). แนวทางการประเมินผู้ป่วยเด็กที่มาด้วยอาการ Wheeze. สืบค้นเมื่อวันที่ 1 มกราคม 2569.</li>
                  <li>อรวิชชา ศรีขาวรส & กัญญดา ประจุศิลป. (2565). ผลของการใช้รูปแบบการดูแลตามมาตรฐานการพยาบาลผู้ป่วยเด็กระบบทางเดินหายใจติดเชื้อเฉียบพลันร่วมกับการคัดกรองด้วยระบบสัญญาณเตือนอาการเปลี่ยนแปลงต่อความพึงพอใจของพยาบาลวิชาชีพ. วารสารการวิจัยทางการพยาบาล นวัตกรรม และสุขภาพ, 34(1).</li>
                </ul>
              </div>
            </div>
          </div>

        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}

// "use client";

// import Navbar from "@/components/layout/Navbar";
// import Image from "next/image";
// import ProtectedRoute from "@/components/layout/ProtectedRoute";
// import Footer from "@/components/Footer";

// export default function AboutUs() {
//   return (
//     <ProtectedRoute>
//       <div
//         className="min-h-screen bg-slate-50 relative overflow-hidden font-sans bg-cover bg-center bg-no-repeat"
//         style={{ backgroundImage: "url('/assets/background.png')" }}
//       >
//         <div className="absolute inset-0 pointer-events-none opacity-10"></div>

//         <Navbar />

//         {/* ปรับเอา h-50 ออกเพื่อให้ความสูงยืดหยุ่นตามเนื้อหา ไม่บีบรูปในมือถือ */}
//         <div className="w-full h-20 relative z-10 bg-white/30 border-b border-white/50 py-4">
//           <Image
//             src={"/assets/logo.png"}
//             alt="Logo Banner"
//             className="w-full h-auto max-h-[100px] sm:max-h-[200px] lg:max-h-[200px] object-contain object-center drop-shadow-md"
//             width={1920}
//             height={400}
//             priority
//           />
//         </div>

//         <main className="container mx-auto px-6 lg:px-12 py-10 lg:py-16 relative z-10">
//           {/* ---------------- HERO SECTION ---------------- */}
          
//             <div className="w-full lg:w-1/2 space-y-6 text-center">
//   <h2 className="text-2xl sm:text-3xl lg:text-4xl text-[#008CC9] font-medium">
//     About Our Project
//   </h2>
//   <h1 className="text-3xl sm:text-4xl lg:text-5xl text-[#008CC9]">
//     <span className="font-black">Lung Sound Learn</span> App
//   </h1>

//   <p className="text-gray-600 leading-relaxed text-sm sm:text-base max-w-xl mx-auto">
//     แอปพลิเคชัน{" "}
//     <strong className="text-[#008CC9]">Lung Sound Learn</strong>{" "}
//     ถูกพัฒนาขึ้นมาเพื่อเป็นเครื่องมือช่วยสนับสนุนการเรียนรู้ทางการแพทย์
//     โดยเฉพาะสำหรับนักศึกษาพยาบาลและนักศึกษาแพทย์
//     ในการฝึกฟังและวิเคราะห์เสียงปอด (Lung Sounds) ชนิดต่างๆ
//   </p>

//   <p className="text-gray-600 leading-relaxed text-sm sm:text-base max-w-xl mx-auto">
//     พวกเรามุ่งหวังที่จะสร้างสื่อการเรียนรู้ที่เข้าถึงง่าย
//     จำลองสถานการณ์ได้เสมือนจริง
//     และมีแบบทดสอบที่ช่วยประเมินความเข้าใจ
//     เพื่อยกระดับความแม่นยำในการวินิจฉัยโรคเบื้องต้นของผู้ใช้งาน
//   </p>

//           </div>

//           {/* ---------------- TEAM & ADVISORS SECTION ---------------- */}
//           <div className="mt-20 lg:mt-32">
//             <div className="bg-white rounded-3xl shadow-sm border border-blue-100 p-8 lg:p-12">
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                
//                 {/* ทีมผู้พัฒนา */}
//                 <div>
//                   <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
//                     <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
//                       <svg className="w-5 h-5 text-[#008CC9]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">
//                       ทีมผู้พัฒนา <span className="text-sm font-normal text-gray-500 block sm:inline sm:ml-2">นักศึกษาพยาบาลศาสตร์ชั้นปีที่ 3</span>
//                     </h3>
//                   </div>
                  
//                   <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-gray-600">
//                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาวกนกวรรณ โพโน</li>
//                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาวกฤติยาภรณ์ จงประเสริฐ</li>
//                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาวกานต์ทิชา บุญโส</li>
//                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาวจิรัชญา คำมา</li>
//                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาวมณีรัตน์ ศิริราช</li>
//                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาววรรณพร ภาวงค์</li>
//                     <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#008CC9]"></div>นางสาววรรณ์นภา ตัดสมัย</li>
//                   </ul>
//                 </div>

//                 {/* อาจารย์ที่ปรึกษา */}
//                 <div>
//                   <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
//                     <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
//                       <svg className="w-5 h-5 text-[#008CC9]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
//                     </div>
//                     <h3 className="text-xl font-bold text-gray-800">
//                       อาจารย์ที่ปรึกษา <span className="text-sm font-normal text-gray-500 block sm:inline sm:ml-2">โครงการพัฒนานวัตกรรม</span>
//                     </h3>
//                   </div>
                  
//                   <ul className="space-y-4 text-gray-600">
//                     <li className="flex items-start gap-3">
//                       <div className="w-8 h-8 rounded bg-gray-50 flex items-center justify-center text-xs font-bold text-[#008CC9] shrink-0">1</div>
//                       <span className="mt-1">รศ.ดร.วาสนา รวยสูงเนิน</span>
//                     </li>
//                     <li className="flex items-start gap-3">
//                       <div className="w-8 h-8 rounded bg-gray-50 flex items-center justify-center text-xs font-bold text-[#008CC9] shrink-0">2</div>
//                       <span className="mt-1">อ.ดร. จีรวรรณ เอกอุ</span>
//                     </li>
//                     <li className="flex items-start gap-3">
//                       <div className="w-8 h-8 rounded bg-gray-50 flex items-center justify-center text-xs font-bold text-[#008CC9] shrink-0">3</div>
//                       <span className="mt-1">อ.ดร. สุพันธ์ อุ่นใจ</span>
//                     </li>
//                   </ul>
//                 </div>

//               </div>
//             </div>
//           </div>

//           {/* ---------------- REFERENCES SECTION ---------------- */}
//           <div className="mt-12 mb-10">
//             <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
//               <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
//               เอกสารอ้างอิง
//             </h3>
            
//             <div className="bg-white/80 rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm">
//               {/* กล่องที่มี Scrollbar เผื่อรายการเยอะแล้วทำให้หน้ายาวเกินไป */}
//               <div className="max-h-80 overflow-y-auto pr-4 space-y-3 text-sm text-gray-500 break-words custom-scrollbar">
//                 <ul className="list-decimal pl-5 space-y-3">
//                   <li>Bohadana, A., Izbicki, G., & Kraman, S. S. (2014). Fundamentals of lung auscultation. New England Journal of Medicine, 370(8), 745–751.</li>
//                   <li>Hayes, K. (2025). Rhonchi and rales. Verywell Health. https://www.verywellhealth.com/rhonchi-and-rales-5084515</li>
//                   <li>Boston Children’s Hospital. (n.d.). Stridor. Search 27 December 2025, from https://share.google/SzLpsEOhk8ufbY7DC</li>
//                   <li>Cleveland Clinic. (2022). Stridor (noisy breathing). Search 27 December 2025, from https://share.google/aseimur7ZIDhBZcHu</li>
//                   <li>Cooper University Health Care. (n.d.). Stridor. Search 27 December 2025, from https://share.google/UV5PhALFh2DUfU5cy</li>
//                   <li>Kallet RH. Bedside assessment of the patient. In: Kacmarek RM, Stoller JK, Heuer AJ, editors. EGAN’S Fundamentals of respiratory care. 12th edition Elsevier, 2021: p. 336.</li>
//                   <li>Landry, J. (2025). Lung sounds: Types and causes during auscultation. Respiratory Therapy Zone. https://www.respiratorytherapyzone.com/lung-sounds</li>
//                   <li>Nationwide Children’s Hospital. (n.d.). Noisy breathing (stertor, stridor, wheezing): Diagnosis & treatment. Search 27 December 2025, from https://share.google/vkWy4RU0UXUKd6jRa</li>
//                   <li>Pediatric Pulmonologists. (n.d.). Stridor (noisy breathing). Search 27 December 2025, from https://share.google/fxIAE1SGwhOEqUmWX</li>
//                   <li>Poh, H. J., Thamboo, A., Walters, E. H., & Burgess, J. K. (2016). Wheezes, crackles and rhonchi: Simplifying description of lung sounds increases the agreement on their classification. BMJ Open Respiratory Research, 3(1), e000136.</li>
//                   <li>RegisteredNurseRN. (2021). Coarse crackles nursing review. https://www.registerednursern.com/coarse-crackles-nursing-review</li>
//                   <li>Sherrell, Z. (2021). What to know about bronchial breath sounds. Medical News Today. https://www.medicalnewstoday.com/articles/bronchial-breath-sounds</li>
//                   <li>จิตสิริ รุ่นใหม่, เสริมศรี สันตติ, และเรณู พุกบุญมี. (2552). แนวปฏิบัติการพยาบาลเพื่อลดการคั่งค้างของเสมหะในผู้ป่วยเด็กวัยรุ่นที่เป็นโรคหลอดลมโป่งพอง.</li>
//                   <li>วันวิสา อุทุมโภค. (2567). การพยาบาลผู้ป่วยปอดอุดกั้นเรื้อรังกำเริบเฉียบพลันที่มีภาวะปอดอักเสบร่วม. สืบค้นเมื่อวันที่ 1 มกราคม 2569.</li>
//                   <li>สกาวรัตน์ เตชทวีทรัพย์. (2567). ฟื้นฟูปอด หลังน้ำท่วม … ปอด. สืบค้นเมื่อ 31 ธันวาคม 2568.</li>
//                   <li>สุชาดา ศรีทิพยวรรณ. (2567). แนวทางการประเมินผู้ป่วยเด็กที่มาด้วยอาการ Wheeze. สืบค้นเมื่อวันที่ 1 มกราคม 2569.</li>
//                   <li>อรวิชชา ศรีขาวรส & กัญญดา ประจุศิลป. (2565). ผลของการใช้รูปแบบการดูแลตามมาตรฐานการพยาบาลผู้ป่วยเด็กระบบทางเดินหายใจติดเชื้อเฉียบพลันร่วมกับการคัดกรองด้วยระบบสัญญาณเตือนอาการเปลี่ยนแปลงต่อความพึงพอใจของพยาบาลวิชาชีพ. วารสารการวิจัยทางการพยาบาล นวัตกรรม และสุขภาพ, 34(1).</li>
//                 </ul>
//               </div>
//             </div>
//           </div>

//         </main>
//         <Footer />
//       </div>
//     </ProtectedRoute>
//   );
// }

