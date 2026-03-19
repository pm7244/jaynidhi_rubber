import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import StandardPageLayout from '../../common/StandardPageLayout';
import FormSection from '../../common/FormSection';
import InputField from '../../common/InputField';
import StatusSelector from '../../common/StatusSelector';

const Address = () => {
  const [values, setValues] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    time:'',
    phone_no: '',
    latitude: '',
    longitude: '',
    status: 1
  });
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
   const [phoneList, setPhoneList] = useState([]);
  const [newPhone, setNewPhone] = useState("");

  // Fetch address data on component mount
  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getalladdress`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("Address data received:", data);
        if (data.status && data.data && data.data.length > 0) {
          const addressData = data.data[0];

          const parseArray = (val) => {
            try {
              if (!val) return [];
              const parsed = typeof val === "string" ? JSON.parse(val) : val;
              return Array.isArray(parsed) ? parsed : [parsed];
            } catch {
              return [];
            }
          };

          setPhoneList(parseArray(addressData.phone_no));

          setValues({
            id: addressData.address_id, // store real ID
            name: addressData.name || "",
            email: addressData.email || "",
            address: addressData.address || "",
            city: addressData.city || "",
            time:addressData.time || "",
            phone_no: addressData.phone_no || "",
            latitude: addressData.latitude || "",
            longitude: addressData.longitude || "",
            status: addressData.status || 1
          });
        } else {
          console.log("No address data found, using defaults");
        }
      })
      .catch((err) => {
        console.error("Error fetching address data:", err);
        toast.error(`Failed to fetch address data: ${err.message}`);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

   const addPhone = () => {
    if (!newPhone.trim()) return;

    // Basic email validation
    // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // if (!emailRegex.test(newPhone)) {
    //   toast.error("Please enter a valid email");
    //   return;
    // }

    setPhoneList((prev) => [...prev, newPhone.trim()]);
    setNewPhone("");
  };

  const removePhone = (index) => {
    setPhoneList((prev) => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      phone_no: JSON.stringify(phoneList),
    }));
  }, [phoneList]);


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = () => {
    const payload = {
      ...values,
      phone_no: JSON.stringify(phoneList),
    };
    setIsSubmitting(true);

    const url = values.id
      ? `${import.meta.env.VITE_CMS_URL}api/updatebyidaddress/${values.id}`
      : `${import.meta.env.VITE_CMS_URL}api/createaddress`;

    const method = values.id ? "PUT" : "POST";

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then(res => res.json())
      .then(result => {
        if (result.status) {
          toast.success("Address data saved successfully");
          fetchData();
        } else {
          toast.error(result.message || "Failed to save address data");
        }
      })
      .catch(err => {
        console.error("Save error:", err);
        toast.error("Failed to save address data");
      })
      .finally(() => setIsSubmitting(false));
  };

  if (loading) {
    return (
      <StandardPageLayout pageTitle="Address">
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
      pageTitle="Address"
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
    >
      {/* Left Column */}
      <div className="col-span-12 xxl:col-span-12">
        {/* Contact Information */}
        <FormSection title="Contact Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Name"
              name="name"
              value={values.name}
              onChange={handleInputChange}
              placeholder="Enter Name"
            />
            <InputField
              label="Email"
              type="email"
              name="email"
              value={values.email}
              onChange={handleInputChange}
              placeholder="Enter Email"
            />
            <InputField
              label="Time"
              name="time"
              value={values.time}
              onChange={handleInputChange}
              placeholder="Enter Time"
            />
            <InputField
              label="City"
              name="city"
              value={values.city}
              onChange={handleInputChange}
              placeholder="Enter City"
            />

            <InputField
              label="Longitude"
              name="longitude"
              value={values.longitude}
              onChange={handleInputChange}
              placeholder="Enter Longitude"
            />

            <InputField
              label="Latitude"
              name="latitude"
              value={values.latitude}
              onChange={handleInputChange}
              placeholder="Enter Latitude"
            />


            {/* <InputField
            label="Address"
            type="textarea"
            name="address"
            value={values.address}
            onChange={handleInputChange}
            placeholder="Enter Address"
            rows={3}
          /> */}

          </div>
    <div className="md:col-span-2">
              <label className="ti-form-label">Phone Number (Multiple)</label>

              {/* Input + Add Button */}
              <div className="flex gap-2">
                <input
                  type="tel"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="ti-form-input"
                  placeholder="Enter Phone Number"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addPhone();
                    }
                  }}
                />

                <button
                  type="button"
                  onClick={addPhone}
                  className="ti-btn ti-btn-primary"
                >
                  Add
                </button>
              </div>

              {/* Display Added Emails */}
              <ul className="mt-3 space-y-2">
                {phoneList.map((phone_no, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center bg-gray-100 p-2 rounded"
                  >
                    <span>{phone_no}</span>
                    <button
                      type="button"
                      className="ti-btn ti-btn-danger ti-btn-sm"
                      onClick={() => removePhone(index)}
                    >
                      X
                    </button>
                  </li>
                ))}
              </ul>
            </div>

          <InputField
            label="Address"
            type="textarea"
            name="address"
            value={values.address}
            onChange={handleInputChange}
            placeholder="Enter Address"
            rows={3}
          />
        </FormSection>

        {/* Location Coordinates */}

      </div>

      {/* Right Column */}
      <div className="col-span-12 xxl:col-span-12">
        <StatusSelector
          value={values.status}
          onChange={(value) => setValues(prev => ({ ...prev, status: value }))}
        />
      </div>
    </StandardPageLayout>
  );
};

export default Address;