import React from "react";

const Navbar = () => {
  return (
    <>
      <div className=" p-3 mb-5 d-flex align-items-center h-25 border-bottom border-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="35px"
          height="35px"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-menu-icon lucide-menu"
        >
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
        <h1 className=" text-center w-100">Gallery</h1>
      </div>
    </>
  );
};

export default Navbar;
