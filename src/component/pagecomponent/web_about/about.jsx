import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


const About = () => {
  const [values, setValues] = useState({
    banner_video: "",
    banner_title: "",
    about_des: "",
    kkc_stands_title: "",
    kkc_stands_des: "",
    kkc_stand_image: "",
    philosophy_title: "",
    philosophy_des: "",
    philosophy_image: "",
    slider_video: "",
    slider_text: "",
    positioning_title: "",
    positioning_text: "",
    card_img: "",
    secondary_banner: "",
    secondary_banner_text: "",
    status: 1,
    meta_title: "",
    meta_des: "",

  });

  const [bannerVideo, setBannerVideo] = useState([]);
  const [cardImages, setCardImages] = useState([]);
  const [bannerImage, setBannerImage] = useState([]);
  const [standImage, setStandImage] = useState([]);
  const [philosophyImage, setPhilosophyImage] = useState([]);

  // const [aboutIcon, setAboutIcon] = useState([]);
  // const [managerOpener, setManagerOpener] = useState(false);
  const [managerOpener, setManagerOpener] = useState(null);

  // const [SmTitleList, setSmTitleList] = useState([]);
  // const [newSmTitle, setNewSmTitle] = useState("");

  const [sliderText, setSliderText] = useState([]); // ["hey1", "hey2"]
  const [sliderVideo, setSliderVideo] = useState([]);       // ["/img/1.png", "/img/2.png"]
  const [newSliderText, setNewSliderText] = useState("");
  const [newSliderVideo, setNewSliderVideo] = useState([]);   // temp icon for this item


  // Helper: safely parse arrays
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

        setBannerVideo(parseArray(aboutData.banner_video));
        setBannerImage(parseArray(aboutData.secondary_banner));
        setStandImage(parseArray(aboutData.kkc_stand_image));
        setPhilosophyImage(parseArray(aboutData.philosophy_image));

        setCardImages(parseArray(aboutData.card_img));

        const headings = parseArray(aboutData.slider_text);
        const icons = parseArray(aboutData.slider_video);

        setSliderText(headings);
        setSliderVideo(icons);

        setValues({
          banner_video: aboutData.banner_video || "",
          banner_title: aboutData.banner_title || "",
          about_des: aboutData.about_des || "",
          kkc_stands_title: aboutData.kkc_stands_title || "",
          kkc_stands_des: aboutData.kkc_stands_des || "",
          kkc_stand_image: aboutData.kkc_stand_image || "",
          philosophy_title: aboutData.philosophy_title || "",
          philosophy_des: aboutData.philosophy_des || "",
          philosophy_image: aboutData.philosophy_image || "",
          slider_video: aboutData.slider_video || "",
          slider_text: aboutData.slider_text || "",
          positioning_title: aboutData.positioning_title || "",
          positioning_text: aboutData.positioning_text || "",
          card_img: aboutData.card_img || "",
          secondary_banner: aboutData.secondary_banner || "",
          secondary_banner_text: aboutData.secondary_banner_text || "",
          ip: aboutData.ip || "",
          status: aboutData.status || 1,
          meta_title: aboutData.meta_title || "",
          meta_des: aboutData.meta_des || "",
        });
      } else {
        setValues({
          banner_video: "",
          banner_title: "",
          about_des: "",
          kkc_stands_title: "",
          kkc_stands_des: "",
          kkc_stand_image: "",
          philosophy_title: "",
          philosophy_des: "",
          philosophy_image: "",
          slider_video: "",
          slider_text: "",
          positioning_title: "",
          positioning_text: "",
          card_img: "",
          secondary_banner: "",
          secondary_banner_text: "",
          status: 1,
          meta_title: "",
          meta_des: "",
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

  const addAbout = () => {
    if (!newSliderText.trim() || newSliderVideo.length === 0) {
      toast.error("Please add both text and video");
      return;
    }

    setSliderText((prev) => [...prev, newSliderText.trim()]);
    setSliderVideo((prev) => [...prev, newSliderVideo[0]]);

    // reset input
    setNewSliderText("");
    setNewSliderVideo([]);
  };

  // Handle form text input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  // Keep values synced with images
  useEffect(() => {
    console.log("aboutBanner changed:", bannerVideo);
    setValues((prev) => ({
      ...prev,
      banner_video: JSON.stringify(bannerVideo),
    }));
  }, [bannerVideo]);

  useEffect(() => {
    console.log("about Banner changed:", bannerImage);
    setValues((prev) => ({
      ...prev,
      secondary_banner: JSON.stringify(bannerImage),
    }));
  }, [bannerImage]);

  useEffect(() => {
    console.log("Stand Image changed:", standImage);
    setValues((prev) => ({
      ...prev,
      kkc_stand_image: JSON.stringify(standImage),
    }));
  }, [standImage]);


  useEffect(() => {
    console.log("Philosophy Image changed:", philosophyImage);
    setValues((prev) => ({
      ...prev,
      philosophy_image: JSON.stringify(philosophyImage),
    }));
  }, [philosophyImage]);


  useEffect(() => {
    console.log("card image changed:", cardImages);
    setValues((prev) => ({
      ...prev,
      card_img: JSON.stringify(cardImages),
    }));
  }, [cardImages]);


  // Submit Handler
  const handleSubmit = async () => {
    const payload = {
      ...values,
      banner_video: JSON.stringify(bannerVideo),
      secondary_banner: JSON.stringify(bannerImage),
      kkc_stand_image: JSON.stringify(standImage),
      philosophy_image: JSON.stringify(philosophyImage),
      card_img: cardImages,
      slider_text: sliderText,
      slider_video: sliderVideo,
      // card_img: JSON.stringify(cardImages),
      // slider_text: JSON.stringify(sliderText),
      // slider_video: JSON.stringify(sliderVideo),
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

  // const handleFileManagerClose = () => setManagerOpener(false);
  const handleFileManagerClose = () => setManagerOpener(null);


  // FileManager popups

  if (managerOpener === 1)
    return (
      <Filemanagermain
        file={cardImages}
        fileSetter={setCardImages}
        openSetter={handleFileManagerClose}
        maxFiles={5}
        ratio={16 / 9}
        type="image"
      />

    );

  if (managerOpener === 2)
    return (
      <Filemanagermain
        file={bannerVideo}
        fileSetter={setBannerVideo}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={16 / 9}
        type="video"
      />
    );

  if (managerOpener === 3)
    return (
      <Filemanagermain
        file={newSliderVideo}
        fileSetter={setNewSliderVideo}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={580 / 300}
        type="video"
      />
    );

  if (managerOpener === 4)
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

  if (managerOpener === 5)
    return (
      <Filemanagermain
        file={standImage}
        fileSetter={setStandImage}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={16 / 9}
        type="image"
      />

    );

  if (managerOpener === 6)
    return (
      <Filemanagermain
        file={philosophyImage}
        fileSetter={setPhilosophyImage}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={16 / 9}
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
              {/* <div className="grid grid-cols-2 gap-4"> */}
              <div>
                <label className="ti-form-label">Banner Title</label>
                <input
                  type="text"
                  name="banner_title"
                  value={values.banner_title || ""}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter Banner Title"
                />
              </div>


              {/* <div className="grid grid-cols-2 gap-4"> */}

              {/* LEFT SIDE — About Description */}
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

              <div>
                <label className="ti-form-label mb-2 block font-semibold">Add Slider (Text + Video)</label>

                <div className="flex gap-3 items-end mb-4 flex-wrap">
                  {/* Heading Input */}
                  <div className="flex-1 min-w-[200px]">
                    <input
                      type="text"
                      value={newSliderText}
                      onChange={(e) => setNewSliderText(e.target.value)}
                      className="ti-form-input w-full"
                      placeholder="Enter slider Title"
                    />
                  </div>

                  {/* Icon Selector */}
                  <div>
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary"
                      onClick={() => setManagerOpener(3)}
                    >
                      {newSliderVideo.length > 0 ? "Change Video" : "Select Video"}
                    </button>
                  </div>

                  {/* Add Button */}
                  <div>
                    <button
                      type="button"
                      onClick={addAbout}
                      className="ti-btn ti-btn-primary"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Show Selected Video Preview */}
                {newSliderVideo.length > 0 && (
                  <div className="mb-4">
                    <div className="relative w-full md:w-96 border rounded-lg overflow-hidden shadow-md">
                      <video
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${newSliderVideo[0]}`}
                        controls
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                        {newSliderText || "No Title"}
                      </div>
                    </div>
                  </div>
                )}

                {/* List of Added Sliders */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[400px] overflow-y-auto">
                  {sliderText.map((heading, index) => (
                    <div
                      key={index}
                      className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 relative"
                    >
                      <video
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${sliderVideo[index]}`}
                        controls
                        className="w-full h-40 object-cover"
                      />
                      <div className="p-3 flex justify-between items-center">
                        <span className="font-medium text-gray-700">{heading}</span>
                        <button
                          className="ti-btn ti-btn-danger ti-btn-sm"
                          onClick={() => {
                            setSliderText(sliderText.filter((_, i) => i !== index));
                            setSliderVideo(sliderVideo.filter((_, i) => i !== index));
                          }}
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* </div> */}
            </div>

          </div>


          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Additional Section</h5>
            </div>

            <div className="box-body space-y-5">

              {/* About Banner */}
              <div className="grid grid-cols-2 gap-4">


                <div>
                  <label className="ti-form-label">KKC Stands Title</label>
                  <input
                    type="text"
                    name="kkc_stands_title"
                    value={values.kkc_stands_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Stands Title"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Philosophy Title</label>
                  <input
                    type="text"
                    name="philosophy_title"
                    value={values.philosophy_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Philosophy Title"
                  />
                </div>

                <div>
                  <label className="ti-form-label">KKC Stands Description</label>

                  <SunEditor
                    setContents={values.kkc_stands_des || ""}
                    onChange={(value) =>
                      setValues((prev) => ({ ...prev, kkc_stands_des: value }))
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
                  <label className="ti-form-label">Philosophy Description</label>

                  <SunEditor
                    setContents={values.philosophy_des || ""}
                    onChange={(value) =>
                      setValues((prev) => ({ ...prev, philosophy_des: value }))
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
                  <label className="ti-form-label">Positioning Title</label>
                  <input
                    type="text"
                    name="positioning_title"
                    value={values.positioning_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Positioning Title"
                  />
                </div>


                <div>
                  <label className="ti-form-label">Positioning Text</label>
                  <input
                    type="text"
                    name="positioning_text"
                    value={values.positioning_text || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Positioning Text"
                  />
                </div>
              </div>


              <div>
                <label className="ti-form-label">Secondary Banner Text</label>
                <input
                  type="text"
                  name="secondary_banner_text"
                  value={values.secondary_banner_text || ""}
                  onChange={handleInputChange}
                  className="ti-form-input"
                  placeholder="Enter Bannner Text"
                />
              </div>



              <div>
                <label className="ti-form-label">Secondary Banner</label>
                <div className="space-y-2">
                  <button
                    type="button"
                    className="ti-btn ti-btn-outline-primary w-full"
                    onClick={() => setManagerOpener(4)}
                  >
                    {bannerImage.length > 0 ? "Change Banner Image" : "Select Banner Image"}
                  </button>

                  {bannerImage.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${bannerImage[0]}`}
                        className="w-full h-32 object-cover"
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

          <div className="box">
            <div className="box-header">
              <h5 className="box-title">About Assets</h5>
            </div>
            <div className="box-body space-y-5">

              {/* About Banner */}
              {/* <div className="grid grid-cols-2 gap-4"> */}

              <div>
                <label className="ti-form-label">About Banner</label>
                <div className="space-y-2">
                  <button
                    type="button"
                    className="ti-btn ti-btn-outline-primary w-full"
                    onClick={() => setManagerOpener(2)}
                  >
                    {bannerVideo.length > 0 ? "Change Banner Video" : "Select Banner Video"}
                  </button>

                  {bannerVideo.length > 0 && (
                    <div className="relative">
                      <video
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${bannerVideo[0]}`}
                        controls
                        className="w-full h-40 object-cover"
                      />


                      <button
                        type="button"
                        onClick={() => setBannerVideo([])}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              </div>




              {/* Stand & Philosophy Images */}
              <div className="grid grid-cols-12 gap-4">

                {/* Stand Image */}
                <div className="col-span-6">
                  <label className="ti-form-label">Stand Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(5)}
                    >
                      {standImage.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {standImage.length > 0 && (
                      <div className="relative">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${standImage[0]}`}
                          className="w-full h-32 object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setStandImage([])}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Philosophy Image */}
                <div className="col-span-6">
                  <label className="ti-form-label">Philosophy Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(6)}
                    >
                      {philosophyImage.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {philosophyImage.length > 0 && (
                      <div className="relative">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${philosophyImage[0]}`}
                          className="w-full h-32 object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setPhilosophyImage([])}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>

              </div>


              <div className="box-body space-y-5">

                {/* Card Image 1 */}
                <div>
                  <label className="ti-form-label">Card Images</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(1)}
                    >

                      {cardImages.length > 0 ? "Change Card Images" : "Select Images"}
                    </button>
                    {cardImages.length > 0 && (
                      <div className="grid grid-cols-3 gap-3">
                        {cardImages.map((img, index) => (
                          <div key={index} className="relative">
                            <img
                              src={`${import.meta.env.VITE_CMS_URL}api/transform/${img}`}
                              className="w-full h-32 rounded-sm object-cover border"
                              alt={`Card Image ${index + 1}`}
                            />

                            {/* Remove button per image */}
                            <button
                              type="button"
                              onClick={() =>
                                setCardImages(cardImages.filter((_, i) => i !== index))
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
