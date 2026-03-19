import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import "./index.scss";

//components
import Sales from "./component/dashboards/sales/sales";
import Error404 from "./component/Authentication/errorpage/error404/error404";

import App from "./layout/App";
import About from "./component/pagecomponent/about/about";
import Home from "./component/pagecomponent/home/home";
import Blog from "./component/pagecomponent/blog/Blog";
import Contact from "./component/pagecomponent/contacts/contacts";
import Career from "./component/pagecomponent/career/Career";
import Associates from "./component/pagecomponent/Common/Associates";
import Awards from "./component/pagecomponent/general/Awards";
import Footer from "./component/pagecomponent/Common/Footer";
import Management from "./component/pagecomponent/Common/Management";
import SocialLinks from "./component/pagecomponent/Common/SocialLinks";
import AddSlider from "./component/pagecomponent/home/SliderCreate";
import SliderTable from "./component/pagecomponent/home/SliderTable";
import AssocLists from "./component/pagecomponent/Common/AssocLists";
import SocialEdit from "./component/pagecomponent/Common/SocialEdit";
import Filemanagermain from "./component/pagecomponent/fileManager/filemanagermain";
import ManagementList from "./component/pagecomponent/Common/ManagementList";
import SliderEdit from "./component/pagecomponent/home/SliderEdit";
import CreatorTeam from "./component/pagecomponent/Common/CreatorTeam";
import ProjectConfigs from "./component/Projects/ProjectConfigs";
import ProjectsCatEdits from "./component/Projects/ProjectsCatEdits";
import ProjectsAmenEdits from "./component/Projects/ProjectAmenEdits";
import ProjectsLocEdits from "./component/Projects/ProjectsLocEdits";
import ProjectsStatusEdits from "./component/Projects/ProjectsStatusEdits";
import Projects from "./component/Projects/Projects";
import ProjectEdit from "./component/Projects/ProjectEdit";
import ProjectCreate from "./component/Projects/ProjectCreate";
import StoreSetting from "./component/pagecomponent/store-setting/store-setting";
import Testimonials from "./component/pagecomponent/testimonals/testimonals";

import Addtestimonals from "./component/pagecomponent/testimonals/addtestimonals";
import EditTestimonals from "./component/pagecomponent/testimonals/edittestimonals";
import Enquiry from "./component/pagecomponent/enquiry/enquiry";
import FactsAndFig from "./component/pagecomponent/fact_n_fig/factsFig";
import AddFactAndFigure from "./component/pagecomponent/fact_n_fig/addFactFig";
import EditFactFig from "./component/pagecomponent/fact_n_fig/editfactfig";
import JobApplicant from "./component/pagecomponent/job-career/job_applicant";
import DCareer from "./component/pagecomponent/job-career/career";
import AddCareer from "./component/pagecomponent/job-career/addcareer";
import FaqEdit from "./component/pagecomponent/faq/FaqEdit";
import Blogs from "./component/pagecomponent/blog/blogs";
import BlogAdd from "./component/pagecomponent/blog/addblog";
import BlogEdit from "./component/pagecomponent/blog/editblog";
import BlogCategory from "./component/pagecomponent/blog/blogcategories";
import SignInCover1 from "./component/Authentication/signin/cover1/signincover1";
import { AuthProvider, useAuth } from "./layout/AuthContext";
import BuyersGuide from "./component/pagecomponent/BuyersGuide/BuyersGuide";
import BuyersAdd from "./component/pagecomponent/BuyersGuide/AddBuyers";
import BuyersEdit from "./component/pagecomponent/BuyersGuide/EditBuyers";

import AddNewSpecification from "./component/Projects/AddNewSpecification";

import SubCategoryProject from "./component/pagecomponent/subCatAndproject/ProjectsCat"
import AddSubCategoryProject from "./component/pagecomponent/subCatAndproject/AddProjectsCat.jsx"

import AboutApi from "./component/pagecomponent/about/about.jsx"

import AboutAdd from "./component/pagecomponent/about/addabout.jsx";
import AboutEdit from "./component/pagecomponent/about/editabout.jsx";

