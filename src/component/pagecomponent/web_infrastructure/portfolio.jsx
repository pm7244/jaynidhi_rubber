import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";

const WebInfrastructure = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    banner_image: "",
    breadcrumb: "",
    infrastructure_heading: "",
    infrastructure_title: "",
    meta_title: "",
    meta_des: "",
    status: 1,
  });

  const [bannerImage, setBannerImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);

  // Infrastructures section
  const [industries, setInfrastructures] = useState([]);
  const [infrastructureLoading, setInfrastructuresLoading] = useState(true);

  const fetchData = () => {
    // Fetch web_infrastructure data
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallwebinfrastructure`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("Infrastructure data received:", data);
        if (data.status && data.data && data.data.length > 0) {
          const infrastructureData = data.data[0];

          // Parse arrays from JSON strings
          let bannerImageData = [];

          try {
            if (infrastructureData.banner_image) {
              if (typeof infrastructureData.banner_image === "string") {
                bannerImageData = /^[\[{]/.test(infrastructureData.banner_image.trim())
                  ? JSON.parse(infrastructureData.banner_image)
                  : [infrastructureData.banner_image];
              } else if (Array.isArray(infrastructureData.banner_image)) {
                bannerImageData = infrastructureData.banner_image;
              } else {
                bannerImageData = [String(infrastructureData.banner_image)];
              }
            }


          } catch (parseError) {
            console.warn("Error parsing JSON fields:", parseError);
          }

          setBannerImage(bannerImageData);

          setValues({
            banner_image: infrastructureData.banner_image || "",
            breadcrumb: infrastructureData.breadcrumb || "",
            infrastructure_heading: infrastructureData.infrastructure_heading || "",
            infrastructure_title: infrastructureData.infrastructure_title || "",
            meta_title: infrastructureData.meta_title || "",
            meta_des: infrastructureData.meta_des || "",
            status: infrastructureData.status ?? 1,
          });

        } else {
          console.log("No infrastructure data found, using defaults");
          setValues({
            banner_image: "",
            breadcrumb: "",
            infrastructure_heading: "",
            infrastructure_title: "",
            meta_title: "",
            meta_des: "",
            status: 1,
          });


        }
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        toast.error("Failed to fetch infrastructure data");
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
      setValues(prev => ({ ...prev, banner_image: bannerImage[0] }));
    } else {
      setValues(prev => ({ ...prev, banner_image: "" }));
    }
  }, [bannerImage]);



  const handleSubmit = () => {
    const payload = {
      ...values,
      banner_image: JSON.stringify(bannerImage),
    };

    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidwebinfrastructure/1`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.status) {
          toast.success("Infrastructure page updated successfully");
          fetchData();
        } else {
          toast.error(result.message || "Failed to update infrastructure page");
        }
      })
      .catch((err) => {
        console.error("Update error:", err);
        toast.error("Failed to update infrastructure page");
      });
  };

  const statusOptions = [
    { value: 1, label: "Active" },
    { value: 0, label: "Inactive" }
  ];

  // Fetch industries function
  const fetchInfrastructures = async () => {
    try {
      setInfrastructuresLoading(true);
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallinfrastructure`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const result = await response.json();
      console.log("Industries:", result.data);
      if (result.status) {
        setInfrastructures(result.data || []);
      } else {
        toast.error("Failed to fetch industries");
      }
    } catch (error) {
      console.error("Error fetching industries:", error);
      toast.error("Error fetching industries");
    } finally {
      setInfrastructuresLoading(false);
    }
  };

  // Delete infrastructure
  const handleDeleteInfrastructure = async (infrastructureId) => {
    if (window.confirm("Are you sure you want to delete this infrastructure?")) {
      try {
        const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidinfrastructure/${infrastructureId}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const result = await response.json();

        if (result.status) {
          toast.success("Infrastructure deleted successfully");
          fetchInfrastructures();
        } else {
          toast.error(result.message || "Failed to delete infrastructure");
        }
      } catch (error) {
        console.error("Error deleting infrastructure:", error);
        toast.error("Error deleting infrastructure");
      }
    }
  };

  // Navigate to create infrastructure page
  const handleAddNewInfrastructure = () => {
    navigate("/cms/pages/web_infrastructure/create");
  };

  // Navigate to edit infrastructure page
  const handleEditInfrastructure = (infrastructure) => {
  console.log("Edit clicked ID:", infrastructure);
  navigate(`/cms/pages/web_infrastructure/edit/${infrastructure.id}`);
};

  // Initialize industries on component mount
  useEffect(() => {
    fetchInfrastructures();
  }, []);

  return managerOpener === 1 ? (
    <Filemanagermain
      file={bannerImage}
      fileSetter={setBannerImage}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={3840 / 732}
      type="image"
    />
  ) : (
    <div>
      <PageHeader currentpage="Web Infrastructure" activepage="Pages" mainpage="Web Infrastructure" />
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
                <label className="ti-form-label">Infrastructure Title</label>
                <input
                  type="text"
                  name="infrastructure_title"
                  value={values.infrastructure_title || ""}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter Infrastructure Title"
                />
              </div>

                <div>
                <label className="ti-form-label">Infrastructure Heading</label>
                <input
                  type="text"
                  name="infrastructure_heading"
                  value={values.infrastructure_heading || ""}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter Infrastructure Heading"
                />
              </div>


              {/* <div className="grid grid-cols-12 gap-4"> */}
                {/* Hero Title */}


                <div className="col-span-6">
                  <label className="ti-form-label">Breadcrum</label>
                  <input
                    type="text"
                    name="breadcrumb"
                    value={values.breadcrumb || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Breadcrum Name"
                  />
                </div>

              {/* </div> */}

              {/* Banner Image */}
              <div>
                <label className="ti-form-label">Banner Image</label>
                <div className="space-y-2">
                  <button
                    type="button"
                    className="ti-btn ti-btn-outline-primary w-full"
                    onClick={() => setManagerOpener(1)}
                  >
                    {bannerImage.length > 0 ? "Change Hero Image" : "Select Hero Image"}
                  </button>
                  {bannerImage.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${bannerImage[0]}`}
                        className="w-full h-32 rounded-sm object-cover border"
                        alt="Hero"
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

            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-12 xxl:col-span-12">
          {/* Status */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-page_title">Status</h5>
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
      <div className="grid grid-cols-12 gap-x-6 mt-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <div className="flex justify-between items-center w-full">
                <h5 className="box-page_title">Content Management</h5>
                <button
                  type="button"
                  onClick={handleAddNewInfrastructure}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add New Content
                </button>
              </div>
            </div>
            <div className="box-body">
              {infrastructureLoading ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <span className="ml-2">Loading industries...</span>
                </div>
              ) : industries.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No industries found. Click "Add New Content" to create your first infrastructure.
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
                          TITLE
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                          DESCRIPTION
                        </th>
                        {/* <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                          META TITLE
                        </th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                          META DESCRIPTION
                        </th> */}
                        <th className="px-4 py-3 text-center text-sm font-medium text-gray-600 uppercase tracking-wider">
                          ACTIONS
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      {industries.map((infrastructure, index) => (
                        <tr key={infrastructure.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm text-gray-900">
                            {index + 1}
                          </td>
                          <td className="px-4 py-4">
                            {infrastructure.infrastructure_image ? (
                              (() => {
                                try {
                                  const coverImages = JSON.parse(infrastructure.infrastructure_image);
                                  const imageUrl = Array.isArray(coverImages) ? coverImages[0] : infrastructure.infrastructure_image;
                                  return (
                                    <img
                                      className="h-12 w-16 rounded object-cover"
                                      src={`${import.meta.env.VITE_CMS_URL}api/transform/${imageUrl}`}
                                      alt={infrastructure.infrastructure_name}
                                    />
                                  );
                                } catch (e) {
                                  return (
                                    <img
                                      className="h-12 w-16 rounded object-cover"
                                      src={`${import.meta.env.VITE_CMS_URL}api/transform/${infrastructure.image}`}
                                      alt={infrastructure.infrastructure_name}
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
                              {infrastructure.infrastructure_name}
                            </div>
                            {/* <div className="text-xs text-gray-500 mt-1">
                              {infrastructure.title}
                            </div> */}
                          </td>
                          <td className="px-4 py-4 max-w-xs">
                            <div className="text-sm text-gray-900">
                              {infrastructure.infrastructure_des && infrastructure.infrastructure_des.length > 60
                                ? `${infrastructure.infrastructure_des.substring(0, 60)}...`
                                : infrastructure.infrastructure_des || 'No description'
                              }
                            </div>
                          </td>
                          {/* <td className="px-4 py-4">
                            <div className="text-sm text-gray-900">
                              {infrastructure.meta_title || '-'}
                            </div>
                          </td> */}
                          {/* <td className="px-4 py-4 max-w-xs">
                            <div className="text-sm text-gray-900">
                              {infrastructure.meta_des && infrastructure.meta_des.length > 50
                                ? `${infrastructure.meta_des.substring(0, 50)}...`
                                : infrastructure.meta_des || '-'
                              }
                            </div>
                          </td> */}
                          <td className="px-4 py-4 text-center">
                            <div className="flex justify-center gap-2">
                              <button
                                onClick={() => handleEditInfrastructure(infrastructure)}
                                className="inline-flex items-center justify-center w-8 h-8 rounded bg-blue-50 hover:bg-blue-100 transition-colors"
                                page_title="Edit"
                              >
                                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>
                              <button
                                onClick={() => handleDeleteInfrastructure(infrastructure.id)}
                                className="inline-flex items-center justify-center w-8 h-8 rounded bg-red-50 hover:bg-red-100 transition-colors"
                                page_title="Delete"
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

export default WebInfrastructure;
