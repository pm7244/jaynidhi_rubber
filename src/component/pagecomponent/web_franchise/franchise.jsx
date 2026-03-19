import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


const WebFranchise = () => {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    franchise_heading: "",
    franchise_des: "",
    banner_image: "",
    banner_title: "",
    meta_title: "",
    meta_des: "",
    status: 1
  });

  const [bannerImage, setBannerImage] = useState([]);
  // const [managerOpener, setManagerOpener] = useState(false);
  const [managerOpener, setManagerOpener] = useState(null);


  // Franchise section
  const [franchise, setFranchise] = useState([]);
  const [franchiseLoading, setFranchiseLoading] = useState(true);

  const fetchData = () => {
    // Fetch web_franchise data
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallwebfranchise`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("Franchise data received:", data);
        if (data.status && data.data && data.data.length > 0) {
          const franchiseData = data.data[0];

          // Parse arrays from JSON strings
          let bannerImageData = [];

          try {
            if (franchiseData.banner_image) {
              bannerImageData = JSON.parse(franchiseData.banner_image);

            }
          } catch (parseError) {
            console.warn("Error parsing JSON fields:", parseError);
          }

          setBannerImage(bannerImageData);


          setValues({
            franchise_heading: franchiseData.franchise_heading || "",
            franchise_des: franchiseData.franchise_des || "",
            banner_image: franchiseData.banner_image || "",
            banner_title: franchiseData.banner_title || "",
            meta_title: franchiseData.meta_title || "",
            meta_des: franchiseData.meta_des || "",
            status: franchiseData.status || 1,

          });
        } else {
          console.log("No franchise data found, using defaults");
          setValues({
            franchise_heading: "",
            franchise_des: "",
            banner_image: "",
            banner_title: "",
            meta_title: "",
            meta_des: "",
            status: 1
          });
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        toast.error("Failed to fetch franchise data");
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  // Update values when image states change
  useEffect(() => {
    if (bannerImage && bannerImage.length > 0) {
      setValues(prev => ({ ...prev, banner_image: JSON.stringify(bannerImage) }));
    } else {
      setValues(prev => ({ ...prev, banner_image: "" }));
    }
  }, [bannerImage]);


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidwebfranchise/1`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        toast.success("Franchise page updated successfully");
        fetchData();
      } else {
        toast.error("Failed to update franchise page");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while updating");
    }
  };

  // Fetch franchise
  const fetchFranchise = () => {
    setFranchiseLoading(true);
    console.log("Fetching franchise from:", `${import.meta.env.VITE_CMS_URL}api/getallfranchise`);
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallfranchise`)
      .then((res) => {
        console.log("Franchise response status:", res.status);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("Franchise received:", data);
        if (data.status && data.data) {
          console.log("Franchise data:", data.data);
          setFranchise(data.data);
        } else {
          console.log("No franchise data found");
          setFranchise([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching franchise:", err);
        toast.error("Failed to fetch franchise: " + err.message);
        setFranchise([]);
      })
      .finally(() => {
        setFranchiseLoading(false);
      });
  };

  // Delete franchise
  const handleDeleteFranchise = async (franchiseId) => {
    if (window.confirm("Are you sure you want to delete this franchise?")) {
      try {
        const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidfranchise/${franchiseId}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          toast.success("Franchise deleted successfully");
          fetchFranchise();
        } else {
          toast.error("Failed to delete franchise");
        }
      } catch (error) {
        console.error("Error:", error);
        toast.error("An error occurred while deleting franchise");
      }
    }
  };


  // Navigate to add new franchise page
  const handleAddNewFranchise = () => {
    navigate("/cms/pages/web_franchise/create");
  };

  // Navigate to edit franchise page
  const handleEditFranchise = (franchise) => {
    console.log("Edit franchise clicked:", franchise);
    console.log("Franchise ID:", franchise.f_id);
    navigate(`/cms/pages/web_franchise/edit/${franchise.f_id}`);
  };


  // Initialize franchise and members on component mount
  useEffect(() => {
    fetchFranchise();
  }, []);


  const handleFileManagerClose = () => setManagerOpener(null);


  // FileManager popups

  if (managerOpener === 1)
    return (
      <Filemanagermain
        file={bannerImage}
        fileSetter={setBannerImage}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={16 / 9}
        type="image"
      />

    );

  return (
    <div>
      <PageHeader currentpage="Web Franchise" activepage="Pages" mainpage="Web Franchise" />
      <div className="grid grid-cols-12 gap-x-6">
        {/* Left Column */}
        <div className="col-span-12 xxl:col-span-12">
          {/* Hero Section */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Hero Section</h5>
            </div>
<div className="box-body grid grid-cols-12 gap-5">
              {/* Hero Title */}
  <div className="col-span-6">
                <label className="ti-form-label">Banner Title</label>
                <input
                  type="text"
                  name="banner_title"
                  value={values.banner_title || ""}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter Franchise Heading"
                />
              </div>

               {/* Franchise Title */}
  <div className="col-span-6">
                <label className="ti-form-label">Franchise Title</label>
                <input
                  type="text"
                  name="franchise_heading"
                  value={values.franchise_heading || ""}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter Franchise Title"
                />
              </div>


              {/* Group Image */}
  <div className="col-span-12">
                <label className="ti-form-label">Banner Image</label>
                <div className="space-y-2">
                  <button
                    type="button"
                    className="ti-btn ti-btn-outline-primary w-full"
                    onClick={() => setManagerOpener(1)}
                  >
                    {bannerImage.length > 0 ? "Change Banner Image" : "Select Banner Image"}
                  </button>
                  {bannerImage.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${bannerImage[0]}`}
                        className="w-full h-32 rounded-sm object-cover border"
                        alt="Group"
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
             

              {/* Description */}
  <div className="col-span-12">
                <label className="ti-form-label">Description</label>

                <SunEditor
                  setContents={values.franchise_des || ""} // current value
                  onChange={(value) =>
                    setValues((prev) => ({ ...prev, franchise_des: value }))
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
            </div>
          </div>

          

          {/* Status */}
          <div className="box">
            <div className="box-body space-y-5">
              <label className="ti-form-label">Status</label>
              <Select
                classNamePrefix="react-select"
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

      {/* Franchise Content Management */}
      <div className="grid grid-cols-12 gap-x-6 mt-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <div className="flex justify-between items-center w-full">
                <h5 className="box-title">Franchise Content Management</h5>
                <button
                  type="button"
                  onClick={handleAddNewFranchise}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add New Franchise
                </button>
              </div>
            </div>
            <div className="box-body">
              {franchiseLoading ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <span className="ml-2">Loading franchise...</span>
                </div>
              ) : franchise.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No franchise found. Click "Add New Franchise" to create your first franchise.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                          #
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                          IMAGE
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                          NAME
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                          Description
                        </th>
                        <th className="px-4 py-3 text-center text-sm font-medium text-gray-600 uppercase tracking-wider">
                          ACTIONS
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      {franchise.map((franchise, index) => (
                        <tr key={franchise.f_id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm text-gray-900">
                            {index + 1}
                          </td>
                          <td className="px-4 py-4">
                            {franchise.image ? (
                              (() => {
                                try {
                                  const Images = JSON.parse(franchise.image);
                                  const imageUrl = Array.isArray(Images) ? Images[0] : franchise.image;
                                  return (
                                    <img
                                      className="h-12 w-16 rounded object-cover"
                                      src={`${import.meta.env.VITE_CMS_URL}api/transform/${imageUrl}`}
                                      alt={franchise.name}
                                    />
                                  );
                                } catch (e) {
                                  return (
                                    <img
                                      className="h-12 w-16 rounded object-cover"
                                      src={`${import.meta.env.VITE_CMS_URL}api/transform/${franchise.image}`}
                                      alt={franchise.name}
                                    />
                                  );
                                }
                              })()
                            ) : (
                              <div className="h-12 w-16 bg-gray-200 rounded flex items-center justify-center">
                                <span className="text-gray-400 text-xs">No Image</span>
                              </div>
                            )}
                          </td>
                          <td className="px-4 py-4">
                            <div className="text-sm font-medium text-gray-900">
                              {franchise.name}
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="text-sm text-gray-900">
                              {franchise.description || '-'}
                            </div>
                          </td>

                          <td className="px-4 py-4 text-center">
                            <div className="flex justify-center gap-2">
                              <button
                                onClick={() => handleEditFranchise(franchise)}
                                className="inline-flex items-center justify-center w-8 h-8 rounded bg-blue-50 hover:bg-blue-100 transition-colors"
                                title="Edit"
                              >
                                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>
                              <button
                                onClick={() => handleDeleteFranchise(franchise.f_id)}
                                className="inline-flex items-center justify-center w-8 h-8 rounded bg-red-50 hover:bg-red-100 transition-colors"
                                title="Delete"
                              >
                                <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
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

export default WebFranchise;
