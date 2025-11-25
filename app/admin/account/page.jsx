"use client";
import React, { useState } from "react";
import { usePageTitle } from "@/app/hooks/usePageTitle";
import Card from "@/app/components/ui/Card";
import Image from "next/image";
import Button from "@/app/components/ui/Button";
import HeadingTitle from "@/app/components/ui/HeadingTitle";
import KeyValue from "@/app/components/ui/KeyValue";
import TabList from "@/app/components/ui/TabList";

//tabs
import PersonalInfoTab from "./Tabs/personalInfoTab";
import SchoolInfoTab from "./Tabs/schoolInfoTab";
import FinanceTab from "./Tabs/financeTab";
import ChangePasswordTab from "./Tabs/changePasswordTab";
import { showToast } from "@/app/components/ui/ToastContainer";
import UploadDialog from "@/app/components/ui/UploadDialog"; 

function page() {
  usePageTitle("My Account");

  const [activeTab, setActiveTab] = useState("Personal Information");
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

  const tabList = [
    "Personal Information",
    "School Information",
    "School Finance Details",
    "Change Password",
  ];

  return (
    <>
      <div className="grid grid-cols-3 gap-y-3 gap-x-2">
        <Card className="flex flex-col gap-3 items-center justify-center py-8">
          <Image
            src="/assets/profile-image.png"
            alt="Profile Image"
            width={150}
            height={150}
            className="rounded-full"
          />
          <div className="flex flex-col items-center justify-center">
            <h2 className="text-lg font-medium text-[#212B37]">Tim Watson</h2>
            <p className="text-xs text-[#2E7D32] font-medium">Super Admin</p>
          </div>
          <Button 
            title="Upload Photo" 
            type="blue" 
            icon="fontisto:camera" 
            onClick={() => setUploadDialogOpen(true)}
          />
        </Card>
        <Card className="col-span-2 p-8">
          <HeadingTitle
            title="School Information"
            type="orange"
            textSize="text-xl"
            icon="lets-icons:book-check"
            iconSize={24}
            className="text-orange-500"
          />
          <div className="grid grid-cols-2 gap-y-4 mt-5">
            <KeyValue
              label="School Name"
              value="Brisbane South State Secondary College (A792) "
              valueClass="text-md"
              className="col-span-2"
            />
            <KeyValue
              label="School Address"
              value="179 Annerley Road Dutton Park"
              valueClass="text-md"
              className="col-span-2"
            />
            <div className="col-span-2 flex items-center justify-between mr-10">
              <KeyValue label="Pin Code" value="4102" valueClass="text-md" />
              <KeyValue
                label="Phone"
                value="07 3013 5777"
                valueClass="text-md"
              />
            </div>
            <div className="col-span-2 flex items-center justify-between mr-13">
              <KeyValue
                label="School Official Email ID:"
                value="admin@brisbanesouthssc.eq.edu.au"
                valueClass="text-md"
              />
              <KeyValue
                label="No. of Students"
                value="9,750"
                valueClass="text-md"
              />
            </div>
          </div>
        </Card>

        <Card className="flex flex-col gap-3 p-8">
          <HeadingTitle
            title="Personal Infromation"
            type="green"
            textSize="text-xl"
            icon="gravity-ui:person"
            iconSize={24}
            className="text-green-800"
          />
          <div className="grid grid-cols-2 gap-y-4 mt-5">
            <KeyValue
              label="First Name"
              value="Tim"
              valueClass="text-[1.1rem]"
            />
            <KeyValue
              label="Last Name"
              value="Watson"
              valueClass="text-[1.1rem]"
            />
            <KeyValue
              label="Email"
              value="tim@onehive.com.au"
              valueClass="text-[1.1rem]"
              className="col-span-2"
            />
            <KeyValue
              label="Phone"
              value="03 0000 0000"
              valueClass="text-[1.1rem]"
            />
            <KeyValue
              label="Role Type"
              value="Super Admin"
              valueClass="text-[1.1rem]"
            />
          </div>
        </Card>

        <Card className="col-span-2 p-8">
          <HeadingTitle
            title="Bank Details"
            type="blue"
            textSize="text-xl"
            icon="solar:wallet-bold"
            iconSize={26}
            className="text-[#0288D1]"
          />
          <div className="grid grid-cols-2 gap-y-4 mt-5">
            <KeyValue
              label="Bank Name"
              value="Bank of Queensland"
              valueClass="text-md"
              className="col-span-2"
            />
            <KeyValue
              label="Account Holder Name:"
              value="The Bank of Queensland (BOQ)"
              valueClass="text-md"
              className="col-span-2"
            />
            <div className="col-span-2 flex items-center justify-between mr-20">
              <KeyValue
                label="Account Number"
                value="998xxxxxx"
                valueClass="text-md"
              />
              <KeyValue label="BSB" value="124-899" valueClass="text-md" />
            </div>
          </div>
        </Card>
      </div>
      <div className="mt-3">
        <TabList
          tabs={tabList}
          activeTab={activeTab}
          onChange={(t) => setActiveTab(t)}
        />
        <div className="mt-3">
        {activeTab === "Personal Information" && <PersonalInfoTab/>}
        {activeTab === "School Information" && <SchoolInfoTab/>}
        {activeTab === "School Finance Details" && <FinanceTab/>} 
        {activeTab === "Change Password" && <ChangePasswordTab/>}
      </div>
      </div>

      <UploadDialog
        isOpen={uploadDialogOpen}
        onClose={() => setUploadDialogOpen(false)}
        onConfirm={(files) => {
          if (files.length > 0) {
            showToast({
              title: "Success!",
              message: "Profile picture updated successfully.",
              type: "success",
            });
          }
        }}
        title="Upload Profile Picture"
        multiple={false}
        fileType="image"
        maxSize="5MB"
      />
    </>
  );
}

export default page;
