import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import StandardPageLayout from '../../common/StandardPageLayout';
import FormSection from '../../common/FormSection';
import InputField from '../../common/InputField';
import StatusSelector from '../../common/StatusSelector';
import Filemanagermain from "../fileManager/filemanagermain";

const WhyChoose = () => {
  const [formData, setFormData] = useState({
    icon: '',
    title: '',
    des: '',
    status: 1
  });

  const [loading, setLoading] = useState(true);
  const [whyChoose, setWhyChoose] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [Icon, setIcon] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);


  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (Icon && Icon.length > 0) {
      setFormData((prev) => ({
        ...prev,
        icon: JSON.stringify(Icon),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        icon: "",
      }));
    }
  }, [Icon]);


  const fetchData = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallwhy_choose`);
      if (response.ok) {
        const result = await response.json();
        setWhyChoose(result.data || []);
        // If editing, populate form with current data
        if (editingId) {
          const editItem = result.data.find(item => item.wc_id === editingId);
          if (editItem) {
            setFormData({
              icon: editItem.icon || '',
              title: editItem.title || '',
              des: editItem.des || '',
              status: editItem.status || 1
            });

            if (editItem.icon) {
              let imgData = [];
              try {
                imgData = typeof editItem.icon === "string"
                  ? JSON.parse(editItem.icon)
                  : editItem.icon;
                imgData = Array.isArray(imgData) ? imgData : [imgData];
              } catch (err) {
                console.warn("Error parsing icon:", err);
              }
              setIcon(imgData);
            }

          }
        }
      } else {
        toast.error('Failed to fetch whyChoose');
      }
    } catch (error) {
      console.error('Error fetching whyChoose:', error);
      toast.error('Error fetching whyChoose');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const requestData = {
        icon: formData.icon,
        title: formData.title,
        des: formData.des,
        status: formData.status
      };

      const url = editingId
        ? `${import.meta.env.VITE_CMS_URL}api/updatebyidwhy_choose/${editingId}`
        : `${import.meta.env.VITE_CMS_URL}api/createwhy_choose`;

      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      if (response.ok) {
        toast.success(editingId ? 'WhyChoose updated successfully!' : 'WhyChoose created successfully!');
        setFormData({
          icon: '',
          title: '',
          des: '',
          status: 1
        });
        setEditingId(null);
        fetchData();
      } else {
        toast.error('Failed to save whyChoose');
      }
    } catch (error) {
      console.error('Error saving whyChoose:', error);
      toast.error('Error saving whyChoose');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (whyChoose) => {
    setEditingId(whyChoose.wc_id);
    setFormData({
      icon: whyChoose.icon || '',
      title: whyChoose.title || '',
      des: whyChoose.des || '',
      status: whyChoose.status || 1
    });
  };

  

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this whyChoose?')) {
      try {
        const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidwhy_choose/${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          toast.success('WhyChoose deleted successfully!');
          fetchData();
        } else {
          toast.error('Failed to delete whyChoose');
        }
      } catch (error) {
        console.error('Error deleting whyChoose:', error);
        toast.error('Error deleting whyChoose');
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
    setFormData({
      icon: '',
      title: '',
      des: '',
      status: 1
    });
  };

  if (loading) {
    return (
      <StandardPageLayout pageTitle="WhyChoose Management">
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
    file={Icon}
    fileSetter={setIcon}
    openSetter={() => setManagerOpener(false)}
    maxFiles={1}
    ratio={64 / 64}
    type="image"
  />
) : (

    <StandardPageLayout
      pageTitle="Why Choose Us Management"
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
    >
      {/* Left Column */}
      <div className="col-span-12 xxl:col-span-12">
        {/* Form Section */}
        <FormSection title="Why Choose Us Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label=" Title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleInputChange}
              required
              placeholder="Enter title"
            />

           
          </div>

          {/*  Icon */}
          <div className="mb-4">
            <label className="ti-form-label"> Icon</label>
            <div className="space-y-2">
              <button
                type="button"
                className="ti-btn ti-btn-outline-primary w-full"
                onClick={() => setManagerOpener(1)}
              >
                {Icon.length > 0 ? "Change Icon" : "Select Icon"}
              </button>

              {Icon.length > 0 && (
                <div className="relative mt-2">
                  <img
                    src={`${import.meta.env.VITE_CMS_URL}api/transform/${Icon[0]}`}
                    className="w-24 h-24 rounded-full object-cover border"
                    alt=""
                    onError={(e) => (e.target.src = "/placeholder-image.png")}
                  />
                  <button
                    type="button"
                    onClick={() => setIcon([])}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>
          </div>


          <InputField
            label="Description"
            name="des"
            type="textarea"
            value={formData.des}
            onChange={handleInputChange}
            required
            placeholder="Enter whyChoose description"
            rows={5}
          />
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

      {/* Right Column */}
      <div className="col-span-12 xxl:col-span-12">
        <StatusSelector
          value={formData.status}
          onChange={(value) => setFormData(prev => ({ ...prev, status: value }))}
        />
      </div>

      {/* Existing WhyChoose Section - Full Width */}
      <div className="col-span-12">
        <FormSection title=" All WhyChoose">
          {whyChoose.length === 0 ? (
            <p className="text-gray-500">No whyChoose found.</p>
          ) : (
            <div className="app-container">
              <table
                id="delete-datatable"
                className="ti-custom-table ti-custom-table-head ti-custom-table-hover"
              >
                <thead>
                  <tr className="border-b">
                    <th className="w-10 text-center">#</th>
                    <th>Title</th>
                    <th>Icon</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {whyChoose.map((whyChoose) => (
                    <WhyChooseRow
                      key={whyChoose.wc_id}
                      whyChoose={whyChoose}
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

// WhyChoose row component matching career enquiries structure
const WhyChooseRow = ({ whyChoose, editingId, onEdit, onDelete }) => {
  return (
    <tr className={editingId === whyChoose.wc_id ? 'bg-blue-50' : ''}>
      <td className="text-center">{whyChoose.wc_id}</td>
      <td className="">{whyChoose.title}</td>
<td className="">
  {(() => {
    try {
      let imgPath = "";
      const imgData = whyChoose.icon
        ? typeof whyChoose.icon === "string"
          ? JSON.parse(whyChoose.icon)
          : whyChoose.icon
        : [];

      if (Array.isArray(imgData) && imgData.length > 0) {
        imgPath = `${import.meta.env.VITE_CMS_URL}api/transform/${imgData[0]}`;
      }

      return imgPath ? (
        <img
          src={imgPath}
          alt={whyChoose.title}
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
          value={whyChoose.des || ''}
          readOnly
          className="w-full resize-none border-none bg-transparent"
        />
      </td>
      <td className="">
        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${whyChoose.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
          {whyChoose.status === 1 ? 'Active' : 'Inactive'}
        </span>
      </td>

      <td className="grid grid-cols-1 border-l">
        <div className="flex justify-center">
          <div className="hs-tooltip ti-main-tooltip">
            <button
              onClick={() => onEdit(whyChoose)}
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
              onClick={() => onDelete(whyChoose.wc_id)}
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

export default WhyChoose;
