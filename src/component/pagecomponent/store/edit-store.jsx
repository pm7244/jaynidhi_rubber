import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";
import Select from "react-select";

const EditStore = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [storeFormData, setStoreFormData] = useState({
    store_id: "",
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
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Generate slug from title
  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();
  };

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

  // Fetch store data
  useEffect(() => {
    const fetchStore = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_CMS_URL}api/getbyidstores/${id}`
        );
        const result = await response.json();

        if (result.status && result.data) {
          const store = result.data[0] || result.data;
          let listingImageData = [];

          if (store.listing_img) {
            try {
              listingImageData = Array.isArray(store.listing_img)
                ? store.listing_img
                : JSON.parse(store.listing_img);
              setListingImages(listingImageData);
            } catch (e) {
              console.error("Error parsing listing image:", e);
              setListingImages([]);
            }
          }

          setStoreFormData({
            store_id: store.store_id || "",
            name: store.name || "",
            st_id: store.st_id || "",
            c_id: store.c_id || "",
            latitude: store.latitude || "",
            longitude: store.longitude || "",
            type: store.type || "",
            address: store.address || "",
            pincode: store.pincode || "",
            listing_img: listingImageData,
            status: store.status ?? 1,
            slug: store.slug || "",
             contact_no: store.contact_no || "",
              	map: store.	map || "",

          });
        } else {
          toast.error("Store not found");
          navigate("/cms/pages/store");
        }
      } catch (error) {
        console.error("Error fetching store:", error);
        toast.error("Error loading store data: " + error.message);
        navigate("/cms/pages/store");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchStore();
      loadStateCity();
    }
  }, [id, navigate]);

  // Initialize selected cities for multi-select based on storeFormData.st_id
  useEffect(() => {
    if (storeFormData.c_id && cities.length > 0) {
      const cityIds = storeFormData.c_id.split(",").map(String);
      const availableCities = cities
        .filter((ct) => String(ct.st_id) === String(storeFormData.st_id))
        .map((ct) => ({ value: ct.c_id, label: ct.name }));
      setSelectedCities(
        availableCities.filter((opt) => cityIds.includes(String(opt.value)))
      );
    }
  }, [storeFormData, cities]);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // When state changes, filter cities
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

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    if (!storeFormData.name.trim()) {
      toast.error("Please enter a store title");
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

        if (!storeFormData.contact_no.trim()) {
      toast.error("Please enter a URL Mobile NUmber");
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
        `${import.meta.env.VITE_CMS_URL}api/updatebyidstores/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submitData),
        }
      );

      const result = await response.json();
      if (result.status) {
        toast.success("Store updated successfully!");
        navigate("/cms/pages/store");
      } else {
        toast.error(result.message || "Failed to update store");
      }
    } catch (error) {
      console.error("Error updating store:", error);
      toast.error("Error updating store: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div>
        <PageHeader currentpage="Edit Product" activepage="Pages" mainpage="Web Product" />
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 mb-4"></div>
            <p>Loading store data...</p>
          </div>
        </div>
      </div>
    );
  }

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
          onClick={() => navigate('/cms/pages/store')}
          className="flex items-center gap-2 mt-5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Stores
        </button>
      </div>
      <PageHeader
        currentpage="Edit Store"
        activepage="Pages"
        mainpage="Store"
      />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <div className="box">
            <div className="box-header">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => navigate("/cms/pages/store")}
                  className="ti-btn ti-btn-sm mr-3 p-2 rounded-full"
                  style={{ backgroundColor: '#5A66F1', color: 'white' }}
                >
                  <i className="ri-arrow-left-line"></i>
                </button>
                <h5 className="box-title">Edit Store - {storeFormData.name || 'Loading...'}</h5>
              </div>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-12 gap-x-6">
          {/* Left Column - Basic Information */}
          <div className="col-span-12 xxl:col-span-12">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Basic Information</h5>
                <p className="text-sm text-gray-500 mt-2">
                  Fill in the essential store details. Fields marked with * are required.
                </p>
              </div>
              <div className="box-body space-y-5">
                {/* Title */}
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
                      required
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
                      placeholder="Enter store latitude"
                      required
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
                      placeholder="Enter store longitude"
                      required
                    />
                  </div>

                </div>

                <div>
                  {/* State Dropdown */}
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
          .filter((ct) => String(ct.st_id) === String(storeFormData.st_id))
          .map((ct) => ({ value: ct.c_id, label: ct.name }))}
        value={selectedCities}
        onChange={handleCityChange}
      />

                </div>

                <div>
                  <label className="ti-form-label">
                    Address<span className="text-red-500">*</span>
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
                  {/* Pincode */}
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
                  {/* Number */}
                  <label className="ti-form-label">Shop NUmber *</label>
                  <input
                    type="number"
                    name="contact_no"
                    value={storeFormData.contact_no}
                    onChange={handleInputChange}
                    className="ti-form-input"
                  />
                </div>

                
                <div>
                  {/* Map Link */}
                  <label className="ti-form-label">Map Link *</label>
                  <input
                    type="text"
                    name="map"
                    value={storeFormData.map}
                    onChange={handleInputChange}
                    className="ti-form-input"
                  />
                </div>



                {/* URL Slug */}
                <div>
                  <label className="ti-form-label">URL Slug *</label>
                  <input
                    type="text"
                    name="slug"
                    value={storeFormData.slug}
                    onChange={handleInputChange}
                    className="ti-form-input"
                    placeholder="Auto-generated from title"
                    required
                  />
                  <small className="text-gray-500">
                    URL friendly version of the title
                  </small>
                </div>


                {/* Status */}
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

          {/* Right Column - Dynamic Content & Media */}

        </div>

        {/* Media Upload Section */}
        <div className="grid grid-cols-12 gap-6 mt-6">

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
                    {listingImages.length > 0 ? "Change Listing Image" : "Select Listing Image"}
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
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full
      w-6 h-6 flex items-center justify-center hover:bg-red-600"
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


        {/* Submit Button */}
        <div className="text-end mt-6">
          <button
            type="submit"
            className="ti-btn ti-btn-primary"
            disabled={saving}
          >
            {saving ? (
              <>
                <i className="ri-loader-2-line animate-spin"></i>
                Updating...
              </>
            ) : (
              <>
                <i className="ri-save-line"></i>
                Update Store
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditStore;