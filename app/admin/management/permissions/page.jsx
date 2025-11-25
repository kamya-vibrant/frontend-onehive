"use client";
import Button from '@/app/components/ui/Button';
import Card from '@/app/components/ui/Card';
import HeadingTitle from '@/app/components/ui/HeadingTitle';
import Switch from '@/app/components/ui/Switch';
import { showToast } from '@/app/components/ui/ToastContainer';
import { usePageTitle } from '@/app/hooks/usePageTitle';
import Image from 'next/image';
import React, { useState } from 'react'

const Permissions = () => {
  usePageTitle("Permissions", {
    showBackButton: true,
    backButtonLink: "/admin/management",
  });

  const permissionSections = [
    {
      title: "My Account/Profile Management",
      permissions: [
        { id: "viewMyAccount", label: "View My Account", enabled: false },
        { id: "viewSchool", label: "View School", enabled: false },
        { id: "viewSchoolFinance", label: "View School Finance Details", enabled: false },
        { id: "changePassword", label: "Change Password", enabled: false }
      ]
    },
    {
      title: "Manage Team and Permissions",
      permissions: [
        { id: "addTeamMember", label: "Add New Team Member", enabled: false },
        { id: "deleteTeamMember", label: "Delete Team Member", enabled: false },
        { id: "editTeamMember", label: "Edit Existing Team Member", enabled: false },
        { id: "viewTeamMemberRoles", label: "View List of Team Member with Roles", enabled: false },
        { id: "searchTeamMember", label: "Search Team Member", enabled: false },
        { id: "viewChangePermissions", label: "View and Change Permissions", enabled: false }
      ]
    },
    {
      title: "Inventory Management",
      permissions: [
        { id: "viewInventory", label: "View Inventory Management", enabled: false },
        { id: "viewProductDetail", label: "View Product Detail", enabled: false },
        { id: "addNewProduct", label: "Add New Product", enabled: false },
        { id: "removeProduct", label: "Remove the Product from the Inventory", enabled: false }
      ]
    },
    {
      title: "Canteen Management",
      permissions: [
        { id: "viewCanteenMenuList", label: "View Canteen Menu List", enabled: false },
        { id: "createCanteenMenu", label: "Create Canteen Menu", enabled: false },
        { id: "viewMenu", label: "View Menu", enabled: false },
        { id: "viewMealListing", label: "View Meal Listing", enabled: false },
        { id: "createMeal", label: "Create Meal", enabled: false },
        { id: "viewProductListing", label: "View Product Listing", enabled: false },
        { id: "createProduct", label: "Create Product", enabled: false },
        { id: "viewAddonListing", label: "View Add-on Listing", enabled: false },
        { id: "createAddon", label: "Create Add-on", enabled: false }
      ]
    },
    {
      title: "Fundraiser Management",
      permissions: [
        { id: "viewFundraisingListing", label: "View Fundraising Listing", enabled: false },
        { id: "createFundraising", label: "Create Fundraising", enabled: false }
      ]
    }
  ];

  const [permissions, setPermissions] = useState(permissionSections);

  const handlePermissionToggle = (sectionIndex, permissionIndex) => {
    setPermissions(prev => 
      prev.map((section, sIdx) => 
        sIdx === sectionIndex 
          ? {
              ...section,
              permissions: section.permissions.map((perm, pIdx) => 
                pIdx === permissionIndex 
                  ? { ...perm, enabled: !perm.enabled }
                  : perm
              )
            }
          : section
      )
    );
  };

  const handleUpdatePermissions = () => {
    console.log('Current Permissions:', permissions);
    showToast({
      type: 'success',
      title: 'Success!',
      message: 'Permissions updated successfully!'
    });
  };
    
  return (
    <>
       <div className='flex items-center justify-between'>
        <div className='flex items-center gap-2'>
            <Image src="/assets/profile-image.png" alt="permissions-icon" width={60} height={60} className='rounded-full' />
            <div className='flex flex-col'>
                <HeadingTitle title="Elyza Monteza" type="green" />
                <p className='text-gray-500 text-sm'>School Canteen Manager</p>    
            </div>
        </div>
        <Button title="Update Permissions" type="blue" onClick={handleUpdatePermissions} />
       </div>

       <Card className="mt-6 px-8 py-8">
         {permissions.map((section, sectionIndex) => (
           <div 
             key={section.title} 
             className={`border border-gray-200 rounded-lg p-4 ${sectionIndex < permissions.length - 1 ? 'mb-8' : ''}`}
           >
             <div className="flex justify-between items-center mb-4">
               <h3 className="text-lg font-semibold text-gray-900">{section.title}</h3>
               <span className="text-md font-medium text-gray-800">Permissions</span>
             </div>
             <div className="space-y-2">
               {section.permissions.map((permission, permissionIndex) => (
                 <div key={permission.id} className="flex justify-between items-center bg-gray-50 px-4 py-3 rounded">
                   <span className="text-gray-700">{permission.label}</span>
                   <Switch 
                     size="md" 
                     variant="success" 
                     checked={permission.enabled}
                     onChange={() => handlePermissionToggle(sectionIndex, permissionIndex)}
                   />
                 </div>
               ))}
             </div>
           </div>
         ))}
       </Card>
    </>
  )
}

export default Permissions