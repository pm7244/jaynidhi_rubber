import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const SliderTable = () => {
  const [sliderList, setSliderList] = useState([]);
  const navigate = useNavigate();

  // Fetch sliders on mount
  useEffect(() => {
    fetchSliders();
  }, []);

  const fetchSliders = async () => {
    try {

      const res = await axios.get(`${import.meta.env.VITE_CMS_URL}api/getallslider`);
      if (res.data.status) {
        setSliderList(res.data.data);
      }
    } catch (err) {
      console.error("Error fetching slider data:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this slider?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_CMS_URL}api/deletebyidslider/${id}`);
      fetchSliders(); // refresh after delete
    } catch (err) {
      console.error("Error deleting slider:", err);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Slider List</h2>

      <table className="ti-custom-table ti-custom-table-head ti-custom-table-hover">

        <thead>
          <tr className="border-b">
            <th>ID</th>
            <th>Title</th>
            {/* <th>Description</th> */}
            <th>Image</th>
            {/* <th>Discover Text</th>
            <th>Left Btn</th>
            <th>Right Btn</th> */}
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {sliderList.length > 0 ? (
            sliderList.map((item) => (
              <tr key={item.slider_id}>
                <td>{item.slider_id}</td>
                <td>{item.slider_title}</td>
                {/* <td>{item.slider_description}</td> */}
                <td>
                  <img
                    src={
                      Array.isArray(item.slider_image)
                        ? `${import.meta.env.VITE_CMS_URL}${item.slider_image[0]}`
                        : `${import.meta.env.VITE_CMS_URL}${item.slider_image.replace(/[\[\]"]/g, "")}`
                    }
                    alt={item.slider_title}
                    className="w-20 h-12 object-cover"
                  />

                </td>
                {/* <td>{item.discover_text}</td>
                <td>{item.left_btn}</td>
                <td>{item.right_btn}</td> */}
                 <td className="">
        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${item.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
          {item.status === 1 ? 'Active' : 'Inactive'}
        </span>
      </td>
                {/* <td>
                  <button
                    onClick={() => navigate(`/cms/pages/slider/edit/${item.slider_id}`)}
                    className="ti-btn ti-btn-primary"
                  >
                    <i className="ri-edit-line"></i> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.slider_id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td> */}

                 <td className="grid grid-cols-1 border-l">
                  <div className="flex justify-center">
                    {/* Edit Button */}
                    <div className="hs-tooltip ti-main-tooltip">
                      <button
                                           onClick={() => navigate(`/cms/pages/slider/edit/${item.slider_id}`)}

                        className="hs-tooltip-toggle w-8 h-8 ti-btn rounded-full p-0 transition-none focus:outline-none ti-btn-soft-secondary"
                      >
                        <i className="ti ti-pencil"></i>
                        <span
                          className="hs-tooltip-content ti-main-tooltip-content py-1 px-2 bg-gray-900 text-xs font-medium text-white shadow-sm dark:bg-slate-700 hidden"
                          role="tooltip"
                        >
                          Edit
                        </span>
                      </button>
                    </div>

                    {/* Delete Button */}
                    <div className="hs-tooltip ti-main-tooltip">
                      <button
                        type="button"
                    onClick={() => handleDelete(item.slider_id)}
                        className="todo-remove hs-tooltip-toggle w-8 h-8 ti-btn rounded-full p-0 transition-none focus:outline-none ti-btn-soft-danger"
                      >
                        <i className="ti ti-trash"></i>
                        <span
                          className="hs-tooltip-content ti-main-tooltip-content py-1 px-2 bg-gray-900 text-xs font-medium text-white shadow-sm dark:bg-slate-700 hidden"
                          role="tooltip"
                        >
                          Delete
                        </span>
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9" className="text-center py-3">
                No sliders found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SliderTable;
