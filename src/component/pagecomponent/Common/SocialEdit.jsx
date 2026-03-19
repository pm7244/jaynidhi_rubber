import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

const SocialEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [values, setValues] = useState();

  const fetchData = () => {
    if (!id) {
      toast.error("Enter Valid ID");
      return;
    }
    fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidsocial/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setValues(data.message[0]);
      })
      .catch((err) => toast.error(err.message));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues((prv) => (prv = { ...values, [name]: value }));
  };

  const handleAssocSubmit = () => {
    if (!(values.linkdin && values.instagram && values.facebook)) {
      toast.error("Please Fill all the fields!");
      return;
    }
    fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidsocial/${id}`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(values),
    })
      .then(navigate("/cms/general/social"))

      .then(toast.success("Socials updated succesfully"));
  };

  useEffect(() => {
    fetchData();
  }, []);

 
  // const [selectedIcon, setSelectedIcon] = useState(null);

  

  return (
    values && (
      <div>
        <PageHeader
          currentpage="Socials"
          activepage="Pages"
          mainpage="Socials"
        />
        <div className="grid grid-cols-12 gap-x-6">
       
          <div className="col-span-6">
            {/* //status */}
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Status</h5>
              </div>
              <div className="box-body">
                <Select
                  value={[
                    values.status === 1
                      ? { value: 1, label: "Enable" }
                      : { value: 0, label: "Disable" },
                  ]}
                  classNamePrefix="react-select"
                  options={[
                    { value: 1, label: "Enable" },
                    { value: 0, label: "Disable" },
                  ]}
                  onChange={(val) => {
                    setValues(
                      (prv) => (prv = { ...values, status: val.value })
                    );
                  }}
                  placeholder="Open this select menu"
                />
              </div>
            </div>
          </div>

          <div className="col-span-6">
            {/* //link */}
            <div className="box">
              <div className="box-body space-y-5">
                <label htmlFor="input-label1" className="ti-form-label">
                  LinkedIn
                </label>
                <input
                  type="text"
                  name="linkdin"
                  value={values.linkdin}
                  onChange={(e) => {
                    handleInputChange(e);
                  }}
                  className="ti-form-input"
                  placeholder="Instagram Link"
                ></input>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-6">
            {/* //link */}
            <div className="box">
              <div className="box-body space-y-5">
                <label htmlFor="input-label1" className="ti-form-label">
                  Instagram
                </label>
                <input
                  type="text"
                  name="instagram"
                  value={values.instagram}
                  onChange={(e) => {
                    handleInputChange(e);
                  }}
                  className="ti-form-input"
                  placeholder="Instagram Link"
                ></input>
              </div>
            </div>
          </div>

          <div className="col-span-6">
            {/* //link */}
            <div className="box">
              <div className="box-body space-y-5">
                <label htmlFor="input-label1" className="ti-form-label">
                  Facebook
                </label>
                <input
                  type="text"
                  name="facebook"
                  value={values.facebook}
                  onChange={(e) => {
                    handleInputChange(e);
                  }}
                  className="ti-form-input"
                  placeholder="Instagram Link"
                ></input>
              </div>
            </div>
          </div>
         
        </div>
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12">
            <div className="box">
              <div className="box-footer bg-transparent">
                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={handleAssocSubmit}
                    className="py-2 px-3 ti-btn ti-btn-primary"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default SocialEdit;
