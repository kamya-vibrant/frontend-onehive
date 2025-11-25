"use client";
import Button from "@/app/components/ui/Button";
import Card from "@/app/components/ui/Card";
import HeadingTitle from "@/app/components/ui/HeadingTitle";
import InputField from "@/app/components/ui/InputField";
import PasswordValidator from "@/app/components/ui/PasswordValidator";
import SelectField from "@/app/components/ui/SelectField";
import Image from "next/image";
import React, { useState } from "react";
import { showToast } from "@/app/components/ui/ToastContainer";
import UploadDialog from "@/app/components/ui/UploadDialog";
import { useRouter } from "next/navigation";
import { usePageTitle } from "@/app/hooks/usePageTitle";

const AddTeamMemberPage = () => {
  usePageTitle("Add New Member", {
    showBackButton: true,
    backButtonLink: "/admin/management"
  });

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    role: "",
    email: "",
    phone: "",
    address: "",
    gender: "",
    password: "",
    profileImage: null
  });
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

  const router = useRouter();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    showToast({
      title: "Success!",
      message: `Team member ${formData.firstName} ${formData.lastName} has been added successfully.`,
      type: "success",
    });
    handleCancel();
    router.push("/admin/management");
  };

  const handleCancel = () => {
    setFormData({
      firstName: "",
      lastName: "",
      role: "",
      email: "",
      phone: "",
      address: "",
      gender: "",
      password: ""
    });
  };

  return (
    <div className="flex flex-col gap-y-3">
      <Card className="sm:w-full md:w-1/3 lg:w-1/4 flex flex-col gap-6 items-center justify-center py-8">
        <Image
          src="/assets/placeholder-image.jpeg"
          alt="Profile Image"
          width={150}
          height={150}
          className="rounded-full"
        />
        <Button 
          title="Upload Photo" 
          type="blue" 
          icon="fontisto:camera" 
          onClick={() => setUploadDialogOpen(true)}
        />
      </Card>

      <Card className="px-8 py-6">
        <HeadingTitle
          title="New Team Member Information"
          type="green"
          textSize="text-xl"
          icon="gravity-ui:person"
          iconSize={24}
          className="text-green-800"
        />
        <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4">
          <InputField 
            label="First Name" 
            placeholder="Enter first name" 
            type="text" 
            value={formData.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
          />
          <InputField 
            label="Last Name" 
            placeholder="Enter last name" 
            type="text" 
            value={formData.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
          />
          <SelectField
            label="Select Role"
            placeholder="Choose a role"
            value={formData.role}
            onChange={(option) => handleInputChange('role', option.value)}
            options={[
              { id: 1, value: "admin", label: "Administrator" },
              { id: 2, value: "manager", label: "Manager" },
              { id: 3, value: "teacher", label: "Teacher" },
              { id: 4, value: "staff", label: "Staff Member" }
            ]}
          />
          <InputField 
            label="Email" 
            placeholder="Enter email" 
            type="email" 
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
          />
          <div className="col-span-2 grid grid-cols-4 gap-x-8">
            <InputField 
              label="Phone Number" 
              placeholder="Enter phone" 
              type="tel" 
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
            />
            <InputField 
              label="Address" 
              placeholder="Enter address" 
              type="text" 
              className="col-span-3" 
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
            />
          </div>
          <SelectField
            label="Gender"
            placeholder="Choose gender"
            value={formData.gender}
            onChange={(option) => handleInputChange('gender', option.value)}
            options={[
              { id: 1, value: "male", label: "Male" },
              { id: 2, value: "female", label: "Female" },
              { id: 3, value: "other", label: "Other" }
            ]}
          />
          <InputField 
            label="Password" 
            placeholder="Enter password" 
            type="password" 
            value={formData.password}
            onChange={(e) => handleInputChange('password', e.target.value)}
          />
          <div className="flex items-center gap-4 mt-4">
            <Button title="Add Member" type="blue" onClick={handleSubmit} />
            <Button title="Cancel" type="orange" onClick={handleCancel} />
          </div>
            <PasswordValidator password={formData.password} />
        </div>
      </Card>

      <UploadDialog
        isOpen={uploadDialogOpen}
        onClose={() => setUploadDialogOpen(false)}
        onConfirm={(files) => {
          if (files.length > 0) {
            handleInputChange('profileImage', files[0]);
            showToast({
              title: "Success!",
              message: "Profile picture uploaded successfully.",
              type: "success",
            });
          }
        }}
        title="Upload Profile Picture"
        multiple={false}
        fileType="image"
        maxSize="5MB"
      />
    </div>
  );
};

export default AddTeamMemberPage;
