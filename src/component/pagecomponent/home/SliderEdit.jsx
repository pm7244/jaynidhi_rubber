import { useEffect, useState } from "react";
import Select from "react-select";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { Link, useNavigate, useParams } from "react-router-dom";
import SunEditor from "suneditor-react";

const SliderEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [image, setImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);
  const [data, setData] = useState({});

  // Function to generate slug safely
  const generateSlug = (text = "") => {
    if (typeof text !== "string") return "";
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
  };

  // Fetch slider data
  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidslider/${id}`)
      .then((res) => res.json())
      .then((dataRes) => {
        if (dataRes.status && dataRes.data.length) {
          const parsedImage = JSON.parse(dataRes.data[0].image || "[]");
          setImage(parsedImage);
          setData({ ...dataRes.data[0], image: parsedImage });
        }
      })
      .catch((err) => toast.error(err.message));
  };

  // Update slug automatically when title changes
  useEffect(() => {
    setData((prev) => ({
      ...prev,
      slug: prev.title ? generateSlug(prev.title) : "",
    }));
  }, [data.title]);

  // Update data.image when image changes
  useEffect(() => {
    setData((prev) => ({ ...prev, image: image }));
  }, [image]);

  // Fetch slider data on mount
  useEffect(() => {
    fetchData();
  }, []);

  // Handle input changes
  const handleSliderInputChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit updated slider
  const SubmitSlider = () => {
    if (!data.title || !data.image?.length) {
      toast.error("Please fill all required fields");
      return;
    }

    const stringedData = {
      ...data,
      image: JSON.stringify(data.image),
    };

    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidslider/${id}`, {
      method: "PUT",
      body: JSON.stringify(stringedData),
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((dataRes) => {
        if (dataRes.status) {
          toast.success("Slider Updated Successfully");
          navigate(`/cms/pages/home`);
        } else {
          toast.error(dataRes.message || "Update failed");
        }
      })
      .catch((err) => toast.error(err.message));
  };

  return (
    <>
      {managerOpener ? (
        <Filemanagermain
          file={image}
          ratio={1920 / 850}
          fileSetter={setImage}
          openSetter={setManagerOpener}
        />
      ) : (
        <div>
          <PageHeader
            currentpage="Edit Slider"
            activepage="Pages"
            mainpage="Edit Slider"
          />

          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-12">
              <div className="box !bg-transparent border-0 shadow-none">
                <div className="box-body p-0">
                  <div className="col-span-12 xl:col-span-6">
                    <div className="box">
                      <div className="box-body">
                        <div className="space-y-3">

                          {/* Slider Title */}


  <div className="grid grid-cols-2 gap-4">

                 <div>
                <label className="ti-form-label">Slider Title</label>

                <SunEditor
                  setContents={data.title || ""}
                  onChange={(value) =>
                    setData((prev) => ({ ...prev, title: value }))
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
                  setContents={data.subtitle || ""}
                  onChange={(value) =>
                    setData((prev) => ({ ...prev, subtitle: value }))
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
                          <div>
                            <label className="block">
                              <div className="box-header flex justify-between">
                                <h5 className="box-title">Slider Image</h5>
                                <span className="text-sm font-thin underline text-red-500">
                                  1 Image allowed Only
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setManagerOpener(true)}
                                className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary w-full"
                              >
                                Change Image
                                <i className="ti ti-file-plus"></i>
                              </button>

                              {Array.isArray(data.image) &&
                                data.image.length > 0 && (
                                  <img
                                    src={`${import.meta.env.VITE_CMS_URL}api/transform/${data.image[0]}`}
                                    className="box-img-top h-44 rounded-t-sm w-full object-cover"
                                    alt="Slider"
                                  />
                                )}
                            </label>
                          </div>

                          {/* Status */}
                          <div className="col-span-12 lg:col-span-6">
                            <div className="space-y-2 product-1">
                              <h5 className="box-title">Status</h5>
                              <Select
                                className="product-search"
                                onChange={(val) =>
                                  setData((prev) => ({ ...prev, status: val.value }))
                                }
                                value={
                                  data.status === 1
                                    ? { value: 1, label: "Enable" }
                                    : { value: 0, label: "Disable" }
                                }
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

                {/* Footer Buttons */}
                <div className="box-footer text-end border-t-0 px-0">
                  <button
                    onClick={SubmitSlider}
                    className="ti-btn ti-btn-primary"
                  >
                    <i className="ri-add-line"></i>Edit Slider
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

export default SliderEdit;
