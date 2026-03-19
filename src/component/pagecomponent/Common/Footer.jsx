import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";

const Footer = () => {
  const [footerLogo, setFooterLogo] = useState([]);
  const [footerDesc, setFooterDesc] = useState("");
  const [status, setStatus] = useState(1);
  const [managerOpener, setManagerOpener] = useState(0);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallfooter`)
      .then((res) => res.json())
      .then((data) => {
        const res = data.data[0];
        try {
          setFooterLogo(JSON.parse(res.footer_logo || "[]"));
        } catch (err) {
          setFooterLogo([]);
        }
        setFooterDesc(res.footer_desc || "");
        setStatus(res.status || 0);
      })
      .catch((err) => toast.error(err.message));
  }, []);

  const handleSubmit = () => {
    if (footerLogo.length === 0) {
      toast.error("Please fill all required fields");
      return;
    }

    const payload = {
      footer_logo: JSON.stringify(footerLogo),
      footer_desc: footerDesc,
      status,
    };

    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidfooter/1`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then(() => toast.success("Footer updated successfully"))
      .catch((err) => toast.error("Update failed"));
  };

  const handleFileManagerClose = () => setManagerOpener(0);

  if (managerOpener === 1)
    return (
      <Filemanagermain
        file={footerLogo}
        fileSetter={setFooterLogo}
        openSetter={handleFileManagerClose}
        maxFiles={1}
        ratio={155 / 48}
        type="image"
      />
    );


  return (

    <div>
      <PageHeader currentpage="Footer" activepage="Pages" mainpage="Footer" />

      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12 xxl:col-span-12">
          <div className="box">
            <div className="box-body space-y-5">
              {/* <label className="ti-form-label">Footer Description</label> */}

              {/* <input
                type="text"
                name="footer_desc"
                value={footerDesc}
                onChange={(e) => setFooterDesc(e.target.value)}
                className="ti-form-input"
                placeholder="Enter Footer Heading"
              /> */}

              <div>
                <label className="ti-form-label">Footer Description</label>

                <SunEditor
                  setContents={footerDesc}
                  onChange={(value) => setFooterDesc(value)}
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
                    defaultTag: "div",
                    minHeight: "300px",
                    showPathLabel: false,
                  }}
                />
              </div>


              <div className="col-span-12 xxl:col-span-12">
                {/* <div className="flex flex-col md:flex-row gap-6"> */}
                {/* Footer Logo */}
                <div className="flex-1 box">
                  <div className="box-header">
                    <h5 className="box-title">Footer Logo</h5>
                  </div>
                  <div className="box-body">
                    <button
                      type="button"
                      onClick={() => setManagerOpener(1)}
                      className="ti-btn ti-btn-outline ti-btn-outline-primary w-full"
                    >
                      Change Image <i className="ti ti-file-plus"></i>
                    </button>
                    {footerLogo.length > 0 && (
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${footerLogo[0]}`}
                        className="box-img-top h-44 rounded-t-sm mt-3 w-full object-cover"
                        alt="Footer Logo"
                      />
                    )}
                  </div>
                  {/* </div> */}


                </div>
              </div>



              <label className="ti-form-label">Status</label>
              <Select
                values={[{ value: status, label: status === 1 ? "Enable" : "Disable" }]}
                onChange={(val) => setStatus(val[0]?.value)}
                options={[
                  { value: 1, label: "Enable" },
                  { value: 0, label: "Disable" },
                ]}
                classNamePrefix="react-select"
              />
            </div>
          </div>
        </div>


      </div>

      <div className="flex justify-end mt-6">
        <button
          type="button"
          onClick={handleSubmit}
          className="py-2 px-4 ti-btn ti-btn-primary"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default Footer;
