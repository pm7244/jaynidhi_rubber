import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import StandardPageLayout from '../../common/StandardPageLayout';
import FormSection from '../../common/FormSection';
import InputField from '../../common/InputField';
import StatusSelector from '../../common/StatusSelector';
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";

const FranchiseModels = () => {
  const [formData, setFormData] = useState({
    image: '',
    model_name: '',
    model_des: '',
    status: 1
  });

  const [loading, setLoading] = useState(true);
  const [franchiseModels, setFranchiseModels] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [Image, setImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);
const [formKey, setFormKey] = useState('new');


  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (Image && Image.length > 0) {
      setFormData((prev) => ({
        ...prev,
        image: JSON.stringify(Image),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        image: "",
      }));
    }
  }, [Image]);


  const fetchData = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallfranchise_models`);
      if (response.ok) {
        const result = await response.json();
        setFranchiseModels(result.data || []);
        // If editing, populate form with current data
        if (editingId) {
          const editItem = result.data.find(item => item.m_id === editingId);
          if (editItem) {
            setFormData({
              image: editItem.image || '',
              model_name: editItem.model_name || '',
              model_des: editItem.model_des || '',
              status: editItem.status || 1
            });

            if (editItem.image) {
              let imgData = [];
              try {
                imgData = typeof editItem.image === "string"
                  ? JSON.parse(editItem.image)
                  : editItem.image;
                imgData = Array.isArray(imgData) ? imgData : [imgData];
              } catch (err) {
                console.warn("Error parsing image:", err);
              }
              setImage(imgData);
            }

          }
        }
      } else {
        toast.error('Failed to fetch franchiseModels');
      }
    } catch (error) {
      console.error('Error fetching franchiseModels:', error);
      toast.error('Error fetching franchiseModels');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Front-end validation
    if (!formData.model_name.trim()) {
      toast.error("Model Name is required");
      setIsSubmitting(false);
      return;
    }


    if (!formData.model_des.trim()) {
      toast.error("Description is required");
      setIsSubmitting(false);
      return;
    }

    if (!formData.image || Image.length === 0) {
      toast.error("Image is required");
      setIsSubmitting(false);
      return;
    }

    try {
      const requestData = {
        image: formData.image,
        model_name: formData.model_name,
        model_des: formData.model_des,
        status: formData.status
      };

      const url = editingId
        ? `${import.meta.env.VITE_CMS_URL}api/updatebyidfranchise_models/${editingId}`
        : `${import.meta.env.VITE_CMS_URL}api/createfranchise_models`;

      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      if (response.ok) {
        toast.success(editingId ? 'Franchise Model updated successfully!' : 'Franchise Model created successfully!');
        setFormData({
          image: '',
          model_name: '',
          model_des: '',
          status: 1
        });
        setImage([]);
        setEditingId(null);
        fetchData();
      } else {
        toast.error('Failed to save franchise Model');
      }
    } catch (error) {
      console.error('Error saving franchise Model:', error);
      toast.error('Error saving franchise Model');
    } finally {
      setIsSubmitting(false);
    }
  };


 const handleEdit = (franchiseModel) => {
  setEditingId(franchiseModel.m_id);

  // Set form fields
  setFormData({
    image: franchiseModel.image || '',
    model_name: franchiseModel.model_name || '',
    model_des: franchiseModel.model_des || '',
    status: franchiseModel.status || 1
  });

  // Parse image
  if (franchiseModel.image) {
    let imgData = [];
    try {
      imgData = typeof franchiseModel.image === "string"
        ? JSON.parse(franchiseModel.image)
        : franchiseModel.image;
      imgData = Array.isArray(imgData) ? imgData : [imgData];
    } catch (err) {
      console.warn("Error parsing image:", err);
    }
    setImage(imgData);
  } else {
    setImage([]);
  }


};




  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this franchiseModel?')) {
      try {
        const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidfranchise_models/${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          toast.success('Franchise Model deleted successfully!');
          fetchData();
        } else {
          toast.error('Failed to delete franchiseModel');
        }
      } catch (error) {
        console.error('Error deleting franchiseModel:', error);
        toast.error('Error deleting franchiseModel');
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCancel = () => {
  setEditingId(null);
  setFormData({ image:'', model_name:'', model_des:'', status:1 });
  setImage([]);
  setFormKey(Date.now());
};



  if (loading) {
    return (
      <StandardPageLayout pageTitle="Franchise Model Management">
        <div className="col-span-12">
          <div className="box">
            <div className="box-body">
              <p>Loading...</p>
            </div>
          </div>
        </div>
      </StandardPageLayout>
    );
  }

  return managerOpener === 1 ? (
    <Filemanagermain
      file={Image}
      fileSetter={setImage}
      openSetter={() => setManagerOpener(false)}
      maxFiles={1}
      ratio={101 / 101}
      type="image"
    />
  ) : (

    <StandardPageLayout
      pageTitle="Franchise Model Management"
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
    >
      {/* Left Column */}
      <div className="col-span-12 xxl:col-span-12">
        {/* Form Section */}
        <FormSection title="Franchise Model Information">
          {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4"> */}
            <InputField
              label="Model Name"
              name="model_name"
              type="text"
              value={formData.model_name}
              onChange={handleInputChange}
              required
              placeholder="Enter Model Name"
            />


            {/* <InputField
              label="Customer Address"
              name="address"
              type="text"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Enter customer address"
            /> */}
          {/* </div> */}

          {/* Image */}
          <div className="mb-4">
            <label className="ti-form-label">Image</label>
            <div className="space-y-2">
              <button
                type="button"
                className="ti-btn ti-btn-outline-primary w-full"
                onClick={() => setManagerOpener(1)}
              >
                {Image.length > 0 ? "Change Image" : "Select Image"}
              </button>

              {Image.length > 0 && (
                <div className="relative mt-2">
                  <img
                    src={`${import.meta.env.VITE_CMS_URL}api/transform/${Image[0]}`}
                    className="w-24 h-24 w-full object-cover border"
                    alt="Model Image"
                    onError={(e) => (e.target.src = "/placeholder-image.png")}
                  />
                  <button
                    type="button"
                    onClick={() => setImage([])}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>
          </div>


          {/* <InputField
            label="Description"
            name="model_des"
            type="textarea"
            value={formData.model_des}
            onChange={handleInputChange}
            required
            placeholder="Enter Franchise Model description"
            rows={5}
          /> */}

            <div>
                <label className="ti-form-label">Model Description</label>

                <SunEditor
                    key={formKey}
                  setContents={formData.model_des || ""}
                  onChange={(value) =>
                    setFormData((prev) => ({ ...prev, model_des: value }))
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

      {/* Right Column */}
      <div className="col-span-12 xxl:col-span-12">
        <StatusSelector
          value={formData.status}
          onChange={(value) => setFormData(prev => ({ ...prev, status: value }))}
        />
      </div>
          
        </FormSection>

        {editingId && (
          <div className="mt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Cancel Edit
            </button>
          </div>
        )}
      </div>



      {/* Existing Franchise Models Section - Full Width */}
      <div className="col-span-12">
        <FormSection title=" All Franchise Models">
          {franchiseModels.length === 0 ? (
            <p className="text-gray-500">No Franchise Models found.</p>
          ) : (
            <div className="app-container">
              <table
                id="delete-datatable"
                className="ti-custom-table ti-custom-table-head ti-custom-table-hover"
              >
                <thead>
                  <tr className="border-b">
                    <th className="w-10 text-center">#</th>
                    <th>Name</th>
                    <th>Image</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {franchiseModels.map((franchiseModel) => (
                    <FranchiseModelRow
                      key={franchiseModel.m_id}
                      franchiseModel={franchiseModel}
                      editingId={editingId}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </FormSection>
      </div>
    </StandardPageLayout>
  );
};

// Franchise Model row component matching career enquiries structure
const FranchiseModelRow = ({ franchiseModel, editingId, onEdit, onDelete }) => {
  return (
    <tr className={editingId === franchiseModel.m_id ? 'bg-blue-50' : ''}>
      <td className="text-center">{franchiseModel.m_id}</td>
      <td className="">{franchiseModel.model_name}</td>
      <td className="">
        {(() => {
          try {
            let imgPath = "";
            const imgData = franchiseModel.image
              ? typeof franchiseModel.image === "string"
                ? JSON.parse(franchiseModel.image)
                : franchiseModel.image
              : [];

            if (Array.isArray(imgData) && imgData.length > 0) {
              imgPath = `${import.meta.env.VITE_CMS_URL}api/transform/${imgData[0]}`;
            }

            return imgPath ? (
              <img
                src={imgPath}
                alt={franchiseModel.model_name}
                className="w-16 h-16 object-cover border rounded-lg"
                onError={(e) => (e.target.src = "/placeholder-image.png")}
              />
            ) : (
              <span className="text-gray-400 italic">No image</span>
            );
          } catch (error) {
            console.error("Error parsing image:", error);
            return <span className="text-gray-400 italic">No image</span>;
          }
        })()}
      </td>
      <td className="p-2 w-1/3">
        <textarea
          rows={3}
          value={franchiseModel.model_des || ''}
          readOnly
          className="w-full resize-none border-none bg-transparent"
        />
      </td>
      <td className="">
        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${franchiseModel.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
          {franchiseModel.status === 1 ? 'Active' : 'Inactive'}
        </span>
      </td>

      <td className="grid grid-cols-1 border-l">
        <div className="flex justify-center">
          <div className="hs-tooltip ti-main-tooltip">
            <button
              onClick={() => onEdit(franchiseModel)}
              className="hs-tooltip-toggle w-8 h-8 ti-btn rounded-full p-0 transition-none focus:outline-none ti-btn-soft-secondary"
            >
              <i className="ti ti-pencil"></i>
              <span
                className="hs-tooltip-content ti-main-tooltip-content py-1 px-2 bg-gray-900 text-xs font-medium text-white shadow-sm dark:bg-slate-700 hidden"
                role="tooltip"
                data-popper-placement="top"
                style={{
                  position: "fixed",
                  inset: "auto auto 0px 0px",
                  margin: "0px",
                  transform: "translate(953px, -281px)",
                }}
              >
                Edit
              </span>
            </button>
          </div>

          <div className="hs-tooltip ti-main-tooltip">
            <button
              type="button"
              onClick={() => onDelete(franchiseModel.m_id)}
              className="todo-remove hs-tooltip-toggle w-8 h-8 ti-btn rounded-full p-0 transition-none focus:outline-none ti-btn-soft-danger"
            >
              <i className="ti ti-trash"></i>
              <span
                className="hs-tooltip-content ti-main-tooltip-content py-1 px-2 bg-gray-900 text-xs font-medium text-white shadow-sm dark:bg-slate-700"
                role="tooltip"
                data-popper-placement="top"
                style={{
                  position: "fixed",
                  inset: "auto auto 0px 0px",
                  margin: "0px",
                  transform: "translate(985px, -281px)",
                }}
              >
                Delete
              </span>
            </button>
          </div>
        </div>
      </td>
    </tr>
  );
};

export default FranchiseModels;
