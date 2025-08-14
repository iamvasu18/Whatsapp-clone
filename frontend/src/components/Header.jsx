// components/Header.jsx
import React from "react";
import { FiSearch, FiMoreVertical } from "react-icons/fi";
import { IoMdCall, IoMdVideocam } from "react-icons/io";

export default function Header({ chatName, chatImage }) {
  return (
    <div className="flex items-center justify-between bg-gray-100 p-4 shadow-md">
      {/* Left: Profile Picture + Chat Name */}
      <div className="flex items-center space-x-4">
        <img
          src={chatImage || "https://via.placeholder.com/40"}
          alt="Chat Avatar"
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <span className="font-semibold text-gray-800">{chatName || "Chat Name"}</span>
          <span className="text-xs text-gray-500">online</span>
        </div>
      </div>

      {/* Right: Action Buttons */}
      <div className="flex items-center space-x-4 text-gray-600">
        <IoMdVideocam className="w-6 h-6 cursor-pointer hover:text-gray-900" />
        <IoMdCall className="w-6 h-6 cursor-pointer hover:text-gray-900" />
        <FiSearch className="w-5 h-5 cursor-pointer hover:text-gray-900" />
        <FiMoreVertical className="w-5 h-5 cursor-pointer hover:text-gray-900" />
      </div>
    </div>
  );
}
