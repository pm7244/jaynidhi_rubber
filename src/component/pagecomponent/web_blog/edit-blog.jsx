import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


const BlogEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [blogFormData, setBlogFormData] = useState({
    date: "",
    image: "",
    heading: "",
    author: "",
    sub_heading: "",
    slug: "",
    banner_image: "",
    title: "",
    breadcrum: "",
    detail_img: "",
    detail_heading: "",
    detail_author: "",
    detail_date: "",
    detail_desc: "",
    quote: "",
    qauthor: "",
    detail_heading2: "",
    detail_desc2: "",
    detail_img1: "",
    detail_img2: "",
    applications: "",
    conclusions: "",
    tags: "",
    meta_title: "",
    meta_desc: "",
    status: 1,
    ip: "",
    created_at: "",
    updated_at: ""

  });

  const [bannerImages, setBannerImages] = useState([]);
  const [Images, setImages] = useState([]);
  const [detailImages, setDetailImages] = useState([]);
  const [detailImages1, setDetailImages1] = useState([]);
  const [detailImages2, setDetailImages2] = useState([]);

  const [managerOpener, setManagerOpener] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);


  // Generate slug from title
  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };


  // Fetch blog data
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        console.log("Fetching blog with ID:", id);
        const response = await fetch(
          `${import.meta.env.VITE_CMS_URL}api/getbyidblog/${id}`
        );
        const result = await response.json();

        console.log("Edit blog response:", result);
        if (result.status && result.data) {
          const blog = result.data[0] || result.data; // Handle both array and object responses

          // Parse JSON fields safely
          let bannerImageData = [];
          let ImageData = [];
          let detailImageData = [];
          let detailImageData1 = [];
          let detailImageData2 = [];

          // Parse hero_image
          if (blog.banner_image) {
            try {
              bannerImageData = Array.isArray(blog.banner_image) ? blog.banner_image : JSON.parse(blog.banner_image);
              setBannerImages(bannerImageData);
            } catch (e) {
              console.error("Error parsing banner image:", e);
              setBannerImages([]);
            }
          }

          // Parse product_image
          if (blog.image) {
            try {
              ImageData = Array.isArray(blog.image) ? blog.image : JSON.parse(blog.image);
              setImages(ImageData);
            } catch (e) {
              console.error("Error parsing image:", e);
              setImages([]);
            }
          }

          // Parse list_img
          if (blog.detail_img) {
            try {
              detailImageData = Array.isArray(blog.detail_img) ? blog.detail_img : JSON.parse(blog.detail_img);
              setDetailImages(detailImageData);
            } catch (e) {
              console.error("Error parsing detail image:", e);
              setDetailImages([]);
            }
          }

          if (blog.detail_img1) {
            try {
              detailImageData1 = Array.isArray(blog.detail_img1) ? blog.detail_img1 : JSON.parse(blog.detail_img1);
              setDetailImages1(detailImageData1);
            } catch (e) {
              console.error("Error parsing detail image:", e);
              setDetailImages1([]);
            }
          }

          if (blog.detail_img2) {
            try {
              detailImageData2 = Array.isArray(blog.detail_img2) ? blog.detail_img2 : JSON.parse(blog.detail_img2);
              setDetailImages2(detailImageData2);
            } catch (e) {
              console.error("Error parsing detail image:", e);
              setDetailImages2([]);
            }
          }


          setBlogFormData({
            date: blog.date || "",
            image: blog.image || "",
            heading: blog.heading || "",
            author: blog.author || "",
            sub_heading: blog.sub_heading || "",
            slug: blog.slug || "",
            banner_image: blog.banner_image || "",
            title: blog.title || "",
            breadcrum: blog.breadcrum || "",
            detail_img: blog.detail_img || "",
            detail_heading: blog.detail_heading || "",
            detail_author: blog.detail_author || "",
            detail_date: blog.detail_date || "",
            detail_desc: blog.detail_desc || "",
            quote: blog.quote || "",
            qauthor: blog.qauthor || "",
            detail_heading2: blog.detail_heading2 || "",
            detail_desc2: blog.detail_desc2 || "",
            detail_img1: blog.detail_img1 || "",
            detail_img2: blog.detail_img2 || "",
            applications: blog.applications || [],
            conclusions: blog.conclusions || "",
            tags: blog.tags || [],
            meta_title: blog.meta_title || "",
            meta_desc: blog.meta_desc || "",
            status: blog.status || 1,
            ip: blog.ip || "",
            created_at: blog.created_at || "",
            updated_at: blog.updated_at || ""
          });

        } else {
          toast.error("Blog not found");
          navigate("/cms/pages/web_blog");
        }
      } catch (error) {
        console.error("Error fetching blog:", error);
        toast.error("Error loading blog data: " + error.message);
        navigate("/cms/pages/web_blog");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBlog();
    }
  }, [id, navigate]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBlogFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "title" && { slug: generateSlug(value) }),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    if (!blogFormData.title.trim()) {
      toast.error("Please enter a blog title");
      setSaving(false);
      return;
    }

    if (!blogFormData.detail_desc.trim()) {
      toast.error("Please enter a description");
      setSaving(false);
      return;
    }
    if (!blogFormData.meta_title.trim()) {
      toast.error("Please enter meta title");
      setSaving(false);
      return;
    }
    if (!blogFormData.slug.trim()) {
      toast.error("Please enter a URL slug");
      setSaving(false);
      return;
    }

    try {
      console.log("Updating blog data:", blogFormData);

      // ✅ Keep all image fields as arrays (not single strings)
      const submitData = {
        ...blogFormData,
        banner_image: Array.isArray(bannerImages) ? bannerImages : [bannerImages],
        image: Array.isArray(Images) ? Images : [Images],
        detail_img: Array.isArray(detailImages) ? detailImages : [detailImages],
        detail_img1: Array.isArray(detailImages1) ? detailImages1 : [detailImages1],
        detail_img2: Array.isArray(detailImages2) ? detailImages2 : [detailImages2],
        status: Number(blogFormData.status),
      };

      console.log("Submit data (with arrays):", submitData);

      const response = await fetch(
        `${import.meta.env.VITE_CMS_URL}api/update/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submitData),
        }
      );

      const result = await response.json();
      console.log("Update blog response:", result);

      if (result.status) {
        toast.success("Blog updated successfully!");
        navigate("/cms/pages/web_blog");
      } else {
        toast.error(result.message || "Failed to update blog");
      }
    } catch (error) {
      console.error("Error updating blog:", error);
      toast.error("Error updating blog: " + error.message);
    } finally {
      setSaving(false);
    }
  };


  // Loading state
  if (loading) {
    return (
      <div>
        <PageHeader
          currentpage="Edit Blog"
          activepage="Pages"
          mainpage="Web Blog"
        />
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mb-4"></div>
            <p>Loading blog data...</p>
          </div>
        </div>
      </div>
    );
  }

  // Render file manager conditionally
  if (managerOpener === 1) {
    return (
      <Filemanagermain
        file={bannerImages}
        fileSetter={setBannerImages}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={1920 / 560}
        type="image"
      />
    );
  } else if (managerOpener === 2) {
    return (
      <Filemanagermain
        file={Images}
        fileSetter={setImages}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={740 / 400}
        type="image"
      />
    );
  } else if (managerOpener === 3) {
    return (
      <Filemanagermain
        file={detailImages}
        fileSetter={setDetailImages}
        openSetter={setManagerOpener}
        maxFiles={10}
        ratio={16 / 9}
        type="image"
      />
    );
  }
  else if (managerOpener === 4) {
    return (
      <Filemanagermain
        file={detailImages1}
        fileSetter={setDetailImages1}
        openSetter={setManagerOpener}
        maxFiles={10}
        ratio={16 / 9}
        type="image"
      />
    );
  }
  else if (managerOpener === 5) {
    return (
      <Filemanagermain
        file={detailImages2}
        fileSetter={setDetailImages2}
        openSetter={setManagerOpener}
        maxFiles={10}
        ratio={16 / 9}
        type="image"
      />
    );
  }



  return (
    <div>
      <div className="flex items-center mb-4">
        <button
          onClick={() => navigate('/cms/pages/web_blog')}
          className="flex items-center gap-2 mt-5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Blogs
        </button>
      </div>
      <PageHeader
        currentpage="Edit Blog"
        activepage="Pages"
        mainpage="Web Blog"
      />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => navigate("/cms/pages/web_blog")}
                  className="ti-btn ti-btn-sm mr-3 p-2 rounded-full"
                  style={{ backgroundColor: '#5A66F1', color: 'white' }}
                >
                  <i className="ri-arrow-left-line"></i>
                </button>
                <h5 className="box-title">Edit Blog - {blogFormData.title || 'Loading...'}</h5>
              </div>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-12 gap-x-6">
          {/* Left Column - Basic Information */}
          <div className="col-span-12 xxl:col-span-12">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Basic Information</h5>
                <p className="text-sm text-gray-500 mt-2">
                  Fill in the essential blog details. Fields marked with * are required.
                </p>
              </div>

              <div className="box-body space-y-5">
                {/* Title */}
                <div>
                  <label className="ti-form-label">Blog Name *</label>
                  <input
                    type="text"
                    name="title"
                    value={blogFormData.title}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Blog name"
                    required
                  />
                </div>

                 <div>
                  <label className="ti-form-label">Blog Heading *</label>
                  <input
                    type="text"
                    name="heading"
                    value={blogFormData.heading}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Blog heading"
                    required
                  />
                </div>

                 <div>
                  <label className="ti-form-label">Blog Subheading *</label>
                  <input
                    type="text"
                    name="sub_heading"
                    value={blogFormData.sub_heading}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Blog subheading"
                    required
                  />
                </div>


                 <div>
                  <label className="ti-form-label">Author Name *</label>
                  <input
                    type="text"
                    name="author"
                    value={blogFormData.author}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Blog author"
                    required
                  />
                </div>


                 <div>
                  <label className="ti-form-label">Author Details *</label>
                  <input
                    type="text"
                    name="title"
                    value={blogFormData.title}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Blog name"
                    required
                  />
                </div>
                

                <div>
                  <label className="ti-form-label">
                    Short Description <span className="text-red-500">*</span>
                  </label>

                  <SunEditor
                    className="ht-250"
                    height="260"
                    setContents={blogFormData.short_des || ""}
                    name="short_des"
                    onChange={(value) =>
                      setBlogFormData((prev) => ({ ...prev, short_des: value }))
                    }
                    setOptions={{
                      buttonList: [
                        ["undo", "redo"],
                        ["font", "fontSize"],
                        ["paragraphStyle", "blockquote"],
                        [
                          "bold",
                          "underline",
                          "italic",
                          "strike",
                          "subscript",
                          "superscript",
                        ],
                        ["fontColor", "hiliteColor"],
                        ["align", "list", "lineHeight"],
                        ["outdent", "indent"],
                        ["table", "horizontalRule", "link", "image", "video"],
                        ["preview", "print"],
                        ["removeFormat"],
                      ],
                      font: [
                        "Arial",
                        "Comic Sans MS",
                        "Courier New",
                        "Georgia",
                        "Impact",
                        "Tahoma",
                        "Times New Roman",
                        "Trebuchet MS",
                        "Verdana",
                        "Poppins",
                        "Montserrat",
                        "Roboto",
                        "Lato",
                        "Open Sans",
                        "Raleway",
                        "Playfair Display",
                        "Merriweather",
                        "Oswald",
                        "Nunito",
                        "Quicksand",
                        "Ubuntu",
                        "Dancing Script",
                      ],
                      defaultTag: "div",
                      minHeight: "300px",
                      showPathLabel: false,
                      attributesWhitelist: {
                        all: "style",
                        table: "cellpadding|width|cellspacing|height|style",
                        tr: "valign|style",
                        td: "styleinsert|height|style",
                        img: "title|alt|src|style",
                      },
                    }}
                  />
                </div>


                {/* URL Slug */}
                <div>
                  <label className="ti-form-label">URL Slug *</label>
                  <input
                    type="text"
                    name="slug"
                    value={blogFormData.slug}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Auto-generated from title"
                    required
                  />
                  <small className="text-gray-500">
                    URL friendly version of the title
                  </small>
                </div>


                {/* Status */}
                <div>
                  <label className="ti-form-label">Status</label>
                  <select
                    name="status"
                    value={blogFormData.status}
                    onChange={handleInputChange}
                    className="ti-form-select"
                  >
                    <option value={1}>Active</option>
                    <option value={0}>Inactive</option>
                  </select>
                </div>

                {/* Meta Title */}
                <div>
                  <label className="ti-form-label">Meta Title *</label>
                  <input
                    type="text"
                    name="meta_title"
                    value={blogFormData.meta_title}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter meta title"
                    required
                  />
                </div>

                {/* Meta Description */}
                <div>
                  <label className="ti-form-label">Meta Description *</label>
                  <textarea
                    name="meta_desc"
                    value={blogFormData.meta_desc}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    rows="3"
                    placeholder="Enter meta description"
                    required
                  />
                </div>
              </div>
            </div>



          </div>

          {/* Right Column - Dynamic Content & Media */}

        </div>

        {/* Media Upload Section */}
        <div className="grid grid-cols-12 gap-6 mt-6">

          <div className="col-span-12 md:col-span-6">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Detail Image</h5>
              </div>

              <div className="box-body">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setManagerOpener(3)}
                    className="ti-btn ti-btn-primary w-full"
                  >
                    {detailImages.length > 0 ? "Change Detail Image" : "Select Detail Image"}
                  </button>

                  {detailImages.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${detailImages[0]}`}
                        className="w-full h-48 object-cover border rounded"
                        alt="Detail Image"
                      />
                      <button
                        type="button"
                        onClick={() => setDetailImages([])}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full 
                w-6 h-6 flex items-center justify-center hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/*  Image (right) */}
          <div className="col-span-12 md:col-span-6">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Blog Image</h5>
              </div>

              <div className="box-body">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setManagerOpener(2)}
                    className="ti-btn ti-btn-primary w-full"
                  >
                    {Images.length > 0 ? "Change Image" : "Select Image"}
                  </button>

                  {Images.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${Images[0]}`}
                        className="w-full h-48 object-cover border rounded"
                        alt="image"
                      />
                      <button
                        type="button"
                        onClick={() => setImages([])}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full 
                w-6 h-6 flex items-center justify-center hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-6">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Detail Image1</h5>
              </div>

              <div className="box-body">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setManagerOpener(4)}
                    className="ti-btn ti-btn-primary w-full"
                  >
                    {detailImages1.length > 0 ? "Change Detail Image" : "Select Detail Image"}
                  </button>

                  {detailImages1.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${detailImages1[0]}`}
                        className="w-full h-48 object-cover border rounded"
                        alt="Detail Image"
                      />
                      <button
                        type="button"
                        onClick={() => setDetailImages1([])}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full 
                w-6 h-6 flex items-center justify-center hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div><div className="col-span-12 md:col-span-6">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Detail Image2</h5>
              </div>

              <div className="box-body">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setManagerOpener(5)}
                    className="ti-btn ti-btn-primary w-full"
                  >
                    {detailImages2.length > 0 ? "Change Detail Image" : "Select Detail Image"}
                  </button>

                  {detailImages2.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${detailImages2[0]}`}
                        className="w-full h-48 object-cover border rounded"
                        alt="Detail Image"
                      />
                      <button
                        type="button"
                        onClick={() => setDetailImages2([])}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full 
                w-6 h-6 flex items-center justify-center hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Banner Image</h5>
              </div>

              <div className="box-body">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setManagerOpener(1)}
                    className="ti-btn ti-btn-primary w-full"
                  >
                    {bannerImages.length > 0 ? "Change Banner Image" : "Select Banner Image"}
                  </button>

                  {bannerImages.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${bannerImages[0]}`}
                        className="w-full h-48 object-cover border rounded"
                        alt="Banner"
                      />
                      <button
                        type="button"
                        onClick={() => setBannerImages([])}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full 
                w-6 h-6 flex items-center justify-center hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>

        </div>


        {/* Submit Button */}
        <div className="text-end mt-6">
          <button
            type="submit"
            className="ti-btn ti-btn-primary"
            disabled={saving}
          >
            {saving ? (
              <>
                <i className="ri-loader-2-line animate-spin"></i>
                Updating...
              </>
            ) : (
              <>
                <i className="ri-save-line"></i>
                Update Blog
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BlogEdit;