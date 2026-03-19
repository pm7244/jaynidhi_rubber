import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


const EditCategory = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [categoryFormData, setCategoryFormData] = useState({
    product_id: "",
    cat_name: "",
    short_des: "",
    product_cat_slug: "",
    sort_order: "",
    cat_image: "",
    banner_image: "",
    banner_details_image: "",
    cat_title: "",
    cat_des: "",
    cat_materials: "",
    cat_industries: "",
    cat_size: "",
    status: 1,
    meta_title: "",
    meta_des: "",
  });

  const [coverImages, setCoverImages] = useState([]);
  const [productImages, setProductImages] = useState([]);
  const [bannerImages, setBannerImages] = useState([]);

  const [materialsList, setMaterialsList] = useState([]);
  const [newMaterial, setNewMaterial] = useState("");

  const [industriesList, setIndustriesList] = useState([]);
  const [newIndustry, setNewIndustry] = useState("");

  const [sizeList, setSizeList] = useState([]);
  const [newSize, setNewSize] = useState("");

  const [managerOpener, setManagerOpener] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Generate product_cat_slug from title
  const generateSlug = (cat_name) => {
    return cat_name
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const parseArray = (val) => {
    try {
      if (!val) return [];
      const parsed = typeof val === "string" ? JSON.parse(val) : val;
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      return [];
    }
  };

  // Fetch product data
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        console.log("Fetching category with ID:", id);
        const response = await fetch(
          `${import.meta.env.VITE_CMS_URL}api/getbyidcategory/${id}`
        );
        const result = await response.json();

        console.log("Edit category response:", result);

        if (result.status && result.data) {
          const category = result.data[0] || result.data; // Handle both array and object responses

          // Parse JSON fields safely
          let coverImageData = [];
          let productImageData = [];
          let bannerImageData = [];

          // Parse hero_image
          if (category.banner_image) {
            try {
              coverImageData = Array.isArray(category.banner_image) ? category.banner_image : JSON.parse(category.banner_image);
              setCoverImages(coverImageData);
            } catch (e) {
              console.error("Error parsing cover image:", e);
              setCoverImages([]);
            }
          }

          // Parse cat_image
          if (category.cat_image) {
            try {
              productImageData = Array.isArray(category.cat_image) ? category.cat_image : JSON.parse(category.cat_image);
              setProductImages(productImageData);
            } catch (e) {
              console.error("Error parsing product image:", e);
              setProductImages([]);
            }
          }

          // Parse cat_image
          if (category.banner_details_image) {
            try {
              bannerImageData = Array.isArray(category.banner_details_image) ? category.banner_details_image : JSON.parse(category.banner_details_image);
              setBannerImages(bannerImageData);
            } catch (e) {
              console.error("Error parsing banner detail image:", e);
              setBannerImages([]);
            }
          }

        

// Parse JSON safely from API (category may have strings or arrays)
setMaterialsList(parseArray(category.cat_materials));
setIndustriesList(parseArray(category.cat_industries));
setSizeList(parseArray(category.cat_size));

          setCategoryFormData({
            product_id: category.product_id || "",
            cat_name: category.cat_name || "",
            short_des: category.short_des || "",
            product_cat_slug: category.product_cat_slug || "",
            sort_order: category.sort_order || "",

            cat_image: category.cat_image || "",
            banner_image: category.banner_image || "",
            banner_details_image: category.banner_details_image || "",

            cat_title: category.cat_title || "",
            cat_des: category.cat_des || "",
            cat_materials: category.cat_materials || "",
            cat_industries: category.cat_industries || "",
            cat_size: category.cat_size || "",

            meta_title: category.meta_title || "",
            meta_des: category.meta_des || "",

            status: category.status ?? 1,
          });

        } else {
          toast.error("Category not found");
          navigate("/cms/pages/product_categories");
        }
      } catch (error) {
        console.error("Error fetching category:", error);
        toast.error("Error loading category data: " + error.message);
        navigate("/cms/pages/product_categories");
      } finally {
        setLoading(false);
      }
    };


    if (id) {
      fetchCategory();
    }
  }, [id, navigate]);


  useEffect(() => {
  setCategoryFormData((prev) => ({
    ...prev,
    cat_materials: JSON.stringify(materialsList),
    cat_industries: JSON.stringify(industriesList),
    cat_size: JSON.stringify(sizeList),
  }));
}, [materialsList, industriesList, sizeList]);

 const addMaterial = () => {
  if (!newMaterial.trim()) return;
  setMaterialsList(prev => [...prev, newMaterial.trim()]);
  setNewMaterial("");
};
const removeMaterial = (index) => {
  setMaterialsList(prev => prev.filter((_, i) => i !== index));
};

