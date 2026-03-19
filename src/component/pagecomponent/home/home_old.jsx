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
    banner_image: "",
    banner_heading: "",
    discover_more_btn: "",
    left_btn: "",
    right_btn: "",
    service_icon: "",
    service_heading: "",
    home_about_img1: "",
    home_about_img2: "",
    home_about_exp: "",
    home_about_heading: "",
    home_about_des: "",
    about_desc_logo: "",
    about_desc_heading: "",
    home_service_heading: "",
    home_work_heading: "",
    home_work_icon: "",
    home_work_subheading: "",
    home_work_des: "",
    work_step_btn: "",
    whychoose_img: "",
    enquiry_num: "",
    whychoose_heading: "",
    whychoose_des: "",
    whychoose_icon: "",
    icon_heading: "",
    funfact_icon: "",
    funfact_heading: "",
    funfact_number: "",
    product_heading: "",
    product_image: "",
    hover_txt1: "",
    hover_txt2: "",
    srvc_heading: "",
    srvc_des: "",
    video_btn: "",
    background_video: "",
    client_list_img: "",
    form_image: "",
    meta_title: "",
    meta_des: "",
    status: 1
  });

  const [sliderList, setSliderList] = useState([]);

  const [bannerImage, setBannerImage] = useState("");
  const [homeAboutImg1, setHomeAboutImg1] = useState("");
  const [homeAboutImg2, setHomeAboutImg2] = useState("");
  const [aboutDescLogo, setAboutDescLogo] = useState("");
  const [homeWorkIcon, setHomeWorkIcon] = useState("");
  const [whyChooseImg, setWhyChooseImg] = useState("");
  const [whyChooseIcon, setWhyChooseIcon] = useState("");
  const [funFactIcon, setFunFactIcon] = useState("");
  const [productImage, setProductImage] = useState("");
  const [clientListImg, setClientListImg] = useState("");
  const [formImage, setFormImage] = useState("");
  const [backgroundVideo, setBackgroundVideo] = useState("");
  const [funFacts, setFunFacts] = useState([]);
  const [newFunFact, setNewFunFact] = useState({
    heading: "",
    number: "",
    icon: []
  });


  const [managerOpener, setManagerOpener] = useState(false);


  // const [managerOpener, setManagerOpener] = useState(false);

  const [serviceHeadings, setServiceHeadings] = useState([]); // ["hey1", "hey2"]
  const [serviceIcons, setServiceIcons] = useState([]);       // ["/img/1.png", "/img/2.png"]
  const [newServiceHeading, setNewServiceHeading] = useState("");
  const [newServiceIcon, setNewServiceIcon] = useState([]);   // temp icon for this item

  

  // Service Heading List (Multiple)

  const [aboutHeadingList, setAboutHeadingList] = useState([]);
  const [newAboutHeading, setNewAboutHeading] = useState("");

  const [homeWorkSubHeadingList, setHomeWorkSubHeadingList] = useState([]);
  const [newHomeWorkSubHeading, setNewHomeWorkSubHeading] = useState("");

  const [homeWorkDesList, setHomeWorkDesList] = useState([]);
  const [newHomeWorkDes, setNewHomeWorkDes] = useState("");

  const [iconHeadingList, setIconHeadingList] = useState([]);
  const [newIconHeading, setNewIconHeading] = useState("");

  const [funfactHeadingList, setFunfactHeadingList] = useState([]);
  const [newFunfactHeading, setNewFunfactHeading] = useState("");

  const [funfactNumberList, setFunfactNumberList] = useState([]);
  const [newFunfactNumber, setNewFunfactNumber] = useState("");


  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallhome`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data.status && data.data && data.data.length > 0) {
          const aboutData = data.data[0];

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

          setBannerImage(parseArray(aboutData.banner_image));
          setServiceIcons(parseArray(aboutData.service_icon));
          setHomeAboutImg1(parseArray(aboutData.home_about_img1));
          setHomeAboutImg2(parseArray(aboutData.home_about_img2));
          setAboutDescLogo(parseArray(aboutData.about_desc_logo));

          setHomeWorkIcon(parseArray(aboutData.home_work_icon));
          setWhyChooseImg(parseArray(aboutData.whychoose_img));
          setWhyChooseIcon(parseArray(aboutData.whychoose_icon));
          setFunFactIcon(parseArray(aboutData.funfact_icon));
          setProductImage(parseArray(aboutData.product_image));
          setClientListImg(parseArray(aboutData.client_list_img));
          setFormImage(parseArray(aboutData.form_image));
          setBackgroundVideo(parseArray(aboutData.background_video));

const headings = parseArray(aboutData.service_heading);
const icons = parseArray(aboutData.service_icon);

setServiceHeadings(headings);
setServiceIcons(icons);
          setAboutHeadingList(parseArray(aboutData.about_desc_heading));
          setHomeWorkSubHeadingList(parseArray(aboutData.home_work_subheading));
          setHomeWorkDesList(parseArray(aboutData.home_work_des));
          setIconHeadingList(parseArray(aboutData.icon_heading));
          setFunfactHeadingList(parseArray(aboutData.funfact_heading));
          setFunfactNumberList(parseArray(aboutData.funfact_number));




          setValues({

            banner_image: aboutData.banner_image || "",
            service_icon: aboutData.service_icon || "",
            home_about_img1: aboutData.home_about_img1 || "",
            home_about_img2: aboutData.home_about_img2 || "",
            about_desc_logo: aboutData.about_desc_logo || "",
            home_work_icon: aboutData.home_work_icon || "",
            whychoose_img: aboutData.whychoose_img || "",
            whychoose_icon: aboutData.whychoose_icon || "",
            funfact_icon: aboutData.funfact_icon || "",
            product_image: aboutData.product_image || "",
            client_list_img: aboutData.client_list_img || "",
            form_image: aboutData.form_image || "",
            background_video: aboutData.background_video || "",

            banner_heading: aboutData.banner_heading || "",
            discover_more_btn: aboutData.discover_more_btn || "",
            left_btn: aboutData.left_btn || "",
            right_btn: aboutData.right_btn || "",
            service_heading: aboutData.service_heading || "",

            home_about_exp: aboutData.home_about_exp || "",
            home_about_heading: aboutData.home_about_heading || "",
            home_about_des: aboutData.home_about_des || "",
            about_desc_heading: aboutData.about_desc_heading || "",
            home_service_heading: aboutData.home_service_heading || "",
            home_work_heading: aboutData.home_work_heading || "",
            home_work_subheading: aboutData.home_work_subheading || "",
            home_work_des: aboutData.home_work_des || "",
            work_step_btn: aboutData.work_step_btn || "",
            enquiry_num: aboutData.enquiry_num || "",
            whychoose_heading: aboutData.whychoose_heading || "",
            whychoose_des: aboutData.whychoose_des || "",
            icon_heading: aboutData.icon_heading || "",
            funfact_heading: aboutData.funfact_heading || "",
            funfact_number: aboutData.funfact_number || "",
            product_heading: aboutData.product_heading || "",
            hover_txt1: aboutData.hover_txt1 || "",
            hover_txt2: aboutData.hover_txt2 || "",
            srvc_heading: aboutData.srvc_heading || "",
            srvc_des: aboutData.srvc_des || "",
            video_btn: aboutData.video_btn || "",

            meta_title: aboutData.meta_title || "",
            meta_des: aboutData.meta_des || "",
            status: aboutData.status || 1

          });
        } else {
          setValues({
            banner_image: "",
            banner_heading: "",
            discover_more_btn: "",
            left_btn: "",
            right_btn: "",
            service_icon: "",
            service_heading: "",
            home_about_img1: "",
            home_about_img2: "",
            home_about_exp: "",
            home_about_heading: "",
            home_about_des: "",
            about_desc_logo: "",
            about_desc_heading: "",
            home_service_heading: "",
            home_work_heading: "",
            home_work_icon: "",
            home_work_subheading: "",
            home_work_des: "",
            work_step_btn: "",
            whychoose_img: "",
            enquiry_num: "",
            whychoose_heading: "",
            whychoose_des: "",
            whychoose_icon: "",
            icon_heading: "",
            funfact_icon: "",
            funfact_heading: "",
            funfact_number: "",
            product_heading: "",
            product_image: "",
            hover_txt1: "",
            hover_txt2: "",
            srvc_heading: "",
            srvc_des: "",
            video_btn: "",
            background_video: "",
            client_list_img: "",
            form_image: "",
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

  useEffect(() => {
    fetchSliders();
  }, []);

  const fetchSliders = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_CMS_URL}api/getallslider`);
      setSliderList(res.data);
    } catch (err) {
      console.error("Error fetching slider data:", err);
    }
  };


  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  // Update image arrays in values
  useEffect(() => {
    setValues((prev) => ({ ...prev, banner_image: JSON.stringify(bannerImage) }));
  }, [bannerImage]);

  // useEffect(() => {
  //   setValues((prev) => ({ ...prev, service_icon: JSON.stringify(serviceIcon) }));
  // }, [serviceIcon]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, home_about_img1: JSON.stringify(homeAboutImg1) }));
  }, [homeAboutImg1]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, home_about_img2: JSON.stringify(homeAboutImg2) }));
  }, [homeAboutImg2]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, about_desc_logo: JSON.stringify(aboutDescLogo) }));
  }, [aboutDescLogo]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, home_work_icon: JSON.stringify(homeWorkIcon) }));
  }, [homeWorkIcon]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, whychoose_img: JSON.stringify(whyChooseImg) }));
  }, [whyChooseImg]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, whychoose_icon: JSON.stringify(whyChooseIcon) }));
  }, [whyChooseIcon]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, funfact_icon: JSON.stringify(funFactIcon) }));
  }, [funFactIcon]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, product_image: JSON.stringify(productImage) }));
  }, [productImage]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, client_list_img: JSON.stringify(clientListImg) }));
  }, [clientListImg]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, form_image: JSON.stringify(formImage) }));
  }, [formImage]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, background_video: JSON.stringify(backgroundVideo) }));
  }, [backgroundVideo]);

  

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      about_desc_heading: JSON.stringify(aboutHeadingList),
    }));
  }, [aboutHeadingList]);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      home_work_subheading: JSON.stringify(homeWorkSubHeadingList),
    }));
  }, [homeWorkSubHeadingList]);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      home_work_des: JSON.stringify(homeWorkDesList),
    }));
  }, [homeWorkDesList]);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      icon_heading: JSON.stringify(iconHeadingList),
    }));
  }, [iconHeadingList]);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      funfact_heading: JSON.stringify(funfactHeadingList),
    }));
  }, [funfactHeadingList]);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      funfact_number: JSON.stringify(funfactNumberList),
    }));
  }, [funfactNumberList]);


  const addService = () => {
    if (!newServiceHeading.trim() || newServiceIcon.length === 0) {
      toast.error("Please add both heading and icon");
      return;
    }

    setServiceHeadings((prev) => [...prev, newServiceHeading.trim()]);
    setServiceIcons((prev) => [...prev, newServiceIcon[0]]);

    // reset input
    setNewServiceHeading("");
    setNewServiceIcon([]);
  };


  // About Heading
  const addAboutHeading = () => {
    if (!newAboutHeading.trim()) return;
    setAboutHeadingList((prev) => [...prev, newAboutHeading.trim()]);
    setNewAboutHeading("");
  };
  const removeAboutHeading = (index) => {
    setAboutHeadingList((prev) => prev.filter((_, i) => i !== index));
  };

  // Home Work Subheading
  const addHomeWorkSubHeading = () => {
    if (!newHomeWorkSubHeading.trim()) return;
    setHomeWorkSubHeadingList((prev) => [...prev, newHomeWorkSubHeading.trim()]);
    setNewHomeWorkSubHeading("");
  };
  const removeHomeWorkSubHeading = (index) => {
    setHomeWorkSubHeadingList((prev) => prev.filter((_, i) => i !== index));
  };

  // Home Work Description
  const addHomeWorkDes = () => {
    if (!newHomeWorkDes.trim()) return;
    setHomeWorkDesList((prev) => [...prev, newHomeWorkDes.trim()]);
    setNewHomeWorkDes("");
  };
  const removeHomeWorkDes = (index) => {
    setHomeWorkDesList((prev) => prev.filter((_, i) => i !== index));
  };


  // Icon Heading
  const addIconHeading = () => {
    if (!newIconHeading.trim()) return;
    setIconHeadingList((prev) => [...prev, newIconHeading.trim()]);
    setNewIconHeading("");
  };
  const removeIconHeading = (index) => {
    setIconHeadingList((prev) => prev.filter((_, i) => i !== index));
  };

  // Funfact Heading
  const addFunfactHeading = () => {
    if (!newFunfactHeading.trim()) return;
    setFunfactHeadingList((prev) => [...prev, newFunfactHeading.trim()]);
    setNewFunfactHeading("");
  };
  const removeFunfactHeading = (index) => {
    setFunfactHeadingList((prev) => prev.filter((_, i) => i !== index));
  };

  // Funfact Number
  const addFunfactNumber = () => {
    if (!newFunfactNumber.trim()) return;
    setFunfactNumberList((prev) => [...prev, Number(newFunfactNumber.trim())]);
    setNewFunfactNumber("");
  };
  const removeFunfactNumber = (index) => {
    setFunfactNumberList((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit handler
  const handleSubmit = () => {
    const payload = {
      ...values,
      bannerImage: JSON.stringify(bannerImage),
      home_about_img1: JSON.stringify(homeAboutImg1),
      home_about_img2: JSON.stringify(homeAboutImg2),
      about_desc_logo: JSON.stringify(aboutDescLogo),
      home_work_icon: JSON.stringify(homeWorkIcon),
      whychoose_img: JSON.stringify(whyChooseImg),
      whychoose_icon: JSON.stringify(whyChooseIcon),
      funfact_icon: JSON.stringify(funFactIcon),
      product_image: JSON.stringify(productImage),
      client_list_img: JSON.stringify(clientListImg),
      form_image: JSON.stringify(formImage),
      background_video: JSON.stringify(backgroundVideo),

      service_heading: JSON.stringify(serviceHeadings), // ["hey1","hey2"]
      service_icon: JSON.stringify(serviceIcons),

      about_desc_heading: JSON.stringify(aboutHeadingList),
      home_work_subheading: JSON.stringify(homeWorkSubHeadingList),
      home_work_des: JSON.stringify(homeWorkDesList),
      icon_heading: JSON.stringify(iconHeadingList),
      funfact_heading: JSON.stringify(funfactHeadingList),
      funfact_number: JSON.stringify(funfactNumberList),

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

  // File manager close handler
  const handleFileManagerClose = () => {
    setManagerOpener(false);
  };

  return managerOpener === 7 ? (
    <Filemanagermain
      file={bannerImage}
      fileSetter={setBannerImage}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={16 / 9}
      type="image"
    />
  ) :
    managerOpener === 8 ? (
      <Filemanagermain
        file={newServiceIcon}
        fileSetter={setNewServiceIcon}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={1 / 1}
        type="image"
      />
    ) : managerOpener === 9 ? (
      <Filemanagermain
        file={homeAboutImg1}
        fileSetter={setHomeAboutImg1}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={406 / 536}
        type="image"
      />
    ) : managerOpener === 10 ? (
      <Filemanagermain
        file={homeAboutImg2}
        fileSetter={setHomeAboutImg2}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={326 / 428}
        type="image"
      />
    ) : managerOpener === 11 ? (
      <Filemanagermain
        file={aboutDescLogo}
        fileSetter={setAboutDescLogo}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={1 / 1}
        type="image"
      />
    ) : managerOpener === 12 ? (
      <Filemanagermain
        file={homeWorkIcon}
        fileSetter={setHomeWorkIcon}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={1 / 1}
        type="image"
      />
    ) : managerOpener === 13 ? (
      <Filemanagermain
        file={whyChooseImg}
        fileSetter={setWhyChooseImg}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={863 / 740}
        type="image"
      />
    ) : managerOpener === 14 ? (
      <Filemanagermain
        file={whyChooseIcon}
        fileSetter={setWhyChooseIcon}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={1 / 1}
        type="image"
      />
    ) : managerOpener === 15 ? (
      <Filemanagermain
        file={funFactIcon}
        fileSetter={setFunFactIcon}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={1 / 1}
        type="image"
      />
    ) : managerOpener === 16 ? (
      <Filemanagermain
        file={productImage}
        fileSetter={setProductImage}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={370 / 500}
        type="image"
      />
    ) : managerOpener === 17 ? (
      <Filemanagermain
        file={clientListImg}
        fileSetter={setClientListImg}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={16 / 9}
        type="image"
      />
    ) : managerOpener === 18 ? (
      <Filemanagermain
        file={formImage}
        fileSetter={setFormImage}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={1171 / 820}
        type="image"
      />
    ) : managerOpener === 19 ? (
      <Filemanagermain
        file={backgroundVideo}
        fileSetter={setBackgroundVideo}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={16 / 9}
        type="video"
      />
    ) : (

      <div>
        <PageHeader currentpage="Home" activepage="Pages" mainpage="Home" />
        <div className="grid grid-cols-12 gap-x-6">
          {/* Left Column */}
          <div className="col-span-12 xxl:col-span-12">

            {/* Service Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Service Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-12 gap-5">

                {/* Home Service Title - full width */}
                <div className="md:col-span-12">
                  <label className="ti-form-label">Home Service Title</label>
                  <input
                    type="text"
                    name="home_service_heading"
                    value={values.home_service_heading || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Home Service Title"
                  />
                </div>

                <div className="md:col-span-12">
                  <label className="ti-form-label">Add Service (Heading + Icon)</label>

                  <div className="flex gap-2 items-end">
                    {/* Heading Input */}
                    <div className="flex-1">
                      <input
                        type="text"
                        value={newServiceHeading}
                        onChange={(e) => setNewServiceHeading(e.target.value)}
                        className="ti-form-input"
                        placeholder="Enter Service Heading"
                      />
                    </div>

                    {/* Icon Selector */}
                    <div>
                      <button
                        type="button"
                        className="ti-btn ti-btn-outline-primary"
                        onClick={() => setManagerOpener(8)}
                      >
                        {newServiceIcon.length > 0 ? "Change Icon" : "Select Icon"}
                      </button>

                    </div>

                    {/* Add Button */}
                    <div>
                      <button
                        type="button"
                        onClick={addService}  // <-- your combined add function
                        className="ti-btn ti-btn-primary"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {/* Show Selected Icon Preview */}
                  {newServiceIcon.length > 0 && (
                    <div className="mt-2">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${newServiceIcon[0]}`}
                        className="w-16 h-16 rounded-full object-cover border"
                        alt="Icon"
                      />
                    </div>
                  )}

                  {/* List of added services */}
                  <ul className="mt-3 space-y-2 max-h-60 overflow-y-auto">
                    {serviceHeadings.map((heading, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center bg-gray-100 p-2 rounded"
                      >
                        <div className="flex items-center gap-2">
                          <img
                            src={`${import.meta.env.VITE_CMS_URL}api/transform/${serviceIcons[index]}`}
                            className="w-10 h-10 rounded-full object-cover border"
                            alt="Icon"
                          />
                          <span>{heading}</span>
                        </div>
                        <button
                          className="ti-btn ti-btn-danger ti-btn-sm"
                          onClick={() => {
                            setServiceHeadings(serviceHeadings.filter((_, i) => i !== index));
                            setServiceIcons(serviceIcons.filter((_, i) => i !== index));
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


            {/* About Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">About Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="ti-form-label">About Title</label>
                  <input
                    type="text"
                    name="home_about_heading"
                    value={values.home_about_heading || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter About Title"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Experience</label>
                  <input
                    type="text"
                    name="home_about_exp"
                    value={values.home_about_exp || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Experience"
                  />
                </div>

                {/* About Description Headings (Multiple) */}
                <div>
                  <label className="ti-form-label">Description Titles (Multiple)</label>

                  {/* Input + Add Button */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newAboutHeading}
                      onChange={(e) => setNewAboutHeading(e.target.value)}
                      className="ti-form-input"
                      placeholder="Add Description Title"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addAboutHeading();
                        }
                      }}
                    />

                    <button
                      type="button"
                      onClick={addAboutHeading}
                      className="ti-btn ti-btn-primary"
                    >
                      Add
                    </button>
                  </div>

                  {/* Display Added Titles */}
                  <ul className="mt-3 space-y-2">
                    {aboutHeadingList.map((item, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center bg-gray-100 p-2 rounded"
                      >
                        <span>{item}</span>
                        <button
                          className="ti-btn ti-btn-danger ti-btn-sm"
                          onClick={() => removeAboutHeading(index)}
                        >
                          X
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>


                <div>
                  <label className="ti-form-label">
                    Description <span className="text-red-500">*</span>
                  </label>

                  <SunEditor
                    className="ht-250"
                    height="260"
                    setContents={values.home_about_des || ""}
                    name="home_about_des"
                    onChange={(value) =>
                      handleInputChange({
                        target: { name: "home_about_des", value: value },
                      })
                    }
                    setOptions={{
                      buttonList: [
                        ["undo", "redo"],
                        ["font", "fontSize"],
                        ["paragraphStyle", "blockquote"],
                        ["bold", "underline", "italic", "strike", "subscript", "superscript"],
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



                <div>
                  <label className="ti-form-label">About Image1</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(9)}
                    >
                      {homeAboutImg1.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {homeAboutImg1.length > 0 && (
                      <div className="relative mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${homeAboutImg1[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="home_about1"
                          onError={(e) => {
                            e.target.src = "/placeholder-image.png";
                          }}
                        />

                        <button
                          type="button"
                          onClick={() => setHomeAboutImg1([])}
                          className="absolute -top-2 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="ti-form-label">About Image2</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(10)}
                    >
                      {homeAboutImg2.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {homeAboutImg2.length > 0 && (
                      <div className="relative mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${homeAboutImg2[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="home_about2"
                          onError={(e) => {
                            e.target.src = "/placeholder-image.png";
                          }}
                        />

                        <button
                          type="button"
                          onClick={() => setHomeAboutImg2([])}
                          className="absolute -top-2 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>



                <div className="md:col-span-2">
                  <label className="ti-form-label">Description Logo</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(11)}
                    >
                      {aboutDescLogo.length > 0 ? "Change Logo" : "Select Logo"}
                    </button>

                    {aboutDescLogo.length > 0 && (
                      <div className="relative">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${aboutDescLogo[0]}`}
                          className="w-20 h-20 rounded-full object-cover border mx-auto"
                          alt="Icon"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />

                        <button
                          type="button"
                          onClick={() => setAboutDescLogo([])}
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

            {/* Working Steps Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Working Steps Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="ti-form-label">Working Steps Title</label>
                  <input
                    type="text"
                    name="home_work_heading"
                    value={values.home_work_heading || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Working Steps Title"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Button</label>
                  <input
                    type="text"
                    name="work_step_btn"
                    value={values.work_step_btn || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Button"
                  />
                </div>


                <div>
                  <label className="ti-form-label">Description</label>
                  {/* Input + Add Button */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newHomeWorkDes}
                      onChange={(e) => setNewHomeWorkDes(e.target.value)}
                      className="ti-form-input"
                      placeholder="Add Working Step description"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addHomeWorkDes();
                        }
                      }}
                    />

                    <button
                      type="button"
                      onClick={addHomeWorkDes}
                      className="ti-btn ti-btn-primary"
                    >
                      Add
                    </button>
                  </div>

                  {/* Display Added Steps */}
                  <ul className="mt-3 space-y-2">
                    {homeWorkDesList.map((item, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center bg-gray-100 p-2 rounded"
                      >
                        <span>{item}</span>
                        <button
                          className="ti-btn ti-btn-danger ti-btn-sm"
                          onClick={() => removeHomeWorkDes(index)}
                        >
                          X
                        </button>
                      </li>
                    ))}
                  </ul>
                  {/* <SunEditor
                    className="ht-250"
                    height="260"
                    setContents={values.home_work_des || ""}
                    name="home_work_des"
                    onChange={(value) =>
                      handleInputChange({
                        target: { name: "home_work_des", value: value },
                      })
                    }
                    setOptions={{
                      buttonList: [
                        ["undo", "redo"],
                        ["font", "fontSize"],
                        ["paragraphStyle", "blockquote"],
                        ["bold", "underline", "italic", "strike", "subscript", "superscript"],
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
                  /> */}
                </div>




                {/* Working Steps Titles (Multiple) */}
                <div>
                  <label className="ti-form-label">Working Steps Sub Headings (Multiple)</label>

                  {/* Input + Add Button */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newHomeWorkSubHeading}
                      onChange={(e) => setNewHomeWorkSubHeading(e.target.value)}
                      className="ti-form-input"
                      placeholder="Add Working Step Subheadings"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addHomeWorkSubHeading();
                        }
                      }}
                    />

                    <button
                      type="button"
                      onClick={addHomeWorkSubHeading}
                      className="ti-btn ti-btn-primary"
                    >
                      Add
                    </button>
                  </div>

                  {/* Display Added Steps */}
                  <ul className="mt-3 space-y-2">
                    {homeWorkSubHeadingList.map((item, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center bg-gray-100 p-2 rounded"
                      >
                        <span>{item}</span>
                        <button
                          className="ti-btn ti-btn-danger ti-btn-sm"
                          onClick={() => removeHomeWorkSubHeading(index)}
                        >
                          X
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>




                <div className="md:col-span-2">
                  <label className="ti-form-label">Working Steps Icon</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(12)}
                    >
                      {homeWorkIcon.length > 0 ? "Change Icon" : "Select Icon"}
                    </button>

                    {homeWorkIcon.length > 0 && (
                      <div className="relative">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${homeWorkIcon[0]}`}
                          className="w-20 h-20 rounded-full object-cover border mx-auto"
                          alt="Icon"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />

                        <button
                          type="button"
                          onClick={() => setHomeWorkIcon([])}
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


            {/* Why Choose Us Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Why Choose Us Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="ti-form-label">Why Choose Title</label>
                  <input
                    type="text"
                    name="whychoose_heading"
                    value={values.whychoose_heading || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter About Title"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Enquiry Number</label>
                  <input
                    type="text"
                    name="enquiry_num"
                    value={values.enquiry_num || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Description Title"
                  />
                </div>

                <div>
                  <label className="ti-form-label">
                    Description <span className="text-red-500">*</span>
                  </label>

                  <SunEditor
                    className="ht-250"
                    height="260"
                    setContents={values.whychoose_des || ""}
                    name="whychoose_des"
                    onChange={(value) =>
                      handleInputChange({
                        target: { name: "whychoose_des", value: value },
                      })
                    }
                    setOptions={{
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



                {/* Icon Headings (Multiple) */}
                <div>
                  <label className="ti-form-label">Icon Headings (Multiple)</label>

                  {/* Input + Add Button */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newIconHeading}
                      onChange={(e) => setNewIconHeading(e.target.value)}
                      className="ti-form-input"
                      placeholder="Add Icon Heading"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addIconHeading();
                        }
                      }}
                    />

                    <button
                      type="button"
                      onClick={addIconHeading}
                      className="ti-btn ti-btn-primary"
                    >
                      Add
                    </button>
                  </div>

                  {/* Display Added Headings */}
                  <ul className="mt-3 space-y-2">
                    {iconHeadingList.map((item, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center bg-gray-100 p-2 rounded"
                      >
                        <span>{item}</span>
                        <button
                          className="ti-btn ti-btn-danger ti-btn-sm"
                          onClick={() => removeIconHeading(index)}
                        >
                          X
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>


                <div>
                  <label className="ti-form-label">Why choose Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(13)}
                    >
                      {whyChooseImg.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {whyChooseImg.length > 0 && (
                      <div className="relative mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${whyChooseImg[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="home_about1"
                          onError={(e) => {
                            e.target.src = "/placeholder-image.png";
                          }}
                        />

                        <button
                          type="button"
                          onClick={() => setWhyChooseImg([])}
                          className="absolute -top-2 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="ti-form-label">Why Choose Icon</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(14)}
                    >
                      {whyChooseIcon.length > 0 ? "Change Icon" : "Select Icon"}
                    </button>

                    {whyChooseIcon.length > 0 && (
                      <div className="relative">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${whyChooseIcon[0]}`}
                          className="w-20 h-20 rounded-full object-cover border mx-auto"
                          alt="Icon"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />

                        <button
                          type="button"
                          onClick={() => setWhyChooseIcon([])}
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


            {/* Fun Fact Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Fun Fact Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Fun Fact Headings (Multiple) */}
                <div>
                  <label className="ti-form-label">Fun Fact Headings (Multiple)</label>

                  {/* Input + Add Button */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newFunfactHeading}
                      onChange={(e) => setNewFunfactHeading(e.target.value)}
                      className="ti-form-input"
                      placeholder="Add Fun Fact Heading"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addFunfactHeading();
                        }
                      }}
                    />

                    <button
                      type="button"
                      onClick={addFunfactHeading}
                      className="ti-btn ti-btn-primary"
                    >
                      Add
                    </button>
                  </div>

                  {/* Display Added Fun Fact Headings */}
                  <ul className="mt-3 space-y-2">
                    {funfactHeadingList.map((item, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center bg-gray-100 p-2 rounded"
                      >
                        <span>{item}</span>
                        <button
                          className="ti-btn ti-btn-danger ti-btn-sm"
                          onClick={() => removeFunfactHeading(index)}
                        >
                          X
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>


                {/* Fun Fact Numbers (Multiple) */}
                <div>
                  <label className="ti-form-label">Fun Fact Numbers (Multiple)</label>

                  {/* Input + Add Button */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newFunfactNumber}
                      onChange={(e) => setNewFunfactNumber(e.target.value)}
                      className="ti-form-input"
                      placeholder="Add Fun Fact Number"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addFunfactNumber();
                        }
                      }}
                    />

                    <button
                      type="button"
                      onClick={addFunfactNumber}
                      className="ti-btn ti-btn-primary"
                    >
                      Add
                    </button>
                  </div>

                  {/* Display Added Numbers */}
                  <ul className="mt-3 space-y-2">
                    {funfactNumberList.map((item, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center bg-gray-100 p-2 rounded"
                      >
                        <span>{item}</span>
                        <button
                          className="ti-btn ti-btn-danger ti-btn-sm"
                          onClick={() => removeFunfactNumber(index)}
                        >
                          X
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>


                <div className="md:col-span-2">
                  <label className="ti-form-label">Fun Fact Icon</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(15)}
                    >
                      {funFactIcon.length > 0 ? "Change Icon" : "Select Icon"}
                    </button>

                    {funFactIcon.length > 0 && (
                      <div className="relative">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${funFactIcon[0]}`}
                          className="w-20 h-20 rounded-full object-cover border mx-auto"
                          alt="Icon"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />
                        <button
                          type="button"
                          onClick={() => setFunFactIcon([])}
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


            {/* Product Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Product Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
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
                  <label className="ti-form-label">Hover Text 1</label>
                  <input
                    type="text"
                    name="hover_txt1"
                    value={values.hover_txt1 || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Hover Text 1"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Hover Text 2</label>
                  <input
                    type="text"
                    name="hover_txt2"
                    value={values.hover_txt2 || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Hover Text 2"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="ti-form-label">Product Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(16)}
                    >
                      {productImage.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {productImage.length > 0 && (
                      <div className="relative mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${productImage[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="Product"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />

                        <button
                          type="button"
                          onClick={() => setProductImage([])}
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

            {/* Service Info Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Additional Service Info</h5>
              </div>

              <div className="box-body grid grid-cols-1 gap-5">
                <div>
                  <label className="ti-form-label">Service Heading</label>
                  <input
                    type="text"
                    name="srvc_heading"
                    value={values.srvc_heading || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Service Heading"
                  />
                </div>

                <div>
                  <label className="ti-form-label">
                    Service Description <span className="text-red-500">*</span>
                  </label>

                  <SunEditor
                    className="ht-250"
                    height="260"
                    setContents={values.srvc_des || ""}
                    name="srvc_des"
                    onChange={(value) =>
                      handleInputChange({
                        target: { name: "srvc_des", value: value },
                      })
                    }
                    setOptions={{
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


            {/* Video Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Video Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="ti-form-label">Video Button Text</label>
                  <input
                    type="text"
                    name="video_btn"
                    value={values.video_btn || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Video Button Text"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="ti-form-label">Background Video</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(19)}
                    >
                      {backgroundVideo.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {backgroundVideo.length > 0 && (
                      <div className="relative mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${backgroundVideo[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="background Video"
                        // onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />
                        <button
                          type="button"
                          onClick={() => setBackgroundVideo([])}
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

            {/* Client & Form Images */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Images</h5>
              </div>
              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="ti-form-label">Client List Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(17)}
                    >
                      {clientListImg.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {clientListImg.length > 0 && (
                      <div className="relative mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${clientListImg[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="Client"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />
                        <button
                          type="button"
                          onClick={() => setClientListImg([])}
                          className="absolute -top-2 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>

                </div>



                <div>
                  <label className="ti-form-label">Form Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(18)}
                    >
                      {formImage.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {formImage.length > 0 && (
                      <div className="relative mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${formImage[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="Form"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />
                        <button
                          type="button"
                          onClick={() => setFormImage([])}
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


            {/* SEO / Meta Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Meta Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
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

                <div>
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


            {/* === Slider Section (below everything) === */}
            {/* <div className="mt-8">
    <Slider />
  </div> */}

            {/* Marquee Status */}
            {/* <div className="box">
              <div className="box-header">
                <h5 className="box-title">Core_value_status</h5>
              </div>
              <div className="box-body">
                <Select
                  value={{
                    value: values.marquee_status,
                    label: values.marquee_status === 1 ? "Enable" : "Disable"
                  }}
                  options={[
                    { value: 1, label: "Enable" },
                    { value: 0, label: "Disable" },
                  ]}
                  onChange={(selected) =>
                    setValues((prev) => ({ ...prev, marquee_status: selected.value }))
                  }
                />
              </div>
            </div> */}


          </div>
        </div>
        <>
          {/* Slider form UI */}
          {/* <SliderTable />   */}
          <Slider />

        </>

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
