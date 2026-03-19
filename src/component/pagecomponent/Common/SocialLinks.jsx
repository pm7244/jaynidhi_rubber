import React, { useEffect, useState } from "react";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const SocialLinks = () => {
  const [values, setValues] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallsocial`)
      .then((res) => res.json())
      .then((data) => setValues(data.data || []))
      .catch((err) => toast.error(err.message));
  };

  const handleDeleteClick = (id) => {
    if (!window.confirm("Are you sure you want to delete this link?")) return;

    fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidsocial/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        fetchData();
        toast.success("Deleted Successfully");
      })
      .catch((err) => toast.error(err.message));
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <PageHeader
        currentpage="Social Links"
        activepage="Pages"
        mainpage="Social Links"
      />
       
      <div className="grid grid-cols-12 gap-x-6">
         
        <div className="col-span-12">
            <button
                        className="ti-btn ti-btn-primary ms-4"
                        onClick={() => setShowModal(true)}
                      >
                        Add New
                      </button>
                      {showModal && (
                        <Modal
                          fetchData={fetchData}
                          closeModal={() => setShowModal(false)}
                        />
                      )}
          <div className="app-container">
            <div className="table-bordered rounded-sm overflow-auto todo-table">
              <table
                id="delete-datatable"
                className="ti-custom-table ti-custom-table-head whitespace-nowrap"
              >
                <thead className="bg-gray-100 dark:bg-black/20">
                  <tr>
                    <th>ID</th>
                    <th>Instagram</th>
                    <th>LinkedIn</th>
                    <th>Facebook</th>
                    <th>Status</th>
                    <th>
                      Action
                      {/* <button
                        className="ti-btn ti-btn-primary ms-4"
                        onClick={() => setShowModal(true)}
                      >
                        Add New
                      </button>
                      {showModal && (
                        <Modal
                          fetchData={fetchData}
                          closeModal={() => setShowModal(false)}
                        />
                      )} */}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {values.map((value) => (
                    <ReadOnlyRows
                      key={value.id}
                      value={value}
                      handleDeleteClick={handleDeleteClick}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ReadOnlyRows = ({ value, handleDeleteClick }) => (
  <tr>
    <td>{value.id}</td>
    <td>{value.instagram || "N/A"}</td>
    <td>{value.linkdin || "N/A"}</td>
    <td>{value.facebook || "N/A"}</td>
    <td>{value.status ? "Enable" : "Disable"}</td>
    <td>
      <Link
        to={`/cms/general/social/${value.id}`}
        className="ti-btn ti-btn-secondary"
      >
        Edit
      </Link>
      <button
        className="ti-btn ti-btn-danger ms-2"
        onClick={() => handleDeleteClick(value.id)}
      >
        Delete
      </button>
    </td>
  </tr>
);

const Modal = ({ fetchData, closeModal }) => {
  const initialValue = {
    instagram: "",
    linkdin: "",
    facebook: "",
    status: 1,
  };

  const [formValue, setFormValue] = useState(initialValue);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValue((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateSocial = () => {
    if (!formValue.instagram || !formValue.linkdin || !formValue.facebook) {
      toast.error("Please fill all fields");
      return;
    }

    fetch(`${import.meta.env.VITE_CMS_URL}api/createsocial`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formValue),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          toast.success("Created Successfully");
          setFormValue(initialValue);
          fetchData();
          closeModal();
        } else {
          toast.error("Failed to create");
        }
      })
      .catch((err) => toast.error(err.message));
  };

  return (
    <div className="ti-modal-overlay fixed inset-0 bg-black/30 flex justify-center items-center">
      <div className="ti-modal-box bg-white p-6 rounded shadow-lg w-full max-w-lg">
        <h3 className="text-lg font-semibold mb-4">Add New Social Link</h3>
        <div className="space-y-3">
         
          <div>
            <label className="ti-form-label">Instagram</label>
            <input
              type="text"
              name="instagram"
              value={formValue.instagram}
              onChange={handleInputChange}
              className="ti-form-input"
            />
          </div>
          <div>
            <label className="ti-form-label">LinkedIn</label>
            <input
              type="text"
              name="linkdin"
              value={formValue.linkdin}
              onChange={handleInputChange}
              className="ti-form-input"
            />
          </div>
          <div>
            <label className="ti-form-label">Facebook</label>
            <input
              type="text"
              name="facebook"
              value={formValue.facebook}
              onChange={handleInputChange}
              className="ti-form-input"
            />
          </div>
          <div>
            <label className="ti-form-label">Status</label>
            <select
              name="status"
              value={formValue.status}
              onChange={handleInputChange}
              className="ti-form-input"
            >
              <option value={1}>Enable</option>
              <option value={0}>Disable</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end mt-4 gap-2">
          <button className="ti-btn ti-btn-secondary" onClick={closeModal}>
            Close
          </button>
          <button className="ti-btn ti-btn-primary" onClick={handleCreateSocial}>
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

export default SocialLinks;
