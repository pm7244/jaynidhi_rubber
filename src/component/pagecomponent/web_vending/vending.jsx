import React, { useEffect, useState } from "react";
import Select from "react-select";
import SunEditor from "suneditor-react";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";

const Vending = () => {
    const [values, setValues] = useState({
        vending_title: "",
        vending_des: "",

        image_heading: "",

        machines_image_title: "",
        machines_image: "",

        banner_image: "",
        banner_title: "",

        meta_title: "",
        meta_des: "",
        status: 1
    });

    const [bannerImage, setBannerImage] = useState("");
    const [managerOpener, setManagerOpener] = useState(0);

    const [machineTitles, setMachineTitles] = useState([]);
    const [machineImages, setMachineImages] = useState([]);
    const [newMachineTitle, setNewMachineTitle] = useState("");
    const [newMachineImage, setNewMachineImage] = useState([]);

    const fetchData = () => {
        fetch(`${import.meta.env.VITE_CMS_URL}api/getallwebvending`)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => {
                if (data.status && data.data && data.data.length > 0) {
                    const vendingData = data.data[0];

                    // Parse image arrays safely
                    const parseArray = (val) => {
                        try {
                            if (!val) return [];
                            const parsed = typeof val === "string" ? JSON.parse(val) : val;
                            return Array.isArray(parsed) ? parsed : [parsed];
                        } catch {
                            return [];
                        }
                    };

                    setBannerImage(parseArray(vendingData.banner_image));

                    const headings = parseArray(vendingData.machines_image_title);
                    const icons = parseArray(vendingData.machines_image);

                    setMachineTitles(headings);
                    setMachineImages(icons);

                    setValues({
                        // media
                        machines_image: vendingData.machines_image || "",
                        banner_image: vendingData.banner_image || "",

                        // headings / text
                        vending_title: vendingData.vending_title || "",
                        vending_des: vendingData.vending_des || "",
                        image_heading: vendingData.image_heading || "",
                        machines_image_title: vendingData.machines_image_title || "",
                        banner_title: vendingData.banner_title || "",

                        // meta
                        meta_title: vendingData.meta_title || "",
                        meta_des: vendingData.meta_des || "",

                        // status
                        status: vendingData.status || 1
                    });

                } else {
                    setValues({
                        vending_title: "",
                        vending_des: "",
                        image_heading: "",
                        machines_image_title: "",
                        machines_image: "",
                        banner_image: "",
                        banner_title: "",
                        meta_title: "",
                        meta_des: "",
                        status: 1
                    });
                }
            })
            .catch((err) => {
                console.error("Fetch error:", err);
                toast.error("Failed to fetch vending data");
            });
    };

    useEffect(() => {
        fetchData();
    }, []);


    // Handle input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setValues((prev) => ({ ...prev, [name]: value }));
    };

    useEffect(() => {
        setValues((prev) => ({ ...prev, banner_image: JSON.stringify(bannerImage) }));
    }, [bannerImage]);

    const addMachine = () => {
        if (!newMachineTitle.trim() || newMachineImage.length === 0) {
            toast.error("Please add both title and image");
            return;
        }

        setMachineTitles((prev) => [...prev, newMachineTitle.trim()]);
        setMachineImages((prev) => [...prev, newMachineImage[0]]);
        // reset input
        setNewMachineTitle("");
        setNewMachineImage([]);
    };

    // Submit handler
    const handleSubmit = () => {

        const payload = {
            ...values,
            bannerImage: JSON.stringify(bannerImage),
            machines_image_title: JSON.stringify(machineTitles),
            machines_image: machineImages,
        };

        fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidwebvending/1`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        })
            .then((res) => res.json())
            .then((result) => {
                if (result.status) {
                    toast.success("Vending page updated successfully");
                    fetchData();
                } else {
                    toast.error(result.message || "Failed to update Vending page");
                }
            })
            .catch((err) => {
                console.error("Update error:", err);
                toast.error("Failed to update Vending page");
            });
    };

    const handleFileManagerClose = () => {
        setManagerOpener(false);
    };

    return managerOpener === 1 ? (
        <Filemanagermain
            file={bannerImage}
            fileSetter={setBannerImage}
            openSetter={setManagerOpener}
            maxFiles={1}
            ratio={16 / 9}
            type="image"
        />
    ) :
        managerOpener === 2 ? (
            <Filemanagermain
                file={newMachineImage}
                fileSetter={setNewMachineImage}
                openSetter={setManagerOpener}
                maxFiles={4}
                ratio={580 / 300}
                type="image"
            />
        ) : (

            <div>
                <PageHeader currentpage="Web Vending" activepage="Pages" mainpage="Web Vending" />
                <div className="grid grid-cols-12 gap-x-6">
                    {/* Left Column */}
                    <div className="col-span-12 xxl:col-span-12">

                        {/* Hero Section */}
                        <div className="box">
                            <div className="box-header">
                                <h5 className="box-title">Hero Section</h5>
                            </div>

<div className="box-body grid grid-cols-12 gap-5">

                                {/* Banner Title - full width */}
                                <div className="md:col-span-12">
                                    <label className="ti-form-label">Banner Title</label>
                                    <input
                                        type="text"
                                        name="banner_title"
                                        value={values.banner_title || ""}
                                        onChange={handleInputChange}
                                        className="ti-form-input"
                                        placeholder="Enter Banner Title"
                                    />
                                </div>                         

                                <div className="md:col-span-12">
                                    <label className="ti-form-label">Banner Image</label>
                                    <div className="space-y-2">
                                        <button
                                            type="button"
                                            className="ti-btn ti-btn-outline-primary w-full"
                                            onClick={() => setManagerOpener(1)}
                                        >
                                            {bannerImage.length > 0 ? "Change Image" : "Select Image"}
                                        </button>

                                        {bannerImage.length > 0 && (
                                            <div className="relative mt-2">
                                                <img
                                                    src={`${import.meta.env.VITE_CMS_URL}api/transform/${bannerImage[0]}`}
                                                    className="w-full h-32 rounded-sm object-cover border"
                                                    alt="banner"
                                                    onError={(e) => {
                                                        e.target.src = "/placeholder-image.png";
                                                    }}
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() => setBannerImage([])}
                                                    className="absolute -top-2 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                  <div className="md:col-span-12">
                                    <label className="ti-form-label">Vending Title</label>
                                    <input
                                        type="text"
                                        name="vending_title"
                                        value={values.vending_title || ""}
                                        onChange={handleInputChange}
                                        className="ti-form-input"
                                        placeholder="Enter Vending Title"
                                    />
                                </div>

                                <div className="md:col-span-12">
                                    <label className="ti-form-label">Vending Description</label>

                                    <SunEditor
                                        setContents={values.vending_des || ""}
                                        onChange={(value) =>
                                            setValues((prev) => ({ ...prev, vending_des: value }))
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


                            </div>
                        </div>

                        {/* Images Section */}
                        <div className="box">
                            <div className="box-header">
                                <h5 className="box-title">Images Section</h5>
                            </div>


                            <div className="box-body grid grid-cols-12 gap-5">

                                {/* Image Heading - Full Width */}
                                <div className="col-span-12">
                                    <label className="ti-form-label">Image Heading</label>
                                    <input
                                        type="text"
                                        name="image_heading"
                                        value={values.image_heading || ""}
                                        onChange={handleInputChange}
                                        className="ti-form-input"
                                        placeholder="Enter Image Section Heading"
                                    />
                                </div>

                                {/* Slider Input & Preview */}
                                <div className="col-span-12 md:col-span-6 flex flex-col gap-4">

                                    <label className="ti-form-label">Add Machines (Title + Image)</label>

                                    {/* Inputs */}
                                    <div className="flex flex-col sm:flex-row gap-3 items-end">
                                        {/* Title Input */}
                                        <input
                                            type="text"
                                            value={newMachineTitle}
                                            onChange={(e) => setNewMachineTitle(e.target.value)}
                                            className="ti-form-input flex-1"
                                            placeholder="Enter Machine Title"
                                        />

                                        {/* Image Selector */}
                                        <button
                                            type="button"
                                            className="ti-btn ti-btn-outline-primary"
                                            onClick={() => setManagerOpener(2)}
                                        >
                                            {newMachineImage.length > 0 ? "Change Image" : "Select Image"}
                                        </button>

                                        {/* Add Button */}
                                        <button
                                            type="button"
                                            onClick={addMachine}
                                            className="ti-btn ti-btn-primary"
                                        >
                                            Add
                                        </button>
                                    </div>

                                    {/* Selected Image Preview */}
                                    {newMachineImage.length > 0 && (
                                        <div className="mt-2">
                                            <img
                                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${newMachineImage[0]}`}
                                                className="w-40 h-40 aspect-square rounded-lg object-cover border shadow-md"
                                                alt="Selected Machine"
                                            />
                                        </div>
                                    )}
                                </div>

                                {/* List of Added Sliders */}
                                <div className="col-span-12 md:col-span-6">
                                    <ul className="space-y-3 max-h-[500px] overflow-y-auto">
                                        {machineTitles.map((heading, index) => (
                                            <li
                                                key={index}
                                                className="flex justify-between items-center bg-white shadow-md p-3 rounded-lg hover:shadow-lg transition-shadow duration-300"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${machineImages[index]}`}
                                                        className="w-16 h-16 aspect-square rounded-lg object-cover border"
                                                        alt="Image"
                                                    />
                                                    <span className="font-medium text-gray-800">{heading}</span>
                                                </div>
                                                <button
                                                    className="ti-btn ti-btn-danger ti-btn-sm"
                                                    onClick={() => {
                                                        setMachineTitles(machineTitles.filter((_, i) => i !== index));
                                                        setMachineImages(machineImages.filter((_, i) => i !== index));
                                                    }}
                                                >
                                                    ×
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>


                        {/* SEO / Meta Section */}
                        <div className="box">
                            <div className="box-header">
                                <h5 className="box-title">Meta Section</h5>
                            </div>

                            <div className="box-body grid grid-cols-12 gap-5">
                                {/* Meta Title - Full Width */}
                                <div className="col-span-12">
                                    <label className="ti-form-label">Meta Title</label>
                                    <input
                                        type="text"
                                        name="meta_title"
                                        value={values.meta_title || ""}
                                        onChange={handleInputChange}
                                        className="ti-form-input"
                                        placeholder="Enter Meta Title"
                                    />
                                </div>

                                {/* Meta Description - Full Width */}
                                <div className="col-span-12">
                                    <label className="ti-form-label">Meta Description</label>
                                    <textarea
                                        name="meta_des"
                                        value={values.meta_des || ""}
                                        onChange={handleInputChange}
                                        className="ti-form-input"
                                        placeholder="Enter Meta Description"
                                        rows="4"
                                    />
                                </div>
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
                                        { value: 0, label: "Disable" },
                                    ]}
                                    onChange={(selected) =>
                                        setValues((prev) => ({ ...prev, status: selected.value }))
                                    }
                                />
                            </div>
                        </div>

                    </div>
                </div>
                {/* Submit Button */}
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

export default Vending;
