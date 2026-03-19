import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


const EditJourney = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [values, setValues] = useState({
    journey_title: "",
    journey_des: "",
    image: "",
    status: 1
  });
  
  const [Image, setImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJourneyData();
  }, [id]);

  const fetchJourneyData = async () => {
    try {
      console.log("Fetching journey with ID:", id);
      console.log("API URL:", `${import.meta.env.VITE_CMS_URL}api/getbyidjourney/${id}`);
      
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidjourney/${id}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("API Response:", data);
      
      if (data.status && data.data) {
        // Backend returns data as array, get first item
        const journeyData = Array.isArray(data.data) ? data.data[0] : data.data;
        console.log("Journey data:", journeyData);
        
        if (!journeyData) {
          toast.error("Journey not found");
          navigate("/cms/pages/web_journey");
          return;
        }
        
        // Parse image from JSON string
        let imageData = [];
        try {
          if (journeyData.image) {
            imageData = JSON.parse(journeyData.image);
          }
        } catch (parseError) {
          console.warn("Error parsing image JSON:", parseError);
          // If parsing fails, treat as single image
          if (journeyData.image) {
            imageData = [journeyData.image];
          }
        }
        
        setImage(imageData);
        setValues({
          journey_title: journeyData.journey_title || "",
          journey_des: journeyData.journey_des || "",
          image: journeyData.image || "",
          status: journeyData.status || 1
        });
      } else {
        console.error("API returned error:", data);
        toast.error(data.message || "Journey not found");
        navigate("/cms/pages/web_journey");
      }
    } catch (error) {
      console.error("Error fetching journey data:", error);
      toast.error("Failed to fetch journey data: " + error.message);
      navigate("/cms/pages/web_journey");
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
    if (Image && Image.length > 0) {
      setValues(prev => ({ ...prev, image: JSON.stringify(Image) }));
    } else {
      setValues(prev => ({ ...prev, image: "" }));
    }
  }, [Image]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!values.journey_title.trim()) {
      toast.error("Title is required");
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidjourney/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        toast.success("Journey updated successfully");
        navigate("/cms/pages/web_journey");
      } else {
        toast.error("Failed to update Journey");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while updating Journey");
    }
  };

  const handleCancel = () => {
    navigate("/cms/pages/web_journey");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2">Loading Journey data...</span>
      </div>
    );
  }

  return managerOpener ? (
    <Filemanagermain
      file={Image}
      fileSetter={setImage}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={370/460}
      type="image"
    />
  ) : (
    <div>
      <PageHeader currentpage="Edit Journey" activepage="Web Journey" mainpage="Edit Journey" />
      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12 xxl:col-span-12">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Edit Journey</h5>
            </div>
            <div className="box-body space-y-5">
              {/* Journey Name */}
              <div>
                <label className="ti-form-label">Journey Title<span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="journey_title"
                  value={values.journey_title}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter Journey Title"
                  required
                />
              </div>

              {/* <div>
                <label className="ti-form-label">Description</label>
                <input
                  type="text"
                  name="journey_des"
                  value={values.journey_des}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter Description"
                />
              </div> */}

               {/* Description */}
                <div>
                  <label className="ti-form-label">Description</label>

                  <SunEditor
                    setContents={values.journey_des || ""} // current value
                    onChange={(value) =>
                      setValues((prev) => ({ ...prev, journey_des: value }))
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


              {/* Image */}
              <div>
                <label className="ti-form-label">Image</label>
                <div className="space-y-2">
                  <button
                    type="button"
                    className="ti-btn ti-btn-outline-primary w-full"
                    onClick={() => setManagerOpener(true)}
                  >
                    {Image.length > 0 ? "Change Image" : "Select Image"}
                  </button>
                  {Image.length > 0 && (
                    <div className="relative inline-block">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${Image[0]}`}
                        className="w-32 h-32 rounded object-cover border"
                        alt="Journey"
                      />
                      <button
                        type="button"
                        onClick={() => setImage([])}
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
                  Update Journey
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditJourney;
