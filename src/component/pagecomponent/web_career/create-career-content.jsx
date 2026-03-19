import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Select from "react-select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import SunEditor from "suneditor-react";
import Filemanagermain from "../fileManager/filemanagermain";


const CreateCareerContent = () => {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    job_type: "",
    job_name: "",
    place: "",
    job_overview: "",
    responsibilities: "",
    qualifications: "",
    why_title: "",
    why_join: "",
    how_apply: "",
    sort_order: 0,
    banner_image: "",
    career_image: "",
    apply_date: "",
    number_vacancies: 0,
    slug: "",
    meta_title: "",
    meta_des: "",
    status: 1,
  });


  const [selectedDate, setSelectedDate] = useState(null);

  const [bannerImage, setBannerImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);
  const [careerImage, setCareerImage] = useState([]);


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => {
      const newState = { ...prev, [name]: value };
      if (name === "job_name") {
        newState.slug = value
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/\?/g, "-");
      }
      return newState;
    });
  };

  const addTag = () => {
    if (newTag.trim()) {
      setTag(prev => [...prev, newTag.trim()]);
      setNewTag("");
    }
  };

  const removeTag = (index) => {
    setTag(prev => prev.filter((_, i) => i !== index));
  };


  useEffect(() => {
    if (bannerImage.length > 0) {
      setValues(prev => ({ ...prev, banner_image: JSON.stringify(bannerImage) }));
    } else {
      setValues(prev => ({ ...prev, banner_image: "" }));
    }
  }, [bannerImage]);

  useEffect(() => {
    if (careerImage.length > 0) {
      setValues(prev => ({ ...prev, career_image: JSON.stringify(careerImage) }));
    } else {
      setValues(prev => ({ ...prev, career_image: "" }));
    }
  }, [careerImage]);


  const handleSubmit = () => {
    // Validation
    if (!values.job_name.trim()) {
      toast.error("Please enter a title");
      return;
    }

  

    // Prepare payload
    const payload = {
      ...values,
    };

    console.log("Creating career with payload:", payload);
    // console.log("Job tags Array:", tag);

    fetch(`${import.meta.env.VITE_CMS_URL}api/createcareer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.status) {
          toast.success("Career content created successfully");
          navigate("/cms/pages/web_career");
        } else {
          toast.error(result.message || "Failed to create career content");
        }
      })
      .catch((err) => {
        console.error("Create error:", err);
        toast.error("Failed to create career content");
      });
  };

  const handleCancel = () => {
    navigate("/cms/pages/web_career");
  };

  return managerOpener === 2 ? (
      <Filemanagermain
        file={bannerImage}
        fileSetter={setBannerImage}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={1920 / 560}
        type="image"
      />
    ) :
    managerOpener === 1 ? (
      <Filemanagermain
        file={careerImage}
        fileSetter={setCareerImage}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={648 / 520}
        type="image"
      />
    ) :(<div>
      <div className="flex items-center mb-4">
        <button
          onClick={() => navigate('/cms/pages/web_career')}
          className="flex items-center gap-2 mt-5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Careers
        </button>
      </div>
      <PageHeader currentpage="Create Career Content" activepage="Pages" mainpage="Web Career" />

      <div className="grid grid-cols-12 gap-x-6">
        {/* Left Column */}
        <div className="col-span-12 xxl:col-span-12">
          {/* Basic Information */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Basic Information</h5>
            </div>
            <div className="box-body space-y-5">
            
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
            
              <div>
                <label className="ti-form-label">Job Title *</label>
                <input
                  type="text"
                  name="job_name"
                  value={values.job_name}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter job title"
                  required
                />
              </div>

              
              <div>
                <label className="ti-form-label">Why Section Title *</label>
                <input
                  type="text"
                  name="why_title"
                  value={values.why_title}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter why title"
                  required
                />
              </div>

              {/* Slug */}
              <div>
                <label className="ti-form-label">Slug</label>
                <input
                  type="text"
                  name="slug"
                  value={values.slug}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Auto-generated slug"
                  disabled
                />
              </div>

                            {/* Location */}
              <div>
                <label className="ti-form-label">Location</label>
                <input
                  type="text"
                  name="place"
                  value={values.place}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter job location"
                />
              </div>

              {/* Date Display */}
              <div>
                <label className="ti-form-label">Apply Display</label>
                <DatePicker
                  selected={selectedDate}
                  onChange={(date) => {
  setSelectedDate(date);
  setValues(prev => ({
    ...prev,
    apply_date: date ? date.toISOString().split("T")[0] : ""
  }));
}}

                  dateFormat="MMMM d, yyyy"
                  className="ti-form-input"
                  placeholderText="Select posting date"
                  isClearable
                />
              </div>

              {/* Job Type */}
              <div>
                <label className="ti-form-label">Job Type</label>
                <select
                  name="job_type"
                  value={values.job_type}
                  onChange={handleInputChange}
                  className="ti-form-select"
                >
                  <option value="">Select job type</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              {/* Experience */}
              <div>
                <label className="ti-form-label">Number Of Vaccancies</label>
                <input
                  type="text"
                  name="number_vacancies"
                  value={values.number_vacancies}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="e.g., 2,3"
                />
              </div>

              <div>
                <label className="ti-form-label">Sort Order</label>
                <input
                  type="text"
                  name="sort_order"
                  value={values.sort_order}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="e.g., 2,3"
                />
              </div>


                              {/* Banner Image */}
                <div>
                  <label className="ti-form-label">Career Banner Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(2)}
                    >
                      {bannerImage.length > 0 ? "Change Image" : "Select Image"}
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

                {/* Career Image */}
                <div>
                  <label className="ti-form-label">Career Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(1)}
                    >
                      {careerImage.length > 0 ? "Change Image" : "Select Image"}
                    </button>
                    {careerImage.length > 0 && (
                      <div className="relative">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${careerImage[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="Cover"
                        />
                        <button
                          type="button"
                          onClick={() => setCareerImage([])}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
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

      
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">

          {/* Description */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Job Overview</h5>
            </div>
            <div className="box-body">
              <SunEditor
                setContents={values.job_overview || ""}
                onChange={(value) =>
                  setValues((prev) => ({ ...prev, job_overview: value }))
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
                    "Arial", "Comic Sans MS", "Courier New", "Georgia", "Impact", "Tahoma",
                    "Times New Roman", "Trebuchet MS", "Verdana", "Poppins", "Montserrat",
                    "Roboto", "Lato", "Open Sans", "Raleway", "Playfair Display",
                    "Merriweather", "Oswald", "Nunito", "Quicksand", "Ubuntu",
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

          </div>



          {/* Description */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Job Qualifications</h5>
            </div>
            <div className="box-body">
              <SunEditor
                setContents={values.qualifications || ""}
                onChange={(value) =>
                  setValues((prev) => ({ ...prev, qualifications: value }))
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
                    "Arial", "Comic Sans MS", "Courier New", "Georgia", "Impact", "Tahoma",
                    "Times New Roman", "Trebuchet MS", "Verdana", "Poppins", "Montserrat",
                    "Roboto", "Lato", "Open Sans", "Raleway", "Playfair Display",
                    "Merriweather", "Oswald", "Nunito", "Quicksand", "Ubuntu",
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

          </div>


          {/* Description */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Job Responsibilities</h5>
            </div>
            <div className="box-body">
              <SunEditor
                setContents={values.responsibilities || ""}
                onChange={(value) =>
                  setValues((prev) => ({ ...prev, responsibilities: value }))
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
                    "Arial", "Comic Sans MS", "Courier New", "Georgia", "Impact", "Tahoma",
                    "Times New Roman", "Trebuchet MS", "Verdana", "Poppins", "Montserrat",
                    "Roboto", "Lato", "Open Sans", "Raleway", "Playfair Display",
                    "Merriweather", "Oswald", "Nunito", "Quicksand", "Ubuntu",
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

          </div>

       <div className="box">
            <div className="box-header">
              <h5 className="box-title">Why You join?</h5>
            </div>
            <div className="box-body">
              <SunEditor
                setContents={values.why_join || ""}
                onChange={(value) =>
                  setValues((prev) => ({ ...prev, why_join: value }))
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
                    "Arial", "Comic Sans MS", "Courier New", "Georgia", "Impact", "Tahoma",
                    "Times New Roman", "Trebuchet MS", "Verdana", "Poppins", "Montserrat",
                    "Roboto", "Lato", "Open Sans", "Raleway", "Playfair Display",
                    "Merriweather", "Oswald", "Nunito", "Quicksand", "Ubuntu",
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

          </div>


     

</div>


      <div className="box">
            <div className="box-header">
              <h5 className="box-title">How to Apply</h5>
            </div>
            <div className="box-body">
              <SunEditor
                setContents={values.how_apply || ""}
                onChange={(value) =>
                  setValues((prev) => ({ ...prev, how_apply: value }))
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
                    "Arial", "Comic Sans MS", "Courier New", "Georgia", "Impact", "Tahoma",
                    "Times New Roman", "Trebuchet MS", "Verdana", "Poppins", "Montserrat",
                    "Roboto", "Lato", "Open Sans", "Raleway", "Playfair Display",
                    "Merriweather", "Oswald", "Nunito", "Quicksand", "Ubuntu",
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
</div>


          {/* Status */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Status</h5>
            </div>
            <div className="box-body">
              <Select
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

          {/* Meta Information */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Meta Information</h5>
            </div>
            <div className="box-body space-y-5">
              {/* Meta Title */}
              <div>
                <label className="ti-form-label">Meta Title</label>
                <input
                  type="text"
                  name="meta_title"
                  value={values.meta_title}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter meta title"
                />
              </div>

              {/* Meta Description */}
              <div>
                <label className="ti-form-label">Meta Description</label>
                <textarea
                  name="meta_des"
                  value={values.meta_des}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter meta description"
                  rows="3"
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
                  Create Career Content
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    );
};

export default CreateCareerContent;
