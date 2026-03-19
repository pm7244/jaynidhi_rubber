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


const EditInfrastructure = () => {
  const navigate = useNavigate();
  const { id } = useParams();
console.log("Edit Page ID:", id);
  const [infrastructureFormData, setInfrastructureFormData] = useState({
  infrastructure_name: "",
  infrastructure_des: "",
  infrastructure_image: "",
  infrastructure_icon: "",
  status: 1,
});

  const [infrastructureImage, setInfrastructureImage] = useState([]);
  const [bannerImage, setBannerImage] = useState([]);
  const [Icon, setIcon] = useState([]);

  const [managerOpener, setManagerOpener] = useState(false);
  const [loading, setLoading] = useState(true);


  // Fetch infrastructure data
  useEffect(() => {
    const fetchInfrastructure = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidinfrastructure/${id}`);
        const result = await response.json();

        if (result.status && result.data && result.data.length > 0) {
          const infrastructure = result.data[0];

          const parseArray = (val) => {
            try {
              if (!val) return [];
              const parsed = typeof val === "string" ? JSON.parse(val) : val;
              return Array.isArray(parsed) ? parsed : [parsed];
            } catch {
              return [];
            }
          };


      setInfrastructureFormData({
  infrastructure_name: infrastructure.infrastructure_name || "",
  infrastructure_des: infrastructure.infrastructure_des || "",
  infrastructure_image: infrastructure.infrastructure_image || "",
  infrastructure_icon: infrastructure.infrastructure_icon || "",
  status: infrastructure.status ?? 1,
});

          // Parse arrays from JSON strings
          try {
            if (infrastructure.infrastructure_image) {
              const infrastructureImageData = JSON.parse(infrastructure.infrastructure_image);
              setInfrastructureImage(Array.isArray(infrastructureImageData) ? infrastructureImageData : [infrastructure.infrastructure_image]);
            }

            if (infrastructure.infrastructure_icon) {
              const iconData = JSON.parse(infrastructure.infrastructure_icon);
              setIcon(Array.isArray(iconData) ? iconData : [infrastructure.infrastructure_icon]);
            }


          } catch (parseError) {
            console.warn("Error parsing JSON fields, using as strings:", parseError);
            if (infrastructure.infrastructure_icon) setIcon([infrastructure.infrastructure_icon]);
            if (infrastructure.infrastructure_image) setInfrastructureImage([infrastructure.infrastructure_image]);
          }
        } else {
          toast.error("Infrastructure not found");
          navigate("/cms/pages/web_infrastructure");
        }
      } catch (error) {
        console.error("Error fetching infrastructure:", error);
        toast.error("Error loading infrastructure data");
        navigate("/cms/pages/web_infrastructure");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchInfrastructure();
    }
  }, [id, navigate]);

  // Generate slug from title
  const generateSlug = (infrastructure_name) => {
    return infrastructure_name
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInfrastructureFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'infrastructure_name' && { slug: generateSlug(value) })
    }));
  };



  // Update form data when images change
  useEffect(() => {
    if (Icon.length > 0) {
      setInfrastructureFormData(prev => ({ ...prev, infrastructure_icon: JSON.stringify(Icon) }));
    } else {
      setInfrastructureFormData(prev => ({ ...prev, infrastructure_icon: "" }));
    }
  }, [Icon]);



  useEffect(() => {
    if (infrastructureImage.length > 0) {
      setInfrastructureFormData(prev => ({ ...prev, infrastructure_image: JSON.stringify(infrastructureImage) }));
    } else {
      setInfrastructureFormData(prev => ({ ...prev, infrastructure_image: "" }));
    }
  }, [infrastructureImage]);





  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();


    
    try {
      // Prepare data for submission
      const submitData = {
        ...infrastructureFormData,

      };

      console.log("Submit data:", submitData);

      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidinfrastructure/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();

      if (result.status) {
        toast.success("Infrastructure updated successfully");
        navigate("/cms/pages/web_infrastructure");
      } else {
        toast.error(result.message || "Failed to update infrastructure");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while updating infrastructure");
    }
  };

  // Handle cancel
  const handleCancel = () => {
    navigate("/cms/pages/web_infrastructure");
  };

  const statusOptions = [
    { value: 1, label: "Active" },
    { value: 0, label: "Inactive" }
  ];

  if (loading) {
    return (
      <div>
        <PageHeader currentpage="Edit Infrastructure" activepage="Pages" mainpage="Web Infrastructure" />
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
      file={infrastructureImage}
      fileSetter={setInfrastructureImage}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={600 / 650}
      type="image"
    />
  ) :
   managerOpener === 3 ? (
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
            onClick={() => navigate('/cms/pages/web_infrastructure')}
            className="flex items-center gap-2 mt-5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Industries
          </button>
        </div>
        <PageHeader currentpage="Edit Infrastructure" activepage="Pages" mainpage="Web Infrastructure" />

        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Edit Infrastructure</h5>
              </div>
              <div className="box-body">
                <form onSubmit={handleSubmit}
                  className="space-y-5"
                >
           

                   <FormSection title="Infrastructure Content" subtitle="Main description & headings">
                    <div className="col-span-12 md:col-span-6">
                      <label className="ti-form-label">Infrastructure Name</label>
                      <input
                        type="text"
                        name="infrastructure_name"
                        value={infrastructureFormData.infrastructure_name}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter Infrastructure Name"

                      />
                    </div>

                    {/* <div className="col-span-12 md:col-span-6">
                      <label className="ti-form-label">Slug *</label>
                      <input
                        type="text"
                        name="slug"
                        value={infrastructureFormData.slug}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter infrastructure slug"

                        required
                      />
                    </div> */}

                    <div className="col-span-12">
                      <label className="ti-form-label">Infrastructure Description</label>


                      <SunEditor
                        setContents={infrastructureFormData.infrastructure_des || ""} // current value
                        onChange={(value) =>
                          setInfrastructureFormData((prev) => ({ ...prev, infrastructure_des: value }))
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

                  </FormSection>

                <FormSection title="Images" subtitle="Infrastructure & banner images">
                    <div className="col-span-12 md:col-span-6">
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

                    </div>


                    <div className="col-span-12 md:col-span-6">
                      <div>
                        <label className="ti-form-label">Infrastructure Image</label>
                        <div className="space-y-2">
                          <button
                            type="button"
                            className="ti-btn ti-btn-outline-primary w-full"
                            onClick={() => setManagerOpener(2)}
                          >
                            {infrastructureImage.length > 0 ? "Change Image" : "Select  Image"}
                          </button>
                          {infrastructureImage.length > 0 && (
                            <div className="relative">
                              <img
                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${infrastructureImage[0]}`}
                                className="w-full h-32 rounded-sm object-cover border"
                                alt="Cover"
                              />
                              <button
                                type="button"
                                onClick={() => setInfrastructureImage([])}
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


                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="ti-btn ti-btn-primary"
                    >
                      Update Infrastructure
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

export default EditInfrastructure;
