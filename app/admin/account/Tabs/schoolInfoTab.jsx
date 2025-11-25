"use client";
import Button from '@/app/components/ui/Button'
import Card from '@/app/components/ui/Card'
import HeadingTitle from '@/app/components/ui/HeadingTitle'
import InputField from '@/app/components/ui/InputField'
import React, { useState } from 'react'

const SchoolInfoTab = () => {
  const [formData, setFormData] = useState({
    schoolName: '',
    schoolAddress: '',
    pinCode: '',
    officialEmail: '',
    phone: '',
    numberOfStudents: ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    console.log('Saving:', formData);
  };

  const handleClose = () => {
    setFormData({
      schoolName: '',
      schoolAddress: '',
      pinCode: '',
      officialEmail: '',
      phone: '',
      numberOfStudents: ''
    });
  };

  return (
    <>
    <Card className='px-8 py-6'>
        <HeadingTitle
            title="School Information"
            type="orange"
            textSize="text-xl"
            icon="lets-icons:book-check"
            iconSize={24}
            className="text-orange-500"
        />

        <div className='mt-5 grid grid-cols-2 gap-x-8 gap-y-4'>
            <InputField
                label="School Name"
                placeholder="Enter school name"
                labelClass='text-[#717182]'
                value={formData.schoolName}
                onChange={(e) => handleChange('schoolName', e.target.value)}
            />
            <InputField
                label="School Address"
                placeholder="Enter school address"
                labelClass='text-[#717182]'
                value={formData.schoolAddress}
                onChange={(e) => handleChange('schoolAddress', e.target.value)}
            />
             <InputField
                label="Pin Code"
                placeholder="Enter pin code"
                labelClass='text-[#717182]'
                value={formData.pinCode}
                onChange={(e) => handleChange('pinCode', e.target.value)}
            />
            <InputField
                label="School Official Email ID"
                placeholder="Enter official email"
                labelClass='text-[#717182]'
                value={formData.officialEmail}
                onChange={(e) => handleChange('officialEmail', e.target.value)}
            />
            <InputField
                label="Phone"
                placeholder="Enter phone number"
                labelClass='text-[#717182]'
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
            />
            <InputField
                label="No. of Students"
                placeholder="Enter number of students"
                labelClass='text-[#717182]'
                value={formData.numberOfStudents}
                onChange={(e) => handleChange('numberOfStudents', e.target.value)}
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

export default SchoolInfoTab
