import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import StandardPageLayout from '../../common/StandardPageLayout';
import FormSection from '../../common/FormSection';
import InputField from '../../common/InputField';
import StatusSelector from '../../common/StatusSelector';
import Filemanagermain from "../fileManager/filemanagermain";
// import Awards from '../Common/Awards';

const Awards = () => {
    const [formData, setFormData] = useState({
        // customer_img: '',
        title: '',
        sort_order: '',
        awards_info: '',
        status: 1
    });

    const [loading, setLoading] = useState(true);
    const [awards, setAwards] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    //   const [customerImage, setCustomerImage] = useState([]);
    const [managerOpener, setManagerOpener] = useState(false);


    useEffect(() => {
        fetchData();
    }, []);

    //   useEffect(() => {
    //     if (customerImage && customerImage.length > 0) {
    //       setFormData((prev) => ({
    //         ...prev,
    //         customer_img: JSON.stringify(customerImage),
    //       }));
    //     } else {
    //       setFormData((prev) => ({
    //         ...prev,
    //         customer_img: "",
    //       }));
    //     }
    //   }, [customerImage]);


    const fetchData = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallawards`);
            if (response.ok) {
                const result = await response.json();
                setAwards(result.data || []);
                // If editing, populate form with current data
                if (editingId) {
                    const editItem = result.data.find(item => item.awards_id === editingId);
                    if (editItem) {
                        setFormData({
                            //   customer_img: editItem.customer_img || '',
                            title: editItem.title || '',
                            sort_order: editItem.sort_order || '',
                            awards_info: editItem.awards_info || '',
                            status: editItem.status || 1
                        });

                        // if (editItem.customer_img) {
                        //   let imgData = [];
                        //   try {
                        //     imgData = typeof editItem.customer_img === "string"
                        //       ? JSON.parse(editItem.customer_img)
                        //       : editItem.customer_img;
                        //     imgData = Array.isArray(imgData) ? imgData : [imgData];
                        //   } catch (err) {
                        //     console.warn("Error parsing customer image:", err);
                        //   }
                        //   setCustomerImage(imgData);
                        // }

                    }
                }
            } else {
                toast.error('Failed to fetch awards');
            }
        } catch (error) {
            console.error('Error fetching awards:', error);
            toast.error('Error fetching awards');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Front-end validation
        if (!formData.title.trim()) {
            toast.error("Award Name is required");
            setIsSubmitting(false);
            return;
        }

        if (!formData.awards_info.trim()) {
            toast.error("Award Info is required");
            setIsSubmitting(false);
            return;
        }

        // Optional: sort_order could be required too if needed
        if (!formData.sort_order.trim()) {
            toast.error("Sort Order is required");
            setIsSubmitting(false);
            return;
        }

        try {
            const requestData = {
                title: formData.title,
                sort_order: formData.sort_order,
                awards_info: formData.awards_info,
                status: formData.status
            };

            const url = editingId
                ? `${import.meta.env.VITE_CMS_URL}api/updatebyidawards/${editingId}`
                : `${import.meta.env.VITE_CMS_URL}api/createawards`;

            const method = editingId ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestData),
            });

            if (response.ok) {
                toast.success(editingId ? 'Awards updated successfully!' : 'Awards created successfully!');
                setFormData({
                    title: '',
                    sort_order: '',
                    awards_info: '',
                    status: 1
                });
                setEditingId(null);
                fetchData();
            } else {
                toast.error('Failed to save Awards');
            }
        } catch (error) {
            console.error('Error saving Awards:', error);
            toast.error('Error saving Awards');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEdit = (awards) => {
        setEditingId(awards.awards_id);
        setFormData({
            //   customer_img: testimonial.customer_img || '',
            title: awards.title || '',
            sort_order: awards.sort_order || '',
            awards_info: awards.awards_info || '',
            status: awards.status || 1
        });
    };



    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this awards?')) {
            try {
                const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidawards/${id}`, {
                    method: 'DELETE',
                });

                if (response.ok) {
                    toast.success('Awards deleted successfully!');
                    fetchData();
                } else {
                    toast.error('Failed to delete awards');
                }
            } catch (error) {
                console.error('Error deleting awards:', error);
                toast.error('Error deleting awards');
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
            //   customer_img: '',
            title: '',
            sort_order: '',
            awards_info: '',
            status: 1
        });
    };

    if (loading) {
        return (
            <StandardPageLayout pageTitle="Award Management">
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
            ratio={101 / 101}
            type="image"
        />
    ) : (

        <StandardPageLayout
            pageTitle="Award Management"
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
        >
            {/* Left Column */}
            <div className="col-span-12 xxl:col-span-12">
                {/* Form Section */}
                <FormSection title="Award Information">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField
                            label="Award Name"
                            name="title"
                            type="text"
                            value={formData.title}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter award name"
                        />


                        <InputField
                            label="Sort Order"
                            name="sort_order"
                            type="text"
                            value={formData.sort_order}
                            onChange={handleInputChange}
                            placeholder="Enter sort number"
                        />
                    </div>

                    {/* Customer Image */}
                    {/* <div className="mb-4">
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
          </div> */}


                    <InputField
                        label="Award Info"
                        name="awards_info"
                        type="textarea"
                        value={formData.awards_info}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter award description"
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

            {/* Existing awards Section - Full Width */}
            <div className="col-span-12">
                <FormSection title=" All Awards">
                    {awards.length === 0 ? (
                        <p className="text-gray-500">No awards found.</p>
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
                                        {/* <th>Image</th> */}
                                        <th>Sort Order</th>
                                        <th>Awards Info</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {awards.map((awards) => (
                                        <AwardRow
                                            key={awards.awards_id}
                                            awards={awards}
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
const AwardRow = ({ awards, editingId, onEdit, onDelete }) => {
    return (
        <tr className={editingId === awards.awards_id ? 'bg-blue-50' : ''}>
            <td className="text-center">{awards.awards_id}</td>
            <td className="">{awards.title}</td>
            {/* <td className="">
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
          alt={testimonial.title}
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
</td> */}
            <td className="">{awards.sort_order}</td>
            <td className="p-2 w-1/3">
                <textarea
                    rows={3}
                    value={awards.awards_info || ''}
                    readOnly
                    className="w-full resize-none border-none bg-transparent"
                />
            </td>
            <td className="">
                <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${awards.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                    {awards.status === 1 ? 'Active' : 'Inactive'}
                </span>
            </td>

            <td className="grid grid-cols-1 border-l">
                <div className="flex justify-center">
                    <div className="hs-tooltip ti-main-tooltip">
                        <button
                            onClick={() => onEdit(awards)}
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
                            onClick={() => onDelete(awards.awards_id)}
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

export default Awards;
