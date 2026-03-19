import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";


const StandardPageLayout = ({ children, pageTitle }) => (
  <div className="space-y-6">
    <PageHeader currentpage={pageTitle} activepage="Pages" mainpage="Product Category" />
    {children}
  </div>
);

const FormSection = ({ title, children, className = "" }) => (
  <div className="box">
    <div className="box-header">
      <h5 className="box-title">{title}</h5>
    </div>
    <div className={`box-body ${className}`}>{children}</div>
  </div>
);

const InputField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = false,
  placeholder = "",
  disabled = false,
  rows = 3,
}) => {
  return (
    <div>
      <label className="ti-form-label">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {type === "textarea" ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          className="ti-form-input"
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          rows={rows}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className="ti-form-input"
          placeholder={placeholder}
          required={required}
          disabled={disabled}
        />
      )}
    </div>
  );
};

const StatusSelector = ({ value, onChange }) => {
  const options = [
    { value: 1, label: "Enable" },
    { value: 0, label: "Disable" },
  ];

  const current = options.find((o) => o.value === value) || options[0];

  return (
    <div>
      <label className="ti-form-label">Status</label>
      <Select
        value={current}
        options={options}
        onChange={(selected) => onChange(selected.value)}
      />
    </div>
  );
};

const Category = () => {
  const navigate = useNavigate();

  const [categoryId, setCategoryId] = useState(null);

  // category list & loading
  const [category, setCategory] = useState([]);
  const [categoryLoading, setCategoryLoading] = useState(true);

  // Inline edit/create category states
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    product_id: "",
    breadcrum_name: "",
    product_name: "",
    short_des: "",
    description: "",
    banner_img: [],
    status: 1,
    slug: "",
    meta_title: "",
    meta_description: "",
    product_img: [],
  });
  const [selectedImage, setSelectedImage] = useState([]); // array of selected images
  const [managerOpener, setManagerOpener] = useState(0); // 1 opens file manager
  const [isSubmitting, setIsSubmitting] = useState(false);

  const stripHTML = (html) => {
    if (!html) return "";
    return html.replace(/<[^>]+>/g, "");
  };


  const CMS_BASE = import.meta.env.VITE_CMS_URL || "";


  /* ------------------- products CRUD ------------------- */
  const fetchCategory = async () => {
    setCategoryLoading(true);
    try {
      const response = await fetch(`${CMS_BASE}api/getallcategory`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      if (result.status) {
        setCategory(result.data || []);
      } else {
        toast.error(result.message || "Failed to fetch category");
      }
    } catch (error) {
      console.error("Error fetching category:", error);
      toast.error("Error fetching category");
    } finally {
      setCategoryLoading(false);
    }
  };

  useEffect(() => {
    fetchCategory();
  }, []);

  const handleDeleteCategory = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {
      const response = await fetch(`${CMS_BASE}api/subproduct/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      const result = await response.json();
      if (result.status) {
        toast.success("Category deleted successfully");
        fetchCategory();
      } else {
        toast.error(result.message || "Failed to delete category");
      }
    } catch (error) {
      console.error("Error deleting category:", error);
      toast.error("Error deleting category");
    }
  };


  /* ------------------- Hero/meta update ------------------- */
  const handleInputChangeValues = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitValues = async () => {
    if (!categoryId) {
      toast.error("Category ID not found. Please refresh the page.");
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = { ...values };
      const res = await fetch(`${CMS_BASE}api/updatebyidcategory/${categoryId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.status) {
        toast.success("Category page updated successfully");
        fetchData();
      } else {
        toast.error(result.message || "Failed to update Category page");
      }
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Failed to update category page");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ------------------- Inline product edit/create handlers ------------------- */
  const handleEdit = (item) => {
    setEditingId(item.subproduct_id);   // or category_id depending on DB

    setFormData({
      product_id: item.product_id || "",
      breadcrum_name: item.breadcrum_name || "",
      product_name: item.product_name || "",
      short_des: item.short_des || "",
      description: item.description || "",
      status: item.status ?? 1,
      slug: item.slug || "",
      meta_title: item.meta_title || "",
      meta_description: item.meta_description || "",
      product_img: parseImageArray(item.product_img),
      banner_img: parseImageArray(item.banner_img),
    });

    setSelectedImage(parseImageArray(item.product_img));
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      product_id: "",
      product_name: "",
      breadcrum_name: "",
      short_des: "",
      description: "",
      slug: "",
      meta_title: "",
      meta_description: "",
      status: 1,
      product_img: [],
      banner_img: [],
    });
    setSelectedImage([]);
  };


  const handleInputChangeForm = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "product_name") {
      const slug = value
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .trim();

      setFormData((prev) => ({ ...prev, slug }));
    }
  };


  const handleSaveCategory = async () => {
    setIsSubmitting(true);

    try {
      const payload = {
        product_id: formData.product_id,
        breadcrum_name: formData.breadcrum_name,
        product_name: formData.product_name,
        short_des: formData.short_des,
        description: formData.description,
        slug: formData.slug,
        status: formData.status,
        meta_title: formData.meta_title,
        meta_description: formData.meta_description,
        product_img: selectedImage,
        banner_img: formData.banner_img,
      };

      const url = editingId
        ? `${CMS_BASE}api/update/${editingId}`
        : `${CMS_BASE}api/createcategory`;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.status) {
        toast.success(editingId ? "Category updated successfully" : "Category created successfully");

        handleCancelEdit();
        fetchCategory();
      } else {
        toast.error(result.message || "Failed to save category");
      }
    } catch (error) {
      console.error("Error saving category:", error);
      toast.error("Error saving category");
    } finally {
      setIsSubmitting(false);
    }
  };


  /* ------------------- Helper utilities ------------------- */
  const parseImageArray = (value) => {
    if (!value) return [];
    try {
      const arr = JSON.parse(value);
      return Array.isArray(arr) ? arr : [arr];
    } catch {
      return [value];
    }
  };

  /* ------------------- Navigation helpers ------------------- */
  const handleAddNewCategory = () => {
    navigate("/cms/pages/product_categories/create");
  };

  const handleEditCategory = (category) => {
    navigate(`/cms/pages/product_categories/edit/${category.category_id}`);
  };

  /* ------------------- JSX ------------------- */
  if (categoryLoading) {
    return (
      <StandardPageLayout pageTitle="Category Management">
        <div className="col-span-12">
          <div className="box">
            <div className="box-body">
              <p>Loading...</p>
            </div>
          </div>
        </div>
      </StandardPageLayout>
    );
  }

  return (
    <StandardPageLayout pageTitle="Product Category Management">

      {/* Submit Hero/Meta */}


      {/* Inline category Edit/Create Form */}
      <div className="grid grid-cols-12 gap-x-6 mt-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header flex justify-between items-center">
              <h5 className="box-title">Product Category Management</h5>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleAddNewCategory}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors"
                  type="button"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add New Category
                </button>
                <button
                  onClick={() => fetchCategory()}
                  className="inline-flex items-center px-3 py-2 bg-gray-100 hover:bg-gray-200 text-sm rounded-md"
                  type="button"
                >
                  Refresh
                </button>
              </div>
            </div>

            <div className="box-body">
              {/* If editingId is set (including 'new'), show inline editor */}
              {(editingId || editingId === "new") && (
                <div className="mb-6 border p-4 rounded">
                  <h6 className="font-semibold mb-3">{editingId === "new" ? "Create category" : "Edit category"}</h6>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      type="text"
                      label="Category Name"
                      name="cat_name"
                      value={formData.cat_name}
                      onChange={handleInputChangeForm}
                      required
                      placeholder="Enter Category name"
                    />
                    <InputField
                      label="Slug"
                      name="slug"
                      type="text"
                      value={formData.slug}
                      onChange={handleInputChangeForm}
                      required
                      placeholder="Auto-generated from title"
                    />
                    <InputField
                      label="Type"
                      name="type"
                      type="text"
                      value={formData.type}
                      onChange={handleInputChangeForm}
                      required
                      placeholder="e.g. Web Development"
                    />
                    <div>
                      <label className="ti-form-label">Description</label>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChangeForm}
                        className="ti-form-input"
                        rows={4}
                        placeholder="Enter category description"
                      />
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="ti-form-label">category Image</label>
                      <button
                        type="button"
                        onClick={() => setManagerOpener(1)}
                        className="ti-btn ti-btn-outline-primary w-full"
                      >
                        {selectedImage.length > 0 ? "Change category Image" : "Select category Image"}
                      </button>

                      {selectedImage.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {selectedImage.map((img, idx) => (
                            <div key={idx} className="relative">
                              <img
                                src={`${CMS_BASE}api/transform/${img}`}
                                className="w-20 h-20 rounded object-cover border"
                                alt={`category ${idx + 1}`}
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const newImages = selectedImage.filter((_, i) => i !== idx);
                                  setSelectedImage(newImages);
                                }}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <StatusSelector
                        value={formData.status}
                        onChange={(val) => setFormData((prev) => ({ ...prev, status: val }))}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end gap-2">
                    <button
                      onClick={handleCancelEdit}
                      className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                      type="button"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveCategory}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                      type="button"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Saving..." : editingId === "new" ? "Create" : "Save Changes"}
                    </button>
                  </div>
                </div>
              )}

              {/* category list */}
              {category.length === 0 ? (
                <div className="text-center py-8 text-gray-500">No Category found. Create your first Category above.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">#</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Category Name</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Short Description</th>
                        {/* <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Brand Name</th> */}
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Image</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>


                    <tbody className="bg-white">
                      {category.map((category, index) => (
                        <tr key={category.category_id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm text-gray-900">{index + 1}</td>
                          <td className="px-4 py-2">
                            <div className="text-sm font-medium text-gray-900">{category.cat_name || "Untitled"}</div>
                          </td>


                          <td className="px-4 py-4 max-w-xs">
                            <div className="text-sm text-gray-900">
                              {category.short_des || "Untitled"}
                            </div>
                          </td>


                          {/* <td className="px-4 py-4 text-sm text-gray-900">
                            {category.parent_brand_name || "Untitled"}
                          </td> */}
                          <td className="">
                            <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${category.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }`}>
                              {category.status === 1 ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            {(() => {
                              let imgSrc = null;

                              // 1️⃣ Handle array stored as JSON (like ["image.jpg"])
                              try {
                                const parsed = JSON.parse(category.cat_image);
                                if (Array.isArray(parsed) && parsed.length > 0) {
                                  imgSrc = `${CMS_BASE}api/transform/${parsed[0]}`;
                                }
                              } catch {
                                // 2️⃣ Handle string path
                                if (typeof category.cat_image === "string" && category.cat_image.trim() !== "") {
                                  // Add /api/transform/ if backend expects it
                                  imgSrc = category.cat_image.startsWith("http")
                                    ? category.cat_image
                                    : `${CMS_BASE}api/transform/${category.cat_image.replace(/^\/+/, "")}`;
                                }
                              }

                              // 3️⃣ Fallback
                              return imgSrc ? (
                                <img
                                  src={imgSrc}
                                  alt={category.cat_name || "category"}
                                  className="h-10 w-16 object-cover rounded"
                                  onError={(e) => (e.target.src = "/no-image.jpg")}
                                />
                              ) : (
                                <span className="text-gray-400">No image</span>
                              );
                            })()}
                          </td>


                          <td className="px-4 py-4 text-center">
                            <div className="flex justify-center gap-2">
                              <button
                                onClick={() => handleEditCategory(category)}
                                className="inline-flex items-center justify-center w-8 h-8 rounded bg-blue-50 hover:bg-blue-100 transition-colors"
                                title="Edit category"
                              >
                                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>

                              <button
                                onClick={() => handleDeleteCategory(category.category_id)}
                                className="inline-flex items-center justify-center w-8 h-8 rounded bg-red-50 hover:bg-red-100 transition-colors"
                                title="Delete"
                              >
                                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>


                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* File manager modal (renders when managerOpener === 1) */}
      {managerOpener === 1 && (
        <Filemanagermain
          file={selectedImage}
          fileSetter={(files) => {
            // ensure array
            const arr = Array.isArray(files) ? files : [files];
            setSelectedImage(arr);
            setFormData((prev) => ({ ...prev, image: arr }));
          }}
          openSetter={setManagerOpener}
          maxFiles={1}
          ratio={16 / 9}
          type="image"
        />
      )}
    </StandardPageLayout>
  );
};

export default Category;
