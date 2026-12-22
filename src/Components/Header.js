import React from "react";

/** Two-line section title. */
const Header = ({ text1, text2 }) => {
  return (
    <h2 className="text-3xl sm:text-4xl text-gray-900 leading-tight mt-4">
      {text1} <span className="block font-bold mt-1">{text2}</span>
    </h2>
  );
};

export default Header;
