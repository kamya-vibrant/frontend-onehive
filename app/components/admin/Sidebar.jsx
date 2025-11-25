"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Icon from "../ui/Icon";
import { navigationItems } from "../../data/navigationData";

const Sidebar = () => {
  const pathname = usePathname();
  console.log('Current pathname:', pathname);

  return (
    <div className="w-54 bg-[#FBFCFA] h-screen flex flex-col pt-4">
      <div className="p-4 flex items-center justify-center">
        <Image
          src="/assets/logo-green.png"
          alt="Onehive"
          width={120}
          height={40}
        />
      </div>
      
      <nav className="flex-1 px-3 mt-6">
        <ul className="space-y-1">
          {navigationItems.filter(item => item.label !== 'Logout').map((item) => {
            const isActive = pathname.includes(item.href);
            console.log(`Item: ${item.label}, href: ${item.href}, isActive: ${isActive}`);
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "!bg-green-100 !text-green-700"
                      : "text-gray-600 hover:bg-green-50 hover:text-gray-900"
                  }`}
                  style={isActive ? { backgroundColor: '#dcfce7', color: '#15803d' } : {}}
                >
                  <Icon name={item.icon} size={18} className={isActive ? "text-green-600" : "text-gray-500"} />
                  <span className={`font-medium ${isActive ? "text-green-700" : "text-[#434B5B]"}`}>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {/* Logout at bottom */}
      <div className="px-3 pb-4">
        {navigationItems.filter(item => item.label === 'Logout').map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition-colors bg-red-50 text-red-600 hover:bg-red-100"
          >
            <Icon name={item.icon} size={18} className="text-red-500" />
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;