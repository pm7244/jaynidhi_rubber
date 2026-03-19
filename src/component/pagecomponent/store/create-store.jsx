import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";
import Select from "react-select";

const CreateStore = () => {
  const navigate = useNavigate();

  const [storeFormData, setStoreFormData] = useState({
    name: "",
    st_id: "",
    c_id: "",
    latitude: "",
    longitude: "",
    type: "",
    address: "",
    pincode: "",
    listing_img: "",
    status: 1,
    slug: "",
    contact_no:"",
    	map:"",
  });

  const [listingImages, setListingImages] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCities, setSelectedCities] = useState([]);
  const [managerOpener, setManagerOpener] = useState(0);
  const [saving, setSaving] = useState(false);

  // Generate slug from title
  const generateSlug = (title) =>
    title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");

  // Load all states and cities
  const loadStateCity = async () => {
    try {
      const sRes = await fetch(
        `${import.meta.env.VITE_CMS_URL}api/getallstate_master`
      );
      const stateData = await sRes.json();
      setStates(stateData.data || []);

      const cRes = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallcity`);
      const cityData = await cRes.json();
      setCities(cityData.data || []);
    } catch (err) {
      console.error("Error loading state/city:", err);
      toast.error("Error loading states or cities");
    }
  };

  useEffect(() => {
    loadStateCity();
  }, []);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "st_id") {
      const newState = value;

      const validCities = cities
        .filter((c) => String(c.st_id) === String(newState))
        .map((c) => c.c_id);

      const updatedSelected = selectedCities.filter((ct) =>
        validCities.includes(ct.value)
      );

      setSelectedCities(updatedSelected);

      setStoreFormData((prev) => ({
        ...prev,
        st_id: newState,
        c_id: updatedSelected.map((c) => c.value).join(","),
      }));
      return;
    }

    setStoreFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "name" && { slug: generateSlug(value) }),
    }));
  };

  const handleCityChange = (cities) => {
    setSelectedCities(cities);
    setStoreFormData((prev) => ({
      ...prev,
      c_id: cities.map((c) => c.value).join(","),
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    if (!storeFormData.name.trim()) {
      toast.error("Please enter a store name");
      setSaving(false);
      return;
    }
    if (!storeFormData.address.trim()) {
      toast.error("Please enter address");
      setSaving(false);
      return;
    }
    if (!storeFormData.pincode.trim()) {
      toast.error("Please enter pincode");
      setSaving(false);
      return;
    }
    if (!storeFormData.slug.trim()) {
      toast.error("Please enter a URL slug");
      setSaving(false);
      return;
    }

    try {
      const submitData = {
        ...storeFormData,
        listing_img: JSON.stringify(
          listingImages.map((img) =>
            img.replace(/^\/images\/about\//, "img/content/")
          )
        ),
        c_id: selectedCities.map((c) => c.value).join(","),
        status: Number(storeFormData.status),
      };

      const response = await fetch(
        `${import.meta.env.VITE_CMS_URL}api/createstores`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submitData),
        }
      );
      const result = await response.json();

      if (result.status) {
        toast.success("Store created successfully!");
        navigate("/cms/pages/store");
      } else {
        toast.error(result.message || "Failed to create store");
      }
    } catch (error) {
      console.error("Error creating store:", error);
      toast.error("Error creating store: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  if (managerOpener === 1) {
    return (
      <Filemanagermain
        file={listingImages}
        fileSetter={setListingImages}
        openSetter={setManagerOpener}
        maxFiles={1}
        ratio={1920 / 560}
        type="image"
      />
    );
  }

  return (
    <div>
      <div className="flex items-center mb-4">
        <button
          onClick={() => navigate("/cms/pages/store")}
          className="flex items-center gap-2 mt-5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Stores
        </button>
      </div>

      <PageHeader currentpage="Create Store" activepage="Pages" mainpage="Store" />

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 xxl:col-span-12">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Basic Information</h5>
              </div>
              <div className="box-body space-y-5">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="ti-form-label">Store Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={storeFormData.name}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter store name"
                      required
                    />
                  </div>

                  <div>
                    <label className="ti-form-label">Store Type</label>
                    <input
                      type="text"
                      name="type"
                      value={storeFormData.type}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter store type"
                    />
                  </div>

                  <div>
                    <label className="ti-form-label">Latitude</label>
                    <input
                      type="text"
                      name="latitude"
                      value={storeFormData.latitude}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter latitude"
                    />
                  </div>

                  <div>
                    <label className="ti-form-label">Longitude</label>
                    <input
                      type="text"
                      name="longitude"
                      value={storeFormData.longitude}
                      onChange={handleInputChange}
                      className="ti-form-input"
                      placeholder="Enter longitude"
                    />
                  </div>
                </div>

                <div>
                  <label className="ti-form-label">State *</label>
                  <select
                    name="st_id"
                    value={storeFormData.st_id}
                    onChange={handleInputChange}
                    className="ti-form-select"
                  >
                    <option value="">Select State</option>
                    {states.map((s) => (
                      <option value={s.st_id} key={s.st_id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label>Select Cities (Multiple)</label>
                  <Select
                    isMulti
                    options={cities
                      .filter(
                        (ct) => String(ct.st_id) === String(storeFormData.st_id)
                      )
                      .map((ct) => ({ value: ct.c_id, label: ct.name }))}
                    value={selectedCities}
                    onChange={handleCityChange}
                  />
                </div>

                <div>
                  <label className="ti-form-label">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    className="ti-form-input"
                    name="address"
                    rows="3"
                    value={storeFormData.address}
                    onChange={handleInputChange}
                  ></textarea>
                </div>

                <div>
                  <label className="ti-form-label">Pincode *</label>
                  <input
                    type="text"
                    name="pincode"
                    value={storeFormData.pincode}
                    onChange={handleInputChange}
                    className="ti-form-input"
                  />
                </div>

                  <div>
                  <label className="ti-form-label">Contact Number *</label>
                  <input
                    type="text"
                    name="contact_no"
                    value={storeFormData.contact_no}
                    onChange={handleInputChange}
                    className="ti-form-input"
                  />
                </div>


                  <div>
                  <label className="ti-form-label">map *</label>
                  <input
                    type="text"
                    name="map"
                    value={storeFormData.map}
                    onChange={handleInputChange}
                    className="ti-form-input"
                  />
                </div>

                <div>
                  <label className="ti-form-label">URL Slug *</label>
                  <input
                    type="text"
                    name="slug"
                    value={storeFormData.slug}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Auto-generated from title"
                  />
                </div>

                <div>
                  <label className="ti-form-label">Status</label>
                  <select
                    name="status"
                    value={storeFormData.status}
                    onChange={handleInputChange}
                    className="ti-form-select"
                  >
                    <option value={1}>Active</option>
                    <option value={0}>Inactive</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Media Upload */}
        <div className="grid grid-cols-12 gap-x-6 mt-6">
          <div className="col-span-12">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Listing Image</h5>
              </div>
              <div className="box-body">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setManagerOpener(1)}
                    className="ti-btn ti-btn-primary w-full"
                  >
                    {listingImages.length > 0
                      ? "Change Listing Image"
                      : "Select Listing Image"}
                  </button>

                  {listingImages.length > 0 && (
                    <div className="relative">
                      <img
                        src={`${import.meta.env.VITE_CMS_URL}api/transform/${listingImages[0]}`}
                        className="w-full h-48 object-cover border rounded"
                        alt="Listing"
                      />
                      <button
                        type="button"
                        onClick={() => setListingImages([])}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="text-end mt-6">
          <button type="submit" className="ti-btn ti-btn-primary" disabled={saving}>
            {saving ? (
              <>
                <i className="ri-loader-2-line animate-spin"></i> Creating...
              </>
            ) : (
              <>
                <i className="ri-add-line"></i> Create Store
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateStore;
