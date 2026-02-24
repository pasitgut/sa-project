export default function Footer({ isSimple = false }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-blue-100 mt-3 relative z-10">
      <div className="container mx-auto px-6 lg:px-12 py-4">
        {/* จัด Layout: มือถือให้อยู่ตรงกลาง (items-center) คอมพิวเตอร์ให้แยกซ้ายขวา (md:flex-row md:justify-between) */}
        <div 
          className={`flex flex-col gap-6 ${
            isSimple 
              ? "items-center text-center py-2" 
              : "items-center md:flex-row md:justify-between md:items-start"
          }`}
        >
          
          {/* ส่วนข้อมูลหลัก: มือถือให้อยู่ตรงกลาง คอมพิวเตอร์จัดชิดซ้าย */}
          <div className={isSimple ? "text-center" : "text-center md:text-left"}>
            <h3 className="text-xl font-bold text-[#008CC9]">Lung Sounds Tutor</h3>
            <p className="text-sm text-gray-500 mt-2">
              © {currentYear} Educational Project. All rights reserved.
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Developed for Faculty of nursing khonkean university & College of Computing, Khon Kaen University.
            </p>
          </div>

          {/* ส่วน Credits: ซ่อนในมือถือ (hidden) และแสดงในคอมพิวเตอร์ (md:block) */}
          {!isSimple && (
            <div className="hidden md:block text-right text-sm text-gray-600 space-y-1">
              <h4 className="font-semibold text-gray-800 mb-2">Credits & Attributions</h4>
      
              <p className="text-[14px]">
                Icons made by{" "}
                <a 
                  href="https://www.flaticon.com/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-[#008CC9] hover:underline"
                >
                  Freepik
                </a>{" "}
                from Flaticon
              </p>

              <p className="text-[14px]">
                CC Attribution-NonCommercial-ShareAlike3D model “Anatomy of the airways” by E-learning UMCG {" "}
                <a 
                  href="https://sketchfab.com/3d-models/anatomy-of-the-airways-ad7d7e16b98f421db0cda79f265fcc8d" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-[#008CC9] hover:underline"
                >
                Licensed
                </a>
                {" "}under Creative Commons BY-NC-SA.
              </p>
              
              <p className="text-[14px]">
                Model 3D “Human Anatomy: Male Torso” by BraineyBites Available on Sketchfab {" "}
                <a 
                  href="https://sketchfab.com/3d-models/human-anatomy-male-torso-c51104a42e554cf5ae18c7e7f584fd70" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-[#008CC9] hover:underline"
                >
                  Licensed
                </a>
                {" "}under Creative Commons Attribution.
              </p>
            </div>
          )}

        </div>
      </div>
    </footer>
  );
}
