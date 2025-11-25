"use client";
import Button from "@/app/components/ui/Button";
import Card from "@/app/components/ui/Card";
import HeadingTitle from "@/app/components/ui/HeadingTitle";
import Table from "@/app/components/ui/Table";
import EditButton from "@/app/components/ui/EditButton";
import DeleteButton from "@/app/components/ui/DeleteButton";
import Switch from "@/app/components/ui/Switch";
import { usePageTitle } from "@/app/hooks/usePageTitle";
import React, { useState } from "react";
import DialogModal from "@/app/components/ui/DialogModal";
import InputField from "@/app/components/ui/InputField";
import { showToast } from "@/app/components/ui/ToastContainer";
import RedirectLink from "@/app/components/ui/RedirectLink";
import DeleteModel from "@/app/components/ui/DeleteModel";

const Categories = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [showSubCategories, setShowSubCategories] = useState(false);
  const [subCategories, setSubCategories] = useState([{ id: 1, value: "" }]);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryName, setCategoryName] = useState("");
  const [categories, setCategories] = useState([
    {
      id: 1,
      categoryName: "Electronics",
      status: "Active",
      subCategory: "Mobile Phones",
      isDefault: true,
    },
    {
      id: 2,
      categoryName: "Furniture",
      status: "Active",
      subCategory: "Office Chairs",
      isDefault: false,
    },
    {
      id: 3,
      categoryName: "Accessories",
      status: "Inactive",
      subCategory: "Laptop Stands",
      isDefault: false,
    },
    {
      id: 4,
      categoryName: "Clothing",
      status: "Active",
      subCategory: "T-Shirts",
      isDefault: false,
    },
    {
      id: 5,
      categoryName: "Books",
      status: "Inactive",
      subCategory: "Technical Books",
      isDefault: false,
    },
  ]);

  usePageTitle("Categories", {
    showBackButton: true,
    backButtonLink: "/admin/inventory-management",
  });

  // Category table columns configuration
  const categoryColumns = [
    {
      header: "Category Name",
      accessor: "categoryName",
      width: "200px",
    },
    {
      header: "Status",
      accessor: "status",
      width: "120px",
      render: (value, row) => {
        if (row.isDefault) {
          return (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
              Default
            </span>
          );
        }
        return (
          <Switch
            checked={value === "Active"}
            onChange={(checked) => {
              const updatedCategories = categories.map((cat) =>
                cat.id === row.id
                  ? { ...cat, status: checked ? "Active" : "Inactive" }
                  : cat
              );
              setCategories(updatedCategories);
            }}
          />
        );
      },
    },
    {
      header: "Sub Category",
      accessor: "subCategory",
      width: "150px",
    },
    {
      header: "Actions",
      accessor: "actions",
      render: (value, row) => (
        <div className="flex gap-2">
          <EditButton
            onClick={() => {
              setEditingCategory(row);
              setCategoryName(row.categoryName);
              if (row.subCategory) {
                setShowSubCategories(true);
                setSubCategories([{ id: 1, value: row.subCategory }]);
              } else {
                setShowSubCategories(false);
                setSubCategories([{ id: 1, value: "" }]);
              }
              setCategoryDialogOpen(true);
            }}
          />
          <DeleteButton onClick={() => setDeleteModalOpen(true)} />
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <HeadingTitle
            title="Category List"
            subtitle="You can customise your category list"
            type="green"
            textSize="text-3xl"
          />
        </div>
        <Button
          title="Add Category"
          type="blue"
          icon="gravity-ui:plus"
          onClick={() => {
            setEditingCategory(null);
            setCategoryName("");
            setShowSubCategories(false);
            setSubCategories([{ id: 1, value: "" }]);
            setCategoryDialogOpen(true);
          }}
        />
      </div>

      <Card className="px-6 py-8 mt-5">
        <Table
          columns={categoryColumns}
          data={categories}
          currentPage={currentPage}
          totalPages={1}
          rowsPerPage={5}
          totalItems={5}
          onPageChange={(page) => setCurrentPage(page)}
          loading={false}
          emptyMessage="No categories found"
        />
        <div className="mt-3 flex items-center gap-4">
          <Button
            title="Save"
            type="blue"
            onClick={() =>
              showToast({
                title: "Saved!",
                message: "Categories saved successfully.",
                type: "success",
              })
            }
          />
          <Button
            title="Cancel"
            type="orange"
            onClick={() => console.log("Cancel categories")}
          />
        </div>
      </Card>

      {/* Create or Update categories */}

      <DialogModal
        isOpen={categoryDialogOpen}
        title={editingCategory ? "Update Category" : "Create Category"}
        onSave={() => {
          showToast({
            title: editingCategory ? "Updated!" : "Saved!",
            message: editingCategory
              ? "Category updated successfully."
              : "Category created successfully.",
            type: "success",
          });
          setCategoryDialogOpen(false);
        }}
        onCancel={() => setCategoryDialogOpen(false)}
        saveText={editingCategory ? "Update" : "Save"}
      >
        <div className="space-y-4">
          <InputField
            label="Category Name"
            placeholder="Enter category name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
          />
          {(!showSubCategories || subCategories.length === 0) && (
            <p>
              Do you want to add Sub Category?{" "}
              <span
                className="text-blue-600 cursor-pointer hover:underline"
                onClick={() => {
                  setShowSubCategories(true);
                  if (subCategories.length === 0) {
                    setSubCategories([{ id: 1, value: "" }]);
                  }
                }}
              >
                Click here
              </span>
            </p>
          )}

          {showSubCategories && (
            <div className="space-y-3">
              {subCategories.map((subCat, index) => (
                <div key={subCat.id} className="flex items-center gap-2">
                  <InputField
                    label={`Sub Category ${index + 1}`}
                    placeholder="Enter sub category name"
                    value={subCat.value}
                    onChange={(e) => {
                      const updated = subCategories.map((item) =>
                        item.id === subCat.id
                          ? { ...item, value: e.target.value }
                          : item
                      );
                      setSubCategories(updated);
                    }}
                  />
                  <button
                    onClick={() => {
                      const filtered = subCategories.filter(
                        (item) => item.id !== subCat.id
                      );
                      setSubCategories(filtered);
                      if (filtered.length === 0) {
                        setShowSubCategories(false);
                      }
                    }}
                    className="text-red-500 cursor-pointer hover:text-red-700 mt-6"
                  >
                    ✕
                  </button>
                </div>
              ))}

              <div className="flex items-center justify-end">
                <button
                  className="text-blue-500 cursor-pointer"
                  onClick={() => {
                    const newId =
                      Math.max(...subCategories.map((s) => s.id)) + 1;
                    setSubCategories([
                      ...subCategories,
                      { id: newId, value: "" },
                    ]);
                  }}
                >
                  <span className="text-xl">+</span> Add More
                </button>
              </div>
            </div>
          )}
        </div>
      </DialogModal>

      {/* Delete Category Modal */}
      <DeleteModel
        isOpen={deleteModalOpen}
        onDelete={() => {
          showToast({
            title: "Deleted!",
            message: "Category deleted successfully.",
            type: "success",
          });
          setDeleteModalOpen(false);
        }}
        onCancel={() => setDeleteModalOpen(false)}
        title="Are you sure? You want to delete this category?"
      />
    </>
  );
};

export default Categories;
