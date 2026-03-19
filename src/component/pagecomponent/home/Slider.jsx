import React, { useEffect, useState } from "react";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import SliderTable from "./SliderTable";
import axios from "axios";
import { Link } from "react-router-dom";

const AddSlider = () => {
  const [sliderList, setSliderList] = useState([]);

  useEffect(() => {
    fetchSliders();
  }, []);

  const fetchSliders = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_CMS_URL}api/getallslider`
      );
      setSliderList(res.data);
    } catch (err) {
      console.error("Error fetching slider data:", err);
    }
  };

  return (
    <>
      <PageHeader
        currentpage="Sliders"
        activepage="Pages"
        mainpage="Slider List"
      />

      {/* Add Slider Button */}
      <div className="mb-4 flex justify-end">
        <Link
          to="/cms/pages/SliderCreate"
          className="ti-btn ti-btn-primary rounded-md"
        >
          <i className="ri-add-line mr-1"></i>
          Add Slider
        </Link>
      </div>

      <div className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12">
          <SliderTable sliderList={sliderList} />
        </div>
      </div>
    </>
  );
};

export default AddSlider;
