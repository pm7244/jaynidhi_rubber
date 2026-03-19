import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";


const StandardPageLayout = ({ children, pageTitle }) => (
  <div className="space-y-6">
    <PageHeader currentpage={pageTitle} activepage="Pages" mainpage="Store" />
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

const Store = () => {
  const navigate = useNavigate();

  // Hero/meta values for the store page
  const [values, setValues] = useState({
    page_title: "",
    breadcrum: "",
    banner_image: [],
    meta_title: "",
    meta_des: "",
    status: 1,
  });
  const [storeId, setStoreId] = useState(null);

  // stores list & loading
  const [stores, setStores] = useState([]);
  const [storesLoading, setStoresLoading] = useState(true);

  // Inline edit/create store states
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({

    name: "",
    st_id: "",
    c_id: "",
    longitude: "",
    latitude: "",
    type: "",
    address: "",
    pincode:"",
    listing_img: [],
    status: 1,
    slug: "",
    meta_title: "",
    meta_des: "",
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
      console.log("Frontend: Fetching store data from:", `${CMS_BASE}api/getallstores`);
      const res = await fetch(`${CMS_BASE}api/getallstores`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      console.log("Frontend: store data received:", data);
      if (data.status && Array.isArray(data.data) && data.data.length > 0) {
        const storeData = data.data[0];
        setStoreId(storeData.store_id || 1);
        setValues({
          // page_title: storeData.page_title || "",
          // breadcrum: storeData.breadcrum || "",
          // banner_image: storeData.banner_image || "",
          meta_title: storeData.meta_title || "",
          meta_des: storeData.meta_des || "",
          status: storeData.status ?? 1,
        });
      } else {
        // no data, set defaults
        setStoreId(1);
        setValues({
          // page_title: "",
          // breadcrum: "",
          // banner_image: [],
          meta_title: "",
          meta_des: "",
          status: 1,
        });
      }
    } catch (err) {
      console.error("Frontend: Fetch error:", err);
      toast.error("Failed to fetch store data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ------------------- stores CRUD ------------------- */
  const fetchStores = async () => {
    setStoresLoading(true);
    try {
      const response = await fetch(`${CMS_BASE}api/getallstores`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      if (result.status) {
        setStores(result.data || []);
      } else {
        toast.error(result.message || "Failed to fetch stores");
      }
    } catch (error) {
      console.error("Error fetching stores:", error);
      toast.error("Error fetching stores");
    } finally {
      setStoresLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  const handleDeleteStore = async (id) => {
    if (!window.confirm("Are you sure you want to delete this store?")) return;
    try {
      const response = await fetch(`${CMS_BASE}api/store/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      if (result.status) {
        toast.success("Store deleted successfully");
        fetchStores();
      } else {
        toast.error(result.message || "Failed to delete store");
      }
    } catch (error) {
      console.error("Error deleting store:", error);
      toast.error("Error deleting store");
    }
  };

  /* ------------------- Hero/meta update ------------------- */
  const handleInputChangeValues = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitValues = async () => {
    if (!storeId) {
      toast.error("Store ID not found. Please refresh the page.");
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = { ...values };
      const res = await fetch(`${CMS_BASE}api/updatebyidstores/${storeId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (result.status) {
        toast.success("Store page updated successfully");
        fetchData();
      } else {
        toast.error(result.message || "Failed to update store page");
      }
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Failed to update store page");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ------------------- Inline store edit/create handlers ------------------- */
  const handleEdit = (store) => {
    setEditingId(store.store_id);
    setFormData({
      name: store.name || "",
      st_id: store.st_id || "",
      c_id: store.c_id || "",
      pincode: store.pincode || "",
      latitude: store.latitude || "",
      longitude: store.longitude || "",
      address: store.address || "",
      status: store.status ?? 1,
      slug: store.slug || "",
      contact_no: store.contact_no || "",
      map: store.map || "",
      meta_title: store.meta_title || "",
      meta_des: store.meta_des || "",
      listing_img: store.listing_img ? parseImageArray(store.listing_img) : [],
    });
    // setSelectedImage(product.list_img ? parseImageArray(product.list_img) : []);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      name: "",
      address: "",
      st_id: "",
      c_id: "",
      pincode: "",
      type: "",
      longitude: "",
      latitude: "",
      listing_img: [],
      status: 1,
      slug: "",
      contact_no:"",
      	map:"",
      meta_title: "",
      meta_des: "",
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

  // const handleSaveStore = async () => {
  //   setIsSubmitting(true);
  //   try {
  //     const payload = {
  //       name: formData.name,
  //       short_des: formData.des, // Use same description for short_des
  //       slug: formData.slug,
  //       status: formData.status,
  //       banner_image: [],
  //       product_image: [],
  //       icon: [],
  //       meta_title: formData.meta_title,
  //       meta_des: formData.meta_des

  //     };

  //     const url = editingId
  //       ? `${CMS_BASE}api/updatestore/${editingId}`
  //       : `${CMS_BASE}api/createstore`;

  //     const method = editingId ? "PUT" : "POST";

  //     const response = await fetch(url, {
  //       method,
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(payload),
  //     });

  //     const result = await response.json();
  //     if (result.status) {
  //       toast.success(editingId ? "Store updated successfully" : "Store created successfully");
  //       setEditingId(null);
  //       handleCancelEdit();
  //       fetchProducts();
  //     } else {
  //       toast.error(result.message || "Failed to save store");
  //     }
  //   } catch (error) {
  //     console.error("Error saving store:", error);
  //     toast.error("Error saving store");
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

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
  const handleAddNewStore = () => {
    navigate("/cms/pages/store/create");
  };

  const handleEditStore = (store) => {
    navigate(`/cms/pages/store/edit/${store.store_id}`);
  };

  /* ------------------- JSX ------------------- */
  if (storesLoading) {
    return (
      <StandardPageLayout pageTitle="Store Management">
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
    <StandardPageLayout pageTitle="Store Management">
     


      {/* Inline product Edit/Create Form */}
      <div className="grid grid-cols-12 gap-x-6 mt-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header flex justify-between items-center">
              <h5 className="box-title">Store Content Management</h5>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleAddNewStore}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors"
                  type="button"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add New Store
                </button>
                <button
                  onClick={() => fetchStores()}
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
                  <h6 className="font-semibold mb-3">{editingId === "new" ? "Create store" : "Edit product"}</h6>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      type="text"
                      label="Store Name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChangeForm}
                      required
                      placeholder="Enter store name"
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
                      <label className="ti-form-label"> </label>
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
              {stores.length === 0 ? (
                <div className="text-center py-8 text-gray-500">No stores found. Create your first store above.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">#</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Store Name</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Address</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Slug</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Image</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>

                    <tbody className="bg-white">
                      {stores.map((store, index) => (
                        <tr key={store.store_id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm text-gray-900">{index + 1}</td>
                          <td className="px-4 py-2">
                            <div className="text-sm font-medium text-gray-900">{store.name || "Untitled"}</div>
                          </td>


                          <td className="px-4 py-4 max-w-xs">
                            <div className="text-sm text-gray-900">
                              {/* {stripHTML(store.short_des).length > 60
                                ? stripHTML(store.short_des).substring(0, 60) + "..."
                                : stripHTML(store.short_des)} */}
                                {store.address || "Untitled"}
                            </div>
                          </td>


                          <td className="px-4 py-4 text-sm text-gray-900">{store.slug || "-"}</td>
                          <td className="">
                            <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${store.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }`}>
                              {store.status === 1 ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            {(() => {
                              let imgSrc = null;

                              // 1️⃣ Handle array stored as JSON (like ["image.jpg"])
                              try {
                                const parsed = JSON.parse(store.listing_img);
                                if (Array.isArray(parsed) && parsed.length > 0) {
                                  imgSrc = `${CMS_BASE}api/transform/${parsed[0]}`;
                                }
                              } catch {
                                // 2️⃣ Handle string path
                                if (typeof store.listing_img === "string" && store.listing_img.trim() !== "") {
                                  // Add /api/transform/ if backend expects it
                                  imgSrc = store.listing_img.startsWith("http")
                                    ? store.listing_img
                                    : `${CMS_BASE}api/transform/${store.listing_img.replace(/^\/+/, "")}`;
                                }
                              }

                              // 3️⃣ Fallback
                              return imgSrc ? (
                                <img
                                  src={imgSrc}
                                  alt={store.name || "store"}
                                  className="h-10 w-16 object-cover rounded"
                                  // onError={(e) => (e.target.src = "/no-image.jpg")}
                                />
                              ) : (
                                <span className="text-gray-400">No image</span>
                              );
                            })()}
                          </td>


                          <td className="px-4 py-4 text-center">
                            <div className="flex justify-center gap-2">
                              <button
                                onClick={() => handleEditStore(store)}
                                className="inline-flex items-center justify-center w-8 h-8 rounded bg-blue-50 hover:bg-blue-100 transition-colors"
                                title="Edit store"
                              >
                                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>

                              <button
                                onClick={() => handleDeleteStore(store.store_id)}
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
      {/* <div className="grid grid-cols-12 mt-6">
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
      </div> */}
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

export default Store;