// Web Page Components
import WebAbout from "./component/pagecomponent/web_about/about.jsx"
import WebOutlets from "./component/pagecomponent/web_outlets/outlets.jsx"
import WebCorporate from "./component/pagecomponent/web_corporate/corporate.jsx"
import WebCorporateSupplies from "./component/pagecomponent/web_corporatesupplies/corporatesupplies.jsx"
import WebVending from "./component/pagecomponent/web_vending/vending.jsx"


import WebServicePage from "./component/pagecomponent/web_service/service.jsx"
import CreateService from "./component/pagecomponent/web_service/create-service.jsx"
import EditService from "./component/pagecomponent/web_service/edit-service.jsx"
import WebTeam from "./component/pagecomponent/web_team/team.jsx"
import CreateTeam from "./component/pagecomponent/web_team/create.jsx"
import EditTeam from "./component/pagecomponent/web_team/edit.jsx"
import CreateMember from "./component/pagecomponent/web_team/create-member.jsx"
import EditMember from "./component/pagecomponent/web_team/edit-member.jsx"
import WebCareerPage from "./component/pagecomponent/web_career/career.jsx"
import CreateCareerContent from "./component/pagecomponent/web_career/create-career-content.jsx"
import EditCareerContent from "./component/pagecomponent/web_career/edit-career-content.jsx"
import Webproject from "./component/pagecomponent/web_project/portfolio.jsx"
import CreateProject from "./component/pagecomponent/web_project/create-project.jsx"
import EditProject from "./component/pagecomponent/web_project/edit-project.jsx"
// import WebBlogPage from "./component/pagecomponent/web_blog/blog.jsx"
// import CreateBlog from "./component/pagecomponent/web_blog/create-blog.jsx"
// import EditBlog from "./component/pagecomponent/web_blog/edit-blog.jsx"
// import BlogContent from "./component/pagecomponent/web_blog/blog-content.jsx"
// import CreateBlogContent from "./component/pagecomponent/web_blog/create-blog-content.jsx"
// import EditBlogContent from "./component/pagecomponent/web_blog/edit-blog-content.jsx"
import WebContactPage from "./component/pagecomponent/web_contact/contact.jsx"
import WebProject from "./component/pagecomponent/web_project/portfolio.jsx"

import CreateProduct from "./component/pagecomponent/web_product/create-product.jsx"
import EditProduct from "./component/pagecomponent/web_product/edit-product.jsx"
import WebProduct from "./component/pagecomponent/web_product/portfolio.jsx"

import CreateStore from "./component/pagecomponent/store/create-store.jsx"
import EditStore from "./component/pagecomponent/store/edit-store.jsx"
import Store from "./component/pagecomponent/store/portfolio.jsx"

import WebJourney from "./component/pagecomponent/web_journey/journey.jsx"
import CreateJourney from "./component/pagecomponent/web_journey/create-journey.jsx"
import EditJourney from "./component/pagecomponent/web_journey/edit-journey.jsx"


import WebPartner from "./component/pagecomponent/web_partner/partner.jsx"
import CreatePartner from "./component/pagecomponent/web_partner/create-partner.jsx"
import EditPartner from "./component/pagecomponent/web_partner/edit-partner.jsx"

import WebFranchise from "./component/pagecomponent/web_franchise/franchise.jsx"
import CreateFranchise from "./component/pagecomponent/web_franchise/create-franchise.jsx"
import EditFranchise from "./component/pagecomponent/web_franchise/edit-franchise.jsx"

