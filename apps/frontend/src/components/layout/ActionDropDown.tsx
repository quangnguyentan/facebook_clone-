"use client";
import { ACTION_MENU_ITEMS } from "@/libs/constants";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState, useEffect, useRef } from "react";

export function ActionDropDown() {
  const [selected, setSelected] = useState<null | string>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
        if (selected) setSelected(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selected]);

  const handleSelect = (label: string) => {
    if (selected === label) {
      setIsDropdownOpen(false); // Đóng nếu nhấp lại vào icon đang chọn
    } else {
      setSelected(label); // Cập nhật icon được chọn
      setIsDropdownOpen(
        label === "Menu" ||
          label === "Avatar" ||
          label === "Messenger" ||
          label === "Thông báo"
      ); // Mở dropdown chỉ cho Menu hoặc Avatar
    }
  };

  const menuItems = [
    "New Group",
    "Friends",
    "Groups",
    "Marketplace",
    "Events",
    "See More",
  ];

  const avatarItems = ["Profile", "Settings & privacy", "Log Out"];

  return (
    <div
      className="flex items-center space-x-3 p-1 rounded-full shadow-lg"
      ref={dropdownRef}
    >
      {ACTION_MENU_ITEMS.map((item) => (
        <div key={item.id} className="relative">
          <div
            className={`w-10 h-10 flex items-center justify-center cursor-pointer rounded-full transition-all duration-200 ${
              selected === item.label
                ? "bg-gradient-to-br from-purple-600 to-blue-500 scale-110"
                : "bg-primary hover:bg-gradient-to-br hover:from-purple-700 hover:to-red-600"
            }`}
            onClick={() => handleSelect(item.label)}
          >
            <item.icon
              className={`w-5 h-5 ${selected === item.label ? "text-zinc-400" : "text-white"} transition-colors duration-200`}
              fill={selected === item.label ? "currentColor" : "white"}
            />
            {/* Badge tùy chỉnh */}
            {item.label === "Thông báo" && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                9
              </span>
            )}
            {item.label === "Messenger" && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-green-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                3
              </span>
            )}
          </div>
          {/* Chỉ render dropdown cho "Menu" */}
          {item.label === selected && isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-gray-800 text-white border-none shadow-lg rounded-md animate-fadeIn">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  className="px-4 py-2 hover:bg-gray-700 cursor-pointer"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  {item}
                </button>
              ))}
              <div className="border-t border-gray-600 my-1"></div>
              <button
                className="px-4 py-2 hover:bg-gray-700 cursor-pointer"
                onClick={() => setIsDropdownOpen(false)}
              >
                See More
              </button>
            </div>
          )}
        </div>
      ))}
      <div className="relative">
        <Avatar
          className={`cursor-pointer hover:opacity-80 transition-opacity ${
            selected === "Avatar" ? "scale-110" : ""
          }`}
          onClick={() => {
            setSelected("Avatar");
            setIsDropdownOpen(true);
          }}
        >
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        {selected === "Avatar" && isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-52 bg-gray-800 text-white border-none shadow-lg rounded-md animate-fadeIn">
            {avatarItems.map((item, index) => (
              <button
                key={index}
                className={`px-4 py-2 hover:bg-gray-700 cursor-pointer ${item === "Log Out" ? "text-red-500" : ""}`}
                onClick={() => setIsDropdownOpen(false)}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
