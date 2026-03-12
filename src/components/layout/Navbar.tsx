"use client";

import { useState, useEffect } from "react"; // เพิ่ม useEffect
import { useAuth } from "@/hooks/useAuth";
import { Activity, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { generateCertificate } from "@/lib/generateCertificate";

const Navbar = () => {
  const { user, profile, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // สร้าง State สำหรับตรวจจับการ Scroll
  const [isScrolled, setIsScrolled] = useState(false);

  // ใช้ useEffect เพื่อดักจับการ Scroll
  useEffect(() => {
    const handleScroll = () => {
      // ถ้าเลื่อนหน้าจอลงมามากกว่า 10px ให้เป็น true ถ้าไม่ให้เป็น false
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    setOpen(false);
    setMobileOpen(false);
    await signOut();
  };

  const handleGenerateCertificate = async () => {
    setOpen(false);
    setMobileOpen(false);
    if (!user) return;

    const formattedDate = profile?.certificatedAt
      ? profile?.certificatedAt.toDate().toLocaleDateString("th-TH", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
      : "";
    try {
      await generateCertificate({
        recipientName: user.displayName ?? "",
        dateText: formattedDate,
        backgroundSrc: "/images/certificate-template.png",
      });
    } catch (error) {
      console.error("Error generating certificate:", error);
    }
  };

  return (
    <nav
      // เปลี่ยนจาก relative เป็น fixed top-0 left-0 w-full z-[100]
      // เพิ่มเงื่อนไขว่าถ้า isScrolled = true ให้ใส่พื้นหลังสีขาวและเงา (shadow-md)
      // เพิ่ม transition-all duration-300 ให้การเปลี่ยนสีดูนุ่มนวลขึ้น
      className={`flex justify-between items-center py-4 px-6 md:px-8 fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${isScrolled ? "bg-white shadow-md" : "bg-transparent"
        }`}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center">
        <Image
          alt="logo"
          src="/assets/logolung.png"
          width={180}
          height={60}
          className="object-contain h-14 w-auto"
          priority
        />
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-6 text-[#008CC9] text-xl font-medium">
        <Link href="/" className="hover:underline hover:font-bold">
          Home
        </Link>
        {!profile?.surveyCompleted && profile?.postTestCompleted && (
          <Link href="/survey" className="hover:underline hover:font-bold">
            Survey
          </Link>
        )}
        <Link href="/about" className="hover:underline hover:font-bold">
          About us
        </Link>
        <Link href="/air-quality" className="hover:underline hover:font-bold">
          Air Quality
        </Link>
        <Link href="/pubmed" className="hover:underline hover:font-bold">
          Research
        </Link>

        {/* User Section */}
        <div className="relative flex items-center gap-4">
          <span>{user ? user.displayName : "User"}</span>

          <button
            onClick={() => setOpen(!open)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md overflow-hidden"
          >
            <Image
              src={user?.photoURL ?? "/default-avatar.png"}
              alt="user-profile"
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
          </button>

          {open && (
            <div className="absolute right-0 top-14 w-48 bg-white shadow-lg rounded-lg py-2 text-sm text-gray-700 z-50">
              {profile?.certificateUnlocked && (
                <button
                  onClick={handleGenerateCertificate}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Download Certificate
                </button>
              )}

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden text-[#006E90]"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col gap-4 p-6 md:hidden z-50 text-[#008CC9] font-medium">
          <Link href="/" onClick={() => setMobileOpen(false)}>
            Home
          </Link>
          {!profile?.surveyCompleted && profile?.postTestCompleted && (
            <Link href="/survey" className="hover:underline">
              Survey
            </Link>
          )}
          <Link href="/about" onClick={() => setMobileOpen(false)}>
            About us
          </Link>
          <Link href="/air-quality" onClick={() => setMobileOpen(false)}>
            Air Quality
          </Link>
          <Link href="/pubmed" onClick={() => setMobileOpen(false)}>
            Research
          </Link>

          <div className="border-t pt-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Image
                src={user?.photoURL ?? "/default-avatar.png"}
                alt="user-profile"
                width={36}
                height={36}
                className="rounded-full object-cover"
              />
              <span>{user ? user.displayName : "User"}</span>
            </div>

            {profile?.certificateUnlocked && (
              <button onClick={handleGenerateCertificate} className="text-left">
                Download Certificate
              </button>
            )}

            <button onClick={handleLogout} className="text-left text-red-500">
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

// "use client";

// import { useState } from "react";
// import { useAuth } from "@/hooks/useAuth";
// import { Activity, Menu, X } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import { generateCertificate } from "@/lib/generateCertificate";

// const Navbar = () => {
//   const { user, profile, signOut } = useAuth();
//   const [open, setOpen] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const handleLogout = async () => {
//     setOpen(false);
//     setMobileOpen(false);
//     await signOut();
//   };

//   const handleGenerateCertificate = async () => {
//     setOpen(false);
//     setMobileOpen(false);
//     if (!user) return;

//     const formattedDate = profile?.certificatedAt
//       ? profile?.certificatedAt.toDate().toLocaleDateString("th-TH", {
//           year: "numeric",
//           month: "long",
//           day: "numeric",
//         })
//       : "";
//     try {
//       await generateCertificate({
//         recipientName: user.displayName ?? "",
//         dateText: formattedDate,
//         backgroundSrc: "/images/certificate-template.png",
//       });
//     } catch (error) {
//       console.error("Error generating certificate:", error);
//     }
//   };

//   return (
//     <nav className="flex justify-between items-center py-4 px-6 md:px-8 bg-transparent relative">
//       {/* Logo */}
//       <Link href="/" className="flex items-center">
//         <Image
//           alt="logo"
//           src="/assets/logolung.png"
//           width={180}
//           height={60}
//           className="object-contain h-14 w-auto"
//           priority
//         />
//       </Link>

//       {/* Desktop Menu */}
//       <div className="hidden md:flex items-center gap-6 text-[#008CC9] text-xl font-medium">
//         <Link href="/" className="hover:underline hover:font-bold">
//           Home
//         </Link>
//         {!profile?.surveyCompleted && profile?.postTestCompleted && (
//           <Link href="/survey" className="hover:underline hover:font-bold">
//             Survey
//           </Link>
//         )}
//         <Link href="/about" className="hover:underline hover:font-bold">
//           About us
//         </Link>

//         {/* User Section */}
//         <div className="relative flex items-center gap-4">
//           <span>{user ? user.displayName : "User"}</span>

//           <button
//             onClick={() => setOpen(!open)}
//             className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md overflow-hidden"
//           >
//             <Image
//               src={user?.photoURL ?? "/default-avatar.png"}
//               alt="user-profile"
//               width={40}
//               height={40}
//               className="rounded-full object-cover"
//             />
//           </button>

//           {open && (
//             <div className="absolute right-0 top-14 w-48 bg-white shadow-lg rounded-lg py-2 text-sm text-gray-700 z-50">
//               {profile?.certificateUnlocked && (
//                 <button
//                   onClick={handleGenerateCertificate}
//                   className="w-full text-left px-4 py-2 hover:bg-gray-100"
//                 >
//                   Download Certificate
//                 </button>
//               )}

//               <button
//                 onClick={handleLogout}
//                 className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
//               >
//                 Logout
//               </button>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Mobile Hamburger */}
//       <button
//         className="md:hidden text-[#006E90]"
//         onClick={() => setMobileOpen(!mobileOpen)}
//       >
//         {mobileOpen ? <X size={28} /> : <Menu size={28} />}
//       </button>

//       {/* Mobile Menu */}
//       {mobileOpen && (
//         <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col gap-4 p-6 md:hidden z-50 text-[#008CC9] font-medium">
//           <Link href="/" onClick={() => setMobileOpen(false)}>
//             Home
//           </Link>
//           {!profile?.surveyCompleted && profile?.postTestCompleted && (
//             <Link href="/survey" className="hover:underline">
//               Survey
//             </Link>
//           )}
//           <Link href="/about" onClick={() => setMobileOpen(false)}>
//             About us
//           </Link>

//           <div className="border-t pt-4 flex flex-col gap-3">
//             <div className="flex items-center gap-3">
//               <Image
//                 src={user?.photoURL ?? "/default-avatar.png"}
//                 alt="user-profile"
//                 width={36}
//                 height={36}
//                 className="rounded-full object-cover"
//               />
//               <span>{user ? user.displayName : "User"}</span>
//             </div>

//             {profile?.certificateUnlocked && (
//               <button onClick={handleGenerateCertificate} className="text-left">
//                 Download Certificate
//               </button>
//             )}

//             <button onClick={handleLogout} className="text-left text-red-500">
//               Logout
//             </button>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;
