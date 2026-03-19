import React, { useEffect, useState } from "react";
import Select from "react-select";
import Slider from "./Slider";
import SliderTable from "./SliderTable";
import axios from "axios";
import SunEditor from "suneditor-react";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";

const Home = () => {
  const [values, setValues] = useState({
    video: "",
    mobile_video: "",
    video_title: "",
    video_subtitle: "",
    product_title: "",
    banner_img: "",
    banner_text: "",
    rooted_title:"",
     rooted_des:"",
      rooted_image:"",

    merch_title: "",
    merch_video: "",
    product_heading: "",
    streets_heading: "",
    slider_image: "",
    slider_title: "",
    client_logo : "",
    client_logo_title: "",
    secondary_banner_image: "",
    secondary_banner_title: "",
    testimonials_heading: "",
    meta_title: "",
    meta_des: "",
    status: 1
  });

  const [bannerImage, setBannerImage] = useState("");
  const [video, setVideo] = useState("");
  const [mobileVideo, setMobileVideo] = useState("");
  const [rootedImage, setRootedImage] = useState("");
  const [merchVideo, setMerchVideo] = useState("");
  const [bannerImage2, setBannerImage2] = useState("");
  const [managerOpener, setManagerOpener] = useState(false);

  const [sliderTitles, setSliderTitles] = useState([]);
  const [sliderImages, setSliderImages] = useState([]);
  const [clientLogos, setClientLogos] = useState([]);
  const [newSliderTitle, setNewSliderTitle] = useState("");
  const [newSliderImage, setNewSliderImage] = useState([]);

  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallhome`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data.status && data.data && data.data.length > 0) {
          const homeData = data.data[0];

          // Parse image arrays safely
          const parseArray = (val) => {
            try {
              if (!val) return [];
              const parsed = typeof val === "string" ? JSON.parse(val) : val;
              return Array.isArray(parsed) ? parsed : [parsed];
            } catch {
              return [];
            }
          };

          setBannerImage(parseArray(homeData.banner_img));
          setBannerImage2(parseArray(homeData.secondary_banner_image));
          setVideo(parseArray(homeData.video));
          setMobileVideo(parseArray(homeData.mobile_video));
          setRootedImage(parseArray(homeData.rooted_image));
          setMerchVideo(parseArray(homeData.merch_video));

          const headings = parseArray(homeData.slider_title);
          const icons = parseArray(homeData.slider_image);

          setSliderTitles(headings);
          setSliderImages(icons);
          setClientLogos(parseArray(homeData.client_logo));

          setValues({
            // media
            video: homeData.video || "",
              mobile_video: homeData.mobile_video || "",
            banner_img: homeData.banner_img || "",
            merch_video: homeData.merch_video || "",
            slider_image: homeData.slider_image || "",
            secondary_banner_image: homeData.secondary_banner_image || "",
            // headings / text
            video_title: homeData.video_title || "",
            video_subtitle: homeData.video_subtitle || "",
            product_title: homeData.product_title || "",
            banner_text: homeData.banner_text || "",
            rooted_title: homeData.rooted_title || "",
            rooted_des: homeData.rooted_des || "",
            rooted_image: homeData.rooted_image || "",
            merch_title: homeData.merch_title || "",
            product_heading: homeData.product_heading || "",
            streets_heading: homeData.streets_heading || "",
            slider_title: homeData.slider_title || "",
            client_logo_title: homeData.client_logo_title || "",
            secondary_banner_title: homeData.secondary_banner_title || "",
            testimonials_heading: homeData.testimonials_heading || "",
            // meta
            meta_title: homeData.meta_title || "",
            meta_des: homeData.meta_des || "",
            // status
            status: homeData.status || 1
          });

        } else {
          setValues({
            video: "",
            mobile_video: "",
            video_title: "",
            video_subtitle: "",
            product_title: "",
            banner_img: "",
            banner_text: "",
            rooted_title:"",
              rooted_des:"",
              rooted_image:"",
            merch_title: "",
            merch_video: "",
            product_heading: "",
            streets_heading: "",
            slider_image: "",
            slider_title: "",
            client_logo : "",
            client_logo_title: "",
            secondary_banner_image: "",
            secondary_banner_title: "",
            testimonials_heading: "",
            meta_title: "",
            meta_des: "",
            status: 1
          });
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        toast.error("Failed to fetch about data");
      });
  };

  useEffect(() => {
    fetchData();
  }, []);


  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  // Update image arrays in values
  useEffect(() => {
    setValues((prev) => ({ ...prev, banner_img: JSON.stringify(bannerImage) }));
  }, [bannerImage]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, video: JSON.stringify(video) }));
  }, [video]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, mobile_video: JSON.stringify(mobileVideo) }));
  }, [mobileVideo]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, rooted_image: JSON.stringify(rootedImage) }));
  }, [rootedImage]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, merch_video: JSON.stringify(merchVideo) }));
  }, [merchVideo]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, secondary_banner_image: JSON.stringify(bannerImage2) }));
  }, [bannerImage2]);

    useEffect(() => {
    setValues((prev) => ({ ...prev, client_logo: JSON.stringify(clientLogos) }));
  }, [clientLogos]);
  


  const addSlider = () => {
    if (!newSliderTitle.trim() || newSliderImage.length === 0) {
      toast.error("Please add both title and image");
      return;
    }

    setSliderTitles((prev) => [...prev, newSliderTitle.trim()]);
    setSliderImages((prev) => [...prev, newSliderImage[0]]);
    // reset input
    setNewSliderTitle("");
    setNewSliderImage([]);
  };

  // Submit handler
  const handleSubmit = () => {

    const payload = {
      ...values,
       rooted_des: values.rooted_des,
      bannerImage: JSON.stringify(bannerImage),
      video: JSON.stringify(video),
      mobile_video: JSON.stringify(mobileVideo),
      rooted_image: JSON.stringify(rootedImage),
      merchVideo: JSON.stringify(merchVideo),
      bannerImage2: JSON.stringify(bannerImage2),
      slider_title: sliderTitles,
      slider_image: sliderImages,
      client_logo: clientLogos
      


    };

    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidhome/1`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.status) {
          toast.success("Home page updated successfully");
          fetchData();
        } else {
          toast.error(result.message || "Failed to update home page");
        }
      })
      .catch((err) => {
        console.error("Update error:", err);
        toast.error("Failed to update home page");
      });
  };

  const handleFileManagerClose = () => {
    setManagerOpener(false);
  };

  return managerOpener === 1 ? (
    <Filemanagermain
      file={bannerImage}
      fileSetter={setBannerImage}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={16 / 9}
      type="image"
    />
  ) :
    managerOpener === 2 ? (
      <Filemanagermain
        file={newSliderImage}
        fileSetter={setNewSliderImage}
        openSetter={setManagerOpener}
        maxFiles={4}
        ratio={580 / 300}
        type="image"
      />
    ) : managerOpener === 3 ? (
      <Filemanagermain
        file={video}
        fileSetter={setVideo}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={406 / 536}
        type="video"
      />

      ) : managerOpener === 7 ? (
      <Filemanagermain
        file={mobileVideo}
        fileSetter={setMobileVideo}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={406 / 536}
        type="video"
      />

      
    ) : managerOpener === 4 ? (
      <Filemanagermain
        file={merchVideo}
        fileSetter={setMerchVideo}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={326 / 428}
        type="video"
      />
    ) : managerOpener === 5 ? (
      <Filemanagermain
        file={bannerImage2}
        fileSetter={setBannerImage2}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={580 / 300}
        type="image"
      />

          ) : managerOpener === 6 ? (
      <Filemanagermain
        file={clientLogos}
        fileSetter={setClientLogos}
        openSetter={setManagerOpener}
        maxFiles={10}
        ratio={100 / 60}
        type="image"
      />

       ) : managerOpener === 8 ? (
      <Filemanagermain
        file={rootedImage}
        fileSetter={setRootedImage}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={530 / 510}
        type="image"
      />


    ) : (

      <div>
        <PageHeader currentpage="Home" activepage="Pages" mainpage="Home" />
        <div className="grid grid-cols-12 gap-x-6">
          {/* Left Column */}
          <div className="col-span-12 xxl:col-span-12">

            {/* Hero Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Hero Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-12 gap-5">

                {/* Home Title - full width */}
                {/* <div className="md:col-span-6">
                  <label className="ti-form-label">Banner Title</label>
                  <input
                    type="text"
                    name="banner_text"
                    value={values.banner_text || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Banner Title"
                  />
                </div> */}

                <div className="md:col-span-12">
                <label className="ti-form-label">Banner Title</label>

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


                <div className="md:col-span-12">
                  <label className="ti-form-label">Secondary Banner Title</label>
                  <input
                    type="text"
                    name="secondary_banner_title"
                    value={values.secondary_banner_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Merch Title"
                  />
                </div>

                <div className="md:col-span-6">
                  <label className="ti-form-label">Banner Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(1)}
                    >
                      {bannerImage.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {bannerImage.length > 0 && (
                      <div className="relative mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${bannerImage[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="banner"
                          onError={(e) => {
                            e.target.src = "/placeholder-image.png";
                          }}
                        />

                        <button
                          type="button"
                          onClick={() => setBannerImage([])}
                          className="absolute -top-2 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>


                <div className="md:col-span-6">
                  <label className="ti-form-label">Secondary Banner Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(5)}
                    >
                      {bannerImage2.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {bannerImage2.length > 0 && (
                      <div className="relative mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${bannerImage2[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="banner2"
                          onError={(e) => {
                            e.target.src = "/placeholder-image.png";
                          }}
                        />

                        <button
                          type="button"
                          onClick={() => setBannerImage2([])}
                          className="absolute -top-2 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-12">
                  <label className="ti-form-label">Merch Video Title</label>
                  <input
                    type="text"
                    name="merch_title"
                    value={values.merch_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Merch Title"
                  />
                </div>

                <div className="md:col-span-12">
                  <label className="ti-form-label">Merch Video</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(4)}
                    >
                      {merchVideo.length > 0 ? "Change Video" : "Select Video"}
                    </button>

                    {merchVideo.length > 0 && (
                      <div className="relative mt-2">
                        <video
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${merchVideo[0]}`}
                          controls
                          className="w-full h-32 rounded-sm object-cover border"
                        />

                        <button
                          type="button"
                          onClick={() => setMerchVideo([])}
                          className="absolute -top-2 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>

           <div className="md:col-span-12">
  <label className="ti-form-label">Client Logos</label>
  <div className="space-y-2">
    <button
      type="button"
      className="ti-btn ti-btn-outline-primary w-full"
      onClick={() => setManagerOpener(6)}
    >
      {clientLogos.length > 0 ? "Add/Change Logos" : "Select Logos"}
    </button>

    {clientLogos.length > 0 && (
      <div className="mt-4">
        <p className="text-sm text-gray-600 mb-2">{clientLogos.length} logo(s) selected</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {clientLogos.map((logo, index) => (
            <div key={index} className="relative group">
              <img
                src={`${import.meta.env.VITE_CMS_URL}api/transform/${logo}`}
                className="w-full h-24 rounded-sm object-contain border p-2 bg-white"
                alt={`Client logo ${index + 1}`}
                onError={(e) => {
                  e.target.src = "/placeholder-image.png";
                }}
              />
              <button
                type="button"
                onClick={() => {
                  const updatedLogos = clientLogos.filter((_, i) => i !== index);
                  setClientLogos(updatedLogos);
                }}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
</div>

     <div className="md:col-span-12">
                  <label className="ti-form-label">client logo Title</label>
                  <input
                    type="text"
                    name="client_logo_title"
                    value={values.client_logo_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Client Logo Title"
                  />
                </div>


              </div>

            </div>

            {/* Video Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Video Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="ti-form-label">Video Title</label>
                  <input
                    type="text"
                    name="video_title"
                    value={values.video_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Video Title"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Video Subtitle</label>
                  <input
                    type="text"
                    name="video_subtitle"
                    value={values.video_subtitle || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Video Subtitle"
                  />
                </div>

                <div className="md:col-span-6">
                  <label className="ti-form-label">Video</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(3)}
                    >
                      {video.length > 0 ? "Change Video" : "Select Video"}
                    </button>

                    {video.length > 0 && (
                      <div className="relative mt-2">
                        <video
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${video[0]}`}
                          controls
                          className="w-full h-32 rounded-sm object-cover border"
                        />

                        <button
                          type="button"
                          onClick={() => setVideo([])}
                          className="absolute -top-2 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>



            {/* Video Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Video Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
      

        
                <div className="md:col-span-6">
                  <label className="ti-form-label">Mobile Video</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(7)}
                    >
                      {mobileVideo.length > 0 ? "Change Video" : "Select Video"}
                    </button>

                    {mobileVideo.length > 0 && (
                      <div className="relative mt-2">
                        <video
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${mobileVideo[0]}`}
                          controls
                          className="w-full h-32 rounded-sm object-cover border"
                        />

                        <button
                          type="button"
                          onClick={() => setMobileVideo([])}
                          className="absolute -top-2 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>



                   {/* Video Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">
ROOTED Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="ti-form-label">ROOTED Title</label>
                  <input
                    type="text"
                    name="rooted_title"
                    value={values.rooted_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter ROOTED Title"
                  />
                </div>
  <div className="md:col-span-12">
                <label className="ti-form-label">Rooted Description</label>

                <SunEditor
                  setContents={values.rooted_des || ""}
                  onChange={(value) =>
                    setValues((prev) => ({ ...prev, rooted_des: value }))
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

                <div className="md:col-span-6">
                  <label className="ti-form-label">ROOTED Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(8)}
                    >
                      {rootedImage.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {rootedImage.length > 0 && (
                      <div className="relative mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${rootedImage[0]}`}
                          controls
                          className="w-full h-32 rounded-sm object-cover border"
                        />

                        <button
                          type="button"
                          onClick={() => setRootedImage([])}
                          className="absolute -top-2 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>



            {/* Slider Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Slider Section</h5>
              </div>

              <div className="box-body grid grid-cols-12 gap-5">

                {/* Slider Input & Preview */}
                <div className="col-span-12 md:col-span-6 flex flex-col gap-4">

                  <label className="ti-form-label">Add Slider (Title + Image)</label>

                  {/* Inputs */}
                  <div className="flex flex-col sm:flex-row gap-3 items-end">
                    {/* Title Input */}
                    <input
                      type="text"
                      value={newSliderTitle}
                      onChange={(e) => setNewSliderTitle(e.target.value)}
                      className="ti-form-input flex-1"
                      placeholder="Enter Slider Title"
                    />

                    {/* Image Selector */}
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary"
                      onClick={() => setManagerOpener(2)}
                    >
                      {newSliderImage.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {/* Add Button */}
                    <button
                      type="button"
                      onClick={addSlider}
                      className="ti-btn ti-btn-primary"
                    >
                      Add
                    </button>
                  </div>

                  {/* Selected Image Preview */}
                  {newSliderImage.length > 0 && (
                    <div className="mt-2">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${newSliderImage[0]}`}
                        className="w-40 h-40 aspect-square rounded-lg object-cover border shadow-md"
                        alt="Selected Slider"
                      />
                    </div>
                  )}
                </div>

                {/* List of Added Sliders */}
                <div className="col-span-12 md:col-span-6">
                  <ul className="space-y-3 max-h-[500px] overflow-y-auto">
                    {sliderTitles.map((heading, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center bg-white shadow-md p-3 rounded-lg hover:shadow-lg transition-shadow duration-300"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={`${import.meta.env.VITE_CMS_URL}api/transform/${sliderImages[index]}`}
                            className="w-16 h-16 aspect-square rounded-lg object-cover border"
                            alt="Slider Image"
                          />
                          <span className="font-medium text-gray-800">{heading}</span>
                        </div>
                        <button
                          className="ti-btn ti-btn-danger ti-btn-sm"
                          onClick={() => {
                            setSliderTitles(sliderTitles.filter((_, i) => i !== index));
                            setSliderImages(sliderImages.filter((_, i) => i !== index));
                          }}
                        >
                          ×
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>



            {/* Why Choose Us Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Additional Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="ti-form-label">Product Title</label>
                  <input
                    type="text"
                    name="product_title"
                    value={values.product_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Product Title"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Product Heading</label>
                  <input
                    type="text"
                    name="product_heading"
                    value={values.product_heading || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Product Heading"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Streets Heading</label>
                  <input
                    type="text"
                    name="streets_heading"
                    value={values.streets_heading || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Streets Heading"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Testimonials Heading</label>
                  <input
                    type="text"
                    name="testimonials_heading"
                    value={values.testimonials_heading || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Testimonials Heading"
                  />
                </div>

              </div>
            </div>

            {/* SEO / Meta Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Meta Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-12">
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

                <div className="md:col-span-12">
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
                    { value: 0, label: "Disable" },
                  ]}
                  onChange={(selected) =>
                    setValues((prev) => ({ ...prev, status: selected.value }))
                  }
                />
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

export default Home;
