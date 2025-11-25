"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "../ui/Icon";
import HeadingTitle from "../ui/HeadingTitle";
import SearchField from "../ui/SearchField";
import { useSelector } from 'react-redux';
import { profileMenuItems } from '../../data/profileMenuData';
import BackButton from '../ui/BackButton';
import { useRouter } from 'next/navigation';

const Header = () => {
  const { title, showBackButton, backButtonLink } = useSelector((state) => state.header);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  return (
    <header className=" px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-6">
        {showBackButton && (
          <BackButton onClick={() => router.push(backButtonLink)} />
        )}
        {title && <HeadingTitle title={title} type="green" />}
        <SearchField />
      </div>

      <div className="flex items-center gap-4">
        <div className="relative" ref={dropdownRef}>
          <div 
            className="flex items-center gap-2 px-3 py-2 cursor-pointer"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <div className="bg-[#2E7D32] p-2 rounded-full flex items-center justify-center">
              <Icon name="bxs:user" size={24} className="text-white" />
            </div>
            <div className="flex gap-1">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-[#273B4A]">Tim Watson</span>
                <span className="text-sm text-gray-500">Super Admin</span>
              </div>
              <Icon
                name="material-symbols:keyboard-arrow-down"
                size={20}
                className={`text-gray-800 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
              />
            </div>
          </div>
          
          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
              {profileMenuItems.map((item) => (
                <div key={item.id}>
                  {item.type === 'header' ? (
                    <div className="px-4 py-3 border-b border-gray-100">
                      <span className="text-orange-500 font-medium">{item.label}</span>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-green-600 hover:text-white transition-colors group"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      {item.icon && (
                        <div className="w-7 h-7 rounded-full border-2 border-green-600 group-hover:border-white flex items-center justify-center transition-colors">
                          <Icon 
                            name={item.icon} 
                            size={16} 
                            className="text-green-600 group-hover:text-white transition-colors" 
                          />
                        </div>
                      )}
                      <span className="text-[#1EBC60] group-hover:text-white text-sm font-medium transition-colors">{item.label}</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
