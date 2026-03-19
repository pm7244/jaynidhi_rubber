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
    page_title: "",
    banner_image: "",
    breadcrumb_name: "",
    join_team_title: "",
    join_team_des: "",
    value_title: "",
    value_des: "",
    opportunity_title: "",
    opportunity_subtitle: "",
    secondary_img: "",
    faq_title: "",
    faq_qus: "",
    faq_ans: "",
    meta_title: "",
    meta_des: "",
    status: 1,
  });


  // Content management state
  const [contentData, setContentData] = useState([]);

  // File manager state
  const [bannerImage, setBannerImage] = useState([]);
  const [secondImage, setSecondImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);
  const [faq, setFaq] = useState([]);
  const [newFaqHeading, setNewFaqHeading] = useState("");
  const [newFaqDes, setNewFaqDes] = useState("");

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

          // Parse banner_image if it's a JSON string
          let bannerImageData = [];
          if (careerData.banner_image) {
            try {
              bannerImageData = JSON.parse(careerData.banner_image);
            } catch (e) {
              console.error("Error parsing banner image:", e);
            }
          }

          setBannerImage(bannerImageData);

          let secondImageData = [];
          if (careerData.secondary_img) {
            try {
              secondImageData = JSON.parse(careerData.secondary_img);
            } catch (e) {
              console.error("Error parsing secondary image:", e);
            }
          }

          setSecondImage(secondImageData);


          const faq_ques = parseArray(careerData.faq_qus);
          const faq_ans = parseArray(careerData.faq_ans);

          const mergedFaq = faq_ques.map((num, i) => ({
            number: num,
            heading: faq_ans[i] || "",
          }));

          setFaq(mergedFaq);

          setValues({
            page_title: careerData.page_title || "",
            banner_image: careerData.banner_image || "",
            breadcrumb_name: careerData.breadcrumb_name || "",

            join_team_title: careerData.join_team_title || "",
            join_team_des: careerData.join_team_des || "",

            value_title: careerData.value_title || "",
            value_des: careerData.value_des || "",

            opportunity_title: careerData.opportunity_title || "",
            opportunity_subtitle: careerData.opportunity_subtitle || "",
            secondary_img: careerData.secondary_img || "",

            faq_title: careerData.faq_title || "",
            faq_qus: careerData.faq_qus || "",
            faq_ans: careerData.faq_ans || "",

            meta_title: careerData.meta_title || "",
            meta_des: careerData.meta_des || "",

            status: careerData.status || 1,

          });

        } else {
          console.log("No career data found, using defaults");
          setValues({
            page_title: "",
            banner_image: "",
            breadcrumb_name: "",
            join_team_title: "",
            join_team_des: "",
            value_title: "",
            value_des: "",
            opportunity_title: "",
            opportunity_subtitle: "",
            secondary_img: "",
            faq_title: "",
            faq_qus: "",
            faq_ans: "",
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
    setValues((prev) => ({ ...prev, banner_image: JSON.stringify(bannerImage) }));
  }, [bannerImage]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, secondary_img: JSON.stringify(secondImage) }));
  }, [secondImage]);

  const addFaq = () => {
    if (
      !newFaqHeading.trim() ||
      !newFaqDes.trim()
    ) {
      return;
    }

    setFaq(prev => [
      ...prev,
      {
        number: newFaqHeading.trim(),
        heading: newFaqDes.trim(),
      },
    ]);

    setNewFaqHeading("");
    setNewFaqDes("");
  };



  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const faqHeading = faq.map(f => f.number);
    const faqDes = faq.map(f => f.heading);
    // Prepare payload
    const payload = {
      ...values,
      banner_image: JSON.stringify(bannerImage),
      secondary_img: JSON.stringify(secondImage),
      faq_qus: JSON.stringify(faqHeading),
      faq_ans: JSON.stringify(faqDes),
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
    setSecondImage(selectedMedia);
    setManagerOpener(false);
  };

  const removeBannerImage = (index) => {
    const newImages = bannerImage.filter((_, i) => i !== index);
    setBannerImage(newImages);
  };

  const removeSecondImage = (index) => {
    const newImages = secondImage.filter((_, i) => i !== index);
    setSecondImage(newImages);
  };


  const handleFileManagerClose = () => setManagerOpener(false);

  if (managerOpener === 1)
    return (
      <Filemanagermain
        file={secondImage}
        fileSetter={setSecondImage}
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

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">

                {/* Hero Title */}
                <div>
                  <label className="ti-form-label">Page Title</label>
                  <input
                    type="text"
                    name="page_title"
                    value={values.page_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Page Title"
                  />
                </div>


                <div>
                  <label className="ti-form-label">Breadcrum Name</label>
                  <input
                    type="text"
                    name="breadcrumb_name"
                    value={values.breadcrumb_name || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Breadcrum Name"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Join Team Title</label>
                  <input
                    type="text"
                    name="join_team_title"
                    value={values.join_team_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Join Team Title"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Value Title</label>
                  <input
                    type="text"
                    name="value_title"
                    value={values.value_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Value Title"
                  />
                </div>

                <div className="box">
                  <div className="box-header">
                    <h5 className="box-title">Join Team Description</h5>
                  </div>
                  <div className="box-body">
                    <SunEditor
                      setContents={values.join_team_des || ""}
                      onChange={(value) =>
                        setValues((prev) => ({ ...prev, join_team_des: value }))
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
                    <h5 className="box-title">Value Description</h5>
                  </div>
                  <div className="box-body">
                    <SunEditor
                      setContents={values.value_des || ""}
                      onChange={(value) =>
                        setValues((prev) => ({ ...prev, value_des: value }))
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
                  <label className="ti-form-label">Secondary Image</label>

                  <div className="space-y-2 w-full">
                    <button
                      type="button"
                      onClick={() => setManagerOpener(1)}
                      className="ti-btn ti-btn-outline-primary w-full"
                    >
                      {secondImage.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {secondImage.length > 0 && (
                      <div className="relative w-full">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${secondImage[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="Secondary Image"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />

                        <button
                          type="button"
                          onClick={() => setSecondImage([])}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>


                <div>
                  <label className="ti-form-label">Opportunity Title</label>
                  <input
                    type="text"
                    name="opportunity_title"
                    value={values.opportunity_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Opportunity Title"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Opportunity Subtitle</label>
                  <input
                    type="text"
                    name="opportunity_subtitle"
                    value={values.opportunity_subtitle || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Opportunity Subtitle"
                  />
                </div>



              </div>

              <div>
                <label className="ti-form-label">FAQ Title</label>
                <input
                  type="text"
                  name="faq_title"
                  value={values.faq_title || ""}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter FAQ Title"
                />
              </div>

              <details className="border rounded-lg p-4">
                <summary className="font-semibold cursor-pointer">
                  FAQ
                </summary>
                <div className="w-full">
                  <label className="ti-form-label">Add Faq (Question + Answer)</label>

                  <div className="grid grid-cols-12 gap-3 items-end">
                    <div className="col-span-12 md:col-span-3">
                      <input
                        type="text"
                        value={newFaqHeading}
                        onChange={(e) => setNewFaqHeading(e.target.value)}
                        className="ti-form-input"
                        placeholder="FAQ Question"
                      />
                    </div>

                    <div className="col-span-12 md:col-span-7">
                      <input
                        type="text"
                        value={newFaqDes}
                        onChange={(e) => setNewFaqDes(e.target.value)}
                        className="ti-form-input"
                        placeholder="FAQ Answer"
                      />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                      <button
                        type="button"
                        onClick={addFaq}
                        className="ti-btn ti-btn-primary w-full"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {faq.map((item, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center bg-gray-100 p-3 rounded"
                      >
                        <div>
                          <p className="font-semibold">{item.number}</p>
                          <p className="text-sm text-gray-600">{item.heading}</p>
                        </div>

                        <button
                          className="ti-btn ti-btn-danger ti-btn-sm"
                          onClick={() =>
                            setFaq(prev => prev.filter((_, i) => i !== index))
                          }
                        >
                          ×
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

              </details>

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
                    <th>Vaccancies</th>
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
                          {item.job_name || "No title"}
                        </div>
                      </td>
                      <td>
                        <div className="max-w-32 truncate text-sm">
                          {item.job_type || "N/A"}
                        </div>
                      </td>
                      <td>
                        <div className="max-w-32 truncate text-sm">
                          {item.place || "N/A"}
                        </div>
                      </td>
                      <td>
                        <div className="max-w-32 truncate text-sm">
                          {item.number_vacancies || "N/A"}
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