// General Pages
import GeneralAddress from "./component/pagecomponent/general/Address.jsx"
import GeneralBlogs from "./component/pagecomponent/general/Blogs.jsx"
import GeneralCareer from "./component/pagecomponent/general/Career.jsx"
import GeneralClient from "./component/pagecomponent/general/Client.jsx"
import GeneralCoreValue from "./component/pagecomponent/general/CoreValue.jsx"
import GeneralEnquiries from "./component/pagecomponent/general/Enquiries.jsx"
import ViewEnquiry from "./component/pagecomponent/general/ViewEnquiry.jsx"
import GeneralCareerEnquiries from "./component/pagecomponent/general/CareerEnquiries.jsx"
import GeneralPortfolio from "./component/pagecomponent/general/Portfolio.jsx"
import GeneralService from "./component/pagecomponent/general/Service.jsx"
import GeneralTeam from "./component/pagecomponent/general/Team.jsx"
import GeneralTestimonials from "./component/pagecomponent/general/Testimonials.jsx"
import GeneralFranchiseModels from "./component/pagecomponent/general/FranchiseModels.jsx"
import GeneralFranchiseOverview from "./component/pagecomponent/general/FranchiseOverview.jsx"
import GeneralExperienceCards from "./component/pagecomponent/general/ExperienceCards.jsx"


import GeneralOutletProcess from "./component/pagecomponent/general/OutletProcess.jsx"
import GeneralStates from "./component/pagecomponent/general/States.jsx"
import GeneralCity from "./component/pagecomponent/general/City.jsx"



// common

import Addresses from "./component/pagecomponent/Common/Addresses";
import WebService from "./component/pagecomponent/WebService/WebService.jsx";
import ServiceCreate from "./component/pagecomponent/WebService/ServiceCreate.jsx";
import ServiceEdit from "./component/pagecomponent/WebService/ServiceEdit.jsx";
import PreProjects from "./component/PreProjects/PreProjects";
import EditPreProjects from "./component/PreProjects/EditPreProjects";
import AddPreProjects from "./component/PreProjects/AddPreProjects";
import ProfileManagement from "./component/pagecomponent/profile/ProfileManagement.jsx";
import ProfileSettings from "./component/pagecomponent/ProfileSettings/ProfileSettings.jsx";





// import FaqEdit from "./component/pagecomponent/faq/FaqEdit";

const ProtectedRoute = ({ element }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? element : <Navigate to="login" />;
};

