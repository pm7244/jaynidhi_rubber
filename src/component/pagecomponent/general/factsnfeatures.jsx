import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import StandardPageLayout from '../../common/StandardPageLayout';
import FormSection from '../../common/FormSection';
import InputField from '../../common/InputField';
import StatusSelector from '../../common/StatusSelector';
import Filemanagermain from "../fileManager/filemanagermain";

const FactsFeatures = () => {
    const [formData, setFormData] = useState({
        title: '',
        value_num: '',
        icon: '',
        suffix: '',
        status: 1
    });

    const [loading, setLoading] = useState(true);
    const [fnf, setfnf] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [Icon, setIcon] = useState([]);
    const [managerOpener, setManagerOpener] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        setFormData(prev => ({
            ...prev,
            icon: Icon.length > 0 ? JSON.stringify(Icon) : ''
        }));
    }, [Icon]);

    const fetchData = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallfact_figture`);
            if (!response.ok) throw new Error('Failed to fetch Facts and Figures');
            const result = await response.json();
            setfnf(result.data || []);

            if (editingId) {
                const editItem = result.data.find(item => item.id === editingId);
                if (editItem) {
                    setFormData({
                        title: editItem.title || '',
                        value_num: editItem.value_num || '',
                        icon: editItem.icon || '',
                        suffix: editItem.suffix || '',
                        status: editItem.status || 1
                    });

                    if (editItem.icon) {
                        let imgData = [];
                        try {
                            imgData = typeof editItem.icon === "string" ? JSON.parse(editItem.icon) : editItem.icon;
                            imgData = Array.isArray(imgData) ? imgData : [imgData];
                        } catch (err) {
                            console.warn("Error parsing icon:", err);
                        }
                        setIcon(imgData);
                    }
                }
            }
        } catch (error) {
            console.error(error);
            toast.error('Error fetching fact and figure');
        } finally {
            setLoading(false);
        }
    };


    const resetForm = () => {
    setFormData({
        title: '',
        value_num: '',
        icon: '',
        suffix: '',
        status: 1
    });
    setIcon([]);
    setEditingId(null);
};

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const url = editingId
                ? `${import.meta.env.VITE_CMS_URL}api/updatebyidfact_figture/${editingId}`
                : `${import.meta.env.VITE_CMS_URL}api/createfact_figture`;

            const method = editingId ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error('Failed to save Facts and Figures value');

            toast.success(editingId ? 'Facts and Figures updated successfully!' : 'Facts and Figures created successfully!');
            
            setFormData({ title: '', value_num: '', icon: '', suffix: '', status: 1 });
            setEditingId(null);
            
            fetchData();
            // window.location.reload();
        } catch (error) {
            console.error(error);
            toast.error('Error saving Facts and Figures value');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEdit = (item) => {
        setEditingId(item.id);
        setFormData({
            title: item.title || '',
            value_num: item.value_num || '',
            icon: item.icon || '',
            suffix: item.suffix || '',
            status: item.status || 1
        });

        if (item.icon) {
            let imgData = [];
            try {
                imgData = typeof item.icon === "string" ? JSON.parse(item.icon) : item.icon;
                imgData = Array.isArray(imgData) ? imgData : [imgData];
            } catch (err) {
                console.warn("Error parsing icon:", err);
            }
            setIcon(imgData);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this Facts and Figures?')) return;
        try {
            const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/deletebyidfact_figture/${id}`, { method: 'DELETE' });
            if (!response.ok) throw new Error('Failed to delete');
            toast.success('Facts and Figures deleted successfully!');
            fetchData();
        } catch (error) {
            console.error(error);
            toast.error('Error deleting Facts and Figures value');
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormData({ title: '', value_num: '', icon: '', suffix: '', status: 1 });
        setIcon([]);
    };

    if (loading) {
        return (
            <StandardPageLayout pageTitle="Facts and Features Management">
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

    if (managerOpener) {
        return (
            <Filemanagermain
                file={Icon}
                fileSetter={setIcon}
                openSetter={() => setManagerOpener(false)}
                maxFiles={1}
                ratio={1}
                type="image"
            />
        );
    }

    return (
        <StandardPageLayout pageTitle="Facts and Features Management" onSubmit={handleSubmit} isSubmitting={isSubmitting}>
            <div className="col-span-12 xxl:col-span-12">
                <FormSection title="Facts and Features Information">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputField label="Title" name="title" value={formData.title} onChange={handleInputChange} required placeholder="Enter title" />
                        <InputField label="Averages" name="value_num" type="text" value={formData.value_num} onChange={handleInputChange} required placeholder="Enter number" />
                    </div>

                    <div className="mb-4">
                        <label className="ti-form-label">Icon</label>
                        <div className="space-y-2">
                            <button type="button" className="ti-btn ti-btn-outline-primary w-full" onClick={() => setManagerOpener(true)}>
                                {Icon.length > 0 ? "Change Image" : "Select Image"}
                            </button>
                            {Icon.length > 0 && (
                                <div className="relative mt-2">
                                    <img src={`${import.meta.env.VITE_CMS_URL}api/transform/${Icon[0]}`} className="w-24 h-24 rounded-full object-cover border" alt="Icon" onError={(e) => (e.target.src = "/placeholder-image.png")} />
                                    <button type="button" onClick={() => setIcon([])} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">×</button>
                                </div>
                            )}
                        </div>
                    </div>

                    <InputField
                        label="Suffix"
                        name="suffix"
                        type="text"
                        value={formData.suffix}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter Suffix"
                    />

                </FormSection>

                {editingId && (
                    <div className="mt-4">
                        <button type="button" onClick={handleCancel} className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">Cancel Edit</button>
                    </div>
                )}
            </div>

            <div className="col-span-12 xxl:col-span-12">
                <StatusSelector value={formData.status} onChange={(value) => setFormData(prev => ({ ...prev, status: value }))} />
            </div>

            <div className="col-span-12">
                <FormSection title="All Facts and Figures Values">
                    {fnf.length === 0 ? (
                        <p className="text-gray-500">No Facts and Figures found.</p>
                    ) : (
                        <table className="ti-custom-table ti-custom-table-head ti-custom-table-hover w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="w-10 text-center">#</th>
                                    <th>Name</th>
                                    <th>Icon</th>
                                    <th>Numbers</th>
                                    <th>Suffix</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fnf.map(item => (
                                    <FnfRow key={item.id} fnf={item} editingId={editingId} onEdit={handleEdit} onDelete={handleDelete} />
                                ))}
                            </tbody>
                        </table>
                    )}
                </FormSection>
            </div>
        </StandardPageLayout>
    );
};

