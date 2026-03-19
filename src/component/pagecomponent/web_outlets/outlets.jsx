import React, { useEffect, useState } from "react";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";


const Outlets = () => {
    const [values, setValues] = useState({
        banner_image: "",
        banner_text: "",
        cover_img: "",
        cover_text: "",
        outlets_title: "",
        outlets_des: "",
        process_heading: "",
        status: 1,
        meta_title: "",
        meta_des: "",

    });

    const [coverImage, setCoverImage] = useState([]);
    const [bannerImage, setBannerImage] = useState([]);
    const [managerOpener, setManagerOpener] = useState(null);

    // Helper: safely parse arrays
    const parseArray = (val) => {
        try {
            if (!val) return [];
            const parsed = typeof val === "string" ? JSON.parse(val) : val;
            return Array.isArray(parsed) ? parsed : [parsed];
        } catch {
            return [];
        }
    };

    // Fetch Outlets data
    const fetchData = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallweboutlets`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();

            if (data.status && data.data?.length > 0) {
                const outletsData = data.data[0];

                setCoverImage(parseArray(outletsData.cover_img));
                setBannerImage(parseArray(outletsData.banner_image));

                setValues({
                    banner_image: outletsData.banner_image || "",
                    banner_text: outletsData.banner_text || "",
                    cover_img: outletsData.cover_img || "",
                    cover_text: outletsData.cover_text || "",
                    outlets_title: outletsData.outlets_title || "",
                    outlets_des: outletsData.outlets_des || "",
                    process_heading: outletsData.process_heading || "",
                    status: outletsData.status || 1,
                    meta_title: outletsData.meta_title || "",
                    meta_des: outletsData.meta_des || "",
                });

            } else {
                setValues({
                    banner_image: "",
                    banner_text: "",
                    cover_img: "",
                    cover_text: "",
                    outlets_title: "",
                    outlets_des: "",
                    process_heading: "",
                    status: 1,
                    meta_title: "",
                    meta_des: "",
                });
            }
        } catch (err) {
            console.error("Fetch error:", err);
            toast.error("Failed to fetch outlets data");
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Handle form text input
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setValues((prev) => ({ ...prev, [name]: value }));
    };

    // Keep values synced with images
    useEffect(() => {
        console.log("outlets cover changed:", coverImage);
        setValues((prev) => ({
            ...prev,
            cover_img: JSON.stringify(coverImage),
        }));
    }, [coverImage]);

    useEffect(() => {
        console.log("outlets Banner changed:", bannerImage);
        setValues((prev) => ({
            ...prev,
            banner_image: JSON.stringify(bannerImage),
        }));
    }, [bannerImage]);

    // Submit Handler
    const handleSubmit = async () => {
        const payload = {
            ...values,
            cover_img: JSON.stringify(coverImage),
            banner_image: JSON.stringify(bannerImage),
        };

        try {
            const res = await fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidweboutlets/1`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const result = await res.json();

            if (result.status) {
                toast.success("Outlets page updated successfully");
                fetchData();
            } else {
                toast.error(result.message || "Failed to update outlets page");
            }
        } catch (err) {
            console.error("Update error:", err);
            toast.error("Failed to update outlets page");
        }
    };

    // const handleFileManagerClose = () => setManagerOpener(false);
    const handleFileManagerClose = () => setManagerOpener(null);


    // FileManager popups
    if (managerOpener === 1)
        return (
            <Filemanagermain
                file={coverImage}
                fileSetter={setCoverImage}
                openSetter={handleFileManagerClose}
                maxFiles={1}
                ratio={16 / 9}
                type="image"
            />
        );

    if (managerOpener === 2)
        return (
            <Filemanagermain
                file={bannerImage}
                fileSetter={setBannerImage}
                openSetter={handleFileManagerClose}
                maxFiles={1}
                ratio={16 / 9}
                type="image"
            />

        );
    // UI
    return (
        <div>
            <PageHeader currentpage="Web Outlets" activepage="Pages" mainpage="Web Outlets" />
            <div className="grid grid-cols-12 gap-x-6">
                <div className="col-span-12 xxl:col-span-12">

                    {/* Hero Section */}
                    <div className="box">
                        <div className="box-header">
                            <h5 className="box-title">Hero Section</h5>
                        </div>
                        <div className="box-body space-y-5">
                            {/* <div className="grid grid-cols-2 gap-4"> */}
                            <div>
                                <label className="ti-form-label">Banner Title</label>
                                <input
                                    type="text"
                                    name="banner_text"
                                    value={values.banner_text || ""}
                                    onChange={handleInputChange}
                                    className="ti-form-input"
                                    placeholder="Enter Banner Title"
                                />
                            </div>

                            <div>
                                <label className="ti-form-label">Banner Image</label>
                                <div className="space-y-2">
                                    <button
                                        type="button"
                                        className="ti-btn ti-btn-outline-primary w-full"
                                        onClick={() => setManagerOpener(2)}
                                    >
                                        {bannerImage.length > 0 ? "Change Banner Image" : "Select Banner Image"}
                                    </button>

                                    {bannerImage.length > 0 && (
                                        <div className="relative">
                                            <img
                                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${bannerImage[0]}`}
                                                className="w-full h-32 object-cover"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => setBannerImage([])}
                                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="box">
                        <div className="box-header">
                            <h5 className="box-title">Outlet Section</h5>
                        </div>

                        <div className="box-body space-y-5">

                            <div>
                                <label className="ti-form-label">Process Heading</label>
                                <input
                                    type="text"
                                    name="process_heading"
                                    value={values.process_heading || ""}
                                    onChange={handleInputChange}
                                    className="ti-form-input"
                                    placeholder="Enter Process Heading"
                                />
                            </div>

                            {/* Outlets Banner */}
                            {/* <div className="grid grid-cols-2 gap-4"> */}

                                <div>
                                    <label className="ti-form-label">Outlet Title</label>
                                    <input
                                        type="text"
                                        name="outlets_title"
                                        value={values.outlets_title || ""}
                                        onChange={handleInputChange}
                                        className="ti-form-input"
                                        placeholder="Enter Outlet Title"
                                    />
                                </div>



                            {/* </div> */}

                            
                                <div>
                                    <label className="ti-form-label">Outlets Description</label>

                                    <SunEditor
                                        setContents={values.outlets_des || ""}
                                        onChange={(value) =>
                                            setValues((prev) => ({ ...prev, outlets_des: value }))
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

                                
                                <div>
                                    <label className="ti-form-label">Cover Title</label>
                                    <input
                                        type="text"
                                        name="cover_text"
                                        value={values.cover_text || ""}
                                        onChange={handleInputChange}
                                        className="ti-form-input"
                                        placeholder="Enter Cover Title"
                                    />
                                </div>

                                <div>
                                    <label className="ti-form-label">Cover Image</label>
                                    <div className="space-y-2">
                                        <button
                                            type="button"
                                            className="ti-btn ti-btn-outline-primary w-full"
                                            onClick={() => setManagerOpener(1)}
                                        >
                                            {coverImage.length > 0 ? "Change Image" : "Select Image"}
                                        </button>

                                        {coverImage.length > 0 && (
                                            <div className="relative">
                                                <img
                                                    src={`${import.meta.env.VITE_CMS_URL}api/transform/${coverImage[0]}`}
                                                    className="w-full h-32 object-cover"
                                                />


                                                <button
                                                    type="button"
                                                    onClick={() => setCoverImage([])}
                                                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                        </div>
                    </div>


                    {/* Meta Details */}
                    <div className="box">
                        <div className="box-header">
                            <h5 className="box-title">Meta Details</h5>
                        </div>
                        <div className="box-body space-y-5">
                            <label className="ti-form-label">Meta Title</label>
                            <input
                                type="text"
                                name="meta_title"
                                value={values.meta_title || ""}
                                onChange={handleInputChange}
                                className="ti-form-input"
                                placeholder="Enter Meta Title"
                            />

                            <label className="ti-form-label">Meta Description</label>
                            <textarea
                                name="meta_des"
                                value={values.meta_des || ""}
                                onChange={handleInputChange}
                                className="ti-form-input"
                                placeholder="Enter Meta Description"
                                rows="3"
                            />
                        </div>
                    </div>

                    {/* Status */}
                    <div className="box">
                        <div className="box-header">
                            <h5 className="box-title">Status</h5>
                        </div>
                        <div className="box-body">
                            <Select
                                value={{
                                    value: values.status,
                                    label: values.status === 1 ? "Enable" : "Disable"
                                }}
                                options={[
                                    { value: 1, label: "Enable" },
                                    { value: 0, label: "Disable" }
                                ]}
                                onChange={(selected) =>
                                    setValues((prev) => ({ ...prev, status: selected.value }))
                                }
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Submit */}
            <div className="grid grid-cols-12 mt-6">
                <div className="col-span-12">
                    <div className="box">
                        <div className="box-footer bg-transparent">
                            <div className="flex items-center justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={handleSubmit}
                                    className="ti-btn ti-btn-primary"
                                >
                                    Submit
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Outlets;
