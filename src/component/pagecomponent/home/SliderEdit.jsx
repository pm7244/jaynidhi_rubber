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

  const [image, setImage] = useState("");
  const [managerOpener, setManagerOpener] = useState(false);
  const [data, setData] = useState({});

    // Function to generate slug
  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
  };


  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidslider/${id}`)
      .then((res) => res.json())
      .then((dataRes) => {
        if (dataRes.status) {
          let rawCover_url = JSON.parse(dataRes.data[0].slider_image);
          setImage(rawCover_url);
          setData({ ...dataRes.data[0], slider_image: rawCover_url });
        }
      })
      .catch((err) => toast.error(err.message));
  };
    // Update slug automatically when slider_title changes
  useEffect(() => {
    if (data.slider_title) {
      setData((prev) => ({ ...prev, slug: generateSlug(prev.slider_title) }));
    } else {
      setData((prev) => ({ ...prev, slug: "" }));
    }
  }, [data.slider_title]);


  const SubmitSlider = () => {
    if (data.slider_title && data.slider_description && data.slider_image) {
      const stringedData = {
        ...data,
        slider_image: JSON.stringify(data.slider_image),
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
    } else {
      toast.error("Please fill all required fields");
    }
  };

  const handleSliderInputChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  useEffect(() => {
    setData({ ...data, slider_image: image });
  }, [image]);

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      {managerOpener ? (
        <Filemanagermain
          file={image}
          ratio={1920 / 920}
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

                          {/* Title */}
                          <div className="space-y-2">
                            <h5 className="box-title">Slider Title</h5>
                            <input
                              type="text"
                              name="slider_title"
                              value={data.slider_title || ""}
                              onChange={handleSliderInputChange}
                              className="my-auto ti-form-input"
                              placeholder="Slider Title"
                            />
                          </div>

                          {/* Description */}
                          {/* <div className="space-y-2">
  <h5 className="box-title">Description</h5>

  <SunEditor
    className="ht-250"
    height="260"
    setContents={data.slider_description || ""}
    name="slider_description"
    onChange={(value) =>
      handleSliderInputChange({
        target: { name: "slider_description", value: value },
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
</div> */}


                          {/* Slug */}
                          <div className="space-y-2">
                            <h5 className="box-title">Slug</h5>
                            <input
                              type="text"
                              name="slug"
                              value={data.slug || ""}
                              onChange={handleSliderInputChange}
                              className="ti-form-input"
                              placeholder="Enter slug"
                            />
                          </div>

                          {/* Discover Button */}
                          <div className="space-y-2">
                            <h5 className="box-title">Discover Button Text</h5>
                            <input
                              type="text"
                              name="discover_text"
                              value={data.discover_text || ""}
                              onChange={handleSliderInputChange}
                              className="ti-form-input"
                              placeholder="e.g. Discover More"
                            />
                          </div>

                          {/* Left Button */}
                          <div className="space-y-2">
                            <h5 className="box-title">Left Button Text</h5>
                            <input
                              type="text"
                              name="left_btn"
                              value={data.left_btn || ""}
                              onChange={handleSliderInputChange}
                              className="ti-form-input"
                              placeholder="e.g. Shop Now"
                            />
                          </div>

                          {/* Right Button */}
                          <div className="space-y-2">
                            <h5 className="box-title">Right Button Text</h5>
                            <input
                              type="text"
                              name="right_btn"
                              value={data.right_btn || ""}
                              onChange={handleSliderInputChange}
                              className="ti-form-input"
                              placeholder="e.g. Learn More"
                            />
                          </div>

                          {/* Status */}
                          <div className="col-span-12 lg:col-span-6">
                            <div className="space-y-2 product-1">
                              <h5 className="box-title">Status</h5>
                              <Select
                                className="product-search"
                                onChange={(val) =>
                                  setData({ ...data, status: val.value })
                                }
                                value={[
                                  data.status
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
                                onClick={() => setManagerOpener(1)}
                                className="ti-btn rounded-md ti-btn-outline ti-btn-outline-primary"
                              >
                                Change Image
                                <i className="ti ti-file-plus "></i>
                              </button>
                              <img
                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${data.slider_image}`}
                                className="box-img-top h-72 rounded-t-sm"
                              />
                            </label>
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
