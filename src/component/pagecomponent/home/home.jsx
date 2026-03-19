import React, { useEffect, useState } from "react";
import Select from "react-select";
import Slider from "./Slider";
// import SliderTable from "./SliderTable";
import axios from "axios";
import SunEditor from "suneditor-react";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import { te } from "date-fns/locale";

const Home = () => {
  const [values, setValues] = useState({
    about_heading_title: "",
    about_years_experience: "",
    about_title: "",
    about_des: "",
    about_image: "",
    about_image_small: "",

    infrastructure_heading: "",
    infrastructure_title: "",

    product_heading: "",
    product_title: "",

    testimonial_heading: "",
    testimonial_title: "",

    counter_icon: "",
    counter_name: "",
    counter_number: "",

    client_heading: "",
    client_title: "",
    client_logo: "",

    meta_title: "",
    meta_des: "",

    status: 1
  });

  const [sliderList, setSliderList] = useState([]);
  const [aboutImg, setAboutImg] = useState("");
  const [aboutSmallImage, setAboutSmallImage] = useState("");
  const [clientListImg, setClientListImg] = useState("");


  const [managerOpener, setManagerOpener] = useState(false);


  // const [managerOpener, setManagerOpener] = useState(false);


  const [counter, setCounter] = useState([]);
  const [newCounterHeading, setNewCounterHeading] = useState("");
  const [newCounterDes, setNewCounterDes] = useState("");
  const [newCounterIcon, setNewCounterIcon] = useState([]);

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


          setAboutImg(parseArray(homeData.about_image));

          const counter_number = parseArray(homeData.counter_number);
          const counter_name = parseArray(homeData.counter_name);
          const counter_icon = parseArray(homeData.counter_icon);

          const mergedCounter = counter_number.map((num, i) => ({
            number: num,
            heading: counter_name[i] || "",
            icon: counter_icon[i] || "",
          }));

          setCounter(mergedCounter);

          setAboutSmallImage(parseArray(homeData.about_image_small));
          setClientListImg(parseArray(homeData.client_logo));

          setValues({
            about_heading_title: homeData.about_heading_title || "",
            about_years_experience: homeData.about_years_experience || "",
            about_title: homeData.about_title || "",
            about_des: homeData.about_des || "",
            about_image: homeData.about_image || "",
            about_image_small: homeData.about_image_small || "",

            infrastructure_heading: homeData.infrastructure_heading || "",
            infrastructure_title: homeData.infrastructure_title || "",

            product_heading: homeData.product_heading || "",
            product_title: homeData.product_title || "",

            testimonial_heading: homeData.testimonial_heading || "",
            testimonial_title: homeData.testimonial_title || "",

            counter_icon: homeData.counter_icon || "",
            counter_name: homeData.counter_name || "",
            counter_number: homeData.counter_number || "",

            client_heading: homeData.client_heading || "",
            client_title: homeData.client_title || "",
            client_logo: homeData.client_logo || "",

            meta_title: homeData.meta_title || "",
            meta_des: homeData.meta_des || "",

            status: homeData.status || 1
          });

        } else {
          setValues({
            about_heading_title: "",
            about_years_experience: "",
            about_title: "",
            about_des: "",
            about_image: "",
            about_image_small: "",

            infrastructure_heading: "",
            infrastructure_title: "",

            product_heading: "",
            product_title: "",

            testimonial_heading: "",
            testimonial_title: "",

            counter_icon: "",
            counter_name: "",
            counter_number: "",

            client_heading: "",
            client_title: "",
            client_logo: "",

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
    setValues((prev) => ({ ...prev, about_image: JSON.stringify(aboutImg) }));
  }, [aboutImg]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, about_image_small: JSON.stringify(aboutSmallImage) }));
  }, [aboutSmallImage]);

  useEffect(() => {
    setValues((prev) => ({ ...prev, client_logo: JSON.stringify(clientListImg) }));
  }, [clientListImg]);


  const addCounter = () => {
    if (
      !newCounterDes.trim() ||
      !newCounterHeading.trim() ||
      newCounterIcon.length === 0
    ) {
      return;
    }

    setCounter(prev => [
      ...prev,
      {
        number: newCounterHeading.trim(),
        heading: newCounterDes.trim(),
        icon: newCounterIcon[0],
      },
    ]);

    setNewCounterHeading("");
    setNewCounterDes("");
    setNewCounterIcon([]);
  };

  // Submit handler
  const handleSubmit = () => {
    const counter_number = JSON.stringify(counter.map(f => f.number));
    const counter_name = JSON.stringify(counter.map(f => f.heading));
    const counter_icon = JSON.stringify(counter.map(f => f.icon));

    const payload = {
      ...values,

      about_image: JSON.stringify(aboutImg),
      about_image_small: JSON.stringify(aboutSmallImage),
      client_logo: JSON.stringify(clientListImg),

      counter_number,
      counter_name,
      counter_icon,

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
      file={aboutImg}
      fileSetter={setAboutImg}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={494 / 558}
      type="image"
    />
  ) :
    managerOpener === 2 ? (
      <Filemanagermain
        file={aboutSmallImage}
        fileSetter={setAboutSmallImage}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={1920 / 850}
        type="image"
      />
    ) : managerOpener === 3 ? (
      <Filemanagermain
        file={clientListImg}
        fileSetter={setClientListImg}
        openSetter={setManagerOpener}
        maxFiles={10}
        ratio={177 / 28}
        type="image"
      />
    ) : managerOpener === 4 ? (
      <Filemanagermain
        file={newCounterIcon}
        fileSetter={setNewCounterIcon}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={64 / 64}
        type="image"
      />
    ) : (

      <div>
        <PageHeader currentpage="Home" activepage="Pages" mainpage="Home" />
        <div className="grid grid-cols-12 gap-x-6">
          {/* Left Column */}
          <div className="col-span-12 xxl:col-span-12">

            {/* Main Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">About Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-12 gap-5">

                <div className="md:col-span-12">
                  <label className="ti-form-label">About Heading Title</label>
                  <input
                    type="text"
                    name="about_heading_title"
                    value={values.about_heading_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter About Heading Title"
                  />
                </div>

                <div className="md:col-span-6">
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

                <div className="md:col-span-6">
                  <label className="ti-form-label">About Experience</label>
                  <input
                    type="text"
                    name="about_years_experience"
                    value={values.about_years_experience || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter About Experience"
                  />
                </div>

                <div className="md:col-span-12">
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

                <div className="md:col-span-6">
                  <label className="ti-form-label">About Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(1)}
                    >
                      {aboutImg.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {aboutImg.length > 0 && (
                      <div className="relative mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${aboutImg[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="home_about1"
                          onError={(e) => {
                            e.target.src = "/placeholder-image.png";
                          }}
                        />

                        <button
                          type="button"
                          onClick={() => setAboutImg([])}
                          className="absolute -top-2 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-6">
                  <label className="ti-form-label">About Small Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(2)}
                    >
                      {aboutSmallImage.length > 0 ? "Change Image" : "Select Image"}
                    </button>

                    {aboutSmallImage.length > 0 && (
                      <div className="relative mt-2">
                        <img
                          src={`${import.meta.env.VITE_CMS_URL}api/transform/${aboutSmallImage[0]}`}
                          className="w-full h-32 rounded-sm object-cover border"
                          alt="Product"
                          onError={(e) => (e.target.src = "/placeholder-image.png")}
                        />

                        <button
                          type="button"
                          onClick={() => setAboutSmallImage([])}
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

            {/* Counter Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Counter Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">

                <div className="md:col-span-12">
                  <label className="ti-form-label">Add Counter (Year + Title + Icon)</label>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-end">
                    {/* Number */}
                    <div className="md:col-span-3">
                      <input
                        type="text"
                        value={newCounterHeading}
                        onChange={(e) => setNewCounterHeading(e.target.value)}
                        className="ti-form-input"
                        placeholder="Year (e.g. Year+)"
                      />
                    </div>

                    {/* Heading */}
                    <div className="md:col-span-5">
                      <input
                        type="text"
                        value={newCounterDes}
                        onChange={(e) => setNewCounterDes(e.target.value)}
                        className="ti-form-input"
                        placeholder="Title (e.g. Title)"
                      />
                    </div>

                    {/* Icon */}
                    <div className="md:col-span-2">
                      <button
                        type="button"
                        className="ti-btn ti-btn-outline-primary w-full"
                        onClick={() => setManagerOpener(4)}
                      >
                        {newCounterIcon.length > 0 ? "Change Icon" : "Select Icon"}
                      </button>
                    </div>

                    {/* Add */}
                    <div className="md:col-span-2">
                      <button
                        type="button"
                        onClick={addCounter}
                        className="ti-btn ti-btn-primary w-full"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {/* Icon preview */}
                  {newCounterIcon.length > 0 && (
                    <img
                      src={`${import.meta.env.VITE_CMS_URL}api/transform/${newCounterIcon[0]}`}
                      className="w-16 h-16 mt-2 rounded-full border"
                      alt=""
                    />
                  )}

                  {/* Preview list */}
                  <ul className="mt-3 space-y-2">
                    {counter.map((counter, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center bg-gray-100 p-2 rounded"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={`${import.meta.env.VITE_CMS_URL}api/transform/${counter.icon}`}
                            className="w-10 h-10 rounded-full border"
                            alt=""
                          />
                          <div>
                            <p className="font-semibold">{counter.number}</p>
                            <p className="text-sm text-gray-600">{counter.heading}</p>
                          </div>
                        </div>

                        <button
                          className="ti-btn ti-btn-danger ti-btn-sm"
                          onClick={() =>
                            setCounter(prev => prev.filter((_, i) => i !== index))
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

            {/* Client Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Client Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="ti-form-label">Client Title</label>
                  <input
                    type="text"
                    name="client_title"
                    value={values.client_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Client Title"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Client Heading</label>
                  <input
                    type="text"
                    name="client_heading"
                    value={values.client_heading || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Client Heading"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="ti-form-label">Client List Image</label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="ti-btn ti-btn-outline-primary w-full"
                      onClick={() => setManagerOpener(3)}
                    >
                      {clientListImg.length > 0 ? "Change Images" : "Select Images"}
                    </button>

                    {clientListImg.length > 0 && (
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        {clientListImg.map((img, index) => (
                          <div key={index} className="relative w-full h-32">
                            <img
                              src={`${import.meta.env.VITE_CMS_URL}api/transform/${img}`}
                              className="w-full h-32 rounded-sm object-cover border"
                              alt={`Client ${index + 1}`}
                              onError={(e) => (e.target.src = "/placeholder-image.png")}
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setClientListImg(clientListImg.filter((_, i) => i !== index))
                              }
                              className="absolute -top-2 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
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

            {/*Other Additional Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Additional Section</h5>
              </div>

              <div className="box-body grid grid-cols-1 md:grid-cols-2 gap-5">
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
                  <label className="ti-form-label">Testimonial Heading</label>
                  <input
                    type="text"
                    name="testimonial_heading"
                    value={values.testimonial_heading || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Testimonial Heading"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Testimonial Title</label>
                  <input
                    type="text"
                    name="testimonial_title"
                    value={values.testimonial_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter Testimonial Title"
                  />
                </div>


              </div>
            </div>



            {/* SEO / Meta Section */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Meta Details</h5>
              </div>


              <div className="box-body grid grid-cols-1 md:grid-cols-12 gap-5">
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
        <>
          {/* Slider form UI */}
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
