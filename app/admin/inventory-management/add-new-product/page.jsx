"use client";
import Button from "@/app/components/ui/Button";
import Card from "@/app/components/ui/Card";
import HeadingTitle from "@/app/components/ui/HeadingTitle";
import InputField from "@/app/components/ui/InputField";
import SelectField from "@/app/components/ui/SelectField";
import { showToast } from "@/app/components/ui/ToastContainer";
import UploadDialog from "@/app/components/ui/UploadDialog";
import { usePageTitle } from "@/app/hooks/usePageTitle";
import Image from "next/image";
import React, { useState } from "react";

const AddNewProduct = () => {
  usePageTitle("Add Product", {
    showBackButton: true,
    backButtonLink: "/admin/inventory-management",
  });

  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [productCategory, setProductCategory] = useState("");
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  return (
    <div className="flex flex-col gap-y-5">
      <HeadingTitle
        title="Add New Product "
        type="green"
        textSize="text-3xl"
      />
      <Card className="px-6 py-8 flex flex-col gap-y-5">
        <div className="flex gap-5">
          <div className="h-[300px] w-[600px]">
            <Image
              src="/assets/product-placeholder.png"
              alt="Product Image"
              width={600}
              height={300}
              className="rounded-lg"
              style={{ height: "100%", width: "100%", objectFit: "cover" }}
            />
          </div>

          <SelectField
            label="Product Category"
            placeholder="Select Category"
            value={productCategory}
            options={[
              { label: "Electronics", value: "electronics" },
              { label: "Apparel", value: "apparel" },
              { label: "Home & Kitchen", value: "home_kitchen" },
              { label: "Books", value: "books" },
              { label: "Sports", value: "sports" },
            ]}
            onChange={(option) => setProductCategory(option.value)}
          />
        </div>
        <Button
          title="Upload Photo"
          type="blue"
          icon="fontisto:camera"
          onClick={() => setUploadDialogOpen(true)}
        />
        <p className="text-[#212B37] text-sm font-medium">
          SKU ID : <span className="text-green-800">ABC12H</span>
        </p>
        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
          <InputField
            type="text"
            label="Product Name"
            placeholder="Enter product name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-x-6">
            <InputField
              type="number"
              label="Price"
              placeholder="0.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              icon="pepicons-pencil:dollar"
              iconSize={20}
              iconPosition="start"
            />
            <InputField 
              type="number" 
              label="Quantity" 
              placeholder="0"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>
          <InputField
            type="textarea"
            label="Description"
            placeholder="Enter product description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="col-span-2"
            rows={6}
          />
        </div>
        <div className="flex items-center gap-4">
          <Button title="Add Product" type="blue" className="px-6" />
          <Button title="Cancel" type="orange" onClick={() => {}} />
        </div>
      </Card>

      <UploadDialog
        isOpen={uploadDialogOpen}
        onClose={() => setUploadDialogOpen(false)}
        onConfirm={(files) => {
          console.log("Selected files:", files);
          showToast({
            title: "Success!",
            message: `${files.length} file(s) uploaded successfully.`,
            type: "success",
          });
        }}
        title="Upload Photo"
        multiple={true}
        fileType="image"
        // acceptedFormats="PNG, JPG, JPEG, WEBP"
        maxSize="5MB"
      />
    </div>
  );
};

export default AddNewProduct;
