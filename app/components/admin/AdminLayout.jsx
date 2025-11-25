"use client";
import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import "@/app/globals.css"

const AdminLayout = ({ children }) => {
  return (
    <div className="flex h-screen bg-[#F5F7FA] overflow-x-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-x-hidden">
        <Header />

        <main className="flex-1 overflow-x-hidden p-6">
          <div className="w-full max-w-full overflow-x-hidden">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
