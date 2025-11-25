"use client";
import React, { useState } from "react";
import InputField from "../components/ui/InputField";
import BackButton from "../components/ui/BackButton";
import Button from "../components/ui/Button";
import CheckBox from "../components/ui/CheckBox";
import Card from "../components/ui/Card";
import HeadingTitle from "../components/ui/HeadingTitle";
import KeyValue from "../components/ui/KeyValue";
import TabList from "../components/ui/TabList";
import RedirectLink from "../components/ui/RedirectLink";
import Icon from "../components/ui/Icon";
import EditButton from "../components/ui/EditButton";
import DeleteButton from "../components/ui/DeleteButton";
import ViewButton from "../components/ui/ViewButton";

import { MdDashboard } from "react-icons/md";
import ReactIcon from "../components/ui/ReactIcon";
import PermissionButton from "../components/ui/PermissionButton";
import TeamTable from "../components/ui/TeamTable";
import { showToast } from "../components/ui/ToastContainer";
import SelectField from "../components/ui/SelectField";
import UploadDialog from "../components/ui/UploadDialog";
import Switch from "../components/ui/Switch";
import Table from "../components/ui/Table";
import Chip from "../components/ui/Chip";
import ConfirmationModal from "../components/ui/ConfirmationModal";
import DialogModal from "../components/ui/DialogModal";

