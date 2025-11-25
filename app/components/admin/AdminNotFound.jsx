"use client";
import React from "react";
import Link from "next/link";
import Button from "../ui/Button";
import Icon from "../ui/Icon";

export default function AdminNotFound() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] p-6">
      <div className="max-w-md w-full text-center space-y-8">
        {/* 404 Content */}
        <div className="space-y-6">
          <div className="w-24 h-24 mx-auto bg-gray-50 rounded-full flex items-center justify-center">
            <Icon name="material-symbols:error-outline" size={48} className="text-gray-400" />
          </div>
          
          <div className="space-y-3">
            <h1 className="text-6xl font-bold text-[#2E7D32]">404</h1>
            <h2 className="text-2xl font-semibold text-[#434B5B]">Page not found</h2>
            <p className="text-[#717182] leading-relaxed">
              Sorry, we couldn't find the page you're looking for.
            </p>
          </div>
        </div>
        
        {/* Actions */}
        <div className="space-y-4 pt-4">
          <Link href="/admin/dashboard">
            <Button 
              title="Go to Dashboard" 
              type="green" 
              icon="material-symbols:dashboard-rounded"
              className="w-full"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}