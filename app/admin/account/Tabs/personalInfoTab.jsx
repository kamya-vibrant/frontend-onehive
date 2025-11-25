"use client";
import Button from '@/app/components/ui/Button'
import Card from '@/app/components/ui/Card'
import HeadingTitle from '@/app/components/ui/HeadingTitle'
import InputField from '@/app/components/ui/InputField'
import React, { useState } from 'react'

const personalInfoTab = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    roleType: ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    console.log('Saving:', formData);
  };

  const handleClose = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      roleType: ''
    });
  };

  return (
    <>
    <Card className='px-8 py-6'>
        <HeadingTitle
            title="Personal Information"
            type="green"
            textSize="text-xl"
            icon="gravity-ui:person"
            iconSize={24}
            className="text-green-800"
        />

        <div className='mt-5 grid grid-cols-2 gap-x-8 gap-y-4'>
            <InputField
                label="First Name"
                placeholder="Enter first name"
                labelClass='text-[#717182]'
                value={formData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
            />
            <InputField
                label="Last Name"
                placeholder="Enter last name"
                labelClass='text-[#717182]'
                value={formData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
            />
             <InputField
                label="Email"
                placeholder="Enter email"
                labelClass='text-[#717182]'
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
            />
            <InputField
                label="Phone Number"
                placeholder="Enter phone number"
                labelClass='text-[#717182]'
                value={formData.phoneNumber}
                onChange={(e) => handleChange('phoneNumber', e.target.value)}
            />
            <InputField
                label="Role Type"
                placeholder="Enter role type"
                labelClass='text-[#717182]'
                value={formData.roleType}
                onChange={(e) => handleChange('roleType', e.target.value)}
            />
        </div>
        <div className='mt-5 flex items-center gap-4'>
            <Button title="Save" type="blue" onClick={handleSave} />
             <Button title="Close" type="orange" onClick={handleClose} />
        </div>
    </Card>
    </>
  )
}

export default personalInfoTab
