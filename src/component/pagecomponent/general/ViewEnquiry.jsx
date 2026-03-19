import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";

const ViewEnquiry = () => {
  const { id } = useParams();
  const navigate = useNavigate();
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
        const data = Array.isArray(result.data)
          ? result.data[0]
          : result.data;

        setEnquiry(data || null);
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

  // Loading UI
  if (loading) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500">Loading enquiry details...</p>
      </div>
    );
  }

  // No data found
  if (!enquiry) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-500">Enquiry details not found.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        currentpage="Enquiry Details"
        activepage="Enquiries"
        mainpage="View Details"
      />

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md mb-6 transition-all w-fit"
      >
        <i className="ti ti-arrow-left text-lg"></i>
        Back
      </button>

      {/* Enquiry Box */}
      <div className="box p-6">
        <h3 className="text-lg font-semibold mb-4 border-b pb-2">
          Enquiry Information
        </h3>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">

          <div>
            <strong className="block text-gray-600">Name:</strong>
            <p>{enquiry.name || "-"}</p>
          </div>

          <div>
            <strong className="block text-gray-600">Email:</strong>
            <p>{enquiry.email || "-"}</p>
          </div>

          <div>
            <strong className="block text-gray-600">Phone:</strong>
            <p>{enquiry.phone_no || "-"}</p>
          </div>

          <div>
            <strong className="block text-gray-600">Subject:</strong>
            <p>{enquiry.enquiry || "-"}</p>
          </div>

          {/* <div>
            <strong className="block text-gray-600">Page:</strong>
            <p>{enquiry.page || "-"}</p>
          </div> */}

          <div>
            <strong className="block text-gray-600">Date:</strong>
            <p>
              {enquiry.created_at
                ? new Date(enquiry.created_at).toLocaleString()
                : "-"}
            </p>
          </div>

        </div>

        {/* Full-width Message */}
        <div className="mt-6">
          <strong className="block text-gray-600 mb-1">Message:</strong>
          <p className="bg-gray-100 p-3 rounded-md">
            {enquiry.message || "-"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ViewEnquiry;
