"use client";
import React, { useState } from "react";
import Image from "next/image";
import Card from "../ui/Card";
import BackButton from "../ui/BackButton";
import InputField from "../ui/InputField";
import Button from "../ui/Button";
import RedirectLink from "../ui/RedirectLink";
import { useRouter } from "next/navigation";    

const ForgetPassword = () => {
    const router = useRouter();
    const [email ,setEmail] = useState('')

    //Error state
    const [emailError, setEmailError] = useState({hasError:false, errorMessage : ""})

    const handleForgetPassword = () => {
        // Reset errors
        setEmailError({hasError:false, errorMessage : ""})
        
        if(email.trim() === ""){
            setEmailError({
                hasError:true,
                errorMessage : "Email is required"
            })
            return
        }
        
        setEmail("");
        window.alert("Password reset link sent to your email")
    }
  return (
    <>
      <Card className="relative z-10 px-6 py-10 rounded-xl">
        <div className="max-w-md flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <Image
              src="/assets/logo-green.png"
              alt="OneHive"
              width={200}
              height={65}
            />
            <BackButton onClick={()=>router.push("/login")} />
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl font-semibold">Forgot Password?</h2>
            <p className="text-[#717182]">Enter your email to reset password</p>
          </div>
          <div className="flex flex-col mt-2">
            <InputField
              label="Email"
              placeholder="Enter your email"
              type="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              error={emailError.errorMessage}
            /> 
          </div>
          <div className="mt-6">
            <Button title="Send Reset Link" type="blue" className="w-full" onClick={handleForgetPassword}/>
          </div>

          <div className="w-ful flex gap-1 text-[#4D4D4D]">
            <p>By proceeding, you agree to the <span className="text-[#065ED4]">Terms and Conditions</span> and <span className="text-[#065ED4]">Privacy Policy</span></p>
          </div>
          <div className="flex items-center gap-5 mt-3">
            <RedirectLink
              href="#"
              label="Help"
              type="secondary"
            />
            <RedirectLink
              href="#"
              label="Privacy"
              type="secondary"
            />
            <RedirectLink
              href="#"
              label="Terms"
              type="secondary"
            />
          </div>
        </div>
      </Card>
    </>
  );
};

export default ForgetPassword;
