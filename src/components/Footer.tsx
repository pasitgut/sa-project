export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-blue-100 mt-5 relative z-10">
      <div className="container mx-auto px-6 lg:px-12 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-[#008CC9]">Lung Sound Learn</h3>
            <p className="text-sm text-gray-500 mt-2">
              © {currentYear} Educational Project. All rights reserved.
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Developed for Nursing Khon Kaen University & College of Computing Khon Kaen University.
            </p>
          </div>

          <div className="text-center md:text-right text-sm text-gray-600 space-y-1">
            <h4 className="font-semibold text-gray-800 mb-2">Credits & Attributions</h4>
    
            <p>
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

            <p>
              Illustrations by{" "}
              <a 
                href="https://storyset.com" 
                target="_blank" 
                rel="noreferrer" 
                className="text-[#008CC9] hover:underline"
              >
                Storyset
              </a>
            </p>

            <p>
              Lung sound datasets & medical references from{" "}
              <a 
                href="#"
                target="_blank" 
                rel="noreferrer" 
                className="text-[#008CC9] hover:underline"
              >
                [ระบุแหล่งที่มาเสียง/ตำราแพทย์]
              </a>
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}