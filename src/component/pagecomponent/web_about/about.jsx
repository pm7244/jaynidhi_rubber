import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


const About = () => {
  const [values, setValues] = useState({
    banner_image: "",
    breadcrumb: "",
    about_heading: "",
    about_image: "",
    about_title: "",
    about_des: "",
    about_tag: "",
    mv_heading: "",
    mv_title: "",
    mission_title: "",
    mission_des: "",
    mission_image: "",
    vision_title: "",
    vision_des: "",
    vision_image: "",
    meta_title: "",
    meta_des: "",
    status: 1,
  });

  const [aboutBanner, setAboutBanner] = useState([]);
  const [aboutImg, setAboutImg] = useState([]);
  const [missionImg, setMissionImg] = useState([]);
  const [visionImg, setVisionImg] = useState([]);

  const [tagList, setTagList] = useState([]);
  const [newTag, setNewTag] = useState("");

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

  // Fetch About data
  const fetchData = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallabout`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      if (data.status && data.data?.length > 0) {
        const aboutData = data.data[0];

        setAboutBanner(parseArray(aboutData.banner_image));
        setAboutImg(parseArray(aboutData.about_image));
        setMissionImg(parseArray(aboutData.mission_image));
        setVisionImg(parseArray(aboutData.vision_image));

        setTagList(parseArray(aboutData.about_tag));

        setValues({
          banner_image: aboutData.banner_image || "",
          breadcrumb: aboutData.breadcrumb || "",
          about_heading: aboutData.about_heading || "",
          about_image: aboutData.about_image || "",
          about_title: aboutData.about_title || "",
          about_des: aboutData.about_des || "",
          about_tag: aboutData.about_tag || "",
          mv_heading: aboutData.mv_heading || "",
          mv_title: aboutData.mv_title || "",
          mission_title: aboutData.mission_title || "",
          mission_des: aboutData.mission_des || "",
          mission_image: aboutData.mission_image || "",
          vision_title: aboutData.vision_title || "",
          vision_des: aboutData.vision_des || "",
          vision_image: aboutData.vision_image || "",
          meta_title: aboutData.meta_title || "",
          meta_des: aboutData.meta_des || "",
          status: aboutData.status || 1,
        });

      } else {
        setValues({
          banner_image: "",
          breadcrumb: "",
          about_heading: "",
          about_image: "",
          about_title: "",
          about_des: "",
          about_tag: "",
          mv_heading: "",
          mv_title: "",
          mission_title: "",
          mission_des: "",
          mission_image: "",
          vision_title: "",
          vision_des: "",
          vision_image: "",
          meta_title: "",
          meta_des: "",
          status: 1,
        });
      }
    } catch (err) {
      console.error("Fetch error:", err);
      toast.error("Failed to fetch about data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      about_tag: JSON.stringify(tagList),
    }));
  }, [tagList]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    console.log("aboutBanner changed:", aboutBanner);
    setValues((prev) => ({
      ...prev,
      banner_image: JSON.stringify(aboutBanner),
    }));
  }, [aboutBanner]);

  useEffect(() => {
    console.log("about IMAGE changed:", aboutImg);
    setValues((prev) => ({
      ...prev,
      about_image: JSON.stringify(aboutImg),
    }));
  }, [aboutImg]);

  useEffect(() => {
    console.log("mission image changed:", missionImg);
    setValues((prev) => ({
      ...prev,
      mission_image: JSON.stringify(missionImg),
    }));
  }, [missionImg]);


  useEffect(() => {
    console.log("vision image changed:", visionImg);
    setValues((prev) => ({
      ...prev,
      vision_image: JSON.stringify(visionImg),
    }));
  }, [visionImg]);


  // highlight list
  const addTag = () => {
    if (!newTag.trim()) return;
    setTagList((prev) => [...prev, newTag.trim()]);
    setNewTag("");
  };
  const removeTag = (index) => {
    setTagList((prev) => prev.filter((_, i) => i !== index));
  };




  const handleSubmit = async () => {

    const payload = {
      ...values,
      banner_image: JSON.stringify(aboutBanner),
      about_image: JSON.stringify(aboutImg),
      mission_image: JSON.stringify(missionImg),
      vision_image: JSON.stringify(visionImg),
    };

    try {
      const res = await fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidabout/1`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (result.status) {
        toast.success("About page updated successfully");
        fetchData();
      } else {
        toast.error(result.message || "Failed to update about page");
      }
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Failed to update about page");
    }
  };

  const handleFileManagerClose = () => setManagerOpener(false);

  // FileManager popups
  if (managerOpener === 1)
    return (
      <Filemanagermain
        file={aboutBanner}
        fileSetter={setAboutBanner}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={1920 / 550}
        type="image"
      />
    );

  if (managerOpener === 2)
    return (
      <Filemanagermain
        file={aboutImg}
        fileSetter={setAboutImg}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={648 / 720}
        type="image"
      />
    );

  if (managerOpener === 3)
    return (
      <Filemanagermain
        file={missionImg}
        fileSetter={setMissionImg}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={948 / 680}
        type="image"
      />
    );

  if (managerOpener === 4)
    return (
      <Filemanagermain
        file={visionImg}
        fileSetter={setVisionImg}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={948 / 680}
        type="image"
      />
    );


  // UI
  return (
    <div>
      <PageHeader currentpage="Web About" activepage="Pages" mainpage="Web About" />
      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12 xxl:col-span-12">

          {/* Hero Section */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">About Page Content</h5>
            </div>
            <div className="box-body space-y-5">
              <div>
                <label className="ti-form-label">About Heading</label>
                <input
                  type="text"
                  name="about_heading"
                  value={values.about_heading || ""}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter About Heading"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">


                <div>
                  <label className="ti-form-label">About Title</label>
                  <input
                    type="text"
                    name="about_title"
                    value={values.about_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter About Title"
                  />
                </div>



                <div>
                  <label className="ti-form-label">Breadcrumb Name</label>
                  <input
                    type="text"
                    name="breadcrumb"
                    value={values.breadcrumb || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Breadcrumb Name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <label className="ti-form-label">About Banner</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(1)}
                    >
                      {aboutBanner.length > 0 ? "Change Banner Image" : "Select Banner Image"}
                    </button>

                    {aboutBanner.length > 0 && (
                      <div className="relative">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${aboutBanner[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="About Banner"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />

                        <button
                          type="button"
                          onClick={() => setAboutBanner([])}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="ti-form-label">About Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(2)}
                    >
                      {aboutImg.length > 0 ? "Change Banner Image" : "Select Banner Image"}
                    </button>

                    {aboutImg.length > 0 && (
                      <div className="relative">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${aboutImg[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="About Banner"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />

                        <button
                          type="button"
                          onClick={() => setAboutImg([])}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>


              </div>

              <div>
                <label className="ti-form-label">About Description</label>

                <SunEditor
                  setContents={values.about_des || ""}
                  onChange={(value) =>
                    setValues((prev) => ({ ...prev, about_des: value }))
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
              <h5 className="box-title">Mission & Vision Section</h5>
            </div>

            <div className="box-body space-y-6">

              {/* Titles Row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="ti-form-label">Mission Title</label>
                  <input
                    type="text"
                    name="mission_title"
                    value={values.mission_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Vision Title</label>
                  <input
                    type="text"
                    name="vision_title"
                    value={values.vision_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                  />
                </div>
              </div>

              {/* Description Row */}
              <div className="grid grid-cols-2 gap-4">

                 <div>
                <label className="ti-form-label">Mission Description</label>

                <SunEditor
                  setContents={values.mission_des || ""}
                  onChange={(value) =>
                    setValues((prev) => ({ ...prev, mission_des: value }))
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

                <div>
                <label className="ti-form-label">Vision Description</label>

                <SunEditor
                  setContents={values.vision_des || ""}
                  onChange={(value) =>
                    setValues((prev) => ({ ...prev, vision_des: value }))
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

              {/* Images Row */}
              <div className="grid grid-cols-2 gap-4">

                {/* Mission Image*/}
                <div>
                  <label className="ti-form-label">Mission Image </label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(3)}
                    >

                      {missionImg.length > 0 ? "Change Image" : "Select Image"}
                    </button>
                    {missionImg.length > 0 && (
                      <div className="relative">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${missionImg[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="Mission Image"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />
                        <button
                          type="button"
                          onClick={() => setMissionImg([])}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>


                {/* Vision Image*/}
                <div>
                  <label className="ti-form-label">Vision Image </label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(4)}
                    >

                      {visionImg.length > 0 ? "Change Image" : "Select Image"}
                    </button>
                    {visionImg.length > 0 && (
                      <div className="relative">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${visionImg[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="MV Image"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />
                        <button
                          type="button"
                          onClick={() => setVisionImg([])}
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
          {/*  Section */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Other Additional</h5>
            </div>
            <div className="box-body space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="ti-form-label">Mission & Vision Title</label>
                  <input
                    type="text"
                    name="mv_title"
                    value={values.mv_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Mission & Vision Title"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Mission & Vision Heading</label>
                  <input
                    type="text"
                    name="mv_heading"
                    value={values.mv_heading || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Mission & Vision Heading"
                  />
                </div>

              </div>

              <div>
                <label className="ti-form-label">About Tags (Multiple)</label>

                {/* Input + Add Button */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    className="ti-form-input"
                    placeholder="Add Highlight"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                  />

                  <button
                    type="button"
                    onClick={addTag}
                    className="ti-btn ti-btn-primary"
                  >
                    Add
                  </button>
                </div>

                {/* Display Added Highlights */}
                <ul className="mt-3 space-y-2">
                  {tagList.map((item, index) => (
                    <li
                      key={index}
                      className="flex justify-between items-center bg-gray-100 p-2 rounded"
                    >
                      <span>{item}</span>
                      <button
                        className="ti-btn ti-btn-danger ti-btn-sm"
                        onClick={() => removeTag(index)}
                      >
                        X
                      </button>
                    </li>
                  ))}
                </ul>
              </div>


            </div>

          </div>

          {/* Meta Details */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Meta Details</h5>
            </div>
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

              <label className="ti-form-label">Meta Description</label>
              <textarea
                name="meta_des"
                value={values.meta_des || ""}
                onChange={handleInputChange}
                className="ti-form-input"
                placeholder="Enter Meta Description"
                rows="3"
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
                  label: values.status === 1 ? "Enable" : "Disable"
                }}
                options={[
                  { value: 1, label: "Enable" },
                  { value: 0, label: "Disable" }
                ]}
                onChange={(selected) =>
                  setValues((prev) => ({ ...prev, status: selected.value }))
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* Submit */}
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

export default About;
