import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


const Deals = () => {
  const [values, setValues] = useState({
    title: "",
    image: "",
    des: "",
    status: 1,
  });


  const [dealsImage, setDealsImage] = useState([]);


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

  // Fetch Deals data
  const fetchData = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_CMS_URL}api/getalldeals`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      if (data.status && data.data?.length > 0) {
        const dealsData = data.data[0];

        setDealsImage(parseArray(dealsData.image));

        setValues({
          title: dealsData.title || "",
          des: dealsData.des || "",
          image: dealsData.image || "",
          status: dealsData.status ?? 1,
        });

      } else {
        setValues({
          title: "",
          image: "",
          des: "",
          status: 1,
        });
      }
    } catch (err) {
      console.error("Fetch error:", err);
      toast.error("Failed to fetch deals data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    console.log("deals Image changed:", dealsImage);
    setValues((prev) => ({
      ...prev,
      image: JSON.stringify(dealsImage),
    }));
  }, [dealsImage]);


  const handleSubmit = async () => {


    const payload = {
      ...values,
      image: JSON.stringify(dealsImage),

    };

    try {
      const res = await fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyiddeals/1`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (result.status) {
        toast.success("Deals page updated successfully");
        fetchData();
      } else {
        toast.error(result.message || "Failed to update deals page");
      }
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Failed to update deals page");
    }
  };

  const handleFileManagerClose = () => setManagerOpener(false);

  // FileManager popups
  if (managerOpener === 1)
    return (
      <Filemanagermain
        file={dealsImage}
        fileSetter={setDealsImage}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={1568 / 876}
        type="image"
      />
    );

  // UI
  return (
    <div>
      <PageHeader currentpage="Web Deals" activepage="Pages" mainpage="Web Deals" />
      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12 xxl:col-span-12">

          {/* Hero Section */}
          <div className="box">
            <div className="box-header">
              <h5 className="box-title">Deals Page Content</h5>
            </div>
            <div className="box-body space-y-5">
              {/* <div className="grid grid-cols-2 gap-4">
               
              </div> */}

              <div>
                <label className="ti-form-label">Deals Banner</label>
                <div className="space-y-2">
                  <button
                    type="button"
                    className="ti-btn ti-btn-outline-primary w-full"
                    onClick={() => setManagerOpener(1)}
                  >
                    {dealsImage.length > 0 ? "Change Banner Image" : "Select Banner Image"}
                  </button>

                  {dealsImage.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${dealsImage[0]}`}
                        className="w-full h-32 rounded-sm object-cover border"
                        alt="Deals Banner"
                        onError={(e) => (e.target.src = "/placeholder-image.png")}
                      />

                      <button
                        type="button"
                        onClick={() => setDealsImage([])}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="ti-form-label">Deals Title</label>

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
                <label className="ti-form-label">Deals Description</label>

                <SunEditor
                  setContents={values.des || ""}
                  onChange={(value) =>
                    setValues((prev) => ({ ...prev, des: value }))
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

export default Deals;