const router = createBrowserRouter([
  {
    path: "/cms/login",
    element: <SignInCover1 />,
  },
  {
    path: `${import.meta.env.BASE_URL}/cms`,
    element: <App />,
    children: [
      { index: true, element: <Sales /> },
      {
        path: `projects`,
        children: [
          {
            path: `configs`,
            element: <ProjectConfigs />,
          },
          {
            path: `category-edit/:id`,
            element: <ProjectsCatEdits />,
          },
          {
            path: `amenities-edit/:id`,
            element: <ProjectsAmenEdits />,
          },
          {
            path: `location-edit/:id`,
            element: <ProjectsLocEdits />,
          },
          {
            path: `status-edit/:id`,
            element: <ProjectsStatusEdits />,
          },
          {
            path: `project-edit/:id`,
            element: <ProjectEdit />,
          },
          {
            path: `project-create`,
            element: <ProjectCreate />,
          },
          { path: `list`, element: <Projects /> },
          {
            path: `service`,
            element: <PreProjects />,
          },
          {
            path: `service/edit/:id`,
            element: <EditPreProjects />,
          },
          {
            path: `service/add-new`,
            element: <AddPreProjects />,
          },
          {
            path: "/cms/projects/AddNewSpecification",
            element: <AddNewSpecification />,
          },
        ],
      },
      {
        path: `applicants`,
        element: <Career />,
      },
      {
        path: `general`,
        children: [


          {
            path: `about`,
            element: <AboutApi />,
          },
          {
            path: `about/addabout`,
            element: <AboutAdd />,
          },
          {
            path: `about/editabout/:id`,
            element: <AboutEdit />,
          },
          {
            path: `address`,
            element: <GeneralAddress />,
          },
          {
            path: `blogs`,
            element: <GeneralBlogs />,
          },
          {
            path: `career`,
            element: <GeneralCareer />,
          },
          {
            path: `client`,
            element: <GeneralClient />,
          },
          {
            path: `core-value`,
            element: <GeneralCoreValue />,
          },
          {
            path: `enquiries`,
            element: <GeneralEnquiries />,
          },
          {
            path: "enquiry/view/:id",
            element: <ViewEnquiry />,
          },


          // {
          //   path: `editenquiries/:edit_id`,
          //   element: <EditEnquiries />,
          // },
          {
            path: `career-enquiries`,
            element: <GeneralCareerEnquiries />,
          },
          {
            path: `portfolio`,
            element: <GeneralPortfolio />,
          },

          {
            path: `service`,
            element: <GeneralService />,
          },
          {
            path: `team`,
            element: <GeneralTeam />,
          },
          {
            path: `testimonials`,
            element: <GeneralTestimonials />,
          },
           {
            path: `experience_cards`,
            element: <GeneralExperienceCards />,
          },
          {
            path: `franchise_models`,
            element: <GeneralFranchiseModels />,
          },
          {
            path: `franchise_overview`,
            element: <GeneralFranchiseOverview />,
          },
          {
            path: `outletprocess`,
            element: <GeneralOutletProcess />,
          },
          {
            path: `states`,
            element: <GeneralStates />,
          },
          {
            path: `city`,
            element: <GeneralCity />,
          },







          {
            path: `managerList`,
            element: <Filemanagermain />,
          },
          {
            path: `assoc/`,
            element: <AssocLists />,
          },
          {
            path: `assoc/:id`,
            element: <Associates />,
          },
          {
            path: `awards`,
            element: <Awards />,
          },
          {
            path: `team`,
            element: <ManagementList />,
          },
          {
            path: `create-team`,
            element: <CreatorTeam />,
          },
          {
            path: `team/:id`,
            element: <Management />,
          },
          {
            path: `social`,
            element: <SocialLinks />,
          },
          {
            path: `social/:id`,
            element: <SocialEdit />,
          },
          {
            path: `addresses`,
            element: <Addresses />,
          },
          {
            path: `profile`,
            element: <ProfileManagement />,
          },
          {
            path: `profile-settings`,
            element: <ProfileSettings />,
          },
        ],
      },
      {
        path: `pages`,
        children: [
          {
            path: `home`,
            element: <Home />,
          },
          {
            path: `slidercreate`,
            element: <AddSlider />,
          },
          {
            path: `slidertable`,
            element: <SliderTable />,
          },
          {
            path: `slider/edit/:id`,
            element: <SliderEdit />,
          },
          {
            path: `about`,
            element: <About />,
          },
          {
            path: `web_about`,
            element: <WebAbout />,
          },
          {
            path: `web_outlets`,
            element: <WebOutlets />,
          },
           {
            path: `web_corporate`,
            element: <WebCorporate />,
          },
          {
            path: `web_corporatesupplies`,
            element: <WebCorporateSupplies />,
          },
          {
            path: `web_vending`,
            element: <WebVending />,
          },
          {
            path: `web_service`,
            element: <WebServicePage />,
          },
          {
            path: `web_service/create`,
            element: <CreateService />,
          },
          {
            path: `web_service/edit/:id`,
            element: <EditService />,
          },
          {
            path: `web_team`,
            element: <WebTeam />,
          },
          {
            path: `web_team/create`,
            element: <CreateTeam />,
          },
          {
            path: `web_team/edit/:id`,
            element: <EditTeam />,
          },
          {
            path: `web_team/create-member`,
            element: <CreateMember />,
          },
          {
            path: `web_team/edit-member/:m_id`,
            element: <EditMember />,
          },
          {
            path: `web_career`,
            element: <WebCareerPage />,
          },
          {
            path: `web_career/create`,
            element: <CreateCareerContent />,
          },
          {
            path: `web_career/edit/:id`,
            element: <EditCareerContent />,
          },
          {
            path: `web_journey`,
            element: <WebJourney />,
          },
          {
            path: `web_journey/create`,
            element: <CreateJourney />,
          },
          {
            path: `web_journey/edit/:id`,
            element: <EditJourney />,
          },
          {
            path: `web_partner`,
            element: <WebPartner />,
          },
          {
            path: `web_partner/create`,
            element: <CreatePartner />,
          },
          {
            path: `web_partner/edit/:id`,
            element: <EditPartner />,
          },
          {
            path: `web_franchise`,
            element: <WebFranchise />,
          },
          {
            path: `web_franchise/create`,
            element: <CreateFranchise />,
          },
          {
            path: `web_franchise/edit/:id`,
            element: <EditFranchise />,
          },
          {
            path: `web_project`,
            element: <WebProject />,
          },
          {
            path: `web_project/create`,
            element: <CreateProject />,
          },
          {
            path: `web_project/edit/:id`,
            element: <EditProject />,
          },
          {
            path: `web_product`,
            element: <WebProduct />,
          },
          {
            path: `web_product/create`,
            element: <CreateProduct />,
          },
          {
            path: `web_product/edit/:id`,
            element: <EditProduct />,
          },
          {
            path: `store`,
            element: <Store />,
          },
          {
            path: `store/create`,
            element: <CreateStore />,
          },
          {
            path: `store/edit/:id`,
            element: <EditStore />,
          },
          // {
          //   path: `web_blog`,
          //   element: <WebBlogPage />,
          // },
          // {
          //   path: `web_blog/create`,
          //   element: <CreateBlog />,
          // },
          // {
          //   path: `web_blog/edit/:id`,
          //   element: <EditBlog />,
          // },
          // {
          //   path: `web_blog/content`,
          //   element: <BlogContent />,
          // },
          // {
          //   path: `web_blog/content/create`,
          //   element: <CreateBlogContent />,
          // },
          // {
          //   path: `web_blog/content/edit/:id`,
          //   element: <EditBlogContent />,
          // },
          {
            path: `web_contact`,
            element: <WebContactPage />,
          },
          {
            path: `service`,
            element: <WebService />,
          },
          {
            path: `service/create`,
            element: <ServiceCreate />,
          },
          {
            path: `service/edit/:id`,
            element: <ServiceEdit />,
          },
          {
            path: `blog`,
            element: <Blog />,
          },
          {
            path: `contact`,
            element: <Contact />,
          },
          {
            path: `web-career`,
            element: <Career />,
          },
          {
            path: `footer`,
            element: <Footer />,
          },
          {
            path: `store-setting`,
            element: <StoreSetting />,
          },
          {
            path: `testimonials`,
            element: <Testimonials />,
          },
          {
            path: `testimonals/addtestimonals`,
            element: <Addtestimonals />,
          },
          {
            path: `testimonals/edittestimonals/:id`,
            element: <EditTestimonals />,
          },
          {
            path: `enquiry`,
            element: <Enquiry />,
          },
          {
            path: `blogs`,
            element: <Blogs />,
          },
          {
            path: `blogs/addblog`,
            element: <BlogAdd />,
          },
          {
            path: `blogs/editblog/:id`,
            element: <BlogEdit />,
          },
          {
            path: `blogs/category`,
            element: <BlogCategory />,
          },
          {
            path: "web-faq",
            element: <FaqEdit />,
          },
          {
            path: `fact&figure`,
            element: <FactsAndFig />,
          },
          {
            path: `fact&figure/addfact&figure`,
            element: <AddFactAndFigure />,
          },
          {
            path: `fact&figure/editfact&figure/:id`,
            element: <EditFactFig />,
          },
          {
            path: `job_applicant`,
            element: <JobApplicant />,
          },
          {
            path: `career`,
            element: <DCareer />,
          },
          {
            path: `career/addcareer`,
            element: <AddCareer />,
          },
          {
            path: `buyers-guide`,
            element: <BuyersGuide />,
          },
          {
            path: `buyers-guide/add-buyers-guide`,
            element: <BuyersAdd />,
          },
          {
            path: `buyers-guide/edit-buyers-guide/:id`,
            element: <BuyersEdit />,
          },


          {
            path: `sub_categoryid`,
            element: <SubCategoryProject />,
          },
          {
            path: `sub_categoryid/addsub_categoryid`,
            element: <AddSubCategoryProject />,
          },
          // {
          //   path: `sub_categoryid/editsub_categoryid/:id`,
          //   element: <EditSubCategoryProject/>,
          // },
        ],
      },
    ],
    errorElement: <Error404 />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <RouterProvider router={router} />
  </AuthProvider>
);
