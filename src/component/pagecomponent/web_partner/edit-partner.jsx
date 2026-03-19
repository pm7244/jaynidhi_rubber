import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


const EditPartner = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [values, setValues] = useState({
    name: "",
    description: "",
    image: "",
    status: 1
  });
  
  const [partnerImage, setPartnerImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPartnerData();
  }, [id]);

  const fetchPartnerData = async () => {
    try {
      console.log("Fetching partner with ID:", id);
      console.log("API URL:", `${import.meta.env.VITE_CMS_URL}api/getbyidpartner/${id}`);
      
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidpartner/${id}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("API Response:", data);
      
      if (data.status && data.data) {
        // Backend returns data as array, get first item
        const partnerData = Array.isArray(data.data) ? data.data[0] : data.data;
        console.log("Partner data:", partnerData);
        
        if (!partnerData) {
          toast.error("Partner not found");
          navigate("/cms/pages/web_partner");
          return;
        }
        
        // Parse image from JSON string
        let imageData = [];
        try {
          if (partnerData.image) {
            imageData = JSON.parse(partnerData.image);
          }
        } catch (parseError) {
          console.warn("Error parsing image JSON:", parseError);
          // If parsing fails, treat as single image
          if (partnerData.image) {
            imageData = [partnerData.image];
          }
        }
        
        setPartnerImage(imageData);
        setValues({
          name: partnerData.name || "",
          description: partnerData.description || "",
          image: partnerData.image || "",
          status: partnerData.status || 1
        });
      } else {
        console.error("API returned error:", data);
        toast.error(data.message || "Partner not found");
        navigate("/cms/pages/web_partner");
      }
    } catch (error) {
      console.error("Error fetching partner data:", error);
      toast.error("Failed to fetch partner data: " + error.message);
      navigate("/cms/pages/web_partner");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  // Update values when image state changes
  useEffect(() => {
    if (partnerImage && partnerImage.length > 0) {
      setValues(prev => ({ ...prev, image: JSON.stringify(partnerImage) }));
    } else {
      setValues(prev => ({ ...prev, image: "" }));
    }
  }, [partnerImage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!values.name.trim()) {
      toast.error("Partner name is required");
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidpartner/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        toast.success("Partner updated successfully");
        navigate("/cms/pages/web_partner");
      } else {
        toast.error("Failed to update partner");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while updating partner");
    }
  };

  const handleCancel = () => {
    navigate("/cms/pages/web_partner");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2">Loading partner data...</span>
      </div>
    );
  }

  return managerOpener ? (
    <Filemanagermain
      file={partnerImage}
      fileSetter={setPartnerImage}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={632/408}
      type="image"
    />
  ) : (
    <div>
      <PageHeader currentpage="Edit Partner" activepage="Web Partner" mainpage="Edit Partner" />
      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12 xxl:col-span-12">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Edit Partner</h5>
            </div>
            <div className="box-body space-y-5">
              {/* Partner Name */}
              <div>
                <label className="ti-form-label">Partner Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter Partner Name"
                  required
                />
              </div>

            {/* Description */}
                <div>
                  <label className="ti-form-label">Description</label>

                  <SunEditor
                    setContents={values.description || ""} // current value
                    onChange={(value) =>
                      setValues((prev) => ({ ...prev, description: value }))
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

              {/* Partner Image */}
              <div>
                <label className="ti-form-label">Partner Image</label>
                <div className="space-y-2">
                  <button
                    type="button"
                    className="ti-btn ti-btn-outline-primary w-full"
                    onClick={() => setManagerOpener(true)}
                  >
                    {partnerImage.length > 0 ? "Change Partner Image" : "Select Partner Image"}
                  </button>
                  {partnerImage.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${partnerImage[0]}`}
                        className="w-full h-32 object-cover"
                        alt="Partner"
                      />
                      <button
                        type="button"
                        onClick={() => setPartnerImage([])}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="ti-form-label">Status</label>
                <Select
                  classNamePrefix="react-select"
                  value={{
                    value: values.status,
                    label: values.status === 1 ? "Active" : "Inactive"
                  }}
                  options={[
                    { value: 1, label: "Active" },
                    { value: 0, label: "Inactive" },
                  ]}
                  onChange={(selected) =>
                    setValues((prev) => ({ ...prev, status: selected.value }))
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-12 mt-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-footer bg-transparent">
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="ti-btn ti-btn-light"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="ti-btn ti-btn-primary"
                >
                  Update Partner
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditPartner;