const page = () => {
  const [emailCheck, setEmailCheck] = useState(false);
  const [activeTab, setActiveTab] = useState("Personal Information");
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [dialogModalOpen, setDialogModalOpen] = useState(false);

  const columns = [
  { label: "Member", accessor: "user" },
  { label: "Email", accessor: "email" },
  { label: "Phone", accessor: "phone" },
  { label: "Role", accessor: "role" },
  { label: "Status", accessor: "status" },
];
const teamData = [
  {
    name: "Tim Watson",
    position: "School Admin",
    image: "/assets/profile-image.png",
    email: "tim@brisbanesouthssc.eq.edu.au",
    phone: "07 3456 1237",
    role: "Super admin",
    status: "Active",
  },
  {
    name: "Deepak Choudhary",
    position: "School Store Manager",
    email: "deepak@brisbanesouthssc.eq.edu.au",
    phone: "07 3456 1237",
    role: "Super admin",
    status: "Disable",
  },
];


  const tabList = [
    "Personal Information",
    "School Information",
    "School Finance Details",
    "Change Password",
  ];
  return (
    <div className="min-[100vh] h-auto max-w-6xl flex flex-col gap-10 p-12">
      <BackButton/>
      <InputField
        type="password"
        label="Password"
        placeholder="test email"
        icon="/assets/icons/left-arrow.svg"
        iconPosition="end"
        error="password required"
      />
      <Button />
      <Button title="Login" type="blue" />
      <Button title="Login" type="orange" />
      <Button title="Login" type="green" />
      <Button
        title="Button"
        type="dark"
        icon={"/assets/icons/left-arrow.svg"}
      />
      <Button
        title="Button"
        type="dark"
        icon={"/assets/icons/left-arrow.svg"}
        iconPosition="right"
      />
      <Button />

      <EditButton />
      <DeleteButton />
      <ViewButton />
      <PermissionButton/>

      <CheckBox
        text="An email address must not accept white spaces."
        checked={emailCheck}
        onChange={(value) => setEmailCheck(value)}
      />
      <CheckBox
        text="An email address must not accept white spaces."
        state="success"
        checked={emailCheck}
        onChange={(value) => setEmailCheck(value)}
      />
      <CheckBox
        text="An email address must not accept white spaces."
        state="error"
        checked={emailCheck}
        onChange={(value) => setEmailCheck(value)}
      />

      <Card className="py-12">
        <h1>Hello</h1>
      </Card>

      <HeadingTitle
        title="School Information"
        type="orange"
        icon="/assets/icons/left-arrow.svg"
      />
      <HeadingTitle
        title="School Information"
        type="green"
        icon="/assets/icons/left-arrow.svg"
      />
      <HeadingTitle
        title="School Information"
        type="blue"
        icon="/assets/icons/left-arrow.svg"
      />
      <HeadingTitle title="School Information" className="text-pink-500" />
      <KeyValue label="First Name:" value="Tim" />
      <TabList
        tabs={tabList}
        activeTab={activeTab}
        onChange={(t) => setActiveTab(t)}
      />
      <div>
        {activeTab === "Personal Information" && (
          <Card>
            <h2>Personal Info</h2>
          </Card>
        )}
        {activeTab === "School Information" && "School Info"}
        {activeTab === "School Finance Details" && "Finance Info"}
        {activeTab === "Change Password" && "Change Password"}
      </div>
      <RedirectLink
        href="/dashboard"
        label="Go to Dashboard"
        icon="/assets/icons/left-arrow.svg"
        iconPosition="end"
        type="secondary"
      />
      <RedirectLink
        href="/dashboard"
        label="Go to Dashboard"
        icon="/assets/icons/left-arrow.svg"
        iconPosition="start"
        type="Primary"
      />

      <Icon
        name="tdesign:dashboard-filled"
        className="text-red-600 hover:text-blue-800"
      />

      <ReactIcon icon={MdDashboard} size={50} className="hover:text-red-600" />
       <div className="p-6">
      <TeamTable
        columns={columns}
        data={teamData}
        pageSize={10}
      />
    </div> 

    {/* Toast Test Section */}
    <div className="mt-10 p-6 border-t">
      <HeadingTitle title="Toast Notification Test" type="blue" />
      <div className="flex flex-wrap gap-4 mt-4">
        <Button 
          title="Success Toast" 
          type="green" 
          onClick={() => showToast({
            title: "Success!",
            message: "Your data has been saved.",
            type: "success",
          })}
        />
        <Button 
          title="Error Toast" 
          type="red" 
          onClick={() => showToast({
            title: "Error!",
            message: "Something went wrong.",
            type: "error",
          })}
        />
        <Button 
          title="Warning Toast" 
          type="orange" 
          onClick={() => showToast({
            title: "Warning!",
            message: "Please check your input.",
            type: "warning",
          })}
        />
        <Button 
          title="Info Toast" 
          type="blue" 
          onClick={() => showToast({
            title: "Information",
            message: "Here's some useful info.",
            type: "info",
          })}
        />
      </div>
    </div>

    {/* Select Field Test Section */}
    <div className="mt-10 p-6 border-t">
      <HeadingTitle title="Select Field Test" type="green" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <SelectField
          label="Select Role"
          placeholder="Choose a role"
          value={emailCheck ? "admin" : ""}
          onChange={(option) => setEmailCheck(option.value === "admin")}
          options={[
            { id: 1, value: "admin", label: "Administrator" },
            { id: 2, value: "manager", label: "Manager" },
            { id: 3, value: "user", label: "Regular User" },
            { id: 4, value: "guest", label: "Guest User" }
          ]}
          required
        />
        <SelectField
          label="Select Department"
          placeholder="Choose department"
          value={activeTab === "Personal Information" ? "hr" : ""}
          onChange={(option) => setActiveTab(option.label)}
          options={[
            { id: 1, value: "hr", label: "Personal Information" },
            { id: 2, value: "it", label: "School Information" },
            { id: 3, value: "finance", label: "School Finance Details" },
            { id: 4, value: "admin", label: "Change Password" }
          ]}
        />
      </div>
    </div>

    {/* Upload Dialog Test Section */}
    <div className="mt-10 p-6 border-t">
      <HeadingTitle title="Upload Dialog Test" type="orange" />
      <div className="flex flex-wrap gap-4 mt-4">
        <Button 
          title="Upload Images" 
          type="blue" 
          onClick={() => setUploadDialogOpen(true)}
        />
        <Button 
          title="Upload Documents" 
          type="green" 
          onClick={() => setUploadDialogOpen(true)}
        />
      </div>
    </div>

    <UploadDialog
      isOpen={uploadDialogOpen}
      onClose={() => setUploadDialogOpen(false)}
      onConfirm={(files) => {
        console.log('Selected files:', files);
        showToast({
          title: "Success!",
          message: `${files.length} file(s) uploaded successfully.`,
          type: "success",
        });
      }}
      title="Upload Photo"
      multiple={true}
      fileType="file"
      // acceptedFormats="PNG, JPG, JPEG, WEBP"
      maxSize="5MB"
    />

    <Switch/>
    <Switch variant="warning" label="Warning" />
    <Switch variant="danger" label="Danger" />
    <Switch variant="default" label="Default" />

    {/* Table Component Test Section */}
    <div className="mt-10 p-6 border-t">
      <HeadingTitle title="Table Component Test" type="blue" />
      <div className="mt-6">
        <Table
          columns={[
            {
              header: 'Sr No',
              accessor: 'srNo',
              render: (value, row, index) => (
                <span className="font-medium text-gray-600">{index + 1}</span>
              )
            },
            {
              header: 'Name',
              accessor: 'name',
            },
            {
              header: 'Email',
              accessor: 'email',
            },
            {
              header: 'Role',
              accessor: 'role'
            },
            {
              header: 'Status',
              accessor: 'status',
              render: (value) => (
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  value === 'Active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {value}
                </span>
              )
            },
            {
              header: 'Phone',
              accessor: 'phone'
            },
            {
              header: 'Department',
              accessor: 'department'
            },
            {
              header: 'Join Date',
              accessor: 'joinDate'
            },
            {
              header: 'Salary',
              accessor: 'salary',
              render: (value) => (
                <span className="font-medium text-green-600">${value}</span>
              )
            },
            {
              header: 'Actions',
              accessor: 'actions',
              render: (value, row) => (
                <div className="flex gap-2">
                  <ViewButton onClick={() => console.log('View:', row)} />
                  <EditButton onClick={() => console.log('Edit:', row)} />
                  <DeleteButton onClick={() => console.log('Delete:', row)} />
                </div>
              )
            }
          ]}
          data={[
            { id: 1, name: 'Tim Watson', email: 'tim@example.com', role: 'Super Admin', status: 'Active', phone: '+1 234-567-8901', department: 'Administration', joinDate: '2020-01-15', salary: '75000' },
            { id: 2, name: 'Deepak Choudhary', email: 'deepak@example.com', role: 'Manager', status: 'Disable', phone: '+1 234-567-8902', department: 'Operations', joinDate: '2021-03-22', salary: '65000' },
            { id: 3, name: 'John Smith', email: 'john@example.com', role: 'User', status: 'Active', phone: '+1 234-567-8903', department: 'IT Support', joinDate: '2022-06-10', salary: '45000' },
            { id: 4, name: 'Jane Doe', email: 'jane@example.com', role: 'User', status: 'Active', phone: '+1 234-567-8904', department: 'Marketing', joinDate: '2023-02-28', salary: '50000' },
            { id: 5, name: 'Mike Johnson', email: 'mike@example.com', role: 'Manager', status: 'Disable', phone: '+1 234-567-8905', department: 'Finance', joinDate: '2019-11-05', salary: '70000' }
          ]}
          currentPage={currentPage}
          totalPages={5}
          rowsPerPage={5}
          totalItems={5}
          onPageChange={(page) => setCurrentPage(page)}
          loading={false}
          emptyMessage="No users found"
        />
      </div>
    </div>

    {/* Confirmation Modal Test Section */}
    <div className="mt-10 p-6 border-t">
      <HeadingTitle title="Confirmation Modal Test" type="orange" />
      <div className="flex flex-wrap gap-4 mt-4">
        <Button 
          title="Open Confirmation Modal" 
          type="blue" 
          onClick={() => setConfirmModalOpen(true)}
        />
      </div>
    </div>

    <ConfirmationModal
      isOpen={confirmModalOpen}
      onConfirm={() => {
        showToast({
          title: "Confirmed!",
          message: "Action was confirmed successfully.",
          type: "success",
        });
        setConfirmModalOpen(false);
      }}
      onCancel={() => setConfirmModalOpen(false)}
      title='Do you want to allow downloads on "Example.com"?'
      // description="You can change which websites can download files in the Website Settings."
      confirmText="Allow"
      cancelText="Cancel"
    />

    {/* Dialog Modal Test Section */}
    <div className="mt-10 p-6 border-t">
      <HeadingTitle title="Dialog Modal Test" type="green" />
      <div className="flex flex-wrap gap-4 mt-4">
        <Button 
          title="Open Dialog Modal" 
          type="green" 
          onClick={() => setDialogModalOpen(true)}
        />
      </div>
    </div>

    <DialogModal
      isOpen={dialogModalOpen}
      title="Edit User Information"
      onSave={() => {
        showToast({
          title: "Saved!",
          message: "Changes have been saved successfully.",
          type: "success",
        });
        setDialogModalOpen(false);
      }}
      onCancel={() => setDialogModalOpen(false)}
    >
      <div className="space-y-4">
        <InputField
          label="Full Name"
          placeholder="Enter full name"
        />
        <InputField
          label="Email Address"
          placeholder="Enter email address"
          type="email"
        />
        <SelectField
          label="Role"
          placeholder="Select role"
          options={[
            { id: 1, value: "admin", label: "Administrator" },
            { id: 2, value: "user", label: "User" }
          ]}
        />
      </div>
    </DialogModal>

    </div>
  );
};

export default page;
