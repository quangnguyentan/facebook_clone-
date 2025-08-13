import React from "react";
import facebook_logo from "@/assets/facebook-logo.png";
import Image from "next/image";
import { Input } from "../ui/input";
import { ArrowLeftIcon, SearchIcon } from "./Icon";
import Link from "next/link";
import { ACTION_MENU_ITEMS, NAV_ITEMS } from "@/libs/constants";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
const Header = () => {
  return (
    <header className="bg-[#252728] h-14 flex items-center justify-between px-4">
      <div className="flex items-center justify-center group gap-2">
        <div
          className="w-10 h-10 flex items-center justify-center 
        group-focus-within:hover:w-10 group-focus-within:hover-h-10 group-focus-within:hover:bg-primary group-focus-within:hover:rounded-full"
        >
          <Image
            width={40}
            height={40}
            src={facebook_logo}
            alt="facebook_logo"
            className="cursor-pointer transition-opacity duration-200 group-focus-within:w-0 "
          />
          <ArrowLeftIcon
            className="group-focus-within:w-5 group-focus-within:h-5 transition-opacity w-10 h-10 opacity-0 group-focus-within:opacity-100
           duration-200 stroke-icon-muted"
          />
        </div>
        <div className="flex items-center justify-center gap-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 transition-opacity duration-200 group-focus-within:opacity-0" />
            <Input
              placeholder="Tìm kiếm trên Facebook"
              className="pl-10 group-focus-within:pl-4 w-64 bg-[#333334] text-white border-0 focus:ring-0! rounded-3xl duration-200 focus:w-64 placeholder:text-base"
            />
          </div>
        </div>
      </div>
      <div className="flex-1 h-full flex items-center justify-center">
        <ul className="flex w-full h-full items-center justify-center ">
          {NAV_ITEMS?.map((item) => (
            <li
              className="h-full flex items-center justify-center rounded-lg transition-colors duration-200 hover:bg-primary"
              key={item.id}
            >
              <Link
                href={item?.path}
                className="flex items-center justify-center h-full w-full px-16"
              >
                <item.icon className="w-6 h-6 stroke-icon-muted" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <ul className="flex items-center justify-center space-x-3">
          {ACTION_MENU_ITEMS?.map((item) => (
            <li
              key={item?.id}
              className="rounded-full w-10 h-10 bg-primary flex items-center justify-center"
            >
              <item.icon className="w-5 h-5 text-white" fill="white" />
            </li>
          ))}
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </ul>
      </div>
    </header>
  );
};

export default Header;
