"use client"
import React from "react";
import Image from "next/image";
import { Poppins } from "next/font/google";
import Button from "./components/ui/Button";
import { useRouter } from "next/navigation";    

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const Home = () => {
  const router = useRouter();
  return (
    <div className={`min-h-screen bg-white ${poppins.className}`}>
      {/* Header */}
      <header className="flex justify-between items-center px-6 lg:px-16 py-6">
        <Image
          src="/assets/logo-green.png"
          alt="Onehive"
          width={140}
          height={45}
        />
        <nav className="hidden md:flex items-center space-x-8 font-medium">
          <a href="#" className="text-gray-600">
            About Us
          </a>
          <a href="#" className="text-gray-600">
            Contact Us
          </a>
          <Button title="Sign In" type="orange" onClick={()=>router.push("/login")}/>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="grid lg:grid-cols-2 gap-8 px-6 lg:px-16 py-8 lg:py-10">
        {/* Left Column */}
        <div className="flex flex-col space-y-8">
          <div>
            <h1 className="text-4xl lg:text-5xl font-semibold text-gray-900 leading-[1 rem] mb-6">
              Our ideal partner complements our product line and brings{" "}
              <span className="text-green-500">fresh market</span> reach.
            </h1>
            <p className="text-gray-600 text-lg mb-8">
              Our ideal partner complements our product line and brings fresh
              market reach.
            </p>
          </div>

          {/* Download Section - Exact Match */}
          <div className="bg-[#E3E0EB] rounded-xl max-w-lg flex items-center justify-center pb-5">
            <div className="flex flex-col items-center gap-4">
              <div className="bg-white w-[70%] flex items-center justify-center px-10 pb-4 text-black rounded-br-2xl rounded-bl-2xl">
                Availabe for download :
              </div>
              <div className="flex items-center gap-8 p-4">
                <div className="flex flex-col justify-center bg-black py-3 px-6 rounded-xl">
                  <Image
                    src="/assets/home/apple-store.png"
                    alt="App Store"
                    width={140}
                    height={45}
                  />
                  <p className="text-xs pl-2 font-light text-white">For iOS & MacOS</p>
                </div>
                <div className="flex flex-col justify-center bg-black py-3 px-6 rounded-xl">
                  <Image
                    src="/assets/home/play-store.png"
                    alt="App Store"
                    width={140}
                    height={45}
                  />
                  <p className="text-xs pl-2 font-light text-white">For Android 4.0</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="relative flex items-center justify-center">
          <Image
            src="/assets/home/hero-right-image.png"
            alt="Mobile App"
            width={700}
            height={600}
            className="w-full max-w-2xl h-full"
            priority
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#434B5B] py-8 mt-16">
        <div className="flex justify-between items-center px-6 lg:px-16">
          <Image
            src="/assets/logo-green.png"
            alt="Onehive"
            width={140}
            height={45}
          />
          <p className="text-white text-sm">
            All rights reserved 2025 by Vibrant Brands
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
