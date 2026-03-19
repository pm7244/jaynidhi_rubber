import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import PageHeader from "../../../layout/layoutsection/pageHeader/pageHeader";
import { toast } from "react-toastify";
import Filemanagermain from "../fileManager/filemanagermain";
import SunEditor from "suneditor-react";

const FormSection = ({ title, subtitle, children }) => (
  <div className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm">
    <div className="mb-4">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
    </div>
    <div className="grid grid-cols-12 gap-5">{children}</div>
  </div>
);


const EditProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [productFormData, setProductFormData] = useState({
    category_id: "",
    product_name: "",
    product_image: "",
    sort_order: "",
    short_des: "",
    slug: "",
    status: 1,
  });

  const [categoryOptions, setCategoryOptions] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const [productImage, setProductImage] = useState([]);

  const [faq, setFaq] = useState([]);
  const [newFaqHeading, setNewFaqHeading] = useState("");
  const [newFaqDes, setNewFaqDes] = useState("");

  const [managerOpener, setManagerOpener] = useState(false);
  const [loading, setLoading] = useState(true);


  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/getbyidproduct/${id}`);
        const result = await response.json();

        if (result.status && result.data && result.data.length > 0) {
          const product = result.data[0];
          if (product.category_id) {
            const ids = product.category_id.split(",");

            const mapped = categoryOptions.filter(option =>
              ids.includes(String(option.value))
            );

            setSelectedCategories(mapped);
          }

          const parseArray = (val) => {
            try {
              if (!val) return [];
              const parsed = typeof val === "string" ? JSON.parse(val) : val;
              return Array.isArray(parsed) ? parsed : [parsed];
            } catch {
              return [];
            }
          };




          // const faq_ques = parseArray(product.faq_ques);
          // const faq_ans = parseArray(product.faq_ans);

          // const mergedFaq = faq_ques.map((num, i) => ({
          //   number: num,
          //   heading: faq_ans[i] || "",
          // }));

          // setFaq(mergedFaq);

          setProductFormData({
            category_id: product.category_id || "",
            product_name: product.product_name || "",
            product_image: product.product_image || "",
            sort_order: product.sort_order || "",
            short_des: product.short_des || "",
            slug: product.slug || "",
            status: product.status ?? 1,
          });

          // Parse arrays from JSON strings
          try {
            if (product.product_image) {
              const productImageData = JSON.parse(product.product_image);
              setProductImage(Array.isArray(productImageData) ? productImageData : [product.product_image]);
            }


          } catch (parseError) {
            console.warn("Error parsing JSON fields, using as strings:", parseError);
            if (product.product_image) setProductImage([product.product_image]);
          }
        } else {
          toast.error("Product not found");
          navigate("/cms/pages/web_product");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        toast.error("Error loading product data");
        navigate("/cms/pages/web_product");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id, navigate]);

  // Generate slug from title
  const generateSlug = (product_name) => {
    return product_name
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'product_name' && { slug: generateSlug(value) })
    }));
  };



  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_CMS_URL}api/getallcategory`);
        const result = await res.json();

        if (result.status) {
          const options = result.data.map(cat => ({
            value: cat.category_id,
            label: cat.cat_name
          }));
          setCategoryOptions(options);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    if (productFormData.category_id && categoryOptions.length > 0) {
      const ids = productFormData.category_id.split(",");

      const mapped = categoryOptions.filter(option =>
        ids.includes(String(option.value))
      );

      setSelectedCategories(mapped);
    }
  }, [categoryOptions]);

  useEffect(() => {
    if (productImage.length > 0) {
      setProductFormData(prev => ({ ...prev, product_image: JSON.stringify(productImage) }));
    } else {
      setProductFormData(prev => ({ ...prev, product_image: "" }));
    }
  }, [productImage]);



  // const addFaq = () => {
  //   if (
  //     !newFaqHeading.trim() ||
  //     !newFaqDes.trim()
  //   ) {
  //     return;
  //   }

  //   setFaq(prev => [
  //     ...prev,
  //     {
  //       number: newFaqHeading.trim(),
  //       heading: newFaqDes.trim(),
  //     },
  //   ]);

  //   setNewFaqHeading("");
  //   setNewFaqDes("");
  // };



  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();


    // const faqHeading = faq.map(f => f.number);
    // const faqDes = faq.map(f => f.heading);


    try {
      // Prepare data for submission
      const submitData = {
        ...productFormData,
        category_id: selectedCategories.map(cat => cat.value).join(",")
        // faq_ques: JSON.stringify(faqHeading),
        // faq_ans: JSON.stringify(faqDes),

      };

      console.log("Submit data:", submitData);

      const response = await fetch(`${import.meta.env.VITE_CMS_URL}api/updatebyidproduct/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();

      if (result.status) {
        toast.success("Product updated successfully");
        navigate("/cms/pages/web_product");
      } else {
        toast.error(result.message || "Failed to update product");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while updating product");
    }
  };

  // Handle cancel
  const handleCancel = () => {
    navigate("/cms/pages/web_product");
  };

  const statusOptions = [
    { value: 1, label: "Active" },
    { value: 0, label: "Inactive" }
  ];

  if (loading) {
    return (
      <div>
        <PageHeader currentpage="Edit Product" activepage="Pages" mainpage="Web Product" />
        <div className="flex justify-center items-center h-64">
          <div className="text-lg">Loading...</div>
        </div>
      </div>
    );
  }

  return managerOpener === 2 ? (
    <Filemanagermain
      file={productImage}
      fileSetter={setProductImage}
      openSetter={setManagerOpener}
      maxFiles={1}
      ratio={600 / 650}
      type="image"
    />
  ) :
    (
      <div>
        <div className="flex items-center mb-4">
          <button
            onClick={() => navigate('/cms/pages/web_product')}
            className="flex items-center gap-2 mt-5 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] border rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Products
          </button>
        </div>
        <PageHeader currentpage="Edit Product" activepage="Pages" mainpage="Web Product" />

        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12">
            <div className="box">
              <div className="box-header">
                <h5 className="box-title">Edit Product</h5>
              </div>
              <div className="box-body">
                <form onSubmit={handleSubmit}
                  className="space-y-5"
                >
             

                  <FormSection title="Product Content" subtitle="Main description & headings">
                    <div className="col-span-12">
                      <label className="ti-form-label">Product Name</label>
                      <input
                        type="text"
                        name="product_name"
                        value={productFormData.product_name}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter Product Name"

                      />
                    </div>

                      <div className="col-span-12">
                      <label className="ti-form-label">Select Categories</label>
                      <Select
                        isMulti
                        options={categoryOptions}
                        value={selectedCategories}
                        onChange={(selected) => setSelectedCategories(selected || [])}
                        className="basic-multi-select"
                        classNamePrefix="select"
                      />
                    </div>

                    <div className="col-span-12 md:col-span-6">
                      <label className="ti-form-label">Slug *</label>
                      <input
                        type="text"
                        name="slug"
                        value={productFormData.slug}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter product slug"

                        required
                      />
                    </div>

                     <div className="col-span-12 md:col-span-6">
                      <label className="ti-form-label">Sort Order *</label>
                      <input
                        type="text"
                        name="sort_order"
                        value={productFormData.sort_order}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter product sort order"

                        required
                      />
                    </div>

                    <div className="col-span-12">
                      <label className="ti-form-label">Short Description</label>


                      <SunEditor
                        setContents={productFormData.short_des || ""} // current value
                        onChange={(value) =>
                          setProductFormData((prev) => ({ ...prev, short_des: value }))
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
                            "Arial",
                            "Comic Sans MS",
                            "Courier New",
                            "Georgia",
                            "Impact",
                            "Tahoma",
                            "Times New Roman",
                            "Trebuchet MS",
                            "Verdana",
                            "Poppins",
                            "Montserrat",
                            "Roboto",
                            "Lato",
                            "Open Sans",
                            "Raleway",
                            "Playfair Display",
                            "Merriweather",
                            "Oswald",
                            "Nunito",
                            "Quicksand",
                            "Ubuntu",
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

                  </FormSection>

                  <FormSection title="Images" subtitle="Product & banner images">
                 
                    <div className="col-span-12">
                      <div>
                        <label className="ti-form-label">Product Image</label>
                        <div className="space-y-2">
                          <button
                            type="button"
                            className="ti-btn ti-btn-outline-primary w-full"
                            onClick={() => setManagerOpener(2)}
                          >
                            {productImage.length > 0 ? "Change Image" : "Select  Image"}
                          </button>
                          {productImage.length > 0 && (
                            <div className="relative">
                              <img
                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${productImage[0]}`}
                                className="w-full h-32 rounded-sm object-cover border"
                                alt="Cover"
                              />
                              <button
                                type="button"
                                onClick={() => setProductImage([])}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                              >
                                ×
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                    </div>

                    {/* <div className="col-span-12 md:col-span-12">
                      <div>
                        <label className="ti-form-label">Banner Image</label>
                        <div className="space-y-2">
                          <button
                            type="button"
                            className="ti-btn ti-btn-outline-primary w-full"
                            onClick={() => setManagerOpener(3)}
                          >
                            {bannerImage.length > 0 ? "Change Image" : "Select  Image"}
                          </button>
                          {bannerImage.length > 0 && (
                            <div className="relative">
                              <img
                                src={`${import.meta.env.VITE_CMS_URL}api/transform/${bannerImage[0]}`}
                                className="w-full h-32 rounded-sm object-cover border"
                                alt="Cover"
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


                    </div> */}
                  </FormSection>

                  <FormSection title="Status">
                    {/* <div className="col-span-12 md:col-span-6">
                      <label className="ti-form-label">Meta Title</label>
                      <input
                        type="text"
                        name="meta_title"
                        value={productFormData.meta_title}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter meta title for SEO"

                      />
                    </div> */}

                    <div className="col-span-12">
                      <label className="ti-form-label">Status</label>
                      <Select
                        value={statusOptions.find(o => o.value === productFormData.status)}
                        onChange={(opt) =>
                          setProductFormData(prev => ({ ...prev, status: opt.value }))
                        }
                        options={statusOptions}
                      />
                    </div>

                    {/* <div className="col-span-12">
                      <label className="ti-form-label">Meta Description</label>
                      <textarea
                        name="meta_des"
                        value={productFormData.meta_des}
                        onChange={handleInputChange}
                        className="ti-form-input"
                        placeholder="Enter meta description for SEO"

                        rows={3}
                      />
                    </div> */}
                  </FormSection>


                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      className="ti-btn ti-btn-primary"
                    >
                      Update Product
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="ti-btn ti-btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
};

export default EditProduct;
