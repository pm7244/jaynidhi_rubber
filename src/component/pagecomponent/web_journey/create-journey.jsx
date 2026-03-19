import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


const CreateJourney = () => {
  const navigate = useNavigate();
  
  const [values, setValues] = useState({
     journey_title: "",
    journey_des: "",
    image: "",
    status: 1
  });
  
  const [Image, setImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  // Update values when image state changes
  React.useEffect(() => {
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
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/createjourney`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        toast.success("Journey created successfully");
        navigate("/cms/pages/web_journey");
      } else {
        toast.error("Failed to create journey");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while creating journey");
    }
  };

  const handleCancel = () => {
    navigate("/cms/pages/web_journey");
  };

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
      <PageHeader currentpage="Create Journey" activepage="Web Journey" mainpage="Create Journey" />
      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12 xxl:col-span-12">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Create New Journey</h5>
            </div>
            <div className="box-body space-y-5">
              {/* Journey Title */}
              <div>
                <label className="ti-form-label">Journey Title <span className="text-red-500">*</span></label>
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

              {/* Description */}
                  <div>
                    <label className="ti-form-label">Description</label>

                    <SunEditor
                      setContents={values.journey_des || ""}
                      onChange={(value) =>
                        setValues((prev) => ({ ...prev, journey_des: value }))
                      }
                      setOptions={{
                        height: 260,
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
                          ["removeFormat"],
                        ],
                        font: [
                          "Arial", "Comic Sans MS", "Courier New", "Georgia", "Impact", "Tahoma",
                          "Times New Roman", "Trebuchet MS", "Verdana", "Poppins", "Montserrat",
                          "Roboto", "Lato", "Open Sans", "Raleway", "Playfair Display",
                          "Merriweather", "Oswald", "Nunito", "Quicksand", "Ubuntu", "Dancing Script"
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
                  Create Journey
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateJourney;
