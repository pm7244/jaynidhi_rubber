import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


const EditProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();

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
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);


  // Generate slug from title
  const generateSlug = (product_name) => {
    return product_name
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };


  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        console.log("Fetching product with ID:", id);
        const response = await fetch(
          `${import.meta.env.VITE_CMS_URL}api/getbyidproduct/${id}`
        );
        const result = await response.json();

        console.log("Edit product response:", result);

        if (result.status && result.data) {
          const product = result.data[0] || result.data; // Handle both array and object responses

          // Parse JSON fields safely
          let bannerImageData = [];
          let productImageData = [];
          let IconData = [];


          // Parse hero_image
          if (product.banner_image) {
            try {
              bannerImageData = Array.isArray(product.banner_image) ? product.banner_image : JSON.parse(product.banner_image);
              setBannerImages(bannerImageData);
            } catch (e) {
              console.error("Error parsing banner image:", e);
              setBannerImages([]);
            }
          }

          // Parse product_image
          if (product.product_image) {
            try {
              productImageData = Array.isArray(product.product_image) ? product.product_image : JSON.parse(product.product_image);
              setProductImages(productImageData);
            } catch (e) {
              console.error("Error parsing product image:", e);
              setProductImages([]);
            }
          }

          // Parse list_img
          if (product.icon) {
            try {
              IconData = Array.isArray(product.icon) ? product.icon : JSON.parse(product.icon);
              setIcon(IconData);
            } catch (e) {
              console.error("Error parsing icon:", e);
              setIcon([]);
            }
          }



          setProductFormData({
            banner_image: product.banner_image || "",
            product_image: product.product_image || "",
            icon: product.icon || "",

            product_name: product.product_name || "",
            short_des: product.short_des || "",
            description: product.description || "",


            meta_title: product.meta_title || "",
            meta_des: product.meta_des || "",

            status: product.status || 1,
            slug: product.slug || "",


          });

        } else {
          toast.error("Product not found");
          navigate("/cms/pages/web_product");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        toast.error("Error loading product data: " + error.message);
        navigate("/cms/pages/web_product");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id, navigate]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "product_name" && { slug: generateSlug(value) }),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    if (!productFormData.product_name.trim()) {
      toast.error("Please enter a product title");
      setSaving(false);
      return;
    }
    if (!productFormData.short_des.trim()) {
      toast.error("Please enter a short description");
      setSaving(false);
      return;
    }
    if (!productFormData.description.trim()) {
      toast.error("Please enter a description");
      setSaving(false);
      return;
    }
    if (!productFormData.meta_title.trim()) {
      toast.error("Please enter meta title");
      setSaving(false);
      return;
    }
    if (!productFormData.slug.trim()) {
      toast.error("Please enter a URL slug");
      setSaving(false);
      return;
    }

    try {
      console.log("Updating product data:", productFormData);

      // ✅ Keep all image fields as arrays (not single strings)
      const submitData = {
        ...productFormData,
        banner_image: Array.isArray(bannerImages) ? bannerImages : [bannerImages],
        product_image: Array.isArray(productImages) ? productImages : [productImages],
        icon: Array.isArray(Icon) ? Icon : [Icon],
        status: Number(productFormData.status),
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
      console.log("Update product response:", result);

      if (result.status) {
        toast.success("Product updated successfully!");
        navigate("/cms/pages/web_product");
      } else {
        toast.error(result.message || "Failed to update product");
      }
    } catch (error) {
      console.error("Error updating product:", error);
      toast.error("Error updating product: " + error.message);
    } finally {
      setSaving(false);
    }
  };


  // Loading state
  if (loading) {
    return (
      <div>
        <PageHeader
          currentpage="Edit Product"
          activepage="Pages"
          mainpage="Web Product"
        />
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mb-4"></div>
            <p>Loading product data...</p>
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
        currentpage="Edit Product"
        activepage="Pages"
        mainpage="Web Product"
      />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => navigate("/cms/pages/web_product")}
                  className="ti-btn ti-btn-sm mr-3 p-2 rounded-full"
                  style={{ backgroundColor: '#5A66F1', color: 'white' }}
                >
                  <i className="ri-arrow-left-line"></i>
                </button>
                <h5 className="box-title">Edit Product - {productFormData.product_name || 'Loading...'}</h5>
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
                  Fill in the essential product details. Fields marked with * are required.
                </p>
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
                    placeholder="Enter project name"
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
    setContents={productFormData.short_des || ""}
    name="short_des"
    onChange={(value) =>
      setProductFormData((prev) => ({ ...prev, short_des: value }))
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


     <div>
  <label className="ti-form-label">
    Description <span className="text-red-500">*</span>
  </label>

  <SunEditor
    className="ht-250"
    height="260"
    setContents={productFormData.description || ""}
    name="description"
    onChange={(value) =>
      setProductFormData((prev) => ({ ...prev, description: value }))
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

                {/* Meta Title */}
                <div>
                  <label className="ti-form-label">Meta Title *</label>
                  <input
                    type="text"
                    name="meta_title"
                    value={productFormData.meta_title}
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
                    name="meta_des"
                    value={productFormData.meta_des}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    rows="2"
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

  {/* Banner Image (left) */}
  <div className="col-span-12 md:col-span-6">
     <div className="box">
      <div className="box-header">
        <h5 className="box-title">Icon</h5>
      </div>

      <div className="box-body">
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setManagerOpener(3)}
            className="ti-btn ti-btn-primary w-full"
          >
            {Icon.length > 0 ? "Change Icon" : "Select Icon"}
          </button>

          {Icon.length > 0 && (
            <div className="relative">
              <img
                src={`${import.meta.env.VITE_CMS_URL}api/transform/${Icon[0]}`}
                className="w-full h-48 object-cover border rounded"
                alt="Icon"
              />
              <button
                type="button"
                onClick={() => setIcon([])}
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

  {/* Product Image (right) */}
  <div className="col-span-12 md:col-span-6">
    <div className="box">
      <div className="box-header">
        <h5 className="box-title">Product Image</h5>
      </div>

      <div className="box-body">
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setManagerOpener(2)}
            className="ti-btn ti-btn-primary w-full"
          >
            {productImages.length > 0 ? "Change Product Image" : "Select Product Image"}
          </button>

          {productImages.length > 0 && (
            <div className="relative">
              <img
                src={`${import.meta.env.VITE_CMS_URL}api/transform/${productImages[0]}`}
                className="w-full h-48 object-cover border rounded"
                alt="Product"
              />
              <button
                type="button"
                onClick={() => setProductImages([])}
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

  {/* Icon (full width below) */}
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
                Update Project
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProduct;