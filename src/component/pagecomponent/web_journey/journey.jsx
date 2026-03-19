import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";

const WebJourney = () => {
  const navigate = useNavigate();

  const [values, setValues] = useState({
    journey_tag: "",
    milestone_tag: "",
    milestone_des: "",

    milestone_years: "",
    milestone_years_title: "",
    milestone_years_des: "",

    milestone_image: "",
    banner_image: "",
    banner_title: "",
    status: 1,
    meta_title: "",
    meta_des: "",
  });

  const [bannerImage, setBannerImage] = useState([]);
  const [milestoneImage, setMilestoneImage] = useState([]);
const [showMilestoneForm, setShowMilestoneForm] = useState(false);
  const [managerOpener, setManagerOpener] = useState(false);

  // journey section
  const [journey, setJourney] = useState([]);
  const [journeyLoading, setJourneyLoading] = useState(true);

  const [milestone, setMilestone] = useState([]);
  const [newMilestoneYear, setNewMilestoneYear] = useState("");
  const [newMilestoneDes, setNewMilestoneDes] = useState("");
  const [newMilestoneTitle, setNewMilestoneTitle] = useState("");

  const parseArray = (value) => {
    if (!value) return [];

    try {
      // If already an array, return as is
      if (Array.isArray(value)) return value;

      // If JSON string → parse
      return JSON.parse(value);
    } catch (error) {
      console.warn("parseArray failed for:", value);
      return [];
    }
  };

  const fetchData = () => {
    // Fetch web_journey data
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallwebjourney`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("Journey data received:", data);
        if (data.status && data.data && data.data.length > 0) {
          const journeyData = data.data[0];

          // Parse arrays from JSON strings
          let bannerImageData = [];

          try {
            if (journeyData.banner_image) {
              bannerImageData = JSON.parse(journeyData.banner_image);

            }
          } catch (parseError) {
            console.warn("Error parsing JSON fields:", parseError);
          }

          setBannerImage(bannerImageData);

          let milestoneImageData = [];

          try {
            if (journeyData.milestone_image) {
              milestoneImageData = JSON.parse(journeyData.milestone_image);

            }
          } catch (parseError) {
            console.warn("Error parsing JSON fields:", parseError);
          }

          setMilestoneImage(milestoneImageData);


          const milestone_years = parseArray(journeyData.milestone_years);
          const milestone_years_des = parseArray(journeyData.milestone_years_des);
          const milestone_years_title = parseArray(journeyData.milestone_years_title);

          const mergedMilestone = milestone_years.map((num, i) => ({
            number: num,
            title: milestone_years_title[i] || "",
            heading: milestone_years_des[i] || "",
          }));
          setMilestone(mergedMilestone);

          setValues({
            journey_tag: journeyData.journey_tag || "",
            milestone_tag: journeyData.milestone_tag || "",
            milestone_des: journeyData.milestone_des || "",
            milestone_years: journeyData.milestone_years || "",
            milestone_years_title: journeyData.milestone_years_title || "",
            milestone_years_des: journeyData.milestone_years_des || "",
            milestone_image: journeyData.milestone_image || "",
            banner_image: journeyData.banner_image || "",
            banner_title: journeyData.banner_title || "",
            status: journeyData.status || 1,
            meta_title: journeyData.meta_title || "",
            meta_des: journeyData.meta_des || "",
          });
        } else {
          console.log("No journey data found, using defaults");
          setValues({
            journey_tag: "",
            milestone_tag: "",
            milestone_des: "",
            milestone_years: "",
            milestone_years_title: "",
            milestone_years_des: "",
            milestone_image: "",
            banner_image: "",
            banner_title: "",
            status: 1,
            meta_title: "",
            meta_des: "",
          });
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        toast.error("Failed to fetch journey data");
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

  useEffect(() => {
    if (milestoneImage && milestoneImage.length > 0) {
      setValues(prev => ({ ...prev, milestone_image: JSON.stringify(milestoneImage) }));
    } else {
      setValues(prev => ({ ...prev, milestone_image: "" }));
    }
  }, [milestoneImage]);

  const addMilestone = () => {
    if (
      !newMilestoneYear.trim() ||
      !newMilestoneTitle.trim() ||
      !newMilestoneDes.trim()
    ) {
      return;
    }

    setMilestone(prev => [
      ...prev,
      {
        number: Number(newMilestoneYear),
        title: newMilestoneTitle.trim(),
        heading: newMilestoneDes.trim(),
      },
    ]);
    setNewMilestoneYear("");
    setNewMilestoneTitle("");
    setNewMilestoneDes("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const milestoneYears = milestone.map(m => m.number);
    const milestoneTitle = milestone.map(m => m.title);
    const milestoneDes = milestone.map(m => m.heading);

    const payload = {
      ...values,
      milestone_years: milestoneYears,
      milestone_years_title: milestoneTitle,
      milestone_years_des: milestoneDes,
    };

    try {
      const response = await fetch(
        `${import.meta.env.VITE_CMS_URL}api/updatebyidwebjourney/1`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        toast.success("Journey page updated successfully");
        fetchData();
      } else {
        toast.error("Failed to update journey page");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while updating");
    }
  };

  // Fetch journey
  const fetchJourney = () => {
    setJourneyLoading(true);
    console.log("Fetching journey from:", `${import.meta.env.VITE_CMS_URL}api/getalljourney`);
    fetch(`${import.meta.env.VITE_CMS_URL}api/getalljourney`)
      .then((res) => {
        console.log("Journey response status:", res.status);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("journey received:", data);
        if (data.status && data.data) {
          console.log("journey data:", data.data);
          setJourney(data.data);
        } else {
          console.log("No journey data found");
          setJourney([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching Journey:", err);
        toast.error("Failed to fetch Journey: " + err.message);
        setJourney([]);
      })
      .finally(() => {
        setJourneyLoading(false);
      });
  };

  // Delete Journey
  const handleDeleteJourney = async (journeyId) => {
    if (window.confirm("Are you sure you want to delete this Journey?")) {
      try {
        const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidjourney/${journeyId}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          toast.success("Journey deleted successfully");
          fetchJourney();
        } else {
          toast.error("Failed to delete Journey");
        }
      } catch (error) {
        console.error("Error:", error);
        toast.error("An error occurred while deleting Journey");
      }
    }
  };


  // Navigate to add new Journey page
  const handleAddNewJourney = () => {
    navigate("/cms/pages/web_journey/create");
  };

  // Navigate to edit journey page
  const handleEditJourney = (journey) => {
    console.log("Edit Journey clicked:", journey);
    console.log("Journey ID:", journey.j_id);
    navigate(`/cms/pages/web_journey/edit/${journey.j_id}`);
  };


  // Initialize journey and members on component mount
  useEffect(() => {
    fetchJourney();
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

  if (managerOpener === 2)
    return (
      <Filemanagermain
        file={milestoneImage}
        fileSetter={setMilestoneImage}
        openSetter={handleFileManagerClose}
        maxFiles={10}
        ratio={16 / 9}
        type="image"
      />
    );
  return (
    <div>
      <PageHeader currentpage="Web Journey" activepage="Pages" mainpage="Web Journey" />
      <div className="grid grid-cols-12 gap-x-6">
        {/* Left Column */}
        <div className="col-span-12 xxl:col-span-12">
          {/* Hero Section */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Hero Section</h5>
            </div>
            <div className="box-body space-y-5">
              {/* Hero Title */}
              <div>
                <label className="ti-form-label">Banner Title</label>
                <input
                  type="text"
                  name="banner_title"
                  value={values.banner_title || ""}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter Journey Heading"
                />
              </div>

              {/* Group Image */}
              <div>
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



              {/* Milestone Image */}
              <div>
                <label className="ti-form-label">Milestone Images</label>
                <div className="space-y-2">
                  <button
                    type="button"
                    className="ti-btn ti-btn-outline-primary w-full"
                    onClick={() => setManagerOpener(2)}
                  >

                    {milestoneImage.length > 0 ? "Change Milestone Images" : "Select Images"}
                  </button>
                  {milestoneImage.length > 0 && (
                    <div className="grid grid-cols-3 gap-3">
                      {milestoneImage.map((img, index) => (
                        <div key={index} className="relative">
                          <img
                            src={`${import.meta.env.VITE_CMS_URL}api/transform/${img}`}
                            className="w-full h-32 rounded-sm object-cover border"
                            alt={`Milestone Image ${index + 1}`}
                          />

                          {/* Remove button per image */}
                          <button
                            type="button"
                            onClick={() =>
                              setMilestoneImage(milestoneImage.filter((_, i) => i !== index))
                            }
                            className="absolute -top-2 -right-2 bg-red-500 text-white
                     rounded-full w-5 h-5 flex items-center justify-center text-xs"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              </div>


            </div>
          </div>

          {/* Journey Section */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Journey Section</h5>
            </div>
            <div className="box-body space-y-6">

              {/* Row 1: Taglines (2 columns) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="ti-form-label">Journey Tagline</label>
                  <input
                    type="text"
                    name="journey_tag"
                    value={values.journey_tag || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Journey Tagline"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Milestone Tagline</label>
                  <input
                    type="text"
                    name="milestone_tag"
                    value={values.milestone_tag || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Milestone Tagline"
                  />
                </div>
              </div>

              <div>
                <label className="ti-form-label">Milestone Description</label>

                <SunEditor
                  setContents={values.milestone_des || ""}
                  onChange={(value) =>
                    setValues((prev) => ({ ...prev, milestone_des: value }))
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

  <details className="border rounded-lg p-4">
  <summary className="font-semibold cursor-pointer">
    Milestone
  </summary>

  <div className="w-full mt-4">

    {/* Toggle Button */}
    <button
      type="button"
      onClick={() => setShowMilestoneForm(!showMilestoneForm)}
      className="ti-btn ti-btn-primary mb-4"
    >
      {showMilestoneForm
        ? "Close"
        : "Add Milestone (Year + Title + Description)"}
    </button>

    {/* Form */}
    {showMilestoneForm && (
      <div className="bg-gray-50 p-4 rounded-lg border mb-6">

        <div className="grid grid-cols-12 gap-3">
 
          {/* Year */}
          <div className="col-span-12 md:col-span-6">
             <label className="ti-form-label">
              Milestone Year
            </label>
            <input
              type="text"
              value={newMilestoneYear}
              onChange={(e) => setNewMilestoneYear(e.target.value)}
              className="ti-form-input"
              placeholder="Year (e.g. 2004)"
            />
          </div>

          {/* Title */}
          <div className="col-span-12 md:col-span-6">
              <label className="ti-form-label">
              Milestone Title
            </label>
            <input
              type="text"
              value={newMilestoneTitle}
              onChange={(e) => setNewMilestoneTitle(e.target.value)}
              className="ti-form-input"
              placeholder="Title (e.g. Expansion)"
            />
          </div>

          {/* SunEditor - FULL TOOLBAR (Your Original) */}
          <div className="col-span-12">
            <label className="ti-form-label">
              Milestone Description
            </label>

            <SunEditor
              setContents={newMilestoneDes || ""}
              onChange={(value) => setNewMilestoneDes(value)}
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
                minHeight: "260px",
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

          {/* Save Button */}
          <div className="col-span-12 flex justify-end">
            <button
              type="button"
              onClick={() => {
                addMilestone();
                setShowMilestoneForm(false);
              }}
              className="ti-btn ti-btn-primary"
            >
              Save Milestone
            </button>
          </div>

        </div>
      </div>
    )}

    {/* Timeline Preview */}
    <ul className="relative border-l-2 border-blue-200 mt-6 space-y-8 pl-6">
      {milestone.map((item, index) => (
        <li key={index} className="relative">

          <span className="absolute -left-[10px] top-4 w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow"></span>

          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 hover:shadow-md transition duration-300">

            <div className="flex justify-between items-start gap-4">

              <div className="flex gap-4">

                <div className="flex items-center justify-center w-16 h-16 bg-blue-50 text-blue-600 font-bold rounded-xl text-lg">
                  {item.number}
                </div>

                <div>
                  <h4 className="text-base font-semibold text-gray-800">
                    {item.title}
                  </h4>

                  <div
                    className="text-sm text-gray-600 mt-2 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: item.heading }}
                  />
                </div>

              </div>

              <button
                className="text-red-500 hover:text-red-700 text-lg transition"
                onClick={() =>
                  setMilestone((prev) =>
                    prev.filter((_, i) => i !== index)
                  )
                }
              >
                ✕
              </button>

            </div>
          </div>
        </li>
      ))}
    </ul>

  </div>
</details>
              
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

      {/* Journey Content Management */}
      <div className="grid grid-cols-12 gap-x-6 mt-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <div className="flex justify-between items-center w-full">
                <h5 className="box-title">Journey Content Management</h5>
                <button
                  type="button"
                  onClick={handleAddNewJourney}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add New Journey
                </button>
              </div>
            </div>
            <div className="box-body">
              {journeyLoading ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <span className="ml-2">Loading journey...</span>
                </div>
              ) : journey.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No journey found. Click "Add New Journey" to create your first journey.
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
                      {journey.map((journey, index) => (
                        <tr key={journey.j_id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm text-gray-900">
                            {index + 1}
                          </td>
                          <td className="px-4 py-4">
                            {journey.image ? (
                              (() => {
                                try {
                                  const Images = JSON.parse(journey.image);
                                  const imageUrl = Array.isArray(Images) ? Images[0] : journey.image;
                                  return (
                                    <img
                                      className="h-12 w-16 rounded object-cover"
                                      src={`${import.meta.env.VITE_CMS_URL}api/transform/${imageUrl}`}
                                      alt={journey.name}
                                    />
                                  );
                                } catch (e) {
                                  return (
                                    <img
                                      className="h-12 w-16 rounded object-cover"
                                      src={`${import.meta.env.VITE_CMS_URL}api/transform/${journey.image}`}
                                      alt={journey.name}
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
                              {journey.journey_title}
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="text-sm text-gray-900">
                              {journey.journey_des || '-'}
                            </div>
                          </td>

                          <td className="px-4 py-4 text-center">
                            <div className="flex justify-center gap-2">
                              <button
                                onClick={() => handleEditJourney(journey)}
                                className="inline-flex items-center justify-center w-8 h-8 rounded bg-blue-50 hover:bg-blue-100 transition-colors"
                                title="Edit"
                              >
                                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>
                              <button
                                onClick={() => handleDeleteJourney(journey.j_id)}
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

export default WebJourney;
