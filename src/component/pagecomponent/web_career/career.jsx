import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


const WebCareer = () => {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    banner_img: "",
    cover_text: "",
    webcareer_title: "",
    webcareer_des: "",
    career_title: "",
    banner_text: "",
    cover_img: "",
    meta_title: "",
    meta_des: "",
    status: 1,
  });


  // Content management state
  const [contentData, setContentData] = useState([]);

  // File manager state
  const [bannerImage, setBannerImage] = useState([]);
  const [coverImage, setCoverImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);


  const parseArray = (val) => {
    try {
      if (!val) return [];
      const parsed = typeof val === "string" ? JSON.parse(val) : val;
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      return [];
    }
  };

  const fetchData = () => {
    // Fetch web_career data
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallwebcareer`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("Career data received:", data);
        if (data.status && data.data && data.data.length > 0) {
          const careerData = data.data[0];

          // Parse banner_img if it's a JSON string
          let bannerImageData = [];
          if (careerData.banner_img) {
            try {
              bannerImageData = JSON.parse(careerData.banner_img);
            } catch (e) {
              console.error("Error parsing banner image:", e);
            }
          }

          setBannerImage(bannerImageData);

          let coverImageData = [];
          if (careerData.cover_img) {
            try {
              coverImageData = JSON.parse(careerData.cover_img);
            } catch (e) {
              console.error("Error parsing coverary image:", e);
            }
          }

          setCoverImage(coverImageData);


         

          setValues({
            banner_img: careerData.banner_img || "",
            cover_text: careerData.cover_text || "",

            webcareer_title: careerData.webcareer_title || "",
            webcareer_des: careerData.webcareer_des || "",

            career_title: careerData.career_title || "",
            banner_text: careerData.banner_text || "",

            cover_img: careerData.cover_img || "",

            meta_title: careerData.meta_title || "",
            meta_des: careerData.meta_des || "",

            status: careerData.status || 1,

          });

        } else {
          console.log("No career data found, using defaults");
          setValues({
            banner_img: "",
            cover_text: "",
            webcareer_title: "",
            webcareer_des: "",
            career_title: "",
            banner_text: "",
           
            cover_img: "",
           
            meta_title: "",
            meta_des: "",
            status: 1,
          });
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        toast.error("Failed to fetch career data");
      });
  };

  const fetchContentData = () => {
    console.log("Fetching career content from:", `${import.meta.env.VITE_CMS_URL}api/getallcareer`);
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallcareer`)
      .then((res) => {
        console.log("Content response status:", res.status);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("Career content received:", data);
        if (data.status && data.data) {
          setContentData(data.data);
          console.log(`Loaded ${data.data.length} career content items`);
        } else {
          console.log("No content data found or invalid response format");
          setContentData([]);
          if (data.message) {
            toast.info(data.message);
          }
        }
      })
      .catch((err) => {
        console.error("Failed to fetch content data:", err);
        toast.error(`Failed to fetch content data: ${err.message}`);
        setContentData([]);
      });
  };

  useEffect(() => {
    fetchData();
    fetchContentData();
  }, []);

  useEffect(() => {
    setValues((prev) => ({ ...prev, banner_img: JSON.stringify(bannerImage) }));
  }, [bannerImage]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, cover_img: JSON.stringify(coverImage) }));
  }, [coverImage]);

 


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
  
    // Prepare payload
    const payload = {
      ...values,
      banner_img: JSON.stringify(bannerImage),
   
    };

    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidwebcareer/1`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.status) {
          toast.success("Career page updated successfully");
          fetchData();
        } else {
          toast.error(result.message || "Failed to update career page");
        }
      })
      .catch((err) => {
        console.error("Update error:", err);
        toast.error("Failed to update career page");
      });
  };

  // Content management functions
  const handleEditContent = (c_id) => {
    console.log("Edit career content clicked with ID:", c_id);
    navigate(`/cms/pages/web_career/edit/${c_id}`);
  };

  const handleDeleteContent = (c_id) => {
    if (window.confirm("Are you sure you want to delete this career content?")) {
      console.log("Deleting career content with ID:", c_id);
      fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidcareer/${c_id}`, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then((result) => {
          if (result.status) {
            toast.success("Career content deleted successfully");
            fetchContentData(); // Refresh data
          } else {
            toast.error(result.message || "Failed to delete content");
          }
        })
        .catch((err) => {
          console.error("Delete error:", err);
          toast.error("Failed to delete content");
        });
    }
  };

  const handleMediaSelect = (selectedMedia) => {
    setBannerImage(selectedMedia);
    setCoverImage(selectedMedia);
    setManagerOpener(false);
  };

  const removeBannerImage = (index) => {
    const newImages = bannerImage.filter((_, i) => i !== index);
    setBannerImage(newImages);
  };

  const removeCoverImage = (index) => {
    const newImages = coverImage.filter((_, i) => i !== index);
    setCoverImage(newImages);
  };


  const handleFileManagerClose = () => setManagerOpener(false);

  if (managerOpener === 1)
    return (
      <Filemanagermain
        file={coverImage}
        fileSetter={setCoverImage}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={1920 / 850}
        type="image"
      />
    );

  if (managerOpener === 2)
    return (
      <Filemanagermain
        file={bannerImage}
        fileSetter={setBannerImage}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={1920 / 550}
        type="image"
      />
    );

  return (
    <div>
      <PageHeader currentpage="Web Career" activepage="Pages" mainpage="Web Career" />
      <div className="grid grid-cols-12 gap-x-6">
        {/* Left Column */}
        <div className="col-span-12 xxl:col-span-12">
          {/* Hero Section */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Hero Section</h5>
            </div>
            <div className="box-body space-y-5">
                 <div>
                  <label className="ti-form-label">Page Title</label>
                  <input
                    type="text"
                    name="webcareer_title"
                    value={values.webcareer_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Page Title"
                  />
                </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">

                {/* Hero Title */}
               
                    <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Career Tagline</h5>
                  </div>
                  <div className="box-body">
                    <SunEditor
                      setContents={values.career_title || ""}
                      onChange={(value) =>
                        setValues((prev) => ({ ...prev, career_title: value }))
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
                    <h5 className="box-title">Web Career Description</h5>
                  </div>
                  <div className="box-body">
                    <SunEditor
                      setContents={values.webcareer_des || ""}
                      onChange={(value) =>
                        setValues((prev) => ({ ...prev, webcareer_des: value }))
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

      <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Cover Text</h5>
                  </div>
                  <div className="box-body">
                    <SunEditor
                      setContents={values.cover_text || ""}
                      onChange={(value) =>
                        setValues((prev) => ({ ...prev, cover_text: value }))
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


                <div>
                  <label className="ti-form-label">Banner Image</label>

                  <div className="space-y-2 w-full">
                    <button
                      type="button"
                      onClick={() => setManagerOpener(2)}
                      className="ti-btn ti-btn-outline-primary w-full"
                    >
                      {bannerImage.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {bannerImage.length > 0 && (
                      <div className="relative w-full">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${bannerImage[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="Banner Image"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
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

                <div>
                  <label className="ti-form-label">Cover Image</label>

                  <div className="space-y-2 w-full">
                    <button
                      type="button"
                      onClick={() => setManagerOpener(1)}
                      className="ti-btn ti-btn-outline-primary w-full"
                    >
                      {coverImage.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {coverImage.length > 0 && (
                      <div className="relative w-full">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${coverImage[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="Coverary Image"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />

                        <button
                          type="button"
                          onClick={() => setCoverImage([])}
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



        </div>


        {/* Right Column */}
        <div className="col-span-12 xxl:col-span-12">
          {/* Status */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Status</h5>
            </div>
            <div className="box-body">
              <Select
                value={{
                  value: values.status,
                  label: values.status === 1 ? "Enable" : "Disable"
                }}
                options={[
                  { value: 1, label: "Enable" },
                  { value: 0, label: "Disable" },
                ]}
                onChange={(selected) =>
                  setValues((prev) => ({ ...prev, status: selected.value }))
                }
              />
            </div>
          </div>

          {/* Meta Title */}
          <div className="box">
            <div className="box-body space-y-5">
              <label className="ti-form-label">Meta Title</label>
              <input
                type="text"
                name="meta_title"
                value={values.meta_title || ""}
                onChange={handleInputChange}
                className="ti-form-input"
                placeholder="Enter Meta Title"
              />
            </div>
          </div>

          {/* Meta Description */}
          <div className="box">
            <div className="box-body space-y-5">
              <label className="ti-form-label">Meta Description</label>
              <textarea
                name="meta_des"
                value={values.meta_des || ""}
                onChange={handleInputChange}
                className="ti-form-input"
                placeholder="Enter Meta Description"
                rows="4"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content Management Section */}
      <div className="grid grid-cols-12 gap-x-6 mt-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header flex justify-between items-center">
              <h5 className="box-title">Career Content Management</h5>
              <button
                type="button"
                onClick={() => navigate("/cms/pages/web_career/create")}
                className="ti-btn ti-btn-primary"
              >
                <i className="ti ti-plus mr-2"></i>Add New Career Content
              </button>
            </div>

            {/* Content Table */}
            <div className="overflow-auto table-bordered">
              <table className="ti-custom-table ti-custom-table-head">
                <thead className="border">
                  <tr>
                    <th className="w-1">#</th>
                    <th>Title</th>
                    <th>Job Type</th>
                    <th>Location</th>
                    <th>Experience</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {contentData.map((item, index) => (
                    <tr key={item.c_id || index}>
                      <td>{index + 1}</td>
                      <td>
                        <div className="max-w-48 truncate text-sm">
                          {item.title || "No title"}
                        </div>
                      </td>
                      <td>
                        <div className="max-w-32 truncate text-sm">
                          {item.job_type || "N/A"}
                        </div>
                      </td>
                      <td>
                        <div className="max-w-32 truncate text-sm">
                          {item.location || "N/A"}
                        </div>
                      </td>
                      <td>
                        <div className="max-w-32 truncate text-sm">
                          {item.experience || "N/A"}
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${item.status === 1 ? 'bg-success' : 'bg-danger'}`}>
                          {item.status === 1 ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            onClick={() => handleEditContent(item.c_id)}
                            className="ti-btn ti-btn-soft-primary ti-btn-sm"
                            title="Edit"
                          >
                            <i className="ti ti-edit"></i>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteContent(item.c_id)}
                            className="ti-btn ti-btn-soft-danger ti-btn-sm"
                            title="Delete"
                          >
                            <i className="ti ti-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {contentData.length === 0 && (
                    <tr>
                      <td
                        colSpan="7"
                        className="text-center text-gray-500 py-8"
                      >
                        No career content available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="grid grid-cols-12 mt-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-footer bg-transparent">
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="ti-btn ti-btn-primary"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
};

export default WebCareer;
