"use client";
import Button from "@/app/components/ui/Button";
import HeadingTitle from "@/app/components/ui/HeadingTitle";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { usePageTitle } from "@/app/hooks/usePageTitle";
import Card from "@/app/components/ui/Card";
import SearchField from "@/app/components/ui/SearchField";
import SelectField from "@/app/components/ui/SelectField";
import Table from "@/app/components/ui/Table";
import ViewButton from "@/app/components/ui/ViewButton";
import DeleteButton from "@/app/components/ui/DeleteButton";
import { showToast } from "@/app/components/ui/ToastContainer";
import DeleteModel from "@/app/components/ui/DeleteModel";


const InventoryManagement = () => {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState("5");
  const [selectedPage, setSelectedPage] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  usePageTitle("Inventory");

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
      width:'w-fit',
    },
    {
      header: "Actions",
      accessor: "actions",
      // width:'w-82',
      render: (value, row) => (
        <div className="flex gap-2">
          <ViewButton
            onClick={() =>
              router.push(
                `/admin/inventory-management/view-product-details/?productId=${row.id}`
              )
            }
          />
          <DeleteButton
            title="Remove"
            onClick={() => setDeleteModalOpen(true)}
          />
        </div>
      ),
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
   <div className="flex flex-col gap-5 w-full max-w-full overflow-x-hidden">
      <div className="flex items-center justify-between">
        <div>
          <HeadingTitle
            title="Inventory Management"
            subtitle="View Inventory Management"
            type="green"
            textSize="text-3xl"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button
            title="Export"
            type="green"
            onClick={() =>
              router.push("/admin/inventory-management/export-products")
            }
          />
          <Button
            title="Create Category"
            type="blue"
            icon="gravity-ui:plus"
            onClick={() => router.push("/admin/inventory-management/categories")}
          />
          <Button
            title="Add New Product"
            type="blue"
            icon="gravity-ui:plus"
            onClick={() =>
              router.push("/admin/inventory-management/add-new-product")
            }
          />
        </div>
      </div>
      <Card className="px-6 py-8 flex flex-col gap-y-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center gap-1">
              <p className="text-[##425166]">Entries</p>
              <SelectField
                value={entriesPerPage}
                options={[
                  { label: "5", value: "5" },
                  { label: "25", value: "25" },
                  { label: "50", value: "50" },
                ]}
                onChange={(option) => setEntriesPerPage(option.value)}
                className="!rounded-full !mb-0"
              />
            </div>
            <SelectField
              placeholder="Pages"
              value={selectedPage}
              options={[
                { label: "Page 1", value: "1" },
                { label: "Page 2", value: "2" },
                { label: "Page 3", value: "3" },
              ]}
              onChange={(option) => setSelectedPage(option.value)}
              className="!rounded-full !mb-0 !min-w-[150px]"
            />
            <SelectField
              placeholder="Filter"
              value={selectedFilter}
              options={[
                { label: "All Categories", value: "all" },
                { label: "Electronics", value: "electronics" },
                { label: "Furniture", value: "furniture" },
                { label: "Accessories", value: "accessories" },
              ]}
              onChange={(option) => setSelectedFilter(option.value)}
              className="!rounded-full !mb-0 !min-w-[250px]"
            />
          </div>
          <SearchField className="!bg-[#F9FAFB]" />
        </div>
        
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
          />{" "}
       
      </Card>

      <DeleteModel
        isOpen={deleteModalOpen}
        onDelete={() => {
          showToast({
            title: "Deleted!",
            message: "Action was confirmed successfully.",
            type: "success",
          });
          setDeleteModalOpen(false);
        }}
        onCancel={() => setDeleteModalOpen(false)}
        title="Are you sure that you want to remove this product from the inventory?"
      />
    </div>
  );
};

export default InventoryManagement;
