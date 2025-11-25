"use client";
import Button from '@/app/components/ui/Button'
import Card from '@/app/components/ui/Card'
import HeadingTitle from '@/app/components/ui/HeadingTitle'
import InputField from '@/app/components/ui/InputField'
import React, { useState } from 'react'

const FinanceTab = () => {
  const [formData, setFormData] = useState({
    bankName: '',
    bsb: '',
    accountHolderName: '',
    accountNumber: ''
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    console.log('Saving:', formData);
  };

  const handleClose = () => {
    setFormData({
      bankName: '',
      bsb: '',
      accountHolderName: '',
      accountNumber: ''
    });
  };

  return (
    <Card className='px-8 py-6'>
        <HeadingTitle
            title="School Finance Details"
            type="blue"
            textSize="text-xl"
            icon="solar:wallet-bold"
            iconSize={24}
            className="text-blue-600"
        />

        <div className='mt-5 grid grid-cols-2 gap-x-8 gap-y-4'>
            <InputField
                label="Bank Name"
                placeholder="Enter bank name"
                labelClass='text-[#717182]'
                value={formData.bankName}
                onChange={(e) => handleChange('bankName', e.target.value)}
            />
            <InputField
                label="BSB"
                placeholder="Enter BSB"
                labelClass='text-[#717182]'
                value={formData.bsb}
                onChange={(e) => handleChange('bsb', e.target.value)}
            />
             <InputField
                label="Account Holder Name"
                placeholder="Enter account holder name"
                labelClass='text-[#717182]'
                value={formData.accountHolderName}
                onChange={(e) => handleChange('accountHolderName', e.target.value)}
            />
            <InputField
                label="Account Number"
                placeholder="Enter account number"
                labelClass='text-[#717182]'
                value={formData.accountNumber}
                onChange={(e) => handleChange('accountNumber', e.target.value)}
            />
        </div>
        <div className='mt-5 flex items-center gap-4'>
            <Button title="Save" type="blue" onClick={handleSave} />
             <Button title="Close" type="orange" onClick={handleClose} />
        </div>
    </Card>
  )
}

export default FinanceTab