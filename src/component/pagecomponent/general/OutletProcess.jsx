import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import StandardPageLayout from '../../common/StandardPageLayout';
import FormSection from '../../common/FormSection';
import InputField from '../../common/InputField';
import StatusSelector from '../../common/StatusSelector';
import Filemanagermain from "../fileManager/filemanagermain";

const OutletProcess = () => {
    const [formData, setFormData] = useState({
        icon: '',
        name: '',
        text: '',
        status: 1
    });

    const [loading, setLoading] = useState(true);
    const [outletprocess, setOutletProcess] = useState([]);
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
            const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallprocessoutlet`);
            if (response.ok) {
                const result = await response.json();
                setOutletProcess(result.data || []);
                // If editing, populate form with current data
                if (editingId) {
                    const editItem = result.data.find(item => item.p_id === editingId);
                    if (editItem) {
                        setFormData({
                            icon: editItem.icon || '',
                            name: editItem.name || '',
                            text: editItem.text || '',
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
                                console.warn("Error parsing process icon:", err);
                            }
                            setIcon(imgData);
                        }

                    }
                }
            } else {
                toast.error('Failed to fetch outletprocess');
            }
        } catch (error) {
            console.error('Error fetching outletprocess:', error);
            toast.error('Error fetching outletprocess');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Front-end validation
        if (!formData.name.trim()) {
            toast.error("Process Name is required");
            setIsSubmitting(false);
            return;
        }

        if (!formData.text.trim()) {
            toast.error("Process Text is required");
            setIsSubmitting(false);
            return;
        }


        if (!formData.icon || Icon.length === 0) {
            toast.error("Icon is required");
            setIsSubmitting(false);
            return;
        }

        try {
            const requestData = {
                icon: formData.icon,
                name: formData.name,
                text: formData.text,
                status: formData.status
            };

            const url = editingId
                ? `${import.meta.env.VITE_CMS_URL}api/updatebyidprocessoutlet/${editingId}`
                : `${import.meta.env.VITE_CMS_URL}api/createprocessoutlet`;

            const method = editingId ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestData),
            });

            if (response.ok) {
                toast.success(editingId ? 'Outlet Process updated successfully!' : 'Outlet Process created successfully!');
                setFormData({
                    icon: '',
                    name: '',
                    text: '',
                    status: 1
                });
                setIcon([]);
                setEditingId(null);
                fetchData();
            } else {
                toast.error('Failed to save outlet process');
            }
        } catch (error) {
            console.error('Error saving outlet process:', error);
            toast.error('Error saving outlet process');
        } finally {
            setIsSubmitting(false);
        }
    };


    const handleEdit = (outletprocess) => {
        setEditingId(outletprocess.p_id);
        setFormData({
            icon: outletprocess.icon || '',
            name: outletprocess.name || '',
            text: outletprocess.text || '',
            status: outletprocess.status || 1
        });
    };



    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this outletprocess?')) {
            try {
                const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidprocessoutlet/${id}`, {
                    method: 'DELETE',
                });

                if (response.ok) {
                    toast.success('Outlet Process deleted successfully!');
                    fetchData();
                } else {
                    toast.error('Failed to delete outletprocess');
                }
            } catch (error) {
                console.error('Error deleting outletprocess:', error);
                toast.error('Error deleting outletprocess');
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
            name: '',
            text: '',
            status: 1
        });
    };

    if (loading) {
        return (
            <StandardPageLayout pageTitle="Outlet Process Management">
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
            ratio={101 / 101}
            type="icon"
        />
    ) : (

        <StandardPageLayout
            pageTitle="Outlet Process Management"
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
        >
            {/* Left Column */}
            <div className="col-span-12 xxl:col-span-12">
                {/* Form Section */}
                <FormSection title="Outlet Process Information">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField
                            label="Process Name"
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter process name"
                        />


                        <InputField
                            label="Process Text"
                            name="text"
                            type="text"
                            value={formData.text}
                            onChange={handleInputChange}
                            placeholder="Enter process text"
                        />
                    </div>

                    {/* Process Icon */}
                    <div className="mb-4">
                        <label className="ti-form-label">Process Icon</label>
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
                                        alt="Process"
                                        onError={(e) => (e.target.src = "/placeholder-icon.png")}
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

          

            {/* Existing OutletProcess Section - Full Width */}
            <div className="col-span-12">
                <FormSection title=" All OutletProcess">
                    {outletprocess.length === 0 ? (
                        <p className="text-gray-500">No outletprocess found.</p>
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
                                        <th>Icon</th>
                                        <th>Text</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {outletprocess.map((outletprocess) => (
                                        <OutletProcessRow
                                            key={outletprocess.p_id}
                                            outletprocess={outletprocess}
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

// Outlet Process row component matching career enquiries structure
const OutletProcessRow = ({ outletprocess, editingId, onEdit, onDelete }) => {
    return (
        <tr className={editingId === outletprocess.p_id ? 'bg-blue-50' : ''}>
            <td className="text-center">{outletprocess.p_id}</td>
            <td className="">{outletprocess.name}</td>
            <td className="">
                {(() => {
                    try {
                        let imgPath = "";
                        const imgData = outletprocess.icon
                            ? typeof outletprocess.icon === "string"
                                ? JSON.parse(outletprocess.icon)
                                : outletprocess.icon
                            : [];

                        if (Array.isArray(imgData) && imgData.length > 0) {
                            imgPath = `${import.meta.env.VITE_CMS_URL}api/transform/${imgData[0]}`;
                        }

                        return imgPath ? (
                            <img
                                src={imgPath}
                                alt={outletprocess.title}
                                className="w-16 h-16 object-cover border rounded-lg"
                                onError={(e) => (e.target.src = "/placeholder-icon.png")}
                            />
                        ) : (
                            <span className="text-gray-400 italic">No icon</span>
                        );
                    } catch (error) {
                        console.error("Error parsing icon:", error);
                        return <span className="text-gray-400 italic">No icon</span>;
                    }
                })()}
            </td>
            <td className="">{outletprocess.text}</td>

            <td className="">
                <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${outletprocess.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                    {outletprocess.status === 1 ? 'Active' : 'Inactive'}
                </span>
            </td>

            <td className="grid grid-cols-1 border-l">
                <div className="flex justify-center">
                    <div className="hs-tooltip ti-main-tooltip">
                        <button
                            onClick={() => onEdit(outletprocess)}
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
                            onClick={() => onDelete(outletprocess.p_id)}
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

export default OutletProcess;
