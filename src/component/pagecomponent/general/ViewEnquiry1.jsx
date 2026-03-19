import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";

const ViewEnquiry = () => {
  const { id } = useParams();
  const [enquiry, setEnquiry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEnquiry();
  }, [id]);

  const fetchEnquiry = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_CMS_URL}api/getbyidenquiries/${id}`
      );
      const result = await response.json();

      if (response.ok && result.status) {
        if (Array.isArray(result.data)) {
          setEnquiry(result.data[0] || null);
        } else {
          setEnquiry(result.data || null);
        }
      } else {
        toast.error(result.message || "Failed to load enquiry details");
        setEnquiry(null);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error fetching enquiry details");
      setEnquiry(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500">Loading enquiry details...</p>
      </div>
    );
  }

  if (!enquiry) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-500">Enquiry details not found.</p>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        currentpage="View Enquiry"
        activepage="General"
        mainpage="Enquiries"
      />

      <div className="box p-6 space-y-6">
        <h3 className="text-xl font-semibold">Enquiry Details</h3>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-600 mb-1">Name</label>
            <input
              type="text"
              value={enquiry.name || ""}
              readOnly
              className="w-full p-2 border rounded"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input
              type="email"
              value={enquiry.email || ""}
              readOnly
              className="w-full p-2 border rounded"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Phone</label>
            <input
              type="text"
              value={enquiry.phone_no || ""}
              readOnly
              className="w-full p-2 border rounded"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Subject</label>
            <input
              type="text"
              value={enquiry.subject || ""}
              readOnly
              className="w-full p-2 border rounded"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-600 mb-1">Page</label>
            <input
              type="text"
              value={enquiry.page || ""}
              readOnly
              className="w-full p-2 border rounded"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-600 mb-1">Message</label>
            <textarea
              value={enquiry.message || ""}
              readOnly
              rows={5}
              className="w-full p-2 border rounded resize-none"
            ></textarea>
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-600 mb-1">Date</label>
            <input
              type="text"
              value={
                enquiry.created_at
                  ? new Date(enquiry.created_at).toLocaleString()
                  : ""
              }
              readOnly
              className="w-full p-2 border rounded"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default ViewEnquiry;
