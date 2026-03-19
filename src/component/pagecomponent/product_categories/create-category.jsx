import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


// ------------------ Create Project ------------------
const CreateCategory = () => {
  const navigate = useNavigate();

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
  const [saving, setSaving] = useState(false);


  // Generate product_cat_slug from title
  const generateSlug = (title) =>
    title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");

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

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    if (!categoryFormData.cat_name.trim()) {
      toast.error("Please enter a category name");
      setSaving(false);
      return;
    }

    if (!categoryFormData.product_cat_slug.trim()) {
      toast.error("Please enter a URL product_cat_slug");
      setSaving(false);
      return;
    }

    try {
      console.log("Creating category data:", categoryFormData);
     

      // Prepare data for submission - send arrays instead of JSON strings
      const submitData = {
        ...categoryFormData,
           cat_materials: JSON.stringify(materialsList),
        cat_industries: JSON.stringify(industriesList),
        cat_size: JSON.stringify(sizeList),

       
        banner_image: JSON.stringify(
          coverImages.map((img) =>
            img.replace(/^\/images\/about\//, "img/content/")
          )
        ),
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
      };

      console.log("Submit data:", submitData);

      const response = await fetch(
        `${import.meta.env.VITE_CMS_URL}api/createcategory`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submitData),
        }
      );
      const result = await response.json();
      console.log("Create category response:", result);

      if (result.status) {
        toast.success("Category created successfully!");
        navigate("/cms/pages/product_categories");
      } else {
        toast.error(result.message || "Failed to create category");
      }
    } catch (error) {
      console.error("Error creating category:", error);
      toast.error("Error creating category: " + error.message);
    } finally {
      setSaving(false);
    }
  };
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
          Back to Categories
        </button>
      </div>
      <PageHeader
        currentpage="Create Category"
        activepage="Pages"
        mainpage="Product Category"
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

                {/* Meta Title */}
                <div>
                  <label className="ti-form-label">Meta Title</label>
                  <input
                    type="text"
                    name="meta_title"
                    value={categoryFormData.meta_title}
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
                    value={categoryFormData.meta_des || ""}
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
                    value={categoryFormData.status}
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
                Creating...
              </>
            ) : (
              <>
                <i className="ri-add-line"></i>
                Create Category
              </>
            )}
          </button>
        </div>
      </form>




    </div>
  );
};

export default CreateCategory;