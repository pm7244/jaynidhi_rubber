import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import StandardPageLayout from '../../common/StandardPageLayout';
import FormSection from '../../common/FormSection';
import InputField from '../../common/InputField';
import StatusSelector from '../../common/StatusSelector';

const Social = () => {
  const [values, setValues] = useState({
    instagram: '',
    linkdin: '',
    facebook: '',
   
    status: 1
  });
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch social data on component mount
  const fetchData = () => {
    fetch(`${import.meta.env.VITE_CMS_URL}api/getallsocial_links`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("Social data received:", data);
        if (data.status && data.data && data.data.length > 0) {
          const socialData = data.data[0];
          setValues({
            id: socialData.id, // store real ID
            instagram: socialData.instagram || "",
            linkdin: socialData.linkdin || "",
            facebook: socialData.facebook || "",
            status: socialData.status || 1
          });
        } else {
          console.log("No social data found, using defaults");
        }
      })
      .catch((err) => {
        console.error("Error fetching social data:", err);
        toast.error(`Failed to fetch social data: ${err.message}`);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = () => {
    setIsSubmitting(true);

    const url = values.id
      ? `${import.meta.env.VITE_CMS_URL}api/updatebyidsocial_links/${values.id}`
      : `${import.meta.env.VITE_CMS_URL}api/createsocial_links`;

    const method = values.id ? "PUT" : "POST";

    fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    })
      .then(res => res.json())
      .then(result => {
        if (result.status) {
          toast.success("Social data saved successfully");
          fetchData();
        } else {
          toast.error(result.message || "Failed to save social data");
        }
      })
      .catch(err => {
        console.error("Save error:", err);
        toast.error("Failed to save social data");
      })
      .finally(() => setIsSubmitting(false));
  };

  if (loading) {
    return (
      <StandardPageLayout pageTitle="Social">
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
      pageTitle="Social"
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
    >
      {/* Left Column */}
      <div className="col-span-12 xxl:col-span-12">
        {/* Contact Information */}
        <FormSection title="Contact Information">
          {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4"> */}
            <InputField
              label="Instagram"
              name="instagram"
              value={values.instagram}
              onChange={handleInputChange}
              placeholder="Enter Instagram Link"
            />
            <InputField
              label="Linkedin"
              name="linkdin"
              value={values.linkdin}
              onChange={handleInputChange}
              placeholder="Enter Linkedin Link"
            />

            <InputField
              label="Facebook"
              name="facebook"
              value={values.facebook}
              onChange={handleInputChange}
              placeholder="Enter Facebook Link"
            />

          


            {/* <InputField
            label="Social"
            type="textarea"
            name="social"
            value={values.social}
            onChange={handleInputChange}
            placeholder="Enter Social"
            rows={3}
          /> */}

          {/* </div> */}

          {/* <InputField
            label="Social"
            type="textarea"
            name="social"
            value={values.social}
            onChange={handleInputChange}
            placeholder="Enter Social"
            rows={3}
          /> */}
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

export default Social;