import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";


const StandardPageLayout = ({ children, pageTitle }) => (
  <div className="space-y-6">
    <PageHeader currentpage={pageTitle} activepage="Pages" mainpage="Web product" />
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

const WebProduct = () => {
  const navigate = useNavigate();

  // Hero/meta values for the web product page
  const [values, setValues] = useState({
    page_title: "",
    breadcrum: "",
    banner_image: [],
    meta_title: "",
    meta_des: "",
    status: 1,
  });
  const [productId, setProductId] = useState(null);

  // products list & loading
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);

  // Inline edit/create product states
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({

    product_name: "",
    short_des: "",
    banner_image: [],
    status: 1,
    slug: "",
    meta_title: "",
    meta_des: "",
    icon: [],
    product_image: [],
  });
  const [selectedImage, setSelectedImage] = useState([]); // array of selected images
  const [managerOpener, setManagerOpener] = useState(0); // 1 opens file manager
  const [isSubmitting, setIsSubmitting] = useState(false);

  const stripHTML = (html) => {
    if (!html) return "";
    return html.replace(/<[^>]+>/g, "");
  };


  const CMS_BASE = import.meta.env.VITE_CMS_URL || "";

  /* ------------------- Fetch CMS page data ------------------- */
  const fetchData = async () => {
    try {
      console.log("Frontend: Fetching web_product data from:", `${CMS_BASE}api/getallwebproduct`);
      const res = await fetch(`${CMS_BASE}api/getallwebproduct`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      console.log("Frontend: product data received:", data);
      if (data.status && Array.isArray(data.data) && data.data.length > 0) {
        const productData = data.data[0];
        setProductId(productData.product_id || 1);
        setValues({
          page_title: productData.page_title || "",
          breadcrum: productData.breadcrum || "",
          banner_image: productData.banner_image || "",
          meta_title: productData.meta_title || "",
          meta_des: productData.meta_des || "",
          status: productData.status ?? 1,
        });
      } else {
        // no data, set defaults
        setProductId(1);
        setValues({
          page_title: "",
          breadcrum: "",
          banner_image: [],
          meta_title: "",
          meta_des: "",
          status: 1,
        });
      }
    } catch (err) {
      console.error("Frontend: Fetch error:", err);
      toast.error("Failed to fetch product data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ------------------- products CRUD ------------------- */
  const fetchProducts = async () => {
    setProductsLoading(true);
    try {
      const response = await fetch(`${CMS_BASE}api/getallproduct`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      if (result.status) {
        setProducts(result.data || []);
      } else {
        toast.error(result.message || "Failed to fetch products");
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Error fetching products");
    } finally {
      setProductsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const response = await fetch(`${CMS_BASE}api/product/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      if (result.status) {
        toast.success("Product deleted successfully");
        fetchProducts();
      } else {
        toast.error(result.message || "Failed to delete product");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Error deleting product");
    }
  };

  /* ------------------- Hero/meta update ------------------- */
  const handleInputChangeValues = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitValues = async () => {
    if (!productId) {
      toast.error("Product ID not found. Please refresh the page.");
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = { ...values };
      const res = await fetch(`${CMS_BASE}api/updatebyidwebproduct/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.status) {
        toast.success("Product page updated successfully");
        fetchData();
      } else {
        toast.error(result.message || "Failed to update product page");
      }
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Failed to update product page");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ------------------- Inline product edit/create handlers ------------------- */
  const handleEdit = (product) => {
    setEditingId(product.product_id);
    setFormData({
      product_name: product.product_name || "",
      short_des: product.short_des || "",
      status: product.status ?? 1,
      slug: product.slug || "",
      meta_title: product.meta_title || "",
      meta_des: product.meta_des || "",
      product_image: product.product_image ? parseImageArray(product.product_image) : [],
      icon: product.icon ? parseImageArray(product.icon) : [],
      banner_image: product.banner_img ? parseImageArray(product.banner_img) : [],

    });
    // setSelectedImage(product.list_img ? parseImageArray(product.list_img) : []);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      product_name: "",
      short_des: "",
      banner_image: [],
      status: 1,
      slug: "",
      meta_title: "",
      meta_des: "",
      icon: [],
      product_image: [],
    });
    setSelectedImage([]);
  };

  const handleInputChangeForm = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // auto-generate slug from title
    if (name === "title") {
      const slug = value
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .trim();
      setFormData((prev) => ({ ...prev, slug }));
    }
  };

  const handleSaveProduct = async () => {
    setIsSubmitting(true);
    try {
      const payload = {
        product_name: formData.product_name,
        short_des: formData.des, // Use same description for short_des
        slug: formData.slug,
        status: formData.status,
        banner_image: [],
        product_image: [],
        icon: [],
        meta_title: formData.meta_title,
        meta_des: formData.meta_des

      };

      const url = editingId
        ? `${CMS_BASE}api/updateproduct/${editingId}`
        : `${CMS_BASE}api/createproduct`;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.status) {
        toast.success(editingId ? "Product updated successfully" : "Product created successfully");
        setEditingId(null);
        handleCancelEdit();
        fetchProducts();
      } else {
        toast.error(result.message || "Failed to save product");
      }
    } catch (error) {
      console.error("Error saving product:", error);
      toast.error("Error saving product");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ------------------- Helper utilities ------------------- */
  const parseImageArray = (imageString) => {
    if (!imageString) return [];
    try {
      const parsed = JSON.parse(imageString);
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      // if invalid JSON, return as single string array
      return [imageString];
    }
  };

  /* ------------------- Navigation helpers ------------------- */
  const handleAddNewProduct = () => {
    navigate("/cms/pages/web_product/create");
  };

  const handleEditProduct = (product) => {
    navigate(`/cms/pages/web_product/edit/${product.product_id}`);
  };

  /* ------------------- JSX ------------------- */
  if (productsLoading) {
    return (
      <StandardPageLayout pageTitle="Product Management">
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
    <StandardPageLayout pageTitle="Product Management">
      <div className="grid grid-cols-12 gap-x-6">
        {/* Left Column - Hero */}
        <div className="col-span-12 xxl:col-span-12">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Hero Section</h5>
            </div>

            <div className="box-body space-y-5">
              <div>
                <label className="ti-form-label">Hero Title</label>
                <input
                  type="text"
                  name="page_title"
                  value={values.page_title || ""}
                  onChange={handleInputChangeValues}
                  className="ti-form-input"
                  placeholder="Enter Hero Title"
                />
              </div>



              <div>
                <label className="ti-form-label">Breadcrum</label>
                <input
                  type="text"
                  name="breadcrum"
                  value={values.breadcrum || ""}
                  onChange={handleInputChangeValues}
                  className="ti-form-input"
                  placeholder="Enter Breadcrum"
                />
              </div>
            </div>


          </div>
        </div>




        {/* Right Column - Status / Meta */}
        <div className="col-span-12 xxl:col-span-12">
          <div className="box mb-4">
            <div className="box-header">
              <h5 className="box-title">Status</h5>
            </div>
            <div className="box-body">
              <StatusSelector
                value={values.status}
                onChange={(val) => setValues((prev) => ({ ...prev, status: val }))}
              />
            </div>
          </div>

          <div className="box mb-4">
            <div className="box-body space-y-5">
              <label className="ti-form-label">Meta Title</label>
              <input
                type="text"
                name="meta_title"
                value={values.meta_title || ""}
                onChange={handleInputChangeValues}
                className="ti-form-input"
                placeholder="Enter Meta Title"
              />
            </div>
          </div>

          <div className="box">
            <div className="box-body space-y-5">
              <label className="ti-form-label">Meta Description</label>
              <textarea
                name="meta_des"
                value={values.meta_des || ""}
                onChange={handleInputChangeValues}
                className="ti-form-input"
                placeholder="Enter Meta Description"
                rows="4"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Submit Hero/Meta */}


      {/* Inline product Edit/Create Form */}
      <div className="grid grid-cols-12 gap-x-6 mt-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header flex justify-between items-center">
              <h5 className="box-title">Product Content Management</h5>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleAddNewProduct}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors"
                  type="button"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add New Product
                </button>
                <button
                  onClick={() => fetchProducts()}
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
                  <h6 className="font-semibold mb-3">{editingId === "new" ? "Create product" : "Edit product"}</h6>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      type="text"
                      label="Product Name"
                      name="product_name"
                      value={formData.product_name}
                      onChange={handleInputChangeForm}
                      required
                      placeholder="Enter product name"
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
                        name="des"
                        value={formData.des}
                        onChange={handleInputChangeForm}
                        className="ti-form-input"
                        rows={4}
                        placeholder="Enter product description"
                      />
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="ti-form-label">product Image</label>
                      <button
                        type="button"
                        onClick={() => setManagerOpener(1)}
                        className="ti-btn ti-btn-outline-primary w-full"
                      >
                        {selectedImage.length > 0 ? "Change product Image" : "Select product Image"}
                      </button>

                      {selectedImage.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {selectedImage.map((img, idx) => (
                            <div key={idx} className="relative">
                              <img
                                src={`${CMS_BASE}api/transform/${img}`}
                                className="w-20 h-20 rounded object-cover border"
                                alt={`product ${idx + 1}`}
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
                      onClick={handleSaveProduct}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                      type="button"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Saving..." : editingId === "new" ? "Create" : "Save Changes"}
                    </button>
                  </div>
                </div>
              )}

              {/* products list */}
              {products.length === 0 ? (
                <div className="text-center py-8 text-gray-500">No products found. Create your first product above.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">#</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Product Name</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Product Description</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Slug</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Image</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>

                    {/* <tbody className="bg-white">
                      {products.map((product, index) => {
                        const productImages = parseImageArray(product.product_image);
                        return (
                          <tr key={product.product_id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="px-4 py-4 text-sm text-gray-900">{index + 1}</td>
                            <td className="px-4 py-4">
                              {productImages.length > 0 && productImages[0] ? (
                                <img
                                  className="h-12 w-16 rounded object-cover"
                                  src={`${CMS_BASE}api/transform/${productImages[0]}`}
                                  alt={product.product_name}
                                  onError={(e) => {
                                    e.target.src =
                                      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA2NCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjQ4IiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0zMiAzNkMzOC42Mjc0IDM2IDQ0IDMwLjYyNzQgNDQgMjRDNDQgMTcuMzcyNiAzOC42Mjc0IDEyIDMyIDEyQzI1LjM3MjYgMTIgMjAgMTcuMzcyNiAyMCAyNEMyMCAzMC42Mjc0IDI1LjM3MjYgMzYgMzIgMzZaIiBzdHJva2U9IiNEMUQ1REIiIHN0cm9rZS13aWR0aD0iMiIvPgo8cGF0aCBkPSJNMzIgMjhDMzQuMjA5MSAyOCAzNiAyNi4yMDkxIDM2IDI0QzM2IDIxLjc5MDkgMzQuMjA5MSAyMCAzMiAyMEMyOS43OTA5IDIwIDI4IDIxLjc5MDkgMjggMjRDMjggMjYuMjA5MSAyOS43OTA5IDI4IDMyIDI4WiIgZmlsbD0iI0QxRDVEQiIvPgo8L3N2Zz4K";
                                  }}
                                />
                              ) : (
                                <div className="h-12 w-16 bg-gray-200 rounded flex items-center justify-center">
                                  <span className="text-gray-400 text-xs">No Image</span>
                                </div>
                              )}
                            </td>
                            <td className="px-4 py-4">
                              <div className="text-sm font-medium text-gray-900">{product.product_name || "Untitled"}</div>
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-900">{product.type || "-"}</td>
                            <td className="px-4 py-4 max-w-xs">
                              <div className="text-sm text-gray-900">
                                {product.short_des && product.short_des.length > 60
                                  ? `${product.short_des.substring(0, 60)}...`
                                  : product.short_des || "No description"}
                              </div>
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-900">{product.slug || "-"}</td>
                            <td className="px-4 py-4 text-center">
                              <div className="flex justify-center gap-2">
                                <button
                                  onClick={() => handleEditProduct(product)}
                                  className="inline-flex items-center justify-center w-8 h-8 rounded bg-blue-50 hover:bg-blue-100 transition-colors"
                                  title="Edit product"
                                >
                                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                  </svg>
                                </button>

                                <button
                                  onClick={() => handleDeleteProduct(product.product_id)}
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
                        );
                      })}
                    </tbody> */}

                    <tbody className="bg-white">
                      {products.map((product, index) => (
                        <tr key={product.product_id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm text-gray-900">{index + 1}</td>
                          <td className="px-4 py-2">
                            <div className="text-sm font-medium text-gray-900">{product.product_name || "Untitled"}</div>
                          </td>


                          <td className="px-4 py-4 max-w-xs">
                            <div className="text-sm text-gray-900">
                              {stripHTML(product.short_des).length > 60
                                ? stripHTML(product.short_des).substring(0, 60) + "..."
                                : stripHTML(product.short_des)}
                            </div>
                          </td>


                          <td className="px-4 py-4 text-sm text-gray-900">{product.slug || "-"}</td>
                          <td className="">
                            <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${product.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }`}>
                              {product.status === 1 ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            {(() => {
                              let imgSrc = null;

                              // 1️⃣ Handle array stored as JSON (like ["image.jpg"])
                              try {
                                const parsed = JSON.parse(product.product_image);
                                if (Array.isArray(parsed) && parsed.length > 0) {
                                  imgSrc = `${CMS_BASE}api/transform/${parsed[0]}`;
                                }
                              } catch {
                                // 2️⃣ Handle string path
                                if (typeof product.product_image === "string" && product.product_image.trim() !== "") {
                                  // Add /api/transform/ if backend expects it
                                  imgSrc = product.product_image.startsWith("http")
                                    ? product.product_image
                                    : `${CMS_BASE}api/transform/${product.product_image.replace(/^\/+/, "")}`;
                                }
                              }

                              // 3️⃣ Fallback
                              return imgSrc ? (
                                <img
                                  src={imgSrc}
                                  alt={product.product_name || "product"}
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
                                onClick={() => handleEditProduct(product)}
                                className="inline-flex items-center justify-center w-8 h-8 rounded bg-blue-50 hover:bg-blue-100 transition-colors"
                                title="Edit product"
                              >
                                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>

                              <button
                                onClick={() => handleDeleteProduct(product.product_id)}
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
      <div className="grid grid-cols-12 mt-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-footer bg-transparent">
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleSubmitValues}
                  className="ti-btn ti-btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Saving..." : "Save Page Settings"}
                </button>
              </div>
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

export default WebProduct;
