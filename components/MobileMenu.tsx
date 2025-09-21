"use client"
import { AlignLeft } from "lucide-react";
import { useState } from "react";
import SideMenu from "./SideMenu";

const MobileMenu = () => {
  const [sideBarOpen, setSideBarOpen] = useState(false);
  return (
    <>
      <button onClick={() => setSideBarOpen(!sideBarOpen)}>
        <AlignLeft
          className="hover:text-darkColor hoverEffect 
        md:hidden hover:cursor-pointer"
        />
      </button>
      <div className="md:hidden">
        <SideMenu isOpen={sideBarOpen} onClose={() => setSideBarOpen(false)} />
      </div>
    </>
  );
};

export default MobileMenu;
