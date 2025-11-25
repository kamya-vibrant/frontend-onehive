"use client";
import React, { useState } from "react";
import Image from "next/image";
import Card from "../ui/Card";
import BackButton from "../ui/BackButton";
import InputField from "../ui/InputField";
import Button from "../ui/Button";
import RedirectLink from "../ui/RedirectLink";
import { useRouter } from "next/navigation";
import CheckBox from "../ui/CheckBox";
import PasswordValidator from "../ui/PasswordValidator";

const ResetPasswordForm = () => {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isValidCredential, setIsValidCredentail] = useState(true);
  const [isTermsCheck, setTermsCheck] = useState(false);

  //Error state
  const [passwordError, setPasswordError] = useState({
    hasError: false,
    errorMessage: "",
  });
  const [confirmPasswordError, setConfirmPasswordError] = useState({
    hasError: false,
    errorMessage: "",
  });

  const validatePassword = (pwd) => {
    return {
      hasLowerUpper: /(?=.*[a-z])(?=.*[A-Z])/.test(pwd),
      hasNumberSymbol: /(?=.*[\d\W])/.test(pwd),
      hasMinLength: pwd.length >= 8
    };
  };

  const handleResetPassword = () => {
    if (!isPasswordValid) return;
    
    // Reset errors
    setPasswordError({ hasError: false, errorMessage: "" });
    setConfirmPasswordError({ hasError: false, errorMessage: "" });
    setIsValidCredentail(true);

    if (password === "") {
      setPasswordError({
        hasError: true,
        errorMessage: "Password is required",
      });
      return;
    }
    if (confirmPassword === "") {
      setConfirmPasswordError({
        hasError: true,
        errorMessage: "Confirm Password is required",
      });
      return;
    }
    if (password !== confirmPassword) {
      setConfirmPasswordError({
        hasError: true,
        errorMessage: "Passwords do not match",
      });
      return;
    }

    window.alert("Password reset successfully");
  };

  const passwordValidation = validatePassword(password);
  const isPasswordValid = passwordValidation.hasLowerUpper && passwordValidation.hasNumberSymbol && passwordValidation.hasMinLength;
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
            <BackButton onClick={() => router.push("/")} />
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl font-semibold">Reset Password</h2>
            <p className="text-[#717182]">Create a new password for your account</p>
          </div>
          <div className="flex flex-col mt-2">
            <InputField
              label="Password"
              placeholder="Enter your password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={passwordError.errorMessage}
            />
            <PasswordValidator password={password} />
            <InputField
              label="Confirm Password"
              placeholder="Confirm your password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={confirmPasswordError.errorMessage}
            />
          </div>
          <CheckBox
            text="I agree to the Terms of use and Privacy Policy"
            state="primary"
            checked={isTermsCheck}
            onChange={(value) => setTermsCheck(value)}
            className="text-lg"
          />
          <div className="mt-6">
            <Button
              title="Reset Password"
              type="blue"
              className="w-full"
              onClick={handleResetPassword}
              disabled={!isPasswordValid}
            />
          </div>
          <div className="w-ful flex gap-1 text-[#4D4D4D]">
            <p>
              By proceeding, you agree to the{" "}
              <span className="text-[#065ED4]">Terms and Conditions</span> and{" "}
              <span className="text-[#065ED4]">Privacy Policy</span>
            </p>
          </div>
          <div className="flex items-center gap-5 mt-3">
            <RedirectLink href="#" label="Help" type="secondary" />
            <RedirectLink href="#" label="Privacy" type="secondary" />
            <RedirectLink href="#" label="Terms" type="secondary" />
          </div>
        </div>
      </Card>
    </>
  );
};

export default ResetPasswordForm;
