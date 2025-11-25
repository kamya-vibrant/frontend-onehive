"use client";
import React, { useState } from "react";
import Card from "../../../components/ui/Card";
import InputField from "../../../components/ui/InputField";
import Button from "../../../components/ui/Button";
import HeadingTitle from "../../../components/ui/HeadingTitle";


const ChangePasswordTab = () => {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });


  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validatePassword = (pwd) => {
    return {
      hasLowerUpper: /(?=.*[a-z])(?=.*[A-Z])/.test(pwd),
      hasNumberSymbol: /(?=.*[\d\W])/.test(pwd),
      hasMinLength: pwd.length >= 8,
    };
  };

  const handleSave = () => {
    if (formData.newPassword !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    console.log('Changing password:', formData);
  };

  const handleClose = () => {
    setFormData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  const passwordValidation = validatePassword(formData.newPassword);
  
  return (
    <Card className='px-8 py-6 max-w-lg'>
        <HeadingTitle
            title="Change Password"
            type="green"
            textSize="text-xl"
        />
        <p className="text-sm text-[#4D4D4D]">Update password for enhanced account security</p>

        <div className='mt-5 grid grid-cols-1 gap-y-4'>
            <InputField
                label="Current Password"
                placeholder="Enter current password"
                type="password"
                labelClass='text-[#717182]'
                value={formData.currentPassword}
                onChange={(e) => handleChange('currentPassword', e.target.value)}
            />
            <InputField
                label="New Password"
                placeholder="Enter new password"
                type="password"
                labelClass='text-[#717182]'
                value={formData.newPassword}
                onChange={(e) => handleChange('newPassword', e.target.value)}
            />
            <InputField
                label="Confirm New Password"
                placeholder="Confirm new password"
                type="password"
                labelClass='text-[#717182]'
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
            />
        </div>
        
        <div className="my-4 text-sm space-y-1">
            <div className={`flex items-center gap-2 ${passwordValidation.hasLowerUpper ? "text-green-600" : "text-gray-500"}`}>
              <span>•</span>
              <span>Include both lower and upper case characters</span>
            </div>
            <div className={`flex items-center gap-2 ${passwordValidation.hasNumberSymbol ? "text-green-600" : "text-gray-500"}`}>
              <span>•</span>
              <span>Include at least one number or symbol</span>
            </div>
            <div className={`flex items-center gap-2 ${passwordValidation.hasMinLength ? "text-green-600" : "text-gray-500"}`}>
              <span>•</span>
              <span>Be at least 8 characters long</span>
            </div>
        </div>
        
        <div className='mt-5 flex items-center gap-4'>
            <Button title="Save" type="blue" onClick={handleSave} />
            <Button title="Close" type="orange" onClick={handleClose} />
        </div>
    </Card>
  );
};

export default ChangePasswordTab;
