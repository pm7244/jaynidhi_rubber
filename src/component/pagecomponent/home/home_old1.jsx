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
  const [whyChooseImg, setWhyChooseImg] = useState("");
  const [productImage, setProductImage] = useState("");
  const [clientListImg, setClientListImg] = useState("");
  const [formImage, setFormImage] = useState("");
  const [backgroundVideo, setBackgroundVideo] = useState("");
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

  const [aboutDescHeadings, setAboutDescHeadings] = useState([]);
  const [aboutDescIcons, setAboutDescIcons] = useState([]);
  const [newAboutDescHeading, setNewAboutDescHeading] = useState("");
  const [newAboutDescIcon, setNewAboutDescIcon] = useState([]);   // temp icon for this it

  const [funFacts, setFunFacts] = useState([]);


  const [newFunfactNumber, setNewFunfactNumber] = useState("");
  const [newFunfactHeading, setNewFunfactHeading] = useState("");
  const [newFunFactIcon, setNewFunFactIcon] = useState([]);

  const [homeWorkSteps, setHomeWorkSteps] = useState([]);

  const [newHomeWorkSubHeading, setNewHomeWorkSubHeading] = useState("");
  const [newHomeWorkDes, setNewHomeWorkDes] = useState("");
  const [newHomeWorkIcon, setNewHomeWorkIcon] = useState([]);

  const [whyChooseHeadings, setWhyChooseHeadings] = useState([]);
  const [whyChooseIcons, setWhyChooseIcons] = useState([]);
  const [newWhyChooseHeading, setNewWhyChooseHeading] = useState("");
  const [newWhyChooseIcon, setNewWhyChooseIcon] = useState([]);   // temp icon for this it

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
          setAboutDescIcons(parseArray(aboutData.about_desc_logo));

          setHomeWorkSteps(parseArray(aboutData.home_work_icon));
          setWhyChooseImg(parseArray(aboutData.whychoose_img));
          setWhyChooseIcons(parseArray(aboutData.whychoose_icon));
          // setFunFacts(parseArray(aboutData.funfact_icon));
          const funfact_numbers = parseArray(aboutData.funfact_number);
          const funfact_headings = parseArray(aboutData.funfact_heading);
          const funfact_icons = parseArray(aboutData.funfact_icon);

          const mergedFunFacts = funfact_numbers.map((num, i) => ({
            number: num,
            heading: funfact_headings[i] || "",
            icon: funfact_icons[i] || "",
          }));

          setFunFacts(mergedFunFacts);

          setProductImage(parseArray(aboutData.product_image));
          setClientListImg(parseArray(aboutData.client_list_img));
          setFormImage(parseArray(aboutData.form_image));
          setBackgroundVideo(parseArray(aboutData.background_video));

          const headings = parseArray(aboutData.service_heading);
          const icons = parseArray(aboutData.service_icon);

          setServiceHeadings(headings);
          setServiceIcons(icons);

          const about_headings = parseArray(aboutData.about_desc_heading);
          const about_icons = parseArray(aboutData.about_desc_logo);

          setAboutDescHeadings(about_headings);
          setAboutDescIcons(about_icons);


          const sub = parseArray(aboutData.home_work_subheading);
          const des = parseArray(aboutData.home_work_des);
          const work_icons = parseArray(aboutData.home_work_icon);

          setHomeWorkSteps(
            sub.map((s, i) => ({
              subheading: s,
              description: des[i] || "",
              icon: work_icons[i] || "",
            }))
          );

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

  useEffect(() => {
    setValues((prev) => ({ ...prev, home_about_img1: JSON.stringify(homeAboutImg1) }));
  }, [homeAboutImg1]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, home_about_img2: JSON.stringify(homeAboutImg2) }));
  }, [homeAboutImg2]);

  useEffect(() => {
  setValues(prev => ({
    ...prev,
    whychoose_icon: JSON.stringify(whyChooseIcons),
  }));
}, [whyChooseIcons]);


  useEffect(() => {
    setValues((prev) => ({ ...prev, whychoose_img: JSON.stringify(whyChooseImg) }));
  }, [whyChooseImg]);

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

  const addAbout = () => {
    if (!newAboutDescHeading.trim() || newAboutDescIcon.length === 0) {
      toast.error("Please add both heading and icon");
      return;
    }

    setAboutDescHeadings((prev) => [...prev, newAboutDescHeading.trim()]);
    setAboutDescIcons((prev) => [...prev, newAboutDescIcon[0]]);

    // reset input
    setNewAboutDescHeading("");
    setNewAboutDescIcon([]);
  };

  const addWhyChoose = () => {
    if (!newWhyChooseHeading.trim() || newWhyChooseIcon.length === 0) {
      toast.error("Please add both heading and icon");
      return;
    }

    setWhyChooseHeadings((prev) => [...prev, newWhyChooseHeading.trim()]);
    setWhyChooseIcons((prev) => [...prev, newWhyChooseIcon[0]]);

    // reset input
    setNewWhyChooseHeading("");
    setNewWhyChooseIcon([]);
  };


  const addHomeWorkStep = () => {
    if (
      !newHomeWorkSubHeading.trim() ||
      !newHomeWorkDes.trim() ||
      newHomeWorkIcon.length === 0
    ) {
      toast.error("Please add subheading, description and icon");
      return;
    }

    setHomeWorkSteps(prev => [
      ...prev,
      {
        subheading: newHomeWorkSubHeading.trim(),
        description: newHomeWorkDes.trim(),
        icon: newHomeWorkIcon[0],
      },
    ]);

    // reset inputs
    setNewHomeWorkSubHeading("");
    setNewHomeWorkDes("");
    setNewHomeWorkIcon([]);
  };

  // Funfact Heading
  const addFunFact = () => {
    if (
      !newFunfactNumber.trim() ||
      !newFunfactHeading.trim() ||
      newFunFactIcon.length === 0
    ) {
      return;
    }

    setFunFacts(prev => [
      ...prev,
      {
        number: newFunfactNumber.trim(),
        heading: newFunfactHeading.trim(),
        icon: newFunFactIcon[0], // ONE icon
      },
    ]);

    // 🔥 reset (prevents index-0 reuse bug)
    setNewFunfactNumber("");
    setNewFunfactHeading("");
    setNewFunFactIcon([]);
  };


  // Submit handler
  const handleSubmit = () => {
    const funfact_number = JSON.stringify(funFacts.map(f => f.number));
    const funfact_heading = JSON.stringify(funFacts.map(f => f.heading));
    const funfact_icon = JSON.stringify(funFacts.map(f => f.icon));
    payload.home_work_subheading = JSON.stringify(
      homeWorkSteps.map(s => s.subheading)
    );

    payload.home_work_des = JSON.stringify(
      homeWorkSteps.map(s => s.description)
    );

    payload.home_work_icon = JSON.stringify(
      homeWorkSteps.map(s => s.icon)
    );

    const payload = {
      ...values,
      bannerImage: JSON.stringify(bannerImage),
      home_about_img1: JSON.stringify(homeAboutImg1),
      home_about_img2: JSON.stringify(homeAboutImg2),
      home_work_icon: JSON.stringify(homeWorkIcon),
      whychoose_img: JSON.stringify(whyChooseImg),
      product_image: JSON.stringify(productImage),
      client_list_img: JSON.stringify(clientListImg),
      form_image: JSON.stringify(formImage),
      background_video: JSON.stringify(backgroundVideo),
      service_heading: JSON.stringify(serviceHeadings), // ["hey1","hey2"]
      service_icon: JSON.stringify(serviceIcons),
      about_desc_heading: JSON.stringify(aboutDescHeadings), // ["hey1","hey2"]
      about_desc_logo: JSON.stringify(aboutDescIcons),
      icon_heading: JSON.stringify(whyChooseHeadings), // ["hey1","hey2"]
      whychoose_icon: JSON.stringify(whyChooseIcons),
      funfact_number,
      funfact_heading,
      funfact_icon,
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
        file={newAboutDescIcon}
        fileSetter={setNewAboutDescIcon}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={1 / 1}
        type="image"
      />
    ) : managerOpener === 12 ? (
      <Filemanagermain
        file={newHomeWorkIcon}
        fileSetter={setNewHomeWorkIcon}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={1 / 1}
        type="image"
      />
    )
      : managerOpener === 13 ? (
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
          file={newWhyChooseIcon}
          fileSetter={setNewWhyChooseIcon}
          openSetter={setManagerOpener}
          maxFiles={1}
          ratio={1 / 1}
          type="image"
        />
      ) : managerOpener === 15 ? (
        <Filemanagermain
          file={newFunFactIcon}
          fileSetter={setNewFunFactIcon}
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
                  <div className="md:col-span-6">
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

                  <div className="md:col-span-6">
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
                    <label className="ti-form-label">Add About (Heading + Icon)</label>

                    <div className="flex gap-2 items-end">
                      {/* Heading Input */}
                      <div className="flex-1">
                        <input
                          type="text"
                          value={newAboutDescHeading}
                          onChange={(e) => setNewAboutDescHeading(e.target.value)}
                          className="ti-form-input"
                          placeholder="Enter About Box Heading"
                        />
                      </div>

                      {/* Icon Selector */}
                      <div>
                        <button
                          type="button"
                          className="ti-btn ti-btn-outline-primary"
                          onClick={() => setManagerOpener(11)}
                        >
                          {newAboutDescIcon.length > 0 ? "Change Icon" : "Select Icon"}
                        </button>

                      </div>

                      {/* Add Button */}
                      <div>
                        <button
                          type="button"
                          onClick={addAbout}  // <-- your combined add function
                          className="ti-btn ti-btn-primary"
                        >
                          Add
                        </button>
                      </div>
                    </div>

                    {/* Show Selected Icon Preview */}
                    {newAboutDescIcon.length > 0 && (
                      <div className="mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${newAboutDescIcon[0]}`}
                          className="w-16 h-16 rounded-full object-cover border"
                          alt="Icon"
                        />
                      </div>
                    )}

                    {/* List of added headings */}
                    <ul className="mt-3 space-y-2 max-h-60 overflow-y-auto">
                      {aboutDescHeadings.map((heading, index) => (

                        <li
                          key={index}
                          className="flex justify-between items-center bg-gray-100 p-2 rounded"
                        >
                          <div className="flex items-center gap-2">
                            <img
                              src={`${import.meta.env.VITE_CMS_URL}api/transform/${aboutDescIcons[index]}`}
                              className="w-10 h-10 rounded-full object-cover border"
                              alt="Icon"
                            />
                            <span>{heading}</span>
                          </div>
                          <button
                            className="ti-btn ti-btn-danger ti-btn-sm"
                            onClick={() => {
                              setAboutDescHeadings(aboutDescHeadings.filter((_, i) => i !== index));
                              setAboutDescIcons(aboutDescIcons.filter((_, i) => i !== index));
                            }}
                          >
                            ×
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


               <div className="md:col-span-12">
  <label className="ti-form-label">Add Working Step</label>

  <div className="grid md:grid-cols-3 gap-2">
    <input
      type="text"
      value={newHomeWorkSubHeading}
      onChange={(e) => setNewHomeWorkSubHeading(e.target.value)}
      className="ti-form-input"
      placeholder="Sub Heading"
    />

    <input
      type="text"
      value={newHomeWorkDes}
      onChange={(e) => setNewHomeWorkDes(e.target.value)}
      className="ti-form-input"
      placeholder="Description"
    />

    <button
      type="button"
      className="ti-btn ti-btn-outline-primary"
      onClick={() => setManagerOpener(12)}
    >
      {newHomeWorkIcon.length > 0 ? "Change Icon" : "Select Icon"}
    </button>
  </div>

  {newHomeWorkIcon.length > 0 && (
    <img
      src={`${import.meta.env.VITE_CMS_URL}api/transform/${newHomeWorkIcon[0]}`}
      className="w-14 h-14 rounded-full border mt-2"
      alt="icon"
    />
  )}

  <button
    type="button"
    onClick={addHomeWorkStep}
    className="ti-btn ti-btn-primary mt-3"
  >
    Add Step
  </button>

  {/* Preview list */}
  <ul className="mt-4 space-y-2">
    {homeWorkSteps.map((step, index) => (
      <li
        key={index}
        className="flex justify-between items-center bg-gray-100 p-2 rounded"
      >
        <div className="flex items-center gap-3">
          <img
            src={`${import.meta.env.VITE_CMS_URL}api/transform/${step.icon}`}
            className="w-10 h-10 rounded-full border"
            alt="icon"
          />
          <div>
            <p className="font-semibold">{step.subheading}</p>
            <p className="text-sm">{step.description}</p>
          </div>
        </div>

        <button
          className="ti-btn ti-btn-danger ti-btn-sm"
          onClick={() =>
            setHomeWorkSteps(prev => prev.filter((_, i) => i !== index))
          }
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
                    <label className="ti-form-label">Add Why Choose (Heading + Icon)</label>

                    <div className="flex gap-2 items-end">
                      {/* Heading Input */}
                      <div className="flex-1">
                        <input
                          type="text"
                          value={newWhyChooseHeading}
                          onChange={(e) => setNewWhyChooseHeading(e.target.value)}
                          className="ti-form-input"
                          placeholder="Enter Why Choose  Heading"
                        />
                      </div>

                      {/* Icon Selector */}
                      <div>
                        <button
                          type="button"
                          className="ti-btn ti-btn-outline-primary"
                          onClick={() => setManagerOpener(14)}
                        >
                          {newWhyChooseIcon.length > 0 ? "Change Icon" : "Select Icon"}
                        </button>

                      </div>

                      {/* Add Button */}
                      <div>
                        <button
                          type="button"
                          onClick={addWhyChoose}  // <-- your combined add function
                          className="ti-btn ti-btn-primary"
                        >
                          Add
                        </button>
                      </div>
                    </div>

                    {/* Show Selected Icon Preview */}
                    {newWhyChooseIcon.length > 0 && (
                      <div className="mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${newWhyChooseIcon[0]}`}
                          className="w-16 h-16 rounded-full object-cover border"
                          alt="Icon"
                        />
                      </div>
                    )}

                    {/* List of added headings */}
                    <ul className="mt-3 space-y-2 max-h-60 overflow-y-auto">
                      {whyChooseHeadings.map((heading, index) => (

                        <li
                          key={index}
                          className="flex justify-between items-center bg-gray-100 p-2 rounded"
                        >
                          <div className="flex items-center gap-2">
                            <img
                              src={`${import.meta.env.VITE_CMS_URL}api/transform/${whyChooseIcons[index]}`}
                              className="w-10 h-10 rounded-full object-cover border"
                              alt="Icon"
                            />
                            <span>{heading}</span>
                          </div>
                          <button
                            className="ti-btn ti-btn-danger ti-btn-sm"
                            onClick={() => {
                              setWhyChooseHeadings(whyChooseHeadings.filter((_, i) => i !== index));
                              setWhyChooseIcons(whyChooseIcons.filter((_, i) => i !== index));
                            }}
                          >
                            ×
                          </button>
                        </li>
                      ))}
                    </ul>

                  </div>


                  <div className="md:col-span-2">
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


                </div>
              </div>


              {/* Fun Fact Section */}
              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Fun Fact Section</h5>
                </div>

                <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Fun Fact Headings (Multiple) */}


                  <div className="md:col-span-12">
                    <label className="ti-form-label">Add Fun Fact (Number + Heading + Icon)</label>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-end">

                      {/* Number */}
                      <div className="md:col-span-3">
                        <input
                          type="text"
                          value={newFunfactNumber}
                          onChange={(e) => setNewFunfactNumber(e.target.value)}
                          className="ti-form-input"
                          placeholder="Number (e.g. 120+)"
                        />
                      </div>

                      {/* Heading */}
                      <div className="md:col-span-5">
                        <input
                          type="text"
                          value={newFunfactHeading}
                          onChange={(e) => setNewFunfactHeading(e.target.value)}
                          className="ti-form-input"
                          placeholder="Heading (e.g. Projects)"
                        />
                      </div>

                      {/* Icon */}
                      <div className="md:col-span-2">
                        <button
                          type="button"
                          className="ti-btn ti-btn-outline-primary w-full"
                          onClick={() => setManagerOpener(15)}
                        >
                          {newFunFactIcon.length > 0 ? "Change Icon" : "Select Icon"}
                        </button>
                      </div>

                      {/* Add */}
                      <div className="md:col-span-2">
                        <button
                          type="button"
                          onClick={addFunFact}
                          className="ti-btn ti-btn-primary w-full"
                        >
                          Add
                        </button>
                      </div>
                    </div>

                    {/* Icon preview */}
                    {newFunFactIcon.length > 0 && (
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${newFunFactIcon[0]}`}
                        className="w-16 h-16 mt-2 rounded-full border"
                        alt=""
                      />
                    )}

                    {/* Preview list */}
                    <ul className="mt-3 space-y-2">
                      {funFacts.map((fact, index) => (
                        <li
                          key={index}
                          className="flex justify-between items-center bg-gray-100 p-2 rounded"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={`${import.meta.env.VITE_CMS_URL}api/transform/${fact.icon}`}
                              className="w-10 h-10 rounded-full border"
                              alt=""
                            />
                            <div>
                              <p className="font-semibold">{fact.number}</p>
                              <p className="text-sm text-gray-600">{fact.heading}</p>
                            </div>
                          </div>

                          <button
                            className="ti-btn ti-btn-danger ti-btn-sm"
                            onClick={() =>
                              setFunFacts(prev => prev.filter((_, i) => i !== index))
                            }
                          >
                            ×
                          </button>
                        </li>
                      ))}
                    </ul>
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
