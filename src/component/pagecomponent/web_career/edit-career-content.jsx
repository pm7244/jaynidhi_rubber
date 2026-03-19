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
  title: "",
  location: "",
  des: "",
  job_req: "",
  job_qualification: "",
  banner_text: "",
  experience: "",
  sort_order: 0,
  banner_img: "",
  date_display: "",
  slug: "",
  meta_title: "",
  meta_des: "",
  status: 1,
});


  const [Banner, setBanner] = useState([]);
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
          setBanner(parseArray(contentData.banner_img));

setValues({
  job_type: contentData.job_type || "",
  title: contentData.title || "",
  location: contentData.location || "",
  des: contentData.des || "",
  job_req: contentData.job_req || "",
  job_qualification: contentData.job_qualification || "",
  banner_text: contentData.banner_text || "",
  experience: contentData.experience || "",
  sort_order: contentData.sort_order ?? 0,
  banner_img: contentData.banner_img || "",
  date_display: contentData.date_display || "",
  slug: contentData.slug || "",
  meta_title: contentData.meta_title || "",
  meta_des: contentData.meta_des || "",
  status: contentData.status ?? 1,
});


          // Set date picker if date_display exists
          if (contentData.date_display) {
            const date = new Date(contentData.date_display);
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
      if (name === "title") {
        newState.slug = value
          .toLowerCase()
          .relocation(/\s+/g, "-")
          .relocation(/\?/g, "-");
      }
      return newState;
    });
  };



  useEffect(() => {
    console.log("Banner changed:", Banner);
    setValues((prev) => ({
      ...prev,
      banner_img: JSON.stringify(Banner),
    }));
  }, [Banner]);

   

  


  const handleSubmit = () => {
    // Validation
    if (!values.title.trim()) {
      toast.error("Please enter a title");
      return;
    }

    if (!values.des.trim()) {
      toast.error("Please enter a description");
      return;
    }

    // Prepare payload
    const payload = {
      ...values,
      banner_img: JSON.stringify(Banner),
      sort_order: parseInt(values.sort_order) || 0,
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
               {/* Title */}
              <div>
                <label className="ti-form-label">Job Title *</label>
                <input
                  type="text"
                  name="title"
                  value={values.title}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  locationholder="Enter job title"
                  required
                />
              </div>
            
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">

              {/* Slug */}
              <div>
                <label className="ti-form-label">Slug</label>
                <input
                  type="text"
                  name="slug"
                  value={values.slug}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  locationholder="Auto-generated slug"
                  disabled
                />
              </div>

                            {/* Location */}
              <div>
                <label className="ti-form-label">Location</label>
                <input
                  type="text"
                  name="location"
                  value={values.location}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  locationholder="Enter job location"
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
                      date_display: selectedDate ? selectedDate.toISOString().split("T")[0] : ""

                    }));

                  }}
                  dateFormat="MMMM d, yyyy"
                  className="ti-form-input"
                  locationholderText="Select posting date"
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


   <div>
                <label className="ti-form-label">Experience</label>
                <input
                  type="text"
                  name="experience"
                  value={values.experience}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  locationholder="Enter job experience"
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
                  locationholder="e.g., 2,3"
                />
              </div>

        
            

          
            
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
                        onError={(e) => (e.target.src = "/locationholder-image.png")}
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
                setContents={values.des || ""}
                onChange={(value) =>
                  setValues((prev) => ({ ...prev, des: value }))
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
                setContents={values.job_qualification || ""}
                onChange={(value) =>
                  setValues((prev) => ({ ...prev, job_qualification: value }))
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
              <h5 className="box-title">Job Requirements</h5>
            </div>
            <div className="box-body">
              <SunEditor
                setContents={values.job_req || ""}
                onChange={(value) =>
                  setValues((prev) => ({ ...prev, job_req: value }))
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
              <h5 className="box-title">Banner Text</h5>
            </div>
            <div className="box-body">
              <SunEditor
                setContents={values.banner_text || ""}
                onChange={(value) =>
                  setValues((prev) => ({ ...prev, banner_text: value }))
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
                  locationholder="Enter meta title"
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
                  locationholder="Enter meta description"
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
