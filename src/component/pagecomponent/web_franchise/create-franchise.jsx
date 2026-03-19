import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


const CreateFranchise = () => {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: "",
    description: "",
    image: "",
    status: 1
  });

  const [franchiseImage, setFranchiseImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  // Update values when image state changes
  React.useEffect(() => {
    if (franchiseImage && franchiseImage.length > 0) {
      setValues(prev => ({ ...prev, image: JSON.stringify(franchiseImage) }));
    } else {
      setValues(prev => ({ ...prev, image: "" }));
    }
  }, [franchiseImage]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!values.name.trim()) {
      toast.error("Franchise name is required");
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/createfranchise`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        toast.success("Franchise created successfully");
        navigate("/cms/pages/web_franchise");
      } else {
        toast.error("Failed to create franchise");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while creating franchise");
    }
  };

  const handleCancel = () => {
    navigate("/cms/pages/web_franchise");
  };

  return managerOpener ? (
    <Filemanagermain
      file={franchiseImage}
      fileSetter={setFranchiseImage}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={370 / 460}
      type="image"
    />
  ) : (
    <div>
      <PageHeader currentpage="Create Franchise" activepage="Web Franchise" mainpage="Create Franchise" />
      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12 xxl:col-span-12">
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Create New Franchise</h5>
            </div>
            <div className="box-body space-y-5">
              {/* Franchise Name */}
              <div>
                <label className="ti-form-label">Franchise Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter Franchise Name"
                  required
                />
              </div>

               {/* Description */}
                  <div>
                    <label className="ti-form-label">Description</label>

                    <SunEditor
                      setContents={values.description || ""}
                      onChange={(value) =>
                        setValues((prev) => ({ ...prev, description: value }))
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



              {/* Franchise Image */}
              <div>
                <label className="ti-form-label">Franchise Image</label>
                <div className="space-y-2">
                  <button
                    type="button"
                    className="ti-btn ti-btn-outline-primary w-full"
                    onClick={() => setManagerOpener(true)}
                  >
                    {franchiseImage.length > 0 ? "Change Franchise Image" : "Select Franchise Image"}
                  </button>
                  {franchiseImage.length > 0 && (
                    <div className="relative inline-block">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${franchiseImage[0]}`}
                        className="w-32 h-32 rounded object-cover border"
                        alt="Franchise"
                      />
                      <button
                        type="button"
                        onClick={() => setFranchiseImage([])}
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
                  Create Franchise
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateFranchise;