const addIndustry = () => {
  if (!newIndustry.trim()) return;
  setIndustriesList(prev => [...prev, newIndustry.trim()]);
  setNewIndustry("");
};
const removeIndustry = (index) => {
  setIndustriesList(prev => prev.filter((_, i) => i !== index));
};

const addSize = () => {
  if (!newSize.trim()) return;
  setSizeList(prev => [...prev, newSize.trim()]);
  setNewSize("");
};
const removeSize = (index) => {
  setSizeList(prev => prev.filter((_, i) => i !== index));
};
  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCategoryFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "cat_name" && { product_cat_slug: generateSlug(value) }),
    }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    if (!categoryFormData.cat_name.trim()) {
      toast.error("Please enter a category title");
      setSaving(false);
      return;
    }
    if (!categoryFormData.short_des.trim()) {
      toast.error("Please enter a short description");
      setSaving(false);
      return;
    }

    if (!categoryFormData.meta_title.trim()) {
      toast.error("Please enter meta title");
      setSaving(false);
      return;
    }
    if (!categoryFormData.product_cat_slug.trim()) {
      toast.error("Please enter a URL product_cat_slug");
      setSaving(false);
      return;
    }


    try {
      console.log("Updating category data:", categoryFormData);
      // const parameterList = parameters.map(p => p.cat_materials);
      // const maximumValueList = parameters.map(p => p.cat_industries);
      // const industryList = parameters.map(p => p.cat_size);


      // ✅ Keep all image fields as arrays (not single strings)
      const submitData = {

        ...categoryFormData,
        // banner_image: Array.isArray(coverImages) ? coverImages : [coverImages],
        // cat_image: Array.isArray(productImages) ? productImages : [productImages],

 cat_materials: JSON.stringify(materialsList),
  cat_industries: JSON.stringify(industriesList),
  cat_size: JSON.stringify(sizeList),
        // cat_materials: JSON.stringify(parameterList),
        // cat_industries: JSON.stringify(maximumValueList),
        // cat_size: JSON.stringify(industryList),

        cat_image: JSON.stringify(
          productImages.map((img) =>
            img.replace(/^\/images\/about\//, "img/content/")
          )
        ),

        banner_details_image: JSON.stringify(
          bannerImages.map((img) =>
            img.replace(/^\/images\/about\//, "img/content/")
          )
        ),


        banner_image: JSON.stringify(
          coverImages.map((img) =>
            img.replace(/^\/images\/about\//, "img/content/")
          )
        ),
        status: Number(categoryFormData.status),
      };

      console.log("Submit data (with arrays):", submitData);

      const response = await fetch(
        `${import.meta.env.VITE_CMS_URL}api/updatebyidcategory/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submitData),
        }
      );

      const result = await response.json();
      console.log("Update category response:", result);

      if (result.status) {
        toast.success("category updated successfully!");
        navigate("/cms/pages/product_categories");
      } else {
        toast.error(result.message || "Failed to update category");
      }
    } catch (error) {
      console.error("Error updating category:", error);
      toast.error("Error updating category: " + error.message);
    } finally {
      setSaving(false);
    }
  };


  // Loading state
  if (loading) {
    return (
      <div>
        <PageHeader
          currentpage="Edit Category"
          activepage="Pages"
          mainpage="Product Category"
        />
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mb-4"></div>
            <p>Loading category data...</p>
          </div>
        </div>
      </div>
    );
  }

  // Render file manager conditionally
  if (managerOpener === 1) {
    return (
      <Filemanagermain
        file={coverImages}
        fileSetter={setCoverImages}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={1920 / 550}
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
        ratio={600 / 650}
        type="image"
      />
    );
  }
  else if (managerOpener === 3) {
    return (
      <Filemanagermain
        file={bannerImages}
        fileSetter={setBannerImages}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={600 / 650}
        type="image"
      />
    );
  }

  return (
    <div>
      <div className="flex items-center mb-4">
        <button
          onClick={() => navigate('/cms/pages/product_categories')}
          className="flex items-center gap-2 mt-5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Category
        </button>
      </div>
      <PageHeader
        currentpage="Edit Category"
        activepage="Pages"
        mainpage="Product Category"
      />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => navigate("/cms/pages/product_categories")}
                  className="ti-btn ti-btn-sm mr-3 p-2 rounded-full"
                  style={{ backgroundColor: '#5A66F1', color: 'white' }}
                >
                  <i className="ri-arrow-left-line"></i>
                </button>
                <h5 className="box-title">Edit Category - {categoryFormData.cat_name || 'Loading...'}</h5>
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
                  Fill in the essential category details. Fields marked with * are required.
                </p>
              </div>
              <div className="box-body space-y-5">


                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  <div>
                    <label className="ti-form-label">Category Name *</label>
                    <input
                      type="text"
                      name="cat_name"
                      value={categoryFormData.cat_name}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter category name"
                      required
                    />
                  </div>

                  <div>
                    <label className="ti-form-label">Category Title *</label>
                    <input
                      type="text"
                      name="cat_title"
                      value={categoryFormData.cat_title}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter category Title"
                      required
                    />
                  </div>

                  {/* URL Slug */}
                  <div>
                    <label className="ti-form-label">URL Slug *</label>
                    <input
                      type="text"
                      name="product_cat_slug"
                      value={categoryFormData.product_cat_slug}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Auto-generated from title"
                      required
                    />
                    <small className="text-gray-500">
                      URL friendly version of the title
                    </small>
                  </div>




                  <div>
                    <label className="ti-form-label">Sort Order *</label>
                    <input
                      type="text"
                      name="sort_order"
                      value={categoryFormData.sort_order}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter Sort Order"
                      required
                    />
                  </div>


                  {/* Short Description */}
                  <div className="md:col-span-1">
                    <label className="ti-form-label">
                      Category Description <span className="text-red-500">*</span>
                    </label>
                    <SunEditor
                      className="ht-250"
                      height="260"
                      setContents={categoryFormData.cat_des || ""}
                      name="cat_des"
                      onChange={(value) =>
                        setCategoryFormData((prev) => ({ ...prev, cat_des: value }))
                      }
                      setOptions={{
                        buttonList: [
                          ["undo", "redo"],
                          ["font", "fontSize"],
                          ["paragraphStyle", "blockquote"],
                          ["bold", "underline", "italic", "strike", "subscript", "superscript"],
                          ["fontColor", "hiliteColor"],
                          ["align", "list", "lineHeight"],
                          ["outdent", "indent"],
                          ["table", "horizontalRule", "link", "image", "video"],
                          ["preview", "print"],
                          ["removeFormat"]
                        ],
                        font: [
                          "Arial", "Comic Sans MS", "Courier New", "Georgia", "Impact", "Tahoma", "Times New Roman",
                          "Trebuchet MS", "Verdana", "Poppins", "Montserrat", "Roboto", "Lato", "Open Sans", "Raleway",
                          "Playfair Display", "Merriweather", "Oswald", "Nunito", "Quicksand", "Ubuntu", "Dancing Script"
                        ],
                        defaultTag: "div",
                        minHeight: "300px",
                        showPathLabel: false,
                        attributesWhitelist: {
                          all: "style",
                          table: "cellpadding|width|cellspacing|height|style",
                          tr: "valign|style",
                          td: "styleinsert|height|style",
                          img: "title|alt|src|style"
                        },
                      }}
                    />
                  </div>




                  {/* Short Description */}
                  <div className="md:col-span-1">
                    <label className="ti-form-label">
                      Short Description <span className="text-red-500">*</span>
                    </label>
                    <SunEditor
                      className="ht-250"
                      height="260"
                      setContents={categoryFormData.short_des || ""}
                      name="short_des"
                      onChange={(value) =>
                        setCategoryFormData((prev) => ({ ...prev, short_des: value }))
                      }
                      setOptions={{
                        buttonList: [
                          ["undo", "redo"],
                          ["font", "fontSize"],
                          ["paragraphStyle", "blockquote"],
                          ["bold", "underline", "italic", "strike", "subscript", "superscript"],
                          ["fontColor", "hiliteColor"],
                          ["align", "list", "lineHeight"],
                          ["outdent", "indent"],
                          ["table", "horizontalRule", "link", "image", "video"],
                          ["preview", "print"],
                          ["removeFormat"]
                        ],
                        font: [
                          "Arial", "Comic Sans MS", "Courier New", "Georgia", "Impact", "Tahoma", "Times New Roman",
                          "Trebuchet MS", "Verdana", "Poppins", "Montserrat", "Roboto", "Lato", "Open Sans", "Raleway",
                          "Playfair Display", "Merriweather", "Oswald", "Nunito", "Quicksand", "Ubuntu", "Dancing Script"
                        ],
                        defaultTag: "div",
                        minHeight: "300px",
                        showPathLabel: false,
                        attributesWhitelist: {
                          all: "style",
                          table: "cellpadding|width|cellspacing|height|style",
                          tr: "valign|style",
                          td: "styleinsert|height|style",
                          img: "title|alt|src|style"
                        },
                      }}
                    />
                  </div>


                </div>

<details className="border rounded-lg p-4 mb-4">
  <summary className="font-semibold cursor-pointer">Materials</summary>
  <div className="grid grid-cols-12 gap-2 mt-2">
    <div className="col-span-8">
      <input
        type="text"
        value={newMaterial}
        onChange={(e) => setNewMaterial(e.target.value)}
        className="ti-form-input"
        placeholder="Add material"
      />
    </div>
    <div className="col-span-4">
      <button type="button" onClick={addMaterial} className="ti-btn ti-btn-primary w-full">
        Add Material
      </button>
    </div>
    <div className="col-span-12 flex flex-wrap gap-2 mt-2">
      {materialsList.map((item, index) => (
        <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-2">
          {item}
          <button onClick={() => removeMaterial(index)}>×</button>
        </span>
      ))}
    </div>
  </div>
</details>

<details className="border rounded-lg p-4 mb-4">
  <summary className="font-semibold cursor-pointer">Industries</summary>
  <div className="grid grid-cols-12 gap-2 mt-2">
    <div className="col-span-8">
      <input
        type="text"
        value={newIndustry}
        onChange={(e) => setNewIndustry(e.target.value)}
        className="ti-form-input"
        placeholder="Add industry"
      />
    </div>
    <div className="col-span-4">
      <button type="button" onClick={addIndustry} className="ti-btn ti-btn-primary w-full">
        Add Industry
      </button>
    </div>
    <div className="col-span-12 flex flex-wrap gap-2 mt-2">
      {industriesList.map((item, index) => (
        <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-2">
          {item}
          <button onClick={() => removeIndustry(index)}>×</button>
        </span>
      ))}
    </div>
  </div>
</details>

<details className="border rounded-lg p-4 mb-4">
  <summary className="font-semibold cursor-pointer">Sizes</summary>
  <div className="grid grid-cols-12 gap-2 mt-2">
    <div className="col-span-8">
      <input
        type="text"
        value={newSize}
        onChange={(e) => setNewSize(e.target.value)}
        className="ti-form-input"
        placeholder="Add size"
      />
    </div>
    <div className="col-span-4">
      <button type="button" onClick={addSize} className="ti-btn ti-btn-primary w-full">
        Add Size
      </button>
    </div>
    <div className="col-span-12 flex flex-wrap gap-2 mt-2">
      {sizeList.map((item, index) => (
        <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm flex items-center gap-2">
          {item}
          <button onClick={() => removeSize(index)}>×</button>
        </span>
      ))}
    </div>
  </div>
</details>

                {/* Status */}
                <div>
                  <label className="ti-form-label">Status</label>
                  <select
                    name="status"
                    value={categoryFormData.status}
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
                    value={categoryFormData.meta_title}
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
                    value={categoryFormData.meta_des}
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
          <div className="col-span-12 md:col-span-6">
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
                    {coverImages.length > 0 ? "Change Banner Image" : "Select Banner Image"}
                  </button>

                  {coverImages.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${coverImages[0]}`}
                        className="w-full h-48 object-cover border rounded"
                        alt="Banner"
                      />
                      <button
                        type="button"
                        onClick={() => setCoverImages([])}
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
                <h5 className="box-title">Banner Deatail Image</h5>
              </div>

              <div className="box-body">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setManagerOpener(3)}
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
                Update Category
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCategory;