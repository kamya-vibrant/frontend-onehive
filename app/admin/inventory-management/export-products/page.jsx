"use client";
import Button from "@/app/components/ui/Button";
import Card from "@/app/components/ui/Card";
import HeadingTitle from "@/app/components/ui/HeadingTitle";
import Table from "@/app/components/ui/Table";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { usePageTitle } from "@/app/hooks/usePageTitle";
import ConfirmationModal from "@/app/components/ui/ConfirmationModal";
import { showToast } from "@/app/components/ui/ToastContainer";
const ExportProducts = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  usePageTitle("Export Product", {
     showBackButton: true,
     backButtonLink: "/admin/inventory-management",
   });

  // Inventory table columns configuration
  const inventoryColumns = [
    {
      header: "Sr No",
      accessor: "srNo",

      render: (value, row, index) => (
        <span className="font-medium text-gray-600">{index + 1}</span>
      ),
    },
    {
      header: "SKU ID",
      accessor: "productName",
    },
    {
      header: "Image",
      accessor: "image",
      width: "70px",
      render: (value) => (
        <img
          src={value}
          alt="Product"
          className="w-10 h-10 rounded-md object-cover"
        />
      ),
    },
    {
      header: "Product Name",
      accessor: "sku",
      width: "180px",
    },
    {
      header: "Quantity",
      accessor: "stockQuantity",
      width: "100px",
      render: (value) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value > 10
              ? "bg-green-100 text-green-800"
              : value > 0
              ? "bg-yellow-100 text-yellow-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      header: "Price",
      accessor: "unitPrice",
      width: "80px",
      render: (value) => (
        <span className="font-medium text-green-600">${value}</span>
      ),
    },
    {
      header: "Category",
      accessor: "category",
      width: "120px",
    },
    {
      header: "Description",
      accessor: "description",
      width: "w-fit",
    },
  ];

  // Inventory data
  const inventoryData = [
    {
      id: 1,
      productName: "WH-001",
      image: "/assets/profile-image.png",
      sku: "Wireless Headphones",
      stockQuantity: 25,
      unitPrice: "99.99",
      category: "Electronics",
      description: "High-quality wireless headphones",
    },
    {
      id: 2,
      productName: "OC-002",
      image: "/assets/profile-image.png",
      sku: "Office Chair",
      stockQuantity: 8,
      unitPrice: "249.99",
      category: "Furniture",
      description: "Ergonomic office chair",
    },
    {
      id: 3,
      productName: "LS-003",
      image: "/assets/profile-image.png",
      sku: "Laptop Stand",
      stockQuantity: 0,
      unitPrice: "49.99",
      category: "Accessories",
      description: "Adjustable laptop stand",
    },
    {
      id: 4,
      productName: "UC-004",
      image: "/assets/profile-image.png",
      sku: "USB Cable",
      stockQuantity: 150,
      unitPrice: "12.99",
      category: "Electronics",
      description: "USB-C charging cable",
    },
    {
      id: 5,
      productName: "DL-005",
      image: "/assets/profile-image.png",
      sku: "Desk Lamp",
      stockQuantity: 5,
      unitPrice: "79.99",
      category: "Furniture",
      description: "LED desk lamp with dimmer",
    },
  ];
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <HeadingTitle
            title="Product List"
            subtitle="Click the Download Button"
            type="green"
            textSize="text-3xl"
          />
        </div>
        <Button
          title="Download PDF"
          type="blue"
          icon="gravity-ui:plus"
          onClick={() => setDownloadModalOpen(true)}
        />
      </div>
      <Card className="px-6 py-8 flex flex-col gap-y-3 mt-5">
        <Table
          columns={inventoryColumns}
          data={inventoryData}
          currentPage={currentPage}
          totalPages={2}
          rowsPerPage={5}
          totalItems={5}
          onPageChange={(page) => setCurrentPage(page)}
          loading={false}
          emptyMessage="No inventory items found"
        />
      </Card>

      <ConfirmationModal
        isOpen={downloadModalOpen}
        onConfirm={() => {
          showToast({
            title: "Confirmed!",
            message: "Action was confirmed successfully.",
            type: "success",
          });
          setDownloadModalOpen(false);
        }}
        onCancel={() => setDownloadModalOpen(false)}
        title='Do you want to allow downloads on “Onehive.com.au”?'
        description="You can change which websites can download files in the Websites section of Safari Settings."
        confirmText="Allow"
        cancelText="Cancel"
        icon="material-icon-theme:pdf"
      />
    </>
  );
};

export default ExportProducts;
