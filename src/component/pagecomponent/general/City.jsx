import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import StandardPageLayout from '../../common/StandardPageLayout';
import FormSection from '../../common/FormSection';
import InputField from '../../common/InputField';
import StatusSelector from '../../common/StatusSelector';

const City = () => {
  const [formData, setFormData] = useState({
    st_id: '',
    name: '',
    slug: '',
    status: 1
  });

  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState([]);
  const [states, setStates] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchStates();
    fetchCities();
  }, []);

  // Fetch all states
  const fetchStates = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallstate_master`);
      if (response.ok) {
        const result = await response.json();
        setStates(result.data || []);
      } else {
        toast.error('Failed to fetch states');
      }
    } catch (error) {
      console.error('Error fetching states:', error);
      toast.error('Error fetching states');
    }
  };

  // Fetch all cities
  const fetchCities = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallcity`);
      if (response.ok) {
        const result = await response.json();
        setCity(result.data || []);

        // If editing, populate form
        if (editingId) {
          const editItem = result.data.find(item => item.c_id === editingId);
          if (editItem) {
            setFormData({
              name: editItem.name || '',
              slug: editItem.slug || '',
              st_id: editItem.st_id || '',
              status: editItem.status || 1
            });
          }
        }
      } else {
        toast.error('Failed to fetch city');
      }
    } catch (error) {
      console.error('Error fetching city:', error);
      toast.error('Error fetching city');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const requestData = { ...formData };
      const url = editingId
        ? `${import.meta.env.VITE_CMS_URL}api/updatebyidcity/${editingId}`
        : `${import.meta.env.VITE_CMS_URL}api/createcity`;
      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestData),
      });

      if (response.ok) {
        toast.success(editingId ? 'City updated successfully!' : 'City created successfully!');
        setFormData({ st_id: '', name: '', slug: '', status: 1 });
        setEditingId(null);
        fetchCities();
        window.location.reload();
      } else {
        toast.error('Failed to save City');
      }
    } catch (error) {
      console.error('Error saving City:', error);
      toast.error('Error saving city');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (cityItem) => {
    setEditingId(cityItem.c_id);
    setFormData({
      name: cityItem.name || '',
      slug: cityItem.slug || '',
      st_id: cityItem.st_id || '',
      status: cityItem.status || 1
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this city?')) return;
    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidcity/${id}`, { method: 'DELETE' });
      if (response.ok) {
        toast.success('City deleted successfully!');
        fetchCities();
      } else {
        toast.error('Failed to delete city');
      }
    } catch (error) {
      console.error('Error deleting city:', error);
      toast.error('Error deleting city');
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
    setFormData({ st_id: '', name: '', slug: '', status: 1 });
  };

  if (loading) {
    return (
      <StandardPageLayout pageTitle="City Management">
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
    <StandardPageLayout pageTitle="City Management" onSubmit={handleSubmit} isSubmitting={isSubmitting}>
      {/* Form Section */}
      <div className="col-span-12 xxl:col-span-12">
        <FormSection title="City Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="City Name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="Enter city name"
            />

            <InputField
              label="Slug"
              name="slug"
              type="text"
              value={formData.slug}
              onChange={handleInputChange}
              required
              placeholder="Enter slug"
            />
          </div>

          {/* State Dropdown */}
          <div className="mt-4">
            <label className="ti-form-label">Select State</label>
            <select
              name="st_id"
              value={formData.st_id}
              onChange={handleInputChange}
              className="ti-form-input"
              required
            >
              <option value="">-- Select State --</option>
              {states.map(state => (
                <option key={state.st_id} value={state.st_id}>{state.name}</option>
              ))}
            </select>
          </div>

          {/* Status Selector */}
          <div className="mt-4">
            <StatusSelector
              value={formData.status}
              onChange={value => setFormData(prev => ({ ...prev, status: value }))}
            />
          </div>

          {editingId && (
            <div className="mt-4">
              <button type="button" onClick={handleCancel} className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">
                Cancel Edit
              </button>
            </div>
          )}
        </FormSection>
      </div>

      {/* Existing City Table */}
      <div className="col-span-12">
        <FormSection title="All Cities">
          {city.length === 0 ? (
            <p className="text-gray-500">No city found.</p>
          ) : (
            <div className="app-container">
              <table className="ti-custom-table ti-custom-table-head ti-custom-table-hover">
                <thead>
                  <tr className="border-b">
                    <th className="w-10 text-center">#</th>
                    <th>Name</th>
                    <th>Slug</th>
                    <th>State</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {city.map(cityItem => (
                    <CityRow
                      key={cityItem.c_id}
                      city={cityItem}
                      states={states}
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

// City row component
const CityRow = ({ city, states, editingId, onEdit, onDelete }) => {
  return (
    <tr className={editingId === city.c_id ? 'bg-blue-50' : ''}>
      <td className="text-center">{city.c_id}</td>
      <td>{city.name}</td>
      <td>{city.slug}</td>
      <td>{states.find(s => s.st_id === city.st_id)?.name || 'N/A'}</td>
      <td>
        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${city.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {city.status === 1 ? 'Active' : 'Inactive'}
        </span>
      </td>
      <td className="grid grid-cols-1 border-l">
        <div className="flex justify-center gap-2">
          <button onClick={() => onEdit(city)} className="w-8 h-8 ti-btn ti-btn-soft-secondary rounded-full">
            <i className="ti ti-pencil"></i>
          </button>
          <button onClick={() => onDelete(city.c_id)} className="w-8 h-8 ti-btn ti-btn-soft-danger rounded-full">
            <i className="ti ti-trash"></i>
          </button>
        </div>
      </td>
    </tr>
  );
};

export default City;