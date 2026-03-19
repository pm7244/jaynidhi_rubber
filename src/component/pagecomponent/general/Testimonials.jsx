import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import StandardPageLayout from '../../common/StandardPageLayout';
import FormSection from '../../common/FormSection';
import InputField from '../../common/InputField';
import StatusSelector from '../../common/StatusSelector';
import Filemanagermain from "../fileManager/filemanagermain";

const Testimonials = () => {
  const [formData, setFormData] = useState({
    customer_img: '',
    customer_name: '',
    customer_post: '',
    review: '',
    status: 1
  });

  const [loading, setLoading] = useState(true);
  const [testimonials, setTestimonials] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [customerImage, setCustomerImage] = useState([]);
  const [managerOpener, setManagerOpener] = useState(false);


  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (customerImage && customerImage.length > 0) {
      setFormData((prev) => ({
        ...prev,
        customer_img: JSON.stringify(customerImage),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        customer_img: "",
      }));
    }
  }, [customerImage]);


  const fetchData = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getalltestimonial`);
      if (response.ok) {
        const result = await response.json();
        setTestimonials(result.data || []);
        // If editing, populate form with current data
        if (editingId) {
          const editItem = result.data.find(item => item.testimonial_id === editingId);
          if (editItem) {
            setFormData({
              customer_img: editItem.customer_img || '',
              customer_name: editItem.customer_name || '',
              customer_post: editItem.customer_post || '',
              review: editItem.review || '',
              status: editItem.status || 1
            });

            if (editItem.customer_img) {
              let imgData = [];
              try {
                imgData = typeof editItem.customer_img === "string"
                  ? JSON.parse(editItem.customer_img)
                  : editItem.customer_img;
                imgData = Array.isArray(imgData) ? imgData : [imgData];
              } catch (err) {
                console.warn("Error parsing customer customer_img:", err);
              }
              setCustomerImage(imgData);
            }

          }
        }
      } else {
        toast.error('Failed to fetch testimonials');
      }
    } catch (error) {
      console.error('Error fetching testimonials:', error);
      toast.error('Error fetching testimonials');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Front-end validation
    if (!formData.customer_name.trim()) {
      toast.error("Customer Name is required");
      setIsSubmitting(false);
      return;
    }

    if (!formData.customer_post.trim()) {
      toast.error("Customer Address is required");
      setIsSubmitting(false);
      return;
    }

    if (!formData.review.trim()) {
      toast.error("Description is required");
      setIsSubmitting(false);
      return;
    }

    if (!formData.customer_img || customerImage.length === 0) {
      toast.error("Customer Image is required");
      setIsSubmitting(false);
      return;
    }

    try {
      const requestData = {
        customer_img: formData.customer_img,
        customer_name: formData.customer_name,
        customer_post: formData.customer_post,
        review: formData.review,
        status: formData.status
      };

      const url = editingId
        ? `${import.meta.env.VITE_CMS_URL}api/updatebyidtestimonial/${editingId}`
        : `${import.meta.env.VITE_CMS_URL}api/createtestimonial`;

      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      if (response.ok) {
        toast.success(editingId ? 'Testimonial updated successfully!' : 'Testimonial created successfully!');
              setFormData({ customer_name: '', customer_post: '', customer_img: '', review: '', status: 1 });
      setEditingId(null);
      fetchData();
      window.location.reload();
      } else {
        toast.error('Failed to save testimonial');
      }
    } catch (error) {
      console.error('Error saving testimonial:', error);
      toast.error('Error saving testimonial');
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleEdit = (testimonial) => {
  setEditingId(testimonial.testimonial_id);

  setFormData({
    customer_img: testimonial.customer_img || '',
    customer_name: testimonial.customer_name || '',
    customer_post: testimonial.customer_post || '',
    review: testimonial.review || '',
    status: testimonial.status || 1
  });

  if (testimonial.customer_img) {
    try {
      let imgData =
        typeof testimonial.customer_img === "string"
          ? JSON.parse(testimonial.customer_img)
          : testimonial.customer_img;

      imgData = Array.isArray(imgData) ? imgData : [imgData];

      setCustomerImage(imgData);
    } catch (error) {
      console.error("Error parsing customer_img:", error);
      setCustomerImage([]);
    }
  } else {
    setCustomerImage([]);
  }
};


  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this testimonial?')) {
      try {
        const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidtestimonial/${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          toast.success('Testimonial deleted successfully!');
          fetchData();
        } else {
          toast.error('Failed to delete testimonial');
        }
      } catch (error) {
        console.error('Error deleting testimonial:', error);
        toast.error('Error deleting testimonial');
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
    setFormData({ customer_name: '', customer_post: '', customer_img: '', review: '', status: 1 });
    setCustomerImage([]);
  };

  if (loading) {
    return (
      <StandardPageLayout pageTitle="Testimonial Management">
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
    file={customerImage}
    fileSetter={setCustomerImage}
    openSetter={() => setManagerOpener(false)}
    maxFiles={1}
    ratio={312 / 415}
    type="image"
  />
) : (

    <StandardPageLayout
      pageTitle="Testimonial Management"
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
    >
      {/* Left Column */}
      <div className="col-span-12 xxl:col-span-12">
        {/* Form Section */}
        <FormSection title="Testimonial Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Customer Name"
              name="customer_name"
              type="text"
              value={formData.customer_name}
              onChange={handleInputChange}
              required
              placeholder="Enter customer name"
            />


            <InputField
              label="Customer Post"
              name="customer_post"
              type="text"
              value={formData.customer_post}
              onChange={handleInputChange}
              placeholder="Enter customer post"
            />
          </div>

          {/* Customer Image */}
          <div className="mb-4">
            <label className="ti-form-label">Customer Image</label>
            <div className="space-y-2">
              <button
                type="button"
                className="ti-btn ti-btn-outline-primary w-full"
                onClick={() => setManagerOpener(1)}
              >
                {customerImage.length > 0 ? "Change Image" : "Select Image"}
              </button>

              {customerImage.length > 0 && (
                <div className="relative mt-2">
                  <img
                    src={`${import.meta.env.VITE_CMS_URL}api/transform/${customerImage[0]}`}
                    className="w-24 h-24 rounded-full object-cover border"
                    alt="Customer"
                    onError={(e) => (e.target.src = "/placeholder-image.png")}
                  />
                  <button
                    type="button"
                    onClick={() => setCustomerImage([])}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>
          </div>


          <InputField
            label="Review"
            name="review"
            type="textarea"
            value={formData.review}
            onChange={handleInputChange}
            required
            placeholder="Enter testimonial description"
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

      {/* Existing Testimonials Section - Full Width */}
      <div className="col-span-12">
        <FormSection title=" All Testimonials">
          {testimonials.length === 0 ? (
            <p className="text-gray-500">No testimonials found.</p>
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
                    <th>Post</th>
                    <th>Review</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {testimonials.map((testimonial) => (
                    <TestimonialRow
                      key={testimonial.testimonial_id}
                      testimonial={testimonial}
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

// Testimonial row component matching career enquiries structure
const TestimonialRow = ({ testimonial, editingId, onEdit, onDelete }) => {
  return (
    <tr className={editingId === testimonial.testimonial_id ? 'bg-blue-50' : ''}>
      <td className="text-center">{testimonial.testimonial_id}</td>
      <td className="">{testimonial.customer_name}</td>
<td className="">
  {(() => {
    try {
      let imgPath = "";
      const imgData = testimonial.customer_img
        ? typeof testimonial.customer_img === "string"
          ? JSON.parse(testimonial.customer_img)
          : testimonial.customer_img
        : [];

      if (Array.isArray(imgData) && imgData.length > 0) {
        imgPath = `${import.meta.env.VITE_CMS_URL}api/transform/${imgData[0]}`;
      }

      return imgPath ? (
        <img
          src={imgPath}
          alt={testimonial.customer_name}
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
      <td className="">{testimonial.customer_post}</td>
      <td className="p-2 w-1/3">
        <textarea
          rows={3}
          value={testimonial.review || ''}
          readOnly
          className="w-full resize-none border-none bg-transparent"
        />
      </td>
      <td className="">
        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${testimonial.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
          {testimonial.status === 1 ? 'Active' : 'Inactive'}
        </span>
      </td>

      <td className="grid grid-cols-1 border-l">
        <div className="flex justify-center">
          <div className="hs-tooltip ti-main-tooltip">
            <button
              onClick={() => onEdit(testimonial)}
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
              onClick={() => onDelete(testimonial.testimonial_id)}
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

export default Testimonials;
