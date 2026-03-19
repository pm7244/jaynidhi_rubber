import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";

const Career = () => {
  const [image, setImage] = useState([]); // ALWAYS ARRAY
  const [managerOpener, setManagerOpener] = useState(false);
  const [values, setValues] = useState(null);

  /* ================= FETCH DATA ================= */
  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallwebcareer`)
      .then((res) => res.json())
      .then((data) => {
        const rawImage = data.data[0].banner_image
          ? JSON.parse(data.data[0].banner_image)
          : [];

        setImage(rawImage);
        setValues({
          ...data.data[0],
          banner_image: rawImage,
        });
      })
      .catch((err) => toast.error(err.message));
  };

  /* ================= INPUT CHANGE ================= */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  /* ================= SUBMIT ================= */
  const handleCareerSubmit = () => {
    if (
      !(
        values.page_title &&
        values.meta_title &&
        values.meta_des &&
        values.breadcrumb_name &&
        values.status !== undefined
      )
    ) {
      toast.error("Please fill all the fields!");
      return;
    }

    const payload = {
      ...values,
      banner_image: JSON.stringify(values.banner_image),
    };

    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidwebcareer/1`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then(() => toast.success("Career Page updated successfully"));
  };

  /* ================= EFFECTS ================= */
  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    setValues((prev) => (prev ? { ...prev, banner_image: image } : prev));
  }, [image]);

  if (!values) return null;

  return (
    <>
      {managerOpener === 2 ? (
        <Filemanagermain
          file={image}
          ratio={1890 / 420}
          fileSetter={setImage}
          openSetter={setManagerOpener}
        />
      ) : (
        <div className="space-y-6">
          <PageHeader
            currentpage="Career Us"
            activepage="Pages"
            mainpage="Career Us"
          />

          {/* ================= FORM SECTION ================= */}
          <div className="grid grid-cols-12 gap-6">
            {/* LEFT */}
            <div className="col-span-12 xxl:col-span-8 space-y-6">
              <div className="box">
                <div className="box-body space-y-3">
                  <label className="ti-form-label">Career Title</label>
                  <input
                    type="text"
                    name="page_title"
                    value={values.page_title || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Enter career page title"
                  />
                </div>
              </div>

              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12">
                  <div className="box">
                    <div className="box-body space-y-3">
                      <label className="ti-form-label">Meta Title</label>
                      <input
                        type="text"
                        name="meta_title"
                        value={values.meta_title || ""}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Meta title for SEO"
                      />
                    </div>
                  </div>
                </div>

                
              </div>
            </div>

            {/* RIGHT */}
            <div className="col-span-12 xxl:col-span-4 space-y-6">
              <div className="box">
                <div className="box-body space-y-3">
                  <label className="ti-form-label">Breadcrumb Name</label>
                  <input
                    type="text"
                    name="breadcrumb_name"
                    value={values.breadcrumb_name || ""}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Breadcrumb name"
                  />
                </div>
              </div>

              <div className="box">
                <div className="box-header">
                  <h5 className="box-title">Status</h5>
                </div>
                <div className="box-body">
                  <Select
                    classNamePrefix="react-select"
                    value={
                      values.status === 1
                        ? { value: 1, label: "Enable" }
                        : { value: 0, label: "Disable" }
                    }
                    options={[
                      { value: 1, label: "Enable" },
                      { value: 0, label: "Disable" },
                    ]}
                    onChange={(val) =>
                      setValues((prev) => ({
                        ...prev,
                        status: val.value,
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ================= IMAGE SECTION ================= */}
          <div className="grid grid-cols-12">
            <div className="col-span-12">
                  <div className="box">
                    <div className="box-body space-y-3">
                      <label className="ti-form-label">
                        Meta Description
                      </label>
                      <textarea
                        name="meta_des"
                        value={values.meta_des || ""}
                        onChange={handleInputChange}
                        className="ti-form-input resize-none"
                        rows={4}
                        placeholder="Meta description for SEO (150–160 characters)"
                      />
                    </div>
                  </div>
                </div>

            <div className="col-span-12">
              <div className="box">
                <div className="box-header flex items-center justify-between">
                  <h5 className="box-title">Banner Image</h5>
                  <button
                    type="button"
                    onClick={() => setManagerOpener(2)}
                    className="ti-btn ti-btn-sm ti-btn-outline-primary"
                  >
                    Change Image
                  </button>
                </div>

                <div className="box-body">
                  {values.banner_image?.length > 0 ? (
                    <div className="relative max-w-xl">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${values.banner_image[0]}`}
                        className="rounded-md border h-56 w-full object-cover"
                        alt="Career Banner"
                      />
                    </div>
                  ) : (
                    <div className="h-56 border border-dashed rounded-md flex items-center justify-center text-gray-400">
                      No image selected
                    </div>
                  )}
                </div>

                <div className="box-footer bg-transparent flex justify-end">
                  <button
                    type="button"
                    onClick={handleCareerSubmit}
                    className="ti-btn ti-btn-primary px-6"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Career;
