import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";

const EditService = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [serviceFormData, setServiceFormData] = useState({
    title: "",
    short_des: "",
    description: "",
    banner_image: "",
    slug: "",
    image: "",
    icon: "",
    meta_title: "",
    meta_desc: "",
    status: 1
  });


  const [serviceImage, setServiceImage] = useState([]);
  const [bannerImage, setBannerImage] = useState([]);
  const [serviceIcon, setServiceIcon] = useState([]);


  const [managerOpener, setManagerOpener] = useState(false);
  const [loading, setLoading] = useState(true);


  // Fetch service data
  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidservice/${id}`);
        const result = await response.json();

        if (result.status && result.data && result.data.length > 0) {
          const service = result.data[0];
          setServiceFormData({
            title: service.title || "",
            short_des: service.short_des || "",
            description: service.description || "",
            slug: service.slug || "",
            image: service.image || "",
            banner_image: service.banner_image || "",
            icon: service.icon || "",
            meta_title: service.meta_title || "",
            meta_desc: service.meta_desc || "",
            status: service.status || 1,
          });

          // Parse arrays from JSON strings
          try {
            if (service.icon) {
              const iconData = JSON.parse(service.icon);
              setServiceIcon(Array.isArray(iconData) ? iconData : [service.icon]);
            }

            if (service.image) {
              const imageData = JSON.parse(service.image);
              setServiceImage(Array.isArray(imageData) ? imageData : [service.image]);
            }

            if (service.banner_image) {
              const BannerimageData = JSON.parse(service.banner_image);
              setBannerImage(Array.isArray(BannerimageData) ? BannerimageData : [service.banner_image]);
            }

          } catch (parseError) {
            console.warn("Error parsing JSON fields, using as strings:", parseError);
            if (service.image) setServiceImage([service.image]);
            if (service.banner_image) setBannerImage([service.banner_image]);

            if (service.icon) setServiceIcon([service.icon]);
          }
        } else {
          toast.error("Service not found");
          navigate("/cms/pages/web_service");
        }
      } catch (error) {
        console.error("Error fetching service:", error);
        toast.error("Error loading service data");
        navigate("/cms/pages/web_service");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchService();
    }
  }, [id, navigate]);

  // Generate slug from title
  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setServiceFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'title' && { slug: generateSlug(value) })
    }));
  };


  // Update form data when images change
  useEffect(() => {
    if (serviceIcon.length > 0) {
      setServiceFormData(prev => ({ ...prev, icon: JSON.stringify(serviceIcon) }));
    } else {
      setServiceFormData(prev => ({ ...prev, icon: "" }));
    }
  }, [serviceIcon]);

  useEffect(() => {
    if (serviceImage.length > 0) {
      setServiceFormData(prev => ({ ...prev, image: JSON.stringify(serviceImage) }));
    } else {
      setServiceFormData(prev => ({ ...prev, image: "" }));
    }
  }, [serviceImage]);


  useEffect(() => {
    if (bannerImage.length > 0) {
      setServiceFormData(prev => ({ ...prev, banner_image: JSON.stringify(bannerImage) }));
    } else {
      setServiceFormData(prev => ({ ...prev, banner_image: "" }));
    }
  }, [bannerImage]);



  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Prepare data for submission
      const submitData = {
        ...serviceFormData
      };

      console.log("Submit data:", submitData);

      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidservice/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();

      if (result.status) {
        toast.success("Service updated successfully");
        navigate("/cms/pages/web_service");
      } else {
        toast.error(result.message || "Failed to update service");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while updating service");
    }
  };

  // Handle cancel
  const handleCancel = () => {
    navigate("/cms/pages/web_service");
  };

  const statusOptions = [
    { value: 1, label: "Active" },
    { value: 0, label: "Inactive" }
  ];

  if (loading) {
    return (
      <div>
        <PageHeader currentpage="Edit Service" activepage="Pages" mainpage="Web Service" />
        <div className="flex justify-center items-center h-64">
          <div className="text-lg">Loading...</div>
        </div>
      </div>
    );
  }

  return managerOpener === 1 ? (
    <Filemanagermain
      file={serviceIcon}
      fileSetter={setServiceIcon}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={1 / 1}
      type="image"
    />
  ) : managerOpener === 2 ? (
    <Filemanagermain
      file={serviceImage}
      fileSetter={setServiceImage}
      openSetter={setManagerOpener}
      maxFiles={5}
      ratio={740 / 400}
      type="image"
    />
  ) : managerOpener === 3 ? (
    <Filemanagermain
      file={bannerImage}
      fileSetter={setBannerImage}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={1920 / 560}
      type="image"
    />
  ) : (
    <div>
      <div className="flex items-center mb-4">
        <button
          onClick={() => navigate('/cms/pages/web_service')}
          className="flex items-center gap-2 mt-5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Services
        </button>
      </div>
      <PageHeader currentpage="Edit Service" activepage="Pages" mainpage="Web Service" />

      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Edit Service</h5>
            </div>
            <div className="box-body">
              <form onSubmit={handleSubmit}
                className="space-y-5"
              >
                {/* Title */}
                <div>
                  <label className="ti-form-label">Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={serviceFormData.title}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter service title"
                    required
                  />
                </div>

                {/* Slug */}
                <div>
                  <label className="ti-form-label">Slug *</label>
                  <input
                    type="text"
                    name="slug"
                    value={serviceFormData.slug}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter service slug"
                    required
                  />
                </div>

                {/* Short Description */}
                <div>
                  <label className="ti-form-label">Short Description</label>

                  <SunEditor
                    setContents={serviceFormData.short_des || ""} // current value
                    onChange={(value) =>
                      setServiceFormData((prev) => ({ ...prev, short_des: value }))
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


                {/* Description */}
                <div>
                  <label className="ti-form-label">Description</label>

                  <SunEditor
                    setContents={serviceFormData.description || ""} // current value
                    onChange={(value) =>
                      setServiceFormData((prev) => ({ ...prev, description: value }))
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


                {/* Icon */}
                <div>
                  <label className="ti-form-label">Icon</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(1)}
                    >
                      {serviceIcon.length > 0 ? "Change Icon" : "Select Icon"}
                    </button>
                    {serviceIcon.length > 0 && (
                      <div className="relative">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${serviceIcon[0]}`}
                          className="w-20 h-20 rounded-sm object-cover border"
                          alt="Icon"
                        />
                        <button
                          type="button"
                          onClick={() => setServiceIcon([])}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>





                {/* Service Image */}
                <div>
                  <label className="ti-form-label">Service Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(2)}
                    >
                      {serviceImage.length > 0 ? "Change Image" : "Select  Image"}
                    </button>
                    {serviceImage.length > 0 && (
                      <div className="relative">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${serviceImage[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="Cover"
                        />
                        <button
                          type="button"
                          onClick={() => setServiceImage([])}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Banner Image */}
                <div>
                  <label className="ti-form-label">Banner Image</label>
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




                {/* Meta Title */}
                <div>
                  <label className="ti-form-label">Meta Title</label>
                  <input
                    type="text"
                    name="meta_title"
                    value={serviceFormData.meta_title}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter meta title for SEO"
                  />
                </div>

                {/* Meta Description */}
                <div>
                  <label className="ti-form-label">Meta Description</label>
                  <textarea
                    name="meta_desc"
                    value={serviceFormData.meta_desc}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter meta description for SEO"
                    rows={3}
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="ti-form-label">Status</label>
                  <Select
                    value={statusOptions.find(option => option.value === serviceFormData.status)}
                    onChange={(selectedOption) =>
                      setServiceFormData(prev => ({ ...prev, status: selectedOption.value }))
                    }
                    options={statusOptions}
                    className="ti-form-select"
                    classNamePrefix="react-select"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="ti-btn ti-btn-primary"
                  >
                    Update Service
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

export default EditService;