const FnfRow = ({ fnf, editingId, onEdit, onDelete }) => {
    let imgPath = '';
    try {
        const imgData = fnf.icon ? (typeof fnf.icon === 'string' ? JSON.parse(fnf.icon) : fnf.icon) : [];
        if (Array.isArray(imgData) && imgData.length > 0) imgPath = `${import.meta.env.VITE_CMS_URL}api/transform/${imgData[0]}`;
    } catch (err) {
        console.error('Error parsing icon:', err);
    }

    return (
        <tr className={editingId === fnf.id ? 'bg-blue-50' : ''}>
            <td className="text-center">{fnf.id}</td>
            <td>{fnf.title}</td>
            <td>{imgPath ? <img src={imgPath} className="w-16 h-16 object-cover border rounded-full" alt={fnf.title} onError={(e) => (e.target.src = '/placeholder-image.png')} /> : <span className="text-gray-400 italic">No image</span>}</td>
            <td>{fnf.value_num}</td>
            <td>{fnf.suffix}</td>
            <td><span className={`inline-block px-2 py-1 rounded text-xs font-medium ${fnf.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{fnf.status === 1 ? 'Active' : 'Inactive'}</span></td>
            <td className="grid grid-cols-1 border-l">
                <div className="flex justify-center gap-2">
                    <button onClick={() => onEdit(fnf)} className="w-8 h-8 ti-btn rounded-full ti-btn-soft-secondary"><i className="ti ti-pencil"></i></button>
                    <button onClick={() => onDelete(fnf.id)} className="w-8 h-8 ti-btn rounded-full ti-btn-soft-danger"><i className="ti ti-trash"></i></button>
                </div>
            </td>
        </tr>
    );
};

export default FactsFeatures;
