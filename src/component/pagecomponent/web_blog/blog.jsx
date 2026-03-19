import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";


const StandardPageLayout = ({ children, pageTitle }) => (
  <div className="space-y-6">
    <PageHeader currentpage={pageTitle} activepage="Pages" mainpage="Web blog" />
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

const WebBlogPage = () => {
  const navigate = useNavigate();

  // Hero/meta values for the web blog page
  const [values, setValues] = useState({
    title: "",
    breadcrum: "",
    banner_image: [],
    meta_title: "",
    meta_desc: "",
    status: 1,
  });
  const [blogId, setBlogId] = useState(null);

  // products list & loading
  const [blog, setBlog] = useState([]);
  const [blogLoading, setBlogLoading] = useState(true);

  // Inline edit/create blog states
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({

    date: "",
    image: "",
    heading: "",
    author: "",
    sub_heading: "",
    title: "",
    breadcrum: "",
    detail_img: [],
    detail_heading: "",
    detail_author: "",
    detail_date: "",
    comments: "",
    detail_desc: "",
    quote: "",
    qauthor: "",
    detail_heading2: "",
    detail_desc2: "",
    detail_img1: [],
    detail_img2: [],
    applications: "",
    conclusions: "",
    tags: "",
    banner_image: [],
    status: 1,
    slug: "",
    meta_title: "",
    meta_desc: "",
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
      console.log("Frontend: Fetching web_blog data from:", `${CMS_BASE}api/getallwebblog`);
      const res = await fetch(`${CMS_BASE}api/getallwebblog`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      console.log("Frontend: blog data received:", data);
      if (data.status && Array.isArray(data.data) && data.data.length > 0) {
        const blogData = data.data[0];
        setBlogId(blogData.b_id || 1);
        setValues({
          title: blogData.title || "",
          breadcrum: blogData.breadcrum || "",
          banner_image: blogData.banner_image || "",
          meta_title: blogData.meta_title || "",
          meta_desc: blogData.meta_desc || "",
          status: blogData.status ?? 1,
        });
      } else {
        // no data, set defaults
        setBlogId(1);
        setValues({
          title: "",
          breadcrum: "",
          banner_image: [],
          meta_title: "",
          meta_desc: "",
          status: 1,
        });
      }
    } catch (err) {
      console.error("Frontend: Fetch error:", err);
      toast.error("Failed to fetch blog data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ------------------- products CRUD ------------------- */
  const fetchBlogs = async () => {
    setBlogLoading(true);
    try {
      const response = await fetch(`${CMS_BASE}api/getallblog`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      if (result.status) {
        setBlog(result.data || []);
      } else {
        toast.error(result.message || "Failed to fetch blogs");
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
      toast.error("Error fetching blogs");
    } finally {
      setBlogLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDeleteBlog = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;
    try {
      const response = await fetch(`${CMS_BASE}api/blog/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      if (result.status) {
        toast.success("Blog deleted successfully");
        fetchBlogs();
      } else {
        toast.error(result.message || "Failed to delete blog");
      }
    } catch (error) {
      console.error("Error deleting blog:", error);
      toast.error("Error deleting blog");
    }
  };

  /* ------------------- Hero/meta update ------------------- */
  const handleInputChangeValues = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitValues = async () => {
    if (!blogId) {
      toast.error("Blog ID not found. Please refresh the page.");
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = { ...values };
      const res = await fetch(`${CMS_BASE}api/updatebyidwebblog/${blogId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.status) {
        toast.success("Blog page updated successfully");
        fetchData();
      } else {
        toast.error(result.message || "Failed to update blog page");
      }
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Failed to update blog page");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ------------------- Inline product edit/create handlers ------------------- */
  const handleEdit = (blog) => {
    setEditingId(blog.blog_id);
    setFormData({
      date: blog.date || "",
      image: blog.image || "",
      heading: blog.heading || "",
      author: blog.author || "",
      sub_heading: blog.sub_heading || "",
      title: blog.title || "",
      breadcrum: blog.breadcrum || "",
      detail_img: blog.detail_img ? parseImageArray(blog.detail_img) : [],
      detail_heading: blog.detail_heading || "",
      detail_author: blog.detail_author || "",
      detail_date: blog.detail_date || "",
      comments: blog.comments || "",
      detail_desc: blog.detail_desc || "",
      quote: blog.quote || "",
      qauthor: blog.qauthor || "",
      detail_heading2: blog.detail_heading2 || "",
      detail_desc2: blog.detail_desc2 || "",
      detail_img1: blog.detail_img1 ? parseImageArray(blog.detail_img1) : [],
      detail_img2: blog.detail_img2 ? parseImageArray(blog.detail_img2) : [],
      applications: blog.applications || "",
      conclusions: blog.conclusions || "",
      tags: blog.tags || "",
      banner_image: blog.banner_image ? parseImageArray(blog.banner_image) : [],
      status: blog.status ?? 1,
      slug: blog.slug || "",
      meta_title: blog.meta_title || "",
      meta_desc: blog.meta_desc || ""

    });
    // setSelectedImage(product.list_img ? parseImageArray(product.list_img) : []);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      date: "",
      image: "",
      heading: "",
      author: "",
      sub_heading: "",
      title: "",
      breadcrum: "",
      detail_img: [],
      detail_heading: "",
      detail_author: "",
      detail_date: "",
      comments: "",
      detail_desc: "",
      quote: "",
      qauthor: "",
      detail_heading2: "",
      detail_desc2: "",
      detail_img1: [],
      detail_img2: [],
      applications: "",
      conclusions: "",
      tags: "",
      banner_image: [],
      status: 1,
      slug: "",
      meta_title: "",
      meta_desc: ""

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

  const handleSaveBlog = async () => {
    setIsSubmitting(true);
    try {
      const payload = {
        date: formData.date,
        image: formData.image,
        heading: formData.heading,
        author: formData.author,
        sub_heading: formData.sub_heading,
        title: formData.title,
        breadcrum: formData.breadcrum,
        detail_img: [],
        detail_heading: formData.detail_heading,
        detail_author: formData.detail_author,
        detail_date: formData.detail_date,
        comments: formData.comments,
        detail_desc: formData.detail_desc,
        quote: formData.quote,
        qauthor: formData.qauthor,
        detail_heading2: formData.detail_heading2,
        detail_desc2: formData.detail_desc2,
        detail_img1: [],
        detail_img2: [],
        applications: formData.applications,
        conclusions: formData.conclusions,
        tags: formData.tags,
        banner_image: [],
        status: formData.status,
        slug: formData.slug,
        meta_title: formData.meta_title,
        meta_desc: formData.meta_desc
      };

      const url = editingId
        ? `${CMS_BASE}api/updateblog/${editingId}`
        : `${CMS_BASE}api/createblog`;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (result.status) {
        toast.success(editingId ? "Blog updated successfully" : "Blog created successfully");
        setEditingId(null);
        handleCancelEdit();
        fetchBlogs();
      } else {
        toast.error(result.message || "Failed to save Blog");
      }
    } catch (error) {
      console.error("Error saving Blog:", error);
      toast.error("Error saving Blog");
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
  const handleAddNewBlog = () => {
    navigate("/cms/pages/web_blog/create");
  };

  const handleEditProduct = (blog) => {
    navigate(`/cms/pages/web_blog/edit/${blog.blog_id}`);
  };

  /* ------------------- JSX ------------------- */
  if (blogLoading) {
    return (
      <StandardPageLayout pageTitle="Blog Management">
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
    <StandardPageLayout pageTitle="Blog Management">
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
                  name="title"
                  value={values.title || ""}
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
                name="meta_desc"
                value={values.meta_desc || ""}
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


      {/* Inline blog Edit/Create Form */}
      <div className="grid grid-cols-12 gap-x-6 mt-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header flex justify-between items-center">
              <h5 className="box-title">Blog Content Management</h5>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleAddNewBlog}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors"
                  type="button"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add New Blog
                </button>
                <button
                  onClick={() => fetchBlogs()}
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
                  <h6 className="font-semibold mb-3">{editingId === "new" ? "Create Blog" : "Edit Blog"}</h6>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      type="text"
                      label="Blog Title"
                      name="blog_title"
                      value={formData.title}
                      onChange={handleInputChangeForm}
                      required
                      placeholder="Enter blog title"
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
                                alt={`blog ${idx + 1}`}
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
                      onClick={handleSaveBlog}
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
              {blog.length === 0 ? (
                <div className="text-center py-8 text-gray-500">No products found. Create your first product above.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">#</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Blog Name</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Author</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Slug</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Image</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>


                    <tbody className="bg-white">
                      {blog.map((blog, index) => (
                        <tr key={blog.blog_id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm text-gray-900">{index + 1}</td>
                          <td className="px-4 py-2">
                            <div className="text-sm font-medium text-gray-900">{blog.title || "Untitled"}</div>
                          </td>


                          <td className="px-4 py-4 max-w-xs">
                            <div className="text-sm font-medium text-gray-900">{blog.author || "Untitled"}</div>
                          </td>


                          <td className="px-4 py-4 text-sm text-gray-900">{blog.slug || "-"}</td>
                          <td className="">
                            <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${blog.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }`}>
                              {blog.status === 1 ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            {(() => {
                              let imgSrc = null;

                              // 1️⃣ Handle array stored as JSON (like ["image.jpg"])
                              try {
                                const parsed = JSON.parse(blog.image);
                                if (Array.isArray(parsed) && parsed.length > 0) {
                                  imgSrc = `${CMS_BASE}api/transform/${parsed[0]}`;
                                }
                              } catch {
                                // 2️⃣ Handle string path
                                if (typeof blog.image === "string" && blog.image.trim() !== "") {
                                  // Add /api/transform/ if backend expects it
                                  imgSrc = blog.image.startsWith("http")
                                    ? blog.image
                                    : `${CMS_BASE}api/transform/${blog.image.replace(/^\/+/, "")}`;
                                }
                              }

                              // 3️⃣ Fallback
                              return imgSrc ? (
                                <img
                                  src={imgSrc}
                                  alt={blog.blog_title || "blog"}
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
                                onClick={() => handleEditProduct(blog)}
                                className="inline-flex items-center justify-center w-8 h-8 rounded bg-blue-50 hover:bg-blue-100 transition-colors"
                                title="Edit blog"
                              >
                                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>

                              <button
                                onClick={() => handleDeleteProduct(blog.blog_id)}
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

export default WebBlogPage;
