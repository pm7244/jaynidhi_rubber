import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";

const FormSection = ({ title, subtitle, children }) => (
  <div className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm">
    <div className="mb-4">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
    </div>
    <div className="grid grid-cols-12 gap-5">{children}</div>
  </div>
);


const EditBrand = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [brandFormData, setBrandFormData] = useState({
    brand_name: "",
    short_des: "",
    description: "",
    brand_image: "",
    banner_image: "",
    icon: "",
    title: "",
    subtitle: "",
    tagline: "",
    slug: "",
    meta_title: "",
    meta_des: "",
    status: 1,
  });


  const [brandImage, setBrandImage] = useState([]);
  const [bannerImage, setBannerImage] = useState([]);
  const [Icon, setIcon] = useState([]);

  const [faq, setFaq] = useState([]);
  const [newFaqHeading, setNewFaqHeading] = useState("");
  const [newFaqDes, setNewFaqDes] = useState("");

  const [managerOpener, setManagerOpener] = useState(false);
  const [loading, setLoading] = useState(true);


  // Fetch brand data
  useEffect(() => {
    const fetchBrand = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/brand/getbyid/${id}`);
        const result = await response.json();

        if (result.status && result.data && result.data.length > 0) {
          const brand = result.data[0];

          const parseArray = (val) => {
            try {
              if (!val) return [];
              const parsed = typeof val === "string" ? JSON.parse(val) : val;
              return Array.isArray(parsed) ? parsed : [parsed];
            } catch {
              return [];
            }
          };




          // const faq_ques = parseArray(brand.faq_ques);
          // const faq_ans = parseArray(brand.faq_ans);

          // const mergedFaq = faq_ques.map((num, i) => ({
          //   number: num,
          //   heading: faq_ans[i] || "",
          // }));

          // setFaq(mergedFaq);

          setBrandFormData({
            brand_name: brand.brand_name || "",
            short_des: brand.short_des || "",
            description: brand.description || "",
            brand_image: brand.brand_image || "",
            banner_image: brand.banner_image || "",
            icon: brand.icon || "",
            title: brand.title || "",
            subtitle: brand.subtitle || "",
            tagline: brand.tagline || "",
            slug: brand.slug || "",
            meta_title: brand.meta_title || "",
            meta_des: brand.meta_des || "",
            status: brand.status ?? 1,
          });


          // Parse arrays from JSON strings
          try {
            if (brand.brand_image) {
              const brandImageData = JSON.parse(brand.brand_image);
              setBrandImage(Array.isArray(brandImageData) ? brandImageData : [brand.brand_image]);
            }

            if (brand.icon) {
              const iconData = JSON.parse(brand.icon);
              setIcon(Array.isArray(iconData) ? iconData : [brand.icon]);
            }


            if (brand.banner_image) {
              const BannerimageData = JSON.parse(brand.banner_image);
              setBannerImage(Array.isArray(BannerimageData) ? BannerimageData : [brand.banner_image]);
            }

          } catch (parseError) {
            console.warn("Error parsing JSON fields, using as strings:", parseError);
            if (brand.icon) setIcon([brand.icon]);
            if (brand.banner_image) setBannerImage([brand.banner_image]);
            if (brand.brand_image) setBrandImage([brand.brand_image]);
          }
        } else {
          toast.error("Brand not found");
          navigate("/cms/pages/web_brand");
        }
      } catch (error) {
        console.error("Error fetching brand:", error);
        toast.error("Error loading brand data");
        navigate("/cms/pages/web_brand");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBrand();
    }
  }, [id, navigate]);

  // Generate slug from title
  const generateSlug = (brand_name) => {
    return brand_name
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBrandFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'brand_name' && { slug: generateSlug(value) })
    }));
  };



  // Update form data when images change
  useEffect(() => {
    if (Icon.length > 0) {
      setBrandFormData(prev => ({ ...prev, icon: JSON.stringify(Icon) }));
    } else {
      setBrandFormData(prev => ({ ...prev, icon: "" }));
    }
  }, [Icon]);



  useEffect(() => {
    if (brandImage.length > 0) {
      setBrandFormData(prev => ({ ...prev, brand_image: JSON.stringify(brandImage) }));
    } else {
      setBrandFormData(prev => ({ ...prev, brand_image: "" }));
    }
  }, [brandImage]);


  useEffect(() => {
    if (bannerImage.length > 0) {
      setBrandFormData(prev => ({ ...prev, banner_image: JSON.stringify(bannerImage) }));
    } else {
      setBrandFormData(prev => ({ ...prev, banner_image: "" }));
    }
  }, [bannerImage]);

  // const addFaq = () => {
  //   if (
  //     !newFaqHeading.trim() ||
  //     !newFaqDes.trim()
  //   ) {
  //     return;
  //   }

  //   setFaq(prev => [
  //     ...prev,
  //     {
  //       number: newFaqHeading.trim(),
  //       heading: newFaqDes.trim(),
  //     },
  //   ]);

  //   setNewFaqHeading("");
  //   setNewFaqDes("");
  // };



  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();


    // const faqHeading = faq.map(f => f.number);
    // const faqDes = faq.map(f => f.heading);


    try {
      // Prepare data for submission
      const submitData = {
        ...brandFormData,
        // faq_ques: JSON.stringify(faqHeading),
        // faq_ans: JSON.stringify(faqDes),

      };

      console.log("Submit data:", submitData);

      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/brand/update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();

      if (result.status) {
        toast.success("Brand updated successfully");
        navigate("/cms/pages/web_brand");
      } else {
        toast.error(result.message || "Failed to update brand");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while updating brand");
    }
  };

  // Handle cancel
  const handleCancel = () => {
    navigate("/cms/pages/web_brand");
  };

  const statusOptions = [
    { value: 1, label: "Active" },
    { value: 0, label: "Inactive" }
  ];

  if (loading) {
    return (
      <div>
        <PageHeader currentpage="Edit Brand" activepage="Pages" mainpage="Web Brand" />
        <div className="flex justify-center items-center h-64">
          <div className="text-lg">Loading...</div>
        </div>
      </div>
    );
  }

  return managerOpener === 1 ? (
    <Filemanagermain
      file={Icon}
      fileSetter={setIcon}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={1 / 1}
      type="image"
    />
  ) : managerOpener === 2 ? (
    <Filemanagermain
      file={brandImage}
      fileSetter={setBrandImage}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={600 / 650}
      type="image"
    />
  ) : managerOpener === 3 ? (
    <Filemanagermain
      file={bannerImage}
      fileSetter={setBannerImage}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={1920 / 550}
      type="image"
    />
  ) :
    (
      <div>
        <div className="flex items-center mb-4">
          <button
            onClick={() => navigate('/cms/pages/web_brand')}
            className="flex items-center gap-2 mt-5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Brands
          </button>
        </div>
        <PageHeader currentpage="Edit Brand" activepage="Pages" mainpage="Web Brand" />

        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Edit Brand</h5>
              </div>
              <div className="box-body">
                <form onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <FormSection title="Basic Information" subtitle="Core brand details">
                    <div className="col-span-12 md:col-span-12">
                      <label className="ti-form-label">Title *</label>
                      <input
                        type="text"
                        name="title"
                        value={brandFormData.title}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter page title"
                        required
                      />
                    </div>

                    <div className="col-span-12 md:col-span-12">
                      <label className="ti-form-label">Subtitle</label>
                      <input
                        type="text"
                        name="subtitle"
                        value={brandFormData.subtitle}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter Subtitle"
                        required
                      />
                    </div>

                    <div className="col-span-12 md:col-span-12">
                      <label className="ti-form-label">Tagline</label>
                      <input
                        type="text"
                        name="tagline"
                        value={brandFormData.tagline}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter tagline"

                      />
                    </div>


                  </FormSection>


                  <FormSection title="Brand Content" subtitle="Main description & headings">
                    <div className="col-span-12 md:col-span-6">
                      <label className="ti-form-label">Brand Name</label>
                      <input
                        type="text"
                        name="brand_name"
                        value={brandFormData.brand_name}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter Brand Name"

                      />
                    </div>

                    <div className="col-span-12 md:col-span-6">
                      <label className="ti-form-label">Slug *</label>
                      <input
                        type="text"
                        name="slug"
                        value={brandFormData.slug}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter brand slug"

                        required
                      />
                    </div>

                    <div className="col-span-12">
                      <label className="ti-form-label">Short Description</label>


                      <SunEditor
                        setContents={brandFormData.short_des || ""} // current value
                        onChange={(value) =>
                          setBrandFormData((prev) => ({ ...prev, short_des: value }))
                        }
                        setOptions={{
                          height: 260,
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

{/* 
                    <div className="col-span-6">
                      <label className="ti-form-label">Description</label>


                      <SunEditor
                        setContents={brandFormData.description || ""} // current value
                        onChange={(value) =>
                          setBrandFormData((prev) => ({ ...prev, description: value }))
                        }
                        setOptions={{
                          height: 260,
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
                    </div> */}
                  </FormSection>








                  {/* <details className="border rounded-lg p-4">
                      <summary className="font-semibold cursor-pointer">
                        FAQ
                      </summary>
                      <div className="w-full">
                        <label className="ti-form-label">Add Faq (Question + Answer)</label>

                        <div className="grid grid-cols-12 gap-3 items-end">
                          <div className="col-span-12 md:col-span-3">
                            <input
                              type="text"
                              value={newFaqHeading}
                              onChange={(e) => setNewFaqHeading(e.target.value)}
                              className="ti-form-input"
                              placeholder="FAQ Question"
                            />
                          </div>

                          <div className="col-span-12 md:col-span-7">
                            <input
                              type="text"
                              value={newFaqDes}
                              onChange={(e) => setNewFaqDes(e.target.value)}
                              className="ti-form-input"
                              placeholder="FAQ Answer"
                            />
                          </div>

                          <div className="col-span-12 md:col-span-2">
                            <button
                              type="button"
                              onClick={addFaq}
                              className="ti-btn ti-btn-primary w-full"
                            >
                              Add
                            </button>
                          </div>
                        </div>

                        <ul className="mt-4 space-y-2">
                          {faq.map((item, index) => (
                            <li
                              key={index}
                              className="flex justify-between items-center bg-gray-100 p-3 rounded"
                            >
                              <div>
                                <p className="font-semibold">{item.number}</p>
                                <p className="text-sm text-gray-600">{item.heading}</p>
                              </div>

                              <button
                                className="ti-btn ti-btn-danger ti-btn-sm"
                                onClick={() =>
                                  setFaq(prev => prev.filter((_, i) => i !== index))
                                }
                              >
                                ×
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </details> */}

                  <FormSection title="Images" subtitle="Brand & banner images">
                    {/* <div className="col-span-12 md:col-span-6">
                      <div>
                        <label className="ti-form-label">Icon</label>
                        <div className="space-y-2">
                          <button
                            type="button"
                            className="ti-btn ti-btn-outline-primary w-full"
                            onClick={() => setManagerOpener(1)}
                          >
                            {Icon.length > 0 ? "Change Icon" : "Select Icon"}
                          </button>
                          {Icon.length > 0 && (
                            <div className="relative">
                              <img
                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${Icon[0]}`}
                                className="w-full h-32 rounded-sm object-cover border"
                                alt="Icon"
                              />
                              <button
                                type="button"
                                onClick={() => setIcon([])}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                              >
                                ×
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                    </div> */}





                    <div className="col-span-12 md:col-span-6">
                      <div>
                        <label className="ti-form-label">Brand Image</label>
                        <div className="space-y-2">
                          <button
                            type="button"
                            className="ti-btn ti-btn-outline-primary w-full"
                            onClick={() => setManagerOpener(2)}
                          >
                            {brandImage.length > 0 ? "Change Image" : "Select  Image"}
                          </button>
                          {brandImage.length > 0 && (
                            <div className="relative">
                              <img
                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${brandImage[0]}`}
                                className="w-full h-32 rounded-sm object-cover border"
                                alt="Cover"
                              />
                              <button
                                type="button"
                                onClick={() => setBrandImage([])}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                              >
                                ×
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                    </div>

                    <div className="col-span-12 md:col-span-6">
                      <div>
                        <label className="ti-form-label">Brand Banner Image</label>
                        <div className="space-y-2">
                          <button
                            type="button"
                            className="ti-btn ti-btn-outline-primary w-full"
                            onClick={() => setManagerOpener(3)}
                          >
                            {bannerImage.length > 0 ? "Change Image" : "Select  Image"}
                          </button>
                          {bannerImage.length > 0 && (
                            <div className="relative">
                              <img
                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${bannerImage[0]}`}
                                className="w-full h-32 rounded-sm object-cover border"
                                alt="Cover"
                              />
                              <button
                                type="button"
                                onClick={() => setBannerImage([])}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                              >
                                ×
                              </button>
                            </div>
                          )}
                        </div>
                      </div>


                    </div>
                  </FormSection>

                  <FormSection title="SEO & Status">
                    <div className="col-span-12 md:col-span-6">
                      <label className="ti-form-label">Meta Title</label>
                      <input
                        type="text"
                        name="meta_title"
                        value={brandFormData.meta_title}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter meta title for SEO"

                      />
                    </div>

                    <div className="col-span-12 md:col-span-6">
                      <label className="ti-form-label">Status</label>
                      <Select
                        value={statusOptions.find(o => o.value === brandFormData.status)}
                        onChange={(opt) =>
                          setBrandFormData(prev => ({ ...prev, status: opt.value }))
                        }
                        options={statusOptions}
                      />
                    </div>

                    <div className="col-span-12">
                      <label className="ti-form-label">Meta Description</label>
                      <textarea
                        name="meta_des"
                        value={brandFormData.meta_des}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter meta description for SEO"

                        rows={3}
                      />
                    </div>
                  </FormSection>


                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="ti-btn ti-btn-primary"
                    >
                      Update Brand
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="ti-btn ti-btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
};

export default EditBrand;
