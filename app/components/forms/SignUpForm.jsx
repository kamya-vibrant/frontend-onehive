"use client";
import React, { useState } from "react";
import Image from "next/image";
import Card from "../ui/Card";
import BackButton from "../ui/BackButton";
import InputField from "../ui/InputField";
import Button from "../ui/Button";
import RedirectLink from "../ui/RedirectLink";
import { useRouter } from "next/navigation";

const SignUpForm = () => {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [schoolAddress, setSchoolAddress] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [isValidCredential, setIsValidCredential] = useState(true);

  //Error state
  const [firstNameError, setFirstNameError] = useState({
    hasError: false,
    errorMessage: "",
  });
  const [lastNameError, setLastNameError] = useState({
    hasError: false,
    errorMessage: "",
  });
  const [schoolNameError, setSchoolNameError] = useState({
    hasError: false,
    errorMessage: "",
  });
  const [phoneNumberError, setPhoneNumberError] = useState({
    hasError: false,
    errorMessage: "",
  });
  const [schoolAddressError, setSchoolAddressError] = useState({
    hasError: false,
    errorMessage: "",
  });
  const [emailError, setEmailError] = useState({
    hasError: false,
    errorMessage: "",
  });
  const [websiteError, setWebsiteError] = useState({
    hasError: false,
    errorMessage: "",
  });

  const handleSignUp = () => {
    // Reset errors
    setFirstNameError({ hasError: false, errorMessage: "" });
    setLastNameError({ hasError: false, errorMessage: "" });
    setSchoolNameError({ hasError: false, errorMessage: "" });
    setPhoneNumberError({ hasError: false, errorMessage: "" });
    setSchoolAddressError({ hasError: false, errorMessage: "" });
    setEmailError({ hasError: false, errorMessage: "" });
    setWebsiteError({ hasError: false, errorMessage: "" });
    setIsValidCredential(true);

    // Validation
    if (firstName === "") {
      setFirstNameError({
        hasError: true,
        errorMessage: "First Name is required",
      });
      return;
    }
    if (lastName === "") {
      setLastNameError({
        hasError: true,
        errorMessage: "Last Name is required",
      });
      return;
    }
    if (schoolName === "") {
      setSchoolNameError({
        hasError: true,
        errorMessage: "School Name is required",
      });
      return;
    }
    if (phoneNumber === "") {
      setPhoneNumberError({
        hasError: true,
        errorMessage: "Phone Number is required",
      });
      return;
    }
    if (schoolAddress === "") {
      setSchoolAddressError({
        hasError: true,
        errorMessage: "School Address is required",
      });
      return;
    }
    if (email === "") {
      setEmailError({ hasError: true, errorMessage: "Email is required" });
      return;
    }
    if (!email.includes("@")) {
      setEmailError({
        hasError: true,
        errorMessage: "Email must contain @ sign",
      });
      return;
    }

    // Check if email has any validation errors
    const emailValidationError = validateEmail(email);
    if (emailValidationError) {
      setEmailError({ hasError: true, errorMessage: emailValidationError });
      return;
    }

    // Success - redirect or show success message
    window.alert("Sign up successful!");
    router.push("/login");
  };

  const handleCancel = () => {
    router.push("/");
  };

  const validateEmail = (emailValue) => {
    // 1. Check for white spaces
    if (emailValue.includes(" ")) {
      return "An email address must not accept white spaces.";
    }

    // 2. Check if email ends in dot or invalid character
    if (emailValue.length > 0 && !/[a-zA-Z0-9]$/.test(emailValue)) {
      return "An email address must not end in a dot or a character other than a letter or a number.";
    }

    // 3. Check for multiple @ signs
    const atCount = (emailValue.match(/@/g) || []).length;
    if (atCount > 1) {
      return "Only one @ sign is allowed.";
    }

    // 4. Check for special characters before or after @
    if (emailValue.includes("@")) {
      const parts = emailValue.split("@");
      if (parts.length === 2) {
        const beforeAt = parts[0];
        const afterAt = parts[1];

        // Check if there's a special character immediately before @
        if (beforeAt.length > 0 && !/[a-zA-Z0-9]$/.test(beforeAt)) {
          return "There cannot be a special character before or after the at sign.";
        }

        // Check if there's a special character immediately after @
        if (afterAt.length > 0 && !/^[a-zA-Z0-9]/.test(afterAt)) {
          return "There cannot be a special character before or after the at sign.";
        }
      }
    }

    return null; // No error
  };

  const handleEmailChange = (e) => {
    const emailValue = e.target.value;
    setEmail(emailValue);

    const validationError = validateEmail(emailValue);
    if (validationError) {
      setEmailError({ hasError: true, errorMessage: validationError });
    } else {
      setEmailError({ hasError: false, errorMessage: "" });
    }
  };
  return (
    <>
      <Card className="relative z-10 px-6 py-10 rounded-xl">
        <div className="max-w-4xl lg:min-w-4xl flex flex-col gap-4">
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
            <h2 className="text-xl font-semibold">Welcome to Onehive!</h2>
            <p className="text-[#717182]">Create your Onehive account</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 mt-2">
            <InputField
              label="First Name"
              placeholder="Enter your first name"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              error={firstNameError.errorMessage}
            />
            <InputField
              label="Last Name"
              placeholder="Enter your last name"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              error={lastNameError.errorMessage}
            />
            <InputField
              label="School Name"
              placeholder="Enter school name"
              type="text"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              error={schoolNameError.errorMessage}
            />
            <InputField
              label="Phone Number"
              placeholder="Enter phone number"
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              error={phoneNumberError.errorMessage}
            />
            <InputField
              label="School Address"
              placeholder="Enter school address"
              type="text"
              value={schoolAddress}
              onChange={(e) => setSchoolAddress(e.target.value)}
              error={schoolAddressError.errorMessage}
            />
            <InputField
              label="Email ID"
              placeholder="Enter your email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              error={emailError.errorMessage}
            />
            <InputField
              label="School Website"
              placeholder="Enter school website"
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              error={websiteError.errorMessage}
            />
          </div>
          <div className="flex justify-between mt-4">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Button
                title="Sign Up"
                type="blue"
                className="w-full sm:w-fit"
                onClick={handleSignUp}
              />
              <Button
                title="Cancel"
                type="orange"
                className="w-full sm:w-fit"
                onClick={handleCancel}
              />
            </div>
            <div className="flex">
              <div className="text-sm text-[#4D4D4D] font-medium flex items-center gap-1">
                Already have an account?{" "}
                <RedirectLink
                  href="/login"
                  label="Login"
                  type="primary"
                  className="font-medium"
                />
              </div>
            </div>
          </div>

          <div className="w-ful flex gap-1 text-[#4D4D4D]">
            <p>
              By proceeding, you agree to the{" "}
              <a href="#" className="text-[#065ED4]">
                Terms and Conditions
              </a>{" "}
              and{" "}
              <a href="#" className="text-[#065ED4]">
                Privacy Policy
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 mt-3 justify-center sm:justify-start">
            <RedirectLink href="#" label="Help" type="secondary" />
            <RedirectLink href="#" label="Privacy" type="secondary" />
            <RedirectLink href="#" label="Terms" type="secondary" />
          </div>
        </div>
      </Card>
    </>
  );
};

export default SignUpForm;
