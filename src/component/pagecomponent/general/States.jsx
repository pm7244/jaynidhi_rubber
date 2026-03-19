import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import StandardPageLayout from '../../common/StandardPageLayout';
import FormSection from '../../common/FormSection';
import InputField from '../../common/InputField';
import StatusSelector from '../../common/StatusSelector';
import Filemanagermain from "../fileManager/filemanagermain";

const States = () => {
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    state_code: '',
    status: 1
  });

  const [loading, setLoading] = useState(true);
  const [state, setStates] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [managerOpener, setManagerOpener] = useState(false);


  useEffect(() => {
    fetchData();
  }, []);



  const fetchData = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallstate_master`);
      if (response.ok) {
        const result = await response.json();
        setStates(result.data || []);
        // If editing, populate form with current data
        if (editingId) {
          const editItem = result.data.find(item => item.st_id === editingId);
          if (editItem) {
            setFormData({
              name: editItem.name || '',
              slug: editItem.slug || '',
              state_code: editItem.state_code || '',
              status: editItem.status || 1
            });

          }
        }
      } else {
        toast.error('Failed to fetch states');
      }
    } catch (error) {
      console.error('Error fetching states:', error);
      toast.error('Error fetching states');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const requestData = {
        name: formData.name,
        slug: formData.slug,
        state_code: formData.state_code,
        status: formData.status
      };

      const url = editingId
        ? `${import.meta.env.VITE_CMS_URL}api/updatebyidstate_master/${editingId}`
        : `${import.meta.env.VITE_CMS_URL}api/createstate_master`;

      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      if (response.ok) {
        toast.success(editingId ? 'State updated successfully!' : 'State created successfully!');
        setFormData({
          name: '',
          slug: '',
          state_code: '',
          status: 1
        });
        setEditingId(null);
        fetchData();
        window.location.reload();
      } else {
        toast.error('Failed to save state');
      }
    } catch (error) {
      console.error('Error saving state:', error);
      toast.error('Error saving state');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (state) => {
    setEditingId(state.st_id);
    setFormData({
      name: state.name || '',
      slug: state.slug || '',
      state_code: state.state_code || '',
      status: state.status || 1
    });
  };

  

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this state?')) {
      try {
        const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidstate_master/${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          toast.success('State deleted successfully!');
          fetchData();
        } else {
          toast.error('Failed to delete state');
        }
      } catch (error) {
        console.error('Error deleting state:', error);
        toast.error('Error deleting state');
      }
    }
  };


  const handleInputChange = (e) => {
  const { name, value } = e.target;

  setFormData(prev => ({
    ...prev,
    [name]: value,
    ...(name === 'name' ? { slug: value.toLowerCase().replace(/\s+/g, '-') } : {})
  }));
};


  const handleCancel = () => {
    setEditingId(null);
    setFormData({
      name: '',
      slug: '',
      state_code: '',
      status: 1
    });
  };

  if (loading) {
    return (
      <StandardPageLayout pageTitle="State Management">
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

 return (

    <StandardPageLayout
      pageTitle="State Management"
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
    >
      {/* Left Column */}
      <div className="col-span-12 xxl:col-span-12">
        {/* Form Section */}
        <FormSection title="State Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="State Name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="Enter customer name"
            />
            
            <InputField
              label="Slug"
              name="slug"
              type="text"
              value={formData.slug}
              onChange={handleInputChange}
              required
              placeholder="Enter Slug"
            />

            <InputField
              label="State Code"
              name="state_code"
              type="text"
              value={formData.state_code}
              onChange={handleInputChange}
              placeholder="Enter State Code"
            />
          </div>

          {/* Right Column */}
      {/* <div className="col-span-12 xxl:col-span-12"> */}
        <StatusSelector
          value={formData.status}
          onChange={(value) => setFormData(prev => ({ ...prev, status: value }))}
        />
      {/* </div> */}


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

     

      {/* Existing state Section - Full Width */}
      <div className="col-span-12">
        <FormSection title=" All States">
          {state.length === 0 ? (
            <p className="text-gray-500">No states found.</p>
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
                    <th>State Code</th>
                    <th>Slug</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {state.map((state) => (
                    <StateRow
                      key={state.st_id}
                      state={state}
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

// state row component matching career enquiries structure
const StateRow = ({ state, editingId, onEdit, onDelete }) => {
  return (
    <tr className={editingId === state.st_id ? 'bg-blue-50' : ''}>
      <td className="text-center">{state.st_id}</td>
      <td className="">{state.name}</td>
      <td className="">{state.state_code}</td>
      <td className="">
          {state.slug}
      </td>
      <td className="">
        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${state.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
          {state.status === 1 ? 'Active' : 'Inactive'}
        </span>
      </td>

      <td className="grid grid-cols-1 border-l">
        <div className="flex justify-center">
          <div className="hs-tooltip ti-main-tooltip">
            <button
              onClick={() => onEdit(state)}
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
              onClick={() => onDelete(state.st_id)}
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

export default States;
