import React, { useEffect, useState } from "react";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Select from "react-select";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SliderTable from "./SliderTable";
import axios from "axios";
import SunEditor from "suneditor-react";

const AddSlider = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    title: "",
    subtitle: "",
    image: "",
    status: 1,
  });

  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
  };

  useEffect(() => {
    if (values.title) {
      setValues((prev) => ({ ...prev, slug: generateSlug(prev.title) }));
    } else {
      setValues((prev) => ({ ...prev, slug: "" }));
    }
  }, [values.title]);


  const [image, setImage] = useState("");
  const [sliderList, setSliderList] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);

  const dataSubmiter = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/createslider`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, image: JSON.stringify(image) }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          toast.success("Successful");
          navigate(`/cms/pages/home`);
        } else {
          toast.error(data.error);
        }
      })
      .catch((err) => toast.error(err));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  useEffect(() => {
    setValues((prv) => ({ ...prv, image: image }));
  }, [image]);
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


  return (
    <>
      {managerOpener === 1 ? (
        <Filemanagermain
          file={image}
          ratio={1920 / 850}
          fileSetter={setImage}
          openSetter={setManagerOpener}
        />
      ) : (
        <div>
          <PageHeader
            currentpage="Add Slider"
            activepage="Pages"
            mainpage="Add Slider"
          />
          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-12">
              <div className="box !bg-transparent border-0 shadow-none">
                <div className="box-body p-0">
                  <div className="col-span-12 xl:col-span-6">
                    <div className="box ">
                      <div className="box-body">
                        <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-4">

                          {/* Slider Title */}
                            <div>
                <label className="ti-form-label">Slider Title</label>

                <SunEditor
                  setContents={values.title || ""}
                  onChange={(value) =>
                    setValues((prev) => ({ ...prev, title: value }))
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
                <label className="ti-form-label">Slider Subtitle</label>

                <SunEditor
                  setContents={values.subtitle || ""}
                  onChange={(value) =>
                    setValues((prev) => ({ ...prev, subtitle: value }))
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
                          {/* Image */}
                          <div className="space-y-2">
                            <label className="block">
                              <div className="box-header flex justify-between">
                                <h5 className="box-title">Slider Image</h5>
                                <span className="text-sm font-thin underline text-red-500">
                                  1 Image allowed Only
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setManagerOpener(1)}
                                className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary w-full"
                              >
                                Change Image
                                <i className="ti ti-file-plus "></i>
                              </button>
                              {/* {values.image ? (
  <img
    src={`${import.meta.env.VITE_CMS_URL}api/transform/${values.image}`}
    className="box-img-top h-72 rounded-t-sm"
    alt="Slider"
    onError={(e) => (e.target.src = "/placeholder-image.png")}
  />
) : (
  <div className="h-72 flex items-center justify-center border rounded-t-sm text-gray-400">
    No image selected
  </div> */}

                              {values.image && (
                                <img
                                  src={`${import.meta.env.VITE_CMS_URL}api/transform/${values.image}`}
                                  className="box-img-top h-44 rounded-t-sm mt-2 w-full object-cover"
                                  alt="Slider"
                                  onError={(e) => (e.target.src = "/placeholder-image.png")}
                                />

                              )
                              }

                            </label>
                          </div>



                          {/* Status */}
                          <div className="col-span-12 lg:col-span-6">
                            <div className="space-y-2 product-1">
                              <label className="ti-form-label mb-0">
                                Status
                              </label>
                              <Select
                                className="product-search"
                                onChange={(val) =>
                                  setValues({ ...values, status: val.value })
                                }
                                value={[
                                  values.status
                                    ? { value: 1, label: "Enable" }
                                    : { value: 0, label: "Disable" },
                                ]}
                                classNamePrefix="react-select"
                                options={[
                                  { value: 1, label: "Enable" },
                                  { value: 0, label: "Disable" },
                                ]}
                                placeholder="Visibility"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="box-footer text-end border-t-0 px-0">
                  <button
                    onClick={dataSubmiter}
                    className="ti-btn ti-btn-primary"
                  >
                    <i className="ri-add-line"></i>Add Slider
                  </button>
                  <Link to={`/cms/pages/home`} className="ti-btn ti-btn-danger">
                    <i className="ri-delete-bin-line"></i>Discard Slider
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}
    </>
  );
};

export default AddSlider;
