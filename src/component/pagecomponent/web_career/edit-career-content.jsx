import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Select from "react-select";
import DatePicker from "react-datepicker";
import SunEditor from "suneditor-react";
import Filemanagermain from "../fileManager/filemanagermain";
import "react-datepicker/dist/react-datepicker.css";


const EditCareerContent = () => {
  const navigate = useNavigate();
  const { id } = useParams();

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


  const [Banner, setBanner] = useState([]);
  const [CareerImage, setCareerImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);

  const [selectedDate, setSelectedDate] = useState(null);
  const [loading, setLoading] = useState(true);


  const parseArray = (val) => {
    try {
      if (!val) return [];
      const parsed = typeof val === "string" ? JSON.parse(val) : val;
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      return [];
    }
  };
  // Fetch career content data
  const fetchCareerContent = () => {
    console.log("Fetching career content with ID:", id);
    console.log("API URL:", `${import.meta.env.VITE_CMS_URL}api/getbyidcareer/${id}`);

    fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidcareer/${id}`)
      .then((res) => {
        console.log("Response status:", res.status);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("API Response:", data);
        if (data.status && data.data) {
          // Backend returns data as array, get first item
          const contentData = Array.isArray(data.data) ? data.data[0] : data.data;
          console.log("Career content data:", contentData);

          if (!contentData) {
            toast.error("Career content not found");
            navigate("/cms/pages/web_career");
            return;
          }
          setBanner(parseArray(contentData.banner_image));
          setCareerImage(parseArray(contentData.career_image));

setValues({
  job_type: contentData.job_type || "",
  job_name: contentData.job_name || "",
  place: contentData.place || "",
  job_overview: contentData.job_overview || "",
  responsibilities: contentData.responsibilities || "",
  qualifications: contentData.qualifications || "",
  why_title: contentData.why_title || "",
  why_join: contentData.why_join || "",
  how_apply: contentData.how_apply || "",
  sort_order: contentData.sort_order ?? 0,
  banner_image: contentData.banner_image || "",
  career_image: contentData.career_image || "",
  apply_date: contentData.apply_date || "",
  number_vacancies: contentData.number_vacancies ?? 0,
  slug: contentData.slug || "",
  meta_title: contentData.meta_title || "",
  meta_des: contentData.meta_des || "",
  status: contentData.status ?? 1,
});


          // Set date picker if apply_date exists
          if (contentData.apply_date) {
            const date = new Date(contentData.apply_date);
            if (!isNaN(date.getTime())) {
              setSelectedDate(date);
            }
          }

          // // Parse job tags
          // if (contentData.tag && contentData.tag !== 'null' && contentData.tag !== '') {
          //   try {
          //     // Handle case where it might be double-encoded JSON
          //     let parsedReq;
          //     if (typeof contentData.tag === 'string') {
          //       parsedReq = JSON.parse(contentData.tag);
          //       // If it's still a string after parsing, parse again
          //       if (typeof parsedReq === 'string') {
          //         parsedReq = JSON.parse(parsedReq);
          //       }
          //     } else {
          //       parsedReq = contentData.tag;
          //     }
          //     setJobTags(Array.isArray(parsedReq) ? parsedReq : []);
          //     console.log("Parsed job tags:", parsedReq);
          //   } catch (e) {
          //     console.error("Error parsing job tags:", e);
          //     console.log("Raw tag data:", contentData.tag);
          //     setJobTags([]);
          //   }
          // } else {
          //   setJobTags([]);
          // }


        } else {
          console.error("API returned error:", data);
          toast.error(data.message || "Career content not found");
          navigate("/cms/pages/web_career");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch career content:", err);
        toast.error("Failed to load career content: " + err.message);
        setLoading(false);
        navigate("/cms/pages/web_career");
      });
  };

  useEffect(() => {
    fetchCareerContent();
  }, [id]);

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



  useEffect(() => {
    console.log("Banner changed:", Banner);
    setValues((prev) => ({
      ...prev,
      banner_image: JSON.stringify(Banner),
    }));
  }, [Banner]);

    useEffect(() => {
    console.log("Career changed:", CareerImage);
    setValues((prev) => ({
      ...prev,
      career_image: JSON.stringify(CareerImage),
    }));
  }, [CareerImage]);

  


  const handleSubmit = () => {
    // Validation
    if (!values.job_name.trim()) {
      toast.error("Please enter a title");
      return;
    }

    if (!values.job_overview.trim()) {
      toast.error("Please enter a description");
      return;
    }

    // Prepare payload
    const payload = {
      ...values,
      banner_image: JSON.stringify(Banner),
      career_image: JSON.stringify(CareerImage),
      sort_order: parseInt(values.sort_order) || 0,
      number_vacancies: parseInt(values.number_vacancies) || 0,
    };

    console.log("Updating career content with payload:", payload);
    // console.log("Job Tags Array:", jobTags);
    console.log("Update URL:", `${import.meta.env.VITE_CMS_URL}api/updatebyidcareer/${id}`);

    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidcareer/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        console.log("Update response status:", res.status);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((result) => {
        console.log("Update result:", result);
        if (result.status) {
          toast.success("Career content updated successfully");
          navigate("/cms/pages/web_career");
        } else {
          toast.error(result.message || "Failed to update career content");
        }
      })
      .catch((err) => {
        console.error("Update error:", err);
        toast.error("Failed to update career content: " + err.message);
      });
  };

  const handleCancel = () => {
    navigate("/cms/pages/web_career");
  };

  if (loading) {


    return (
      <div>
        <PageHeader currentpage="Edit Career Content" activepage="Pages" mainpage="Web Career" />
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12">
            <div className="box">
              <div className="box-body">
                <div className="flex items-center justify-center h-64">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleFileManagerClose = () => setManagerOpener(false);

  // FileManager popups
  if (managerOpener === 1)
    return (
      <Filemanagermain
        file={Banner}
        fileSetter={setBanner}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={1920 / 550}
        type="image"
      />
    );

    if (managerOpener === 2)
    return (
      <Filemanagermain
        file={CareerImage}
        fileSetter={setCareerImage}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={648 / 520}
        type="image"
      />
    );


  return (
    <div>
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
      <PageHeader currentpage="Edit Career Content" activepage="Pages" mainpage="Web Career" />

      <div className="grid grid-cols-12 gap-x-6">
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
                      apply_date: selectedDate ? selectedDate.toISOString().split("T")[0] : ""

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

              <div>
                <label className="ti-form-label">Career Banner Image </label>
                <div className="space-y-2">
                  <button
                    type="button"
                    className="ti-btn ti-btn-outline-primary w-full"
                    onClick={() => setManagerOpener(1)}
                  >

                    {Banner.length > 0 ? "Change Image" : "Select Image"}
                  </button>
                  {Banner.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${Banner[0]}`}
                        className="w-full h-32 rounded-sm object-cover border"
                        alt="MV Image"
                        onError={(e) => (e.target.src = "/placeholder-image.png")}
                      />
                      <button
                        type="button"
                        onClick={() => setBanner([])}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              </div>
            

          
                        <div>
                <label className="ti-form-label">Career Image </label>
                <div className="space-y-2">
                  <button
                    type="button"
                    className="ti-btn ti-btn-outline-primary w-full"
                    onClick={() => setManagerOpener(2)}
                  >

                    {CareerImage.length > 0 ? "Change Image" : "Select Image"}
                  </button>
                  {CareerImage.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${CareerImage[0]}`}
                        className="w-full h-32 rounded-sm object-cover border"
                        alt="MV Image"
                        onError={(e) => (e.target.src = "/placeholder-image.png")}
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
    {/*  Image*/}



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
                  Update Career Content
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditCareerContent;
