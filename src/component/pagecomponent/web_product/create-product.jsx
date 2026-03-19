import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


// ------------------ Create Project ------------------
const CreateProduct = () => {
  const navigate = useNavigate();

  const [productFormData, setProductFormData] = useState({
    product_name: "",
    short_des: "",
    description:"",
    banner_image: "",
    status: 1,
    slug: "",
    meta_title: "",
    meta_des: "",
    icon: "",
    product_image: "",
  });

  const [bannerImages, setBannerImages] = useState([]);
  const [productImages, setProductImages] = useState([]);
  const [Icon, setIcon] = useState([]);



  const [managerOpener, setManagerOpener] = useState(0);
  const [saving, setSaving] = useState(false);


  // Generate slug from title
  const generateSlug = (title) =>
    title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");



  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "product_name" && { slug: generateSlug(value) }),
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    if (!productFormData.product_name.trim()) {
      toast.error("Please enter a product product name");
      setSaving(false);
      return;
    }
    if (!productFormData.short_des.trim()) {
      toast.error("Please enter a short description");
      setSaving(false);
      return;
    }
    if (!productFormData.description.trim()) {
      toast.error("Please enter a short description");
      setSaving(false);
      return;
    }

    if (!productFormData.slug.trim()) {
      toast.error("Please enter a URL slug");
      setSaving(false);
      return;
    }

    try {
      console.log("Creating product data:", productFormData);

      // Prepare data for submission - send arrays instead of JSON strings
      const submitData = {
        ...productFormData,
        banner_image: bannerImages,
        icon: Icon,
        product_image: productImages,
      };

      console.log("Submit data:", submitData);

      const response = await fetch(
        `${import.meta.env.VITE_CMS_URL}api/createproduct`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submitData),
        }
      );
      const result = await response.json();
      console.log("Create product response:", result);

      if (result.status) {
        toast.success("Product created successfully!");
        navigate("/cms/pages/web_product");
      } else {
        toast.error(result.message || "Failed to create product");
      }
    } catch (error) {
      console.error("Error creating product:", error);
      toast.error("Error creating product: " + error.message);
    } finally {
      setSaving(false);
    }
  };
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
        file={productImages}
        fileSetter={setProductImages}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={740 / 400}
        type="image"
      />
    );
  } else if (managerOpener === 3) {
    return (
      <Filemanagermain
        file={Icon}
        fileSetter={setIcon}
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
          onClick={() => navigate('/cms/pages/web_product')}
          className="flex items-center gap-2 mt-5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Products
        </button>
      </div>
      <PageHeader
        currentpage="Create Product"
        activepage="Pages"
        mainpage="Web Product"
      />

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-12 gap-x-6">
          {/* Left Column - Basic Information */}
          <div className="col-span-12 xxl:col-span-12">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Basic Information</h5>
              </div>
              <div className="box-body space-y-5">
                {/* Title */}
                <div>
                  <label className="ti-form-label">Product Name *</label>
                  <input
                    type="text"
                    name="product_name"
                    value={productFormData.product_name}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter product name"
                    required
                  />
                </div>

                {/* Short Description */}
                <div>
                  <label className="ti-form-label">
                    Short Description <span className="text-red-500">*</span>
                  </label>

                  <SunEditor
                    height="260px"
                    setContents={productFormData.short_des || ""}
                    onChange={(value) =>
                      setProductFormData((prev) => ({
                        ...prev,
                        short_des: value,
                      }))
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

      {/* Description */}
                <div>
                  <label className="ti-form-label">
                    Description <span className="text-red-500">*</span>
                  </label>

                  <SunEditor
                    height="260px"
                    setContents={productFormData.description || ""}
                    onChange={(value) =>
                      setProductFormData((prev) => ({
                        ...prev,
                        description: value,
                      }))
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


                {/* Slug */}
                <div>
                  <label className="ti-form-label">Slug </label>
                  <input
                    type="text"
                    name="slug"
                    value={productFormData.slug}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Auto-generated from title"
                    required
                  />
                  <small className="text-gray-500">
                    URL friendly version of the title
                  </small>
                </div>

                {/* Meta Title */}
                <div>
                  <label className="ti-form-label">Meta Title</label>
                  <input
                    type="text"
                    name="meta_title"
                    value={productFormData.meta_title}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Meta Title"
                  />
                </div>

                {/* Meta Description */}
                <div>
                  <label className="ti-form-label">Meta Description</label>
                  <textarea
                    name="meta_des"
                    value={productFormData.meta_des || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Meta Description"
                    rows="4"
                  />
                </div>




                {/* Status */}
                <div>
                  <label className="ti-form-label">Status</label>
                  <select
                    name="status"
                    value={productFormData.status}
                    onChange={handleInputChange}
                    className="ti-form-select"
                  >
                    <option value={1}>Active</option>
                    <option value={0}>Inactive</option>
                  </select>
                </div>

              </div>
            </div>




          </div>

        </div>

        {/* Media Upload Section */}
        <div className="grid grid-cols-12 gap-x-6 mt-6">
          {/* Hero Video */}
          <div className="col-span-12 xxl:col-span-6">


            {/* Hero Image */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Bannner Image</h5>
              </div>
              <div className="box-body">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      console.log("Banner Image button clicked");
                      setManagerOpener(1);
                    }}
                    className="ti-btn ti-btn-primary w-full"
                  >
                    {bannerImages.length > 0 ? "Change Banner Image" : "Select Banner Image"}
                  </button>

                  {bannerImages.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${bannerImages[0]}`}
                        className="w-full h-48 object-cover border rounded"
                        alt="banner"
                      />
                      <button
                        type="button"
                        onClick={() => setBannerImages([])}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Icon */}
          <div className="col-span-12 xxl:col-span-6">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Icon</h5>
              </div>
              <div className="box-body">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      console.log("Icon button clicked");
                      setManagerOpener(3);
                    }}
                    className="ti-btn ti-btn-primary w-full"
                  >
                    {Icon.length > 0 ? "Change Icon" : "Select Icon"}
                  </button>

                  {Icon.length > 0 && (
                    <div className="grid grid-cols-2 gap-4">
                      {Icon.map((Icon, index) => (
                        <div key={index} className="relative">
                          <img
                            src={`${import.meta.env.VITE_CMS_URL}api/transform/${Icon}`}
                            className="w-full h-32 object-cover border rounded"
                            alt={`Icon ${index + 1}`}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const newIcon = Icon.filter((_, i) => i !== index);
                              setIcon(newIcon);
                            }}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>



          </div>
        </div>


        {/* Media Upload Section */}
        <div className="grid grid-cols-12">

          {/* Product Image */}
          <div className="col-span-12">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Product Image</h5>
              </div>
              <div className="box-body">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      console.log("Product Image button clicked");
                      setManagerOpener(2);
                    }}
                    className="ti-btn ti-btn-primary w-full"
                  >
                    {productImages.length > 0 ? "Change Product Image" : "Select Product Image"}
                  </button>

                  {productImages.length > 0 && (
                    <div className="grid grid-cols-2 gap-4">
                      {productImages.map((productImages, index) => (
                        <div key={index} className="relative">
                          <img
                            src={`${import.meta.env.VITE_CMS_URL}api/transform/${productImages}`}
                            className="w-full h-32 object-cover border rounded"
                            alt={`Icon ${index + 1}`}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const newIcon = Icon.filter((_, i) => i !== index);
                              setProductImages(newproductImages);
                            }}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                          >
                            ×
                          </button>
                        </div>
                      ))}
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
                Creating...
              </>
            ) : (
              <>
                <i className="ri-add-line"></i>
                Create Product
              </>
            )}
          </button>
        </div>
      </form>




    </div>
  );
};

export default CreateProduct;