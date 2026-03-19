-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 19, 2026 at 12:16 PM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `jaynidhi`
--

-- --------------------------------------------------------

--
-- Table structure for table `address`
--

CREATE TABLE `address` (
  `address_id` int(11) NOT NULL,
  `name` varchar(200) NOT NULL,
  `latitude` float NOT NULL,
  `longitude` float NOT NULL,
  `email` varchar(50) NOT NULL,
  `address` text NOT NULL,
  `city` varchar(100) NOT NULL,
  `phone_no` varchar(50) NOT NULL,
  `phone_no2` varchar(15) NOT NULL,
  `time` varchar(255) NOT NULL,
  `status` tinyint(1) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp(),
  `ip` varchar(30) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `address`
--

INSERT INTO `address` (`address_id`, `name`, `latitude`, `longitude`, `email`, `address`, `city`, `phone_no`, `phone_no2`, `time`, `status`, `created_at`, `updated_at`, `ip`) VALUES
(4, 'Jaynidhi Company vapi', 23.0225, 72.5714, 'sales@jaynidhirubber.com', 'Survey no 277/15, Plot no.15 Shanta Gulab Industrial Estate Village - Karwad, Vapi , Dist- Valsad Gujarat- India.', 'Ahmedabad', '[\"93282 14131\",\"94996 55131\"]', '', '10:00 AM - 7:00 PM', 1, '2026-02-11 10:38:34', '2026-02-23 11:03:29', '::1');

-- --------------------------------------------------------

--
-- Table structure for table `enquiries`
--

CREATE TABLE `enquiries` (
  `enquiry_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone_no` varchar(20) NOT NULL,
  `subject` varchar(255) DEFAULT NULL,
  `page` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `ip` varchar(45) NOT NULL,
  `enquiry_status` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `enquiries`
--

INSERT INTO `enquiries` (`enquiry_id`, `name`, `email`, `phone_no`, `subject`, `page`, `message`, `ip`, `enquiry_status`, `created_at`, `updated_at`) VALUES
(1, 'admin', 'pkadu5301@gmail.com', '8208021510', 'for dm', 'Contact', 'hey', '::1', 2, '2025-10-31 16:58:49', '2025-10-31 22:28:49'),
(2, 'Prachi Kadu', 'pkadu5301@gmail.com', '+91 9824174104', 'NA', 'Home', 'hey', '::1', 2, '2025-10-31 17:15:47', '2025-10-31 22:45:47'),
(3, 'Mukesh', 'pkadu5301@gmail.com', '8208021510', 'Home', 'NA', 'hey', '::ffff:127.0.0.1', 3, '2025-11-03 05:38:52', '2025-11-03 11:08:52'),
(4, 'prachi_admin', 'pkadu5301@gmail.com', '8208021510', 'NA', 'Home', 'heyyy', '::1', 1, '2025-11-03 05:44:05', '2025-11-03 11:14:05'),
(5, 'Prachi Kadu', 'pkadu5301@gmail.com', '+91 9824174104', 'NA', 'Home', 'HEYYY', '::1', 1, '2025-11-03 05:47:57', '2025-11-03 11:17:57'),
(6, 'Shyama Tulsi', 'carry@gmail.com', 'NA', 'To reach out', 'Product Detail', 'hey', '::1', 1, '2025-11-07 07:55:47', '2025-11-07 13:25:47'),
(7, 'raja', 'k', '', '', 'http://localhost:3000/contact', '', '::1', 1, '2026-02-21 06:21:06', '2026-02-21 11:51:06'),
(8, '', '', '9876543210', 'test', 'http://localhost:3000/contact', 'text', '::1', 1, '2026-02-21 06:21:17', '2026-02-21 11:51:17'),
(9, '', '', '', '', 'http://localhost:3000/contact', '', '::1', 1, '2026-02-21 06:21:54', '2026-02-21 11:51:54'),
(10, 'vimal', 'pm7244875@gmail.com', '', '', 'http://localhost:3000/contact', '', '::1', 1, '2026-02-21 06:22:03', '2026-02-21 11:52:03'),
(11, 'ytguyy uytuutu', 'Kunal@cometdigisol.com', '9876543210', 'test', 'http://localhost:3000/contact', 'test', '::1', 1, '2026-02-21 06:25:30', '2026-02-21 11:55:30'),
(12, 'sds', 'Kunal@cometdigisol.com', '34234234234', NULL, '', 'sdfsdfs', '::1', 1, '2026-02-21 08:03:30', '2026-02-21 13:33:30'),
(13, 'rajababu', 'Kunal@cometdigisol.com', '9876543210', 'test', '', 'test raja', '::1', 1, '2026-03-11 10:42:26', '2026-03-11 16:12:26'),
(14, 'vihan', 'Kunal@cometdigisol.com', '9876543210', 'testing', '', 'testing ', '::1', 1, '2026-03-11 10:45:12', '2026-03-11 16:15:12'),
(15, 'Nilam', 'Kunal@cometdigisol.com', '9876543210', 'test', '', 'test last', '::1', 1, '2026-03-11 10:47:24', '2026-03-11 16:17:24');

-- --------------------------------------------------------

--
-- Table structure for table `infrastructure`
--

CREATE TABLE `infrastructure` (
  `id` int(11) NOT NULL,
  `infrastructure_name` varchar(500) NOT NULL,
  `infrastructure_des` text NOT NULL,
  `infrastructure_image` text NOT NULL,
  `infrastructure_icon` text NOT NULL,
  `ip` varchar(30) NOT NULL,
  `status` tinyint(4) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `infrastructure`
--

INSERT INTO `infrastructure` (`id`, `infrastructure_name`, `infrastructure_des`, `infrastructure_image`, `infrastructure_icon`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Extruder', 'Extrusion is the process by which a raw material is heated, pressurized, cooled and then forced through a die that forms the material into a new shape. Dies are tools that are specially designed to form a raw material into a new shape. The material is then completely cooled and hardened.', '[\"images/infrastructure/extruder.png\"]', '[\"images/icons/c2.png\"]', '::1', 1, '2026-02-16 13:17:28', '2026-02-16 13:20:26'),
(2, 'Cutting Gasket Machine', 'A Gasket is a mechanical seal which fills the space between two or more mating surfaces, generally to prevent leakage from or into the joined objects while under compression.\n\nCutting Gasket machine are used to cut pipes into gaskets depending on the size of sealing or gasket required.', '[\"images/infrastructure/cutting_gasket_machine.png\"]', '[\"images/icons/c1.png\"]', '::1', 1, '2026-02-16 13:18:20', '2026-02-16 14:59:02'),
(3, 'Mixing Mill', 'Mixing Mill in rubber industries are used to masticate rubber and produce compound.\r\n\r\nRubber mixing mill are used for in-house compounding and sheeting process.\r\n\r\nWe manufacture our compounds in- house to keep check of quality and to maintain the same.', '[\"images/infrastructure/mixing_mill.png\"]', '[\"images/icons/product.png\"]', '::1', 1, '2026-02-16 13:18:20', '2026-02-16 14:59:02'),
(4, 'Hydrolic Presses', 'Most rubber products are vulcanized, a process which involves heating with a small quantity of sulphur (or equivalent cross-linking agent) so as to stabilise the polymer chains, over a wide range of temperature.\r\n\r\nHydrolic Presses are used to Vulcanize rubber through the process of compression molding to give varoius shape and sizes as per the requirement.', '[\"images/infrastructure/hydrolic_presses.png\"]', '[\"images/icons/materials.png\"]', '::1', 1, '2026-02-16 13:18:20', '2026-02-16 14:59:02'),
(5, 'Kneader', 'Kneader machine ensures uniform dispersion of compounds, easy cleaning for color change & simple operation and symbolizes techno-economic success. This kneader can be employed in a wide assortment of material mixing ranging from low viscosity adhesives to high viscosity rubber.\r\n\r\nKneader are used to acclerate compunding to ensure availability of raw material or compound on time.\r\n\r\nkneader ensure as timely delivery of material with consistant quality. ', '[\"images/infrastructure/extruder.png\"]', '[\"images/icons/product.png\"]', '::1', 1, '2026-02-16 13:18:20', '2026-02-16 14:59:02'),
(6, 'In- House Testing Facility', 'We havee built In- house Testing facilities which help us to maintain and improvise our quality from time to tim', '[\"images/infrastructure/in_house.png\"]', '[\"images/icons/c2.png\"]', '::1', 1, '2026-02-16 13:18:20', '2026-02-16 14:59:02');

-- --------------------------------------------------------

--
-- Table structure for table `product`
--

CREATE TABLE `product` (
  `product_id` int(11) NOT NULL,
  `category_id` text NOT NULL,
  `product_name` varchar(255) NOT NULL,
  `product_image` text NOT NULL,
  `sort_order` int(11) NOT NULL,
  `short_des` text NOT NULL,
  `slug` varchar(255) NOT NULL,
  `status` tinyint(1) NOT NULL,
  `ip` varchar(255) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `product`
--

INSERT INTO `product` (`product_id`, `category_id`, `product_name`, `product_image`, `sort_order`, `short_des`, `slug`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, '[1,3,9,11,12,14,15,16,17,20,25]', 'Natural Rubber', '[\"images/products/natural.png\"]', 1, '<div>The company specializes in the supplying and installation of lighting fixtures, street light poles, junction boxes, office lighting systems, and a wide range of industrial illumination solutions.</div>', 'natural-rubber', 1, '::1', '2025-11-01 12:56:30', '2025-11-27 11:28:02'),
(2, '[1,2,4,9,10,11,12,13,15,16,17,19,20]', 'Silicon Rubber', '[\"images/products/natural.png\"]', 2, '<div><span style=\"font-size: 16px;\">Our expertise includes the designing of electrical layout drawings, installation, testing, and commissioning of complete substations, and the supply of 11KV-grade equipment.</span></div>', 'silicon-rubber', 1, '::1', '2025-11-01 12:57:27', '2025-11-01 12:57:27'),
(3, '[1,4,9,10,11,20]', 'Fluro Carbon(Viton Rubber)\r\n', '[\"images/products/natural.png\"]', 3, '<div>We specialize in the design and manufacturing of various types of H.T. panels, including VCB panels, ring main units, indoor kiosks, H.T. load break switches, relay control panels, and H.T. capacitor panels.</div>', 'fluro-carbon-viton-rubber', 1, '::1', '2025-11-01 13:00:01', '2025-11-01 13:00:01'),
(4, '[1,2,3,4,9,11,12,13,15,16,17,20]', 'Nitrile Rubber(NBR)', '[\"images/products/natural.png\"]', 4, '<div>We specialize in the design and manufacturing of various types of L.T. (Low Tension) Panels, including Power Control Centers (PCC), Motor Control Centers (MCC), A.P.F.C. Panels, Power Distribution Boards, and Bus Ducts.</div>', 'nitrile-rubber-nbr', 1, '::1', '2025-11-03 21:48:04', '2025-11-03 21:48:04'),
(5, '[1,2,3,4,9,20]', 'Nitrile PVC(NBR PVC)', '[\"images/products/natural.png\"]', 5, '<div>GHJ</div>', 'nitrile-pvc-nbr-pvc', 1, '::1', '2025-11-10 12:22:21', '2025-11-10 12:22:21'),
(7, '[1,2,4,9,11,12,20]', 'Chloroprene Rubber (Neoprene)', '[\"images/products/natural.png\"]', 1, '<div>High-quality steel rods for industrial applications</div>', 'chloroprene-rubber-neoprene', 1, '::1', '2026-02-16 15:10:16', '2026-02-16 15:10:16'),
(8, '[1,4,9,10,11,12,16,20,35]', 'Polyurethane Rubber', '[\"images/products/natural.png\"]', 1, '<div>The company specializes in the supplying and installation of lighting fixtures, street light poles, junction boxes, office lighting systems, and a wide range of industrial illumination solutions.</div>', 'polyurethane-rubber', 1, '::1', '2025-11-01 12:56:30', '2025-11-27 11:28:02'),
(9, '[1,3,4,9,10,11,12,14,16,17,20]', 'Ethylene Propylene Diene Monomer (EPDM)', '[\"images/products/natural.png\"]', 1, '<div>The company specializes in the supplying and installation of lighting fixtures, street light poles, junction boxes, office lighting systems, and a wide range of industrial illumination solutions.</div>', 'ethylene-propylene-diene-monomer-epdm', 1, '::1', '2025-11-01 12:56:30', '2025-11-27 11:28:02'),
(10, '[33,38]', 'PVC', '[\"images/products/natural.png\"]', 1, '<div>The company specializes in the supplying and installation of lighting fixtures, street light poles, junction boxes, office lighting systems, and a wide range of industrial illumination solutions.</div>', 'pvc', 1, '::1', '2025-11-01 12:56:30', '2025-11-27 11:28:02'),
(11, '[34]', 'Synthetic Rubber', '[\"images/products/natural.png\"]', 1, '<div>The company specializes in the supplying and installation of lighting fixtures, street light poles, junction boxes, office lighting systems, and a wide range of industrial illumination solutions.</div>', 'synthetic-rubber', 1, '::1', '2025-11-01 12:56:30', '2025-11-27 11:28:02'),
(12, '', 'FRP Tank', '[tank.jpg]', 1, 'High quality FRP tank', 'frp-tank', -1, '::1', '2026-02-21 15:27:04', '2026-02-21 15:27:04'),
(13, '[36]', 'EVA', '[\"images/products/natural.png?width=170&height=184&x=300&y=123\"]', 10, '<div>EVA<br></div>', 'eva', 1, '::1', '2026-02-24 12:38:16', '2026-02-24 12:38:16');

-- --------------------------------------------------------

--
-- Table structure for table `product_category`
--

CREATE TABLE `product_category` (
  `category_id` int(11) NOT NULL,
  `cat_name` varchar(500) NOT NULL,
  `short_des` varchar(500) NOT NULL,
  `product_cat_slug` varchar(700) NOT NULL,
  `sort_order` int(11) NOT NULL,
  `cat_image` text NOT NULL,
  `banner_image` text NOT NULL,
  `banner_details_image` text NOT NULL,
  `cat_title` varchar(500) NOT NULL,
  `cat_des` text NOT NULL,
  `cat_materials` text NOT NULL,
  `cat_industries` text NOT NULL,
  `cat_size` text NOT NULL,
  `related_cat` text NOT NULL,
  `ip` varchar(30) NOT NULL,
  `status` tinyint(4) NOT NULL,
  `meta_title` varchar(500) NOT NULL,
  `meta_des` text NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `product_category`
--

INSERT INTO `product_category` (`category_id`, `cat_name`, `short_des`, `product_cat_slug`, `sort_order`, `cat_image`, `banner_image`, `banner_details_image`, `cat_title`, `cat_des`, `cat_materials`, `cat_industries`, `cat_size`, `related_cat`, `ip`, `status`, `meta_title`, `meta_des`, `created_at`, `updated_at`) VALUES
(1, 'O Rings', '<p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decorati', 'o-rings', 1, '[\"images/products/2.png?width=808&height=875&x=309&y=0\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/2.png?width=808&height=875&x=309&y=0\"]', 'O Rings', '<p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">An&nbsp;<strong style=\"box-sizing: border-box; font-weight: 700;\">O-ring</strong>, also known as a<strong style=\"box-sizing: border-box; font-weight: 700;\">packing</strong>, or a<strong style=\"box-sizing: border-box; font-weight: 700;\">toric joint</strong>, is a mechanical gasket&nbsp;in the shape of a torus; it is a loop of elastomer&nbsp;with a round cross-section, designed to be seated in a groove and compressed during assembly between two or more parts, creating a seal at the interface.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">Rubber O-RINGS&nbsp; are commonly used in Industries and Home appliances having various type of application</span></p><ul><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Typical Application- Mechanical Mounting</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Vacuum Application</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">High-Temperature Application</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\"><br></li></ul><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">O-ring selection is based on chemical compatibility, application temperature, sealing pressure, lubrication&nbsp;requirements, durometer, size and cost.</span></p>', '[\n    \"Natural Rubber\",\n    \"Silicon Rubber\",\n    \"Fluro Carbon (Viton Rubber)\",\n    \"Nitrile Rubber (NBR)\",\n    \"Nitrile PVC (NBR PVC)\",\n    \"Chloroprene Rubber (Neoprene)\",\n    \"Polyurethane Rubber\",\n    \"Ethylene Propylene Diene Monomer (EPDM)\"\n  ]', '[\n    \"Packaging\",\n    \"Agricultural\",\n    \"Automobile\",\n    \"Construction\",\n    \"Home Appliances\",\n    \"Engineering\",\n    \"Plastic Industry\",\n    \"Pharmaceuticals\",\n    \"Printing Industry\",\n    \"Chemicals\"\n  ]', '[\n    \"Available in Various sizes\",\n    \"Customized Size\"\n  ]', '[2,3]', '::1', 1, 'O Rings', 'An O-ring, also known as a packing, or a toric joint, is a mechanical gasket in the shape of a torus; it is a loop of elastomer with a round cross-section, designed to be seated in a groove and compressed during assembly between two or more parts, creating a seal at the interface.\n\nRubber O-RINGS  are commonly used in Industries and Home appliances having various type of application\n\nTypical Application- Mechanical Mounting\nVacuum Application\nHigh-Temperature Application\nO-ring selection is based on chemical compatibility, application temperature, sealing pressure, lubrication requirements, durometer, size and cost.\n\n ', '2026-02-16 15:22:46', '2026-02-16 15:22:46'),
(2, 'Rubber Bellows', '<p style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-slashed-zero: ; --', 'rubber-bellows', 2, '[\"images/products/1.png?width=808&height=875&x=309&y=0\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/1.png?width=283&height=306&x=571&y=284\"]', 'Rubber Bellows', '<p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">Rubber Bellows is an expandable/collapsible component to protect foreign particles.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">Rubber bellows are widely used in automotive industry. Bellows are also used in many industries and machines.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">We manufacture bellows as per designed provided by the customer</span></p>', '[\n    \"Silicon Rubber\",\n    \"Nitrile Rubber (NBR)\",\n    \"Nitrile PVC (NBR PVC)\",\n    \"Chloroprene Rubber (Neoprene)\"\n  ]', ' [\n    \"Automobile\",\n    \"Engineering\",\n    \"Pharmaceuticals\",\n    \"Chemicals\"\n  ]', '[\n    \"Customised\"\n  ]', '[1,3]', '::1', 1, 'Best FRP Storage Tanks', 'Leading manufacturer of FRP storage tanks in India', '2026-02-16 15:23:22', '2026-02-16 15:23:22'),
(3, 'Sponge Packing', '<p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decorati', 'sponge-packing', 3, '[\"images/products/3.png?width=808&height=875&x=309&y=0\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/3.png?width=283&height=306&x=571&y=284\"]', 'Sponge Packing', '<p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">Sponge Gaskets are basically used in Barrel Manufacturing Industries for sealing purpose.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">We provide gaskets for leak proof sealing of drums for storing various elements.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">We also provide specialized and customized gaskets for sealing of various corrosive products.</span></p>', '[\"Natural Rubber\",\"Nitrile Rubber (NBR)\",\"Nitrile PVC (NBR PVC)\",\"Ethylene Propylene Diene Monomer (EPDM)\"]', '[\"Packaging\",\"Engineering\",\"Chemicals\",\"\"]', '[\"Max Size- 32\\\"X32\\\"]', '[1,2]', '::1', 1, 'Sponge Packing', 'High-quality stainless steel pipes available in various grades and sizes for industrial applications.', '2026-02-16 15:29:12', '2026-02-16 15:29:12'),
(4, 'Rubber Gaskets', '<p style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-slashed-zero: ; --', 'rubber-gaskets', 4, '[\"images/products/4.png?width=545&height=591&x=309&y=0\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/4.png?width=283&height=306&x=571&y=284\"]', 'Rubber Gaskets', '<p style=\"box-sizing: border-box; margin: 6pt 0in; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; background: white;\"><span style=\"box-sizing: border-box; font-size: 16px; font-family: Arial, &quot;sans-serif&quot;; color: rgb(37, 37, 37);\">A</span><strong style=\"box-sizing: border-box; font-weight: 700;\">&nbsp;</strong><span style=\"box-sizing: border-box; font-size: 16px; font-family: Arial, &quot;sans-serif&quot;; color: rgb(37, 37, 37);\"><strong>flange gasket&nbsp;</strong>is a type of gasket made to fit between two sections ofpipethat are flared to provide higher surface area.</span></p><p style=\"box-sizing: border-box; margin: 6pt 0in; color: rgb(119, 119, 119); line-height: inherit; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; background: white;\"><span style=\"box-sizing: border-box; font-family: Arial, &quot;sans-serif&quot;; color: rgb(37, 37, 37); font-size: 16px;\">Flange gaskets come in a variety of sizes and are categorized by their inside diameter and their outside diameter.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\"><em style=\"box-sizing: border-box;\">Gaskets</em>&nbsp;are molded to size either with&nbsp;bolt&nbsp;holes or without holes for standard sizes with various thickness and material suitable to media and temperature pressure of pipeline.</span></p>', '[\n    \"Silicon Rubber\",\n    \"Fluro Carbon (Viton Rubber)\",\n    \"Nitrile Rubber (NBR)\",\n    \"Nitrile PVC (NBR PVC)\",\n    \"Chloroprene Rubber (Neoprene)\",\n    \"Polyurethane Rubber\",\n    \"Ethylene Propylene Diene Monomer (EPDM)\"\n  ]', '[\"Agricultural\", \"Automobile\", \"Construction\", \"Home Appliances\", \"Engineering\", \"Plastic Industry\", \"Pharmaceuticals\", \"Chemicals\"]', '[\"Customized\"]', 'Roofing Sheets', '::1', 1, 'FRP Sheets', 'High quality FRP sheets', '2026-02-19 12:01:19', '2026-02-19 12:01:19'),
(9, 'Rubber Washer', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-sty', 'rubber-washer', 7, '[\"images/products/5.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/3.png?width=283&height=306&x=571&y=284\"]', 'Sponge Packing', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">A&nbsp;</span><strong style=\"box-sizing: border-box; font-weight: 700; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">rubber washer</strong><span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">&nbsp;is a ring made of&nbsp;rubber&nbsp;used in mechanical devices. It is used to prevent vibration from spreading from one part to another, reducing the noise le</span></span>​</div>', '[\"Natural Rubber\",\"Silicon Rubber\",\"Fluro Carbon (Viton Rubber)\",\"Nitrile Rubber (NBR)\",\"Nitrile PVC (NBR PVC)\",\"Chloroprene Rubber (Neoprene)\",\"Polyurethane Rubber\",\"Ethylene Propylene Diene Monomer (EPDM)\"]', '[\"Packaging\",\"Agricultural\",\"Automobile\",\"Construction\",\"Home Appliances\",\"Engineering\",\"Plastic Industry\",\"Pharmaceuticals\",\"Chemicals\"]', '[\"Customized\"]', '[1,2]', '::1', 1, 'Sponge Packing', 'High-quality stainless steel pipes available in various grades and sizes for industrial applications.', '2026-02-16 15:29:12', '2026-02-16 15:29:12'),
(10, 'Rubber Specilised Compound', '<div><span style=\"font-size: 16px;\">​</span></div><p style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-p', 'rubber-specilised-compound', 7, '[\"images/products/6.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/6.png?width=283&height=306&x=571&y=284\"]', 'Rubber Specilised Compound', '<div><br></div><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">We manufacture specialized compound required by various industries.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">We have In- house compounding facilities. Hence, we can provide specialized and customized compounds for fulfilling the requirements of the&nbsp;rubber compound.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">We have employed Skilled and experienced Rubber technologist to design the compound as per requirements of the customer.</span></p>', '[\"Silicon Rubber\",\"Fluro Carbon (Viton Rubber)\",\"Polyurethane Rubber\",\"Ethylene Propylene Diene Monomer (EPDM)\"]', '[\"Automobile\",\"Rubber Industries\",\"Jewelry Manufacturer\"]', '[\"Minimum- 1000 Kgs\"]', '', '::1', 1, 'Rubber Specilised Compound', 'We manufacture specialized compound required by various industries.\n\nWe have In- house compounding facilities. Hence, we can provide specialized and customized compounds for fulfilling the requirements of the rubber compound.\n\nWe have employed Skilled and experienced Rubber technologist to design the compound as per requirements of the customer.', '2026-02-23 16:24:51', '2026-02-23 16:24:51'),
(11, 'Rubber Grommet', '<div><br></div><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255)', 'rubber-grommet', 9, '[\"images/products/8.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/8.png?width=283&height=306&x=571&y=284\"]', 'Rubber Grommet', '<div><br></div><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">A grommet&nbsp;is usually inserted in holes in certain materials in order to protect, improve friction or seal cables passing through it, from a possible mechanical or chemical attack.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">A&nbsp;<strong style=\"box-sizing: border-box; font-weight: 700;\">rubber grommet</strong>is made of a resilient material (typically rubber), with the molding designed to hold it in place, so as to help to absorb vibrations.</span></p>', '[\n    \"Natural Rubber\",\n    \"Silicon Rubber\",\n    \"Fluro Carbon (Viton Rubber)\",\n    \"Nitrile Rubber (NBR)\",\n    \"Chloroprene Rubber (Neoprene)\",\n    \"Polyurethane Rubber\",\n    \"Ethylene Propylene Diene Monomer (EPDM)\"\n  ]', '[\n    \"Packaging\",\n    \"Agricultural\",\n    \"Automobile\",\n    \"Construction\",\n    \"Home Appliances\",\n    \"Engineering\",\n    \"Plastic Industry\",\n    \"Pharmaceuticals\",\n    \"Chemicals\"\n  ]', '[\"Customized\",\"\",\"\",\"\",\"\",\"\",\"\"]', '', '::1', 1, 'Rubber Grommet', 'A grommet is usually inserted in holes in certain materials in order to protect, improve friction or seal cables passing through it, from a possible mechanical or chemical attack.\n\nA rubber grommet is made of a resilient material (typically rubber), with the molding designed to hold it in place, so as to help to absorb vibrations.', '2026-02-23 16:33:01', '2026-02-23 16:33:01'),
(12, ' Rubber legs for Machines, Furniture', '<div><span style=\"font-size: 16px;\">​<br></span></div>', 'rubber-legs-for-machines-furniture', 10, '[\"images/products/7.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/7.png?width=283&height=306&x=571&y=284\"]', ' Rubber legs for Machines, Furniture', '<div><span style=\"font-size: 16px;\">​<br></span></div><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">We manufacture wide range for rubber legs used in furniture,&nbsp;equipment, machines etc.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">Rubber legs provide grip to the product in which it is used.</span></p>', '[\n    \"Natural Rubber\",\n    \"Silicon Rubber\",\n    \"Nitrile Rubber (NBR)\",\n    \"Chloroprene Rubber (Neoprene)\",\n    \"Polyurethane Rubber\",\n    \"Ethylene Propylene Diene Monomer (EPDM)\"\n  ]', ' [\n    \"Home Appliances\",\n    \"Pharmaceuticals\"\n  ]', '[\n    \"Customized\"\n  ]', '', '::1', 1, ' Rubber legs for Machines, Furniture', 'We manufacture wide range for rubber legs used in furniture, equipment, machines etc.\n\nRubber legs provide grip to the product in which it is used.', '2026-02-23 16:35:00', '2026-02-23 16:35:00'),
(13, 'Cutting Gasket Ring', '<div><span style=\"font-size: 16px;\">​<br></span></div>', 'cutting-gasket-ring', 11, '[\"images/products/9.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/9.png?width=283&height=306&x=571&y=284\"]', 'Cutting Gasket Ring', '<div><span style=\"font-size: 16px;\">​<br></span></div><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">A&nbsp;<strong>Gasket</strong>&nbsp;is a&nbsp;mechanical seal&nbsp;which fills the space between two or more mating surfaces, generally to prevent leakage from or into the joined objects while under&nbsp;compression.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">We manufacture a wide range of cutting gaskets rings used in various industries.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">We have automated precision cutting machine specially developed and designed for precision cutting.</span></p>', '[\"Silicon Rubber\",\"Nitrile Rubber (NBR)\"]', '[\"Packaging\",\"Home Appliances\"]', '[\"Max OD - 8 Inches\",\"\"]', '', '::1', 1, 'Cutting Gasket Ring', 'A Gasket is a mechanical seal which fills the space between two or more mating surfaces, generally to prevent leakage from or into the joined objects while under compression.\n\nWe manufacture a wide range of cutting gaskets rings used in various industries.\n\nWe have automated precision cutting machine specially developed and designed for precision cutting.\n\n ', '2026-02-23 16:43:29', '2026-02-23 16:43:29'),
(14, 'Sprinklers Rings', '<div><span style=\"font-size: 16px;\">​<br></span></div><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: norma', 'sprinklers-rings', 12, '[\"images/products/10.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/10.png?width=283&height=306&x=571&y=284\"]', 'Sprinklers Rings', '<div><br></div><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">We manufacture Sprinklers rubber rings for various agricultural based industries.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">Sprinkler rings can be manufactured in various sizes as per the requirement of the buyer.</span></p>', '[\"Natural Rubber\", \"Ethylene Propylene Diene Monomer (EPDM)\"]', '[\"Agricultural\"]', '[\"75mm\", \"90mm\"]', '', '::1', 1, 'Sprinklers Rings', 'We manufacture Sprinklers rubber rings for various agricultural based industries.\n\nSprinkler rings can be manufactured in various sizes as per the requirement of the buyer.', '2026-02-23 16:52:32', '2026-02-23 16:52:32'),
(15, 'Rubber Caps', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-sty', 'rubber-caps', 13, '[\"images/products/11.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/11.png?width=283&height=306&x=571&y=284\"]', 'Rubber Caps', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">Rubber caps are widely used in pharma industries and home appliances.</span></span>​<br></div>', '[\"Natural Rubber\", \"Silicon Rubber\", \"Nitrile Rubber (NBR)\"]', ' [\"Home Appliances\", \"Pharmaceuticals\"]', '[\"Customized\"]', '', '::1', 1, 'Rubber Caps', 'Rubber caps are widely used in pharma industries and home appliances.', '2026-02-23 16:57:43', '2026-02-23 16:57:43'),
(16, 'Rubber Cords', '<div><br></div><p style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-sla', 'rubber-cords', 13, '[\"images/products/12.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/12.png?width=283&height=306&x=571&y=284\"]', 'Rubber Cords', '<div><br></div><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">Rubber Cords are used in wide range of sealing applications for outer lid gaskets for sealing cases.</p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">We provide cords in various hardness as per requirement. Some of the solid cords are states as under</p><ul><li style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-slashed-zero: ; --tw-numeric-figure: ; --tw-numeric-spacing: ; --tw-numeric-fraction: ; --tw-ring-inset: ; --tw-ring-offset-width: 0px; --tw-ring-offset-color: #fff; --tw-ring-color: rgb(59 130 246 / .5); --tw-ring-offset-shadow: 0 0 #0000; --tw-ring-shadow: 0 0 #0000; --tw-shadow: 0 0 #0000; --tw-shadow-colored: 0 0 #0000; --tw-blur: ; --tw-brightness: ; --tw-contrast: ; --tw-grayscale: ; --tw-hue-rotate: ; --tw-invert: ; --tw-saturate: ; --tw-sepia: ; --tw-drop-shadow: ; --tw-backdrop-blur: ; --tw-backdrop-brightness: ; --tw-backdrop-contrast: ; --tw-backdrop-grayscale: ; --tw-backdrop-hue-rotate: ; --tw-backdrop-invert: ; --tw-backdrop-opacity: ; --tw-backdrop-saturate: ; --tw-backdrop-sepia: ; --tw-contain-size: ; --tw-contain-layout: ; --tw-contain-paint: ; --tw-contain-style: ; -webkit-user-drag: none; overflow: visible; font-family: inherit; font-size: inherit; color: inherit; display: list-item; text-align: -webkit-match-parent; margin-bottom: 5px; line-height: 24px;\">Hard rubber cords</li><li style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-slashed-zero: ; --tw-numeric-figure: ; --tw-numeric-spacing: ; --tw-numeric-fraction: ; --tw-ring-inset: ; --tw-ring-offset-width: 0px; --tw-ring-offset-color: #fff; --tw-ring-color: rgb(59 130 246 / .5); --tw-ring-offset-shadow: 0 0 #0000; --tw-ring-shadow: 0 0 #0000; --tw-shadow: 0 0 #0000; --tw-shadow-colored: 0 0 #0000; --tw-blur: ; --tw-brightness: ; --tw-contrast: ; --tw-grayscale: ; --tw-hue-rotate: ; --tw-invert: ; --tw-saturate: ; --tw-sepia: ; --tw-drop-shadow: ; --tw-backdrop-blur: ; --tw-backdrop-brightness: ; --tw-backdrop-contrast: ; --tw-backdrop-grayscale: ; --tw-backdrop-hue-rotate: ; --tw-backdrop-invert: ; --tw-backdrop-opacity: ; --tw-backdrop-saturate: ; --tw-backdrop-sepia: ; --tw-contain-size: ; --tw-contain-layout: ; --tw-contain-paint: ; --tw-contain-style: ; -webkit-user-drag: none; overflow: visible; font-family: inherit; font-size: inherit; color: inherit; display: list-item; text-align: -webkit-match-parent; margin-bottom: 5px; line-height: 24px;\">Soft Rubber cords</li><li style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-slashed-zero: ; --tw-numeric-figure: ; --tw-numeric-spacing: ; --tw-numeric-fraction: ; --tw-ring-inset: ; --tw-ring-offset-width: 0px; --tw-ring-offset-color: #fff; --tw-ring-color: rgb(59 130 246 / .5); --tw-ring-offset-shadow: 0 0 #0000; --tw-ring-shadow: 0 0 #0000; --tw-shadow: 0 0 #0000; --tw-shadow-colored: 0 0 #0000; --tw-blur: ; --tw-brightness: ; --tw-contrast: ; --tw-grayscale: ; --tw-hue-rotate: ; --tw-invert: ; --tw-saturate: ; --tw-sepia: ; --tw-drop-shadow: ; --tw-backdrop-blur: ; --tw-backdrop-brightness: ; --tw-backdrop-contrast: ; --tw-backdrop-grayscale: ; --tw-backdrop-hue-rotate: ; --tw-backdrop-invert: ; --tw-backdrop-opacity: ; --tw-backdrop-saturate: ; --tw-backdrop-sepia: ; --tw-contain-size: ; --tw-contain-layout: ; --tw-contain-paint: ; --tw-contain-style: ; -webkit-user-drag: none; overflow: visible; font-family: inherit; font-size: inherit; color: inherit; display: list-item; text-align: -webkit-match-parent; margin-bottom: 5px; line-height: 24px;\">Sponge cords<br></li></ul><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">As per requirement cords are available in many dimensions and lengt<span style=\"font-size: 16px;\">h.</span></p>', '[\"Natural Rubber\", \"Silicon Rubber\", \"Nitrile Rubber (NBR)\", \"Polyurethane Rubber\", \"Ethylene Propylene Diene Monomer (EPDM)\"]', ' [\"Packaging\", \"Home Appliances\", \"Engineering\", \"Plastic Industry\", \"Chemicals\"]', '[]', '', '::1', 1, '', '', '2026-02-23 17:01:34', '2026-02-23 17:01:34'),
(17, 'Rubber Roller', '<p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decorati', 'rubber-roller', 14, '[\"images/products/13.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/13.png?width=283&height=306&x=571&y=284\"]', 'Rubber Roller', '<div><span style=\"font-size: 16px;\">​<br></span></div><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">Rubber Rollers are widely attached in Flexible Packaging, Paper and Textile Industries.</span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">Rubber roller are used in roller conveyer to enhance griping and reduce damages on metal roller.</span></p>', '[\"Natural Rubber\", \"Silicon Rubber\", \"Nitrile Rubber (NBR)\", \"Ethylene Propylene Diene Monomer (EPDM)\"]', '[\"Engineering\", \"Plastic Industry\"]', '[\"Max size- Length - 32 Inch, OD - 300 mm\"]', '', '::1', 1, 'Rubber Roller', 'Rubber Rollers are widely attached in Flexible Packaging, Paper and Textile Industries.\n\nRubber roller are used in roller conveyer to enhance griping and reduce damages on metal roller.', '2026-02-23 17:05:42', '2026-02-23 17:05:42'),
(19, 'Solid Rubber Rods', '<div><br></div><p><span style=\"font-size: 16px;\">Solid Rubber Rods are durable and versatile rubber products manufactured from high-quality elastomer compounds to deliver excellent strength, flexibility, and wear resistance. They are designed for applications where reliable performance and long service life are essential.</span></p><p><span style=\"font-size: 16px;\">These rods are available in different rubber materials such as <strong>Natural Rubber, Silicone Rubber, Nitrile Rubber (NBR), EPDM, ', 'solid-rubber-rods', 15, '[\"images/products/14.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/14.png?width=283&height=306&x=571&y=284\"]', 'Solid Rubber Rods', '<div><span style=\"font-size: 16px;\">​<br></span></div><p><span style=\"font-size: 16px;\">Solid Rubber Rods are durable and versatile rubber products manufactured from high-quality elastomer compounds to deliver excellent strength, flexibility, and wear resistance. They are designed for applications where reliable performance and long service life are essential.</span></p><p><span style=\"font-size: 16px;\">These rods are available in different rubber materials such as <strong>Natural Rubber, Silicone Rubber, Nitrile Rubber (NBR), EPDM, Viton, and Polyurethane</strong>, allowing suitability for oil resistance, chemical exposure, temperature variations, and outdoor environments.</span></p>', '[\n    \"Silicon Rubber\"\n  ]', '[\n    \"Pharmaceuticals\",\n    \"Chemicals\",\n    \"Jewelry Manufacturer\"\n  ]', '[]', '', '::1', 1, 'Solid Rubber Rods', 'Solid Rubber Rods are durable and versatile rubber products manufactured from high-quality elastomer compounds to deliver excellent strength, flexibility, and wear resistance. They are designed for applications where reliable performance and long service life are essential.\n\nThese rods are available in different rubber materials such as Natural Rubber, Silicone Rubber, Nitrile Rubber (NBR), EPDM, Viton, and Polyurethane, allowing suitability for oil resistance, chemical exposure, temperature variations, and outdoor environments.', '2026-02-23 17:11:36', '2026-02-23 17:11:36');
INSERT INTO `product_category` (`category_id`, `cat_name`, `short_des`, `product_cat_slug`, `sort_order`, `cat_image`, `banner_image`, `banner_details_image`, `cat_title`, `cat_des`, `cat_materials`, `cat_industries`, `cat_size`, `related_cat`, `ip`, `status`, `meta_title`, `meta_des`, `created_at`, `updated_at`) VALUES
(20, 'Rubber Sheets', '<div><br></div><ul style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-sl', 'rubber-sheets', 15, '[\"images/products/19.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/19.png?width=283&height=306&x=571&y=284\"]', 'Rubber Sheets', '<div><br></div><ul><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Natural Rubber use for Packing and Gasket</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Neoprene use for Petrola, Acid &amp; Chemical Resistance</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">EPDM excellent for Heat , Weather &amp; Ozone Resistance</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Butyle excellent for acid and oxidizing chemicals</li></ul>', '[\"Natural Rubber\", \"Silicon Rubber\", \"Fluro Carbon (Viton Rubber)\", \"Nitrile Rubber (NBR)\", \"Nitrile PVC (NBR PVC)\", \"Chloroprene Rubber (Neoprene)\", \"Polyurethane Rubber\", \"Ethylene Propylene Diene Monomer (EPDM)\"]', '[\"Packaging\", \"Agricultural\", \"Automobile\", \"Construction\", \"Home Appliances\", \"Engineering\", \"Plastic Industry\", \"Pharmaceuticals\", \"Printing Industry\", \"Chemicals\"]', '[\"1.5mm to 25mm - 1000mm Width X Long Length - Black\", \"1.5mm to 25mm - 1200mm Width X Long Length - Black\", \"1.5mm to 25mm - 1500mm Width X Long Length - Black\", \"1.5mm to 25mm - 2000mm Width X Long Length - Black\"]', '', '::1', 1, 'Rubber Sheets', 'Natural Rubber use for Packing and Gasket\nNeoprene use for Petrola, Acid & Chemical Resistance\nEPDM excellent for Heat , Weather & Ozone Resistance\nButyle excellent for acid and oxidizing chemicals', '2026-02-23 17:15:06', '2026-02-23 17:15:06'),
(21, 'INSULATING MAT FOR ELECTRICAL PURPOSE: IS 15652: 2006', '<div><br></div><div style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-s', 'insulating-mat-for-electrical-purpose-is-15652-2006', 16, '[\"images/products/16.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/16.png?width=283&height=306&x=571&y=284\"]', 'INSULATING MAT FOR ELECTRICAL PURPOSE: IS 15652: 2006', '<div><span style=\"font-size: 16px;\">​<br></span></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">ISI mark Insulation Mats are used in substation, power plants, for ï€‚oor covering below control<br style=\"box-sizing: border-box;\">panels to provide the safety of workman due to possible leakage of current</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Conï€rming to IS 15652: 2006 (Superseding IS: 5424-1969)</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">For Both AC and DC application</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Flame Retardant</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">High Tensile Strength and Elongation properties</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Finish: One Side Plain other side patterned</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Tensile Strength: 15N/mm2 (min.)</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Elongation at Break: 250% (min.)</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Leakage Current: 10 mA (max.)</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Working Temperature: -10°C to 55°C</li></ul>', '[]', '[]', '[]', '', '::1', 1, 'INSULATING MAT FOR ELECTRICAL PURPOSE: IS 15652: 2006', 'ISI mark Insulation Mats are used in substation, power plants, for ï€‚oor covering below control\npanels to provide the safety of workman due to possible leakage of current\nConï€rming to IS 15652: 2006 (Superseding IS: 5424-1969)\nFor Both AC and DC application\nFlame Retardant\nHigh Tensile Strength and Elongation properties\nFinish: One Side Plain other side patterned\nTensile Strength: 15N/mm2 (min.)\nElongation at Break: 250% (min.)\nLeakage Current: 10 mA (max.)\nWorking Temperature: -10°C to 55°C', '2026-02-24 10:33:07', '2026-02-24 10:33:07'),
(22, 'RUBBER CHECKER SHEET: IS 5424: 1969', '<div><br></div><div style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-s', 'rubber-checker-sheet-is-5424-1969', 17, '[\"images/products/17.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/17.png?width=283&height=306&x=571&y=284\"]', 'RUBBER CHECKER SHEET: IS 5424: 1969', '<div><span style=\"font-size: 16px;\">​<br></span></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Rubber Checker Sheet used in substation, power plants, for ï€‚oor covering below control<br style=\"box-sizing: border-box;\">panels to provide the safety of workman due to possible leakage of current</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Tensile strength : 50 Kg/cm2 (min.)</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Elongation at Break : 250% (min.)</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Leakage Current : 10 mA (max.)</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Water Absorption : 4% (max.)</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Compression Set : 10% (max.)</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Ageing Properties at 70±1°C for 168 hours. : a) T.S.:±10% - 25% change (max.) b) E.B.: ±10% - 25% change (max.)</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Working Temperature : 0°C to 55°C</li></ul>', '[]', '[]', '[]', '', '::1', 1, 'RUBBER CHECKER SHEET: IS 5424: 1969', 'Rubber Checker Sheet used in substation, power plants, for ï€‚oor covering below control\npanels to provide the safety of workman due to possible leakage of current\nTensile strength : 50 Kg/cm2 (min.)\nElongation at Break : 250% (min.)\nLeakage Current : 10 mA (max.)\nWater Absorption : 4% (max.)\nCompression Set : 10% (max.)\nAgeing Properties at 70±1°C for 168 hours. : a) T.S.:±10% - 25% change (max.) b) E.B.: ±10% - 25% change (max.)\nWorking Temperature : 0°C to 55°C\n ', '2026-02-24 10:39:46', '2026-02-24 10:39:46'),
(23, 'CORK SHEET', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-sty', 'cork-sheet', 18, '[\"images/products/18.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/18.png?width=283&height=306&x=571&y=284\"]', 'CORK SHEET', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">Cork Sheet could be used under strongly alkaline, acidic ,</span><br style=\"box-sizing: border-box; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">transformer oil, pharmaceutical industry and food industry . Cork</span><br style=\"box-sizing: border-box; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">sheet are also used in automobile engines, electrical control</span><br style=\"box-sizing: border-box; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">switched &amp; cable boxes.</span></span>​<br></div>', '[]', '[]', '[\n  \"Thickness: 1mm to 50mm | Size: 600mm Width X 900mm Length | Color: Natural\",\n  \"Thickness: 1mm to 50mm | Size: 1000mm Width X 900mm Length | Color: Natural\"\n]', '', '::1', 1, 'CORK SHEET', 'Cork Sheet could be used under strongly alkaline, acidic ,\ntransformer oil, pharmaceutical industry and food industry . Cork\nsheet are also used in automobile engines, electrical control\nswitched & cable boxes.', '2026-02-24 10:52:04', '2026-02-24 10:52:04'),
(24, 'SHOT BLASTING SHEET', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-sty', 'shot-blasting-sheet', 19, '[\"images/products/19.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/19.png?width=283&height=306&x=571&y=284\"]', 'SHOT BLASTING SHEET', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">Shot blasting is used in almost every industry that uses metal,</span><br style=\"box-sizing: border-box; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">including aerospace, automotive, construction, foundry,</span><br style=\"box-sizing: border-box; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">shipbuilding, rail, and many others</span></span>​<br></div>', '[]', '[]', '[\n  \"Thickness: 2mm to 15mm | Size: 1200mm Width X Long Length | Color: Black\",\n  \"Thickness: 1mm to 50mm | Size: 1500mm Width X Long Length | Color: Black\"\n]', '', '::1', 1, 'SHOT BLASTING SHEET', 'Shot blasting is used in almost every industry that uses metal,\nincluding aerospace, automotive, construction, foundry,\nshipbuilding, rail, and many others', '2026-02-24 10:56:03', '2026-02-24 10:56:03'),
(25, 'SPONGE SHEET', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-sty', 'sponge-sheet', 20, '[\"images/products/20.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/20.png?width=283&height=306&x=571&y=284\"]', 'SPONGE SHEET', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">Use in industrial, automotive and appliance gasketing processes</span><br style=\"box-sizing: border-box; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">and offering outstanding resistance to ageing, weathering.</span><br style=\"box-sizing: border-box; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">Extensively used in packaging panel boards as well</span></span>​<br></div>', '[]', '[]', '[\n  \"Thickness: 3mm to 25mm | Size: 600mm Width X 900mm Long | Color: Grey\",\n  \"Thickness: 3mm to 25mm | Size: 1000mm Width X 2000mm Long | Color: Grey\"\n]', '', '::1', 1, 'SPONGE SHEET', 'Use in industrial, automotive and appliance gasketing processes\nand offering outstanding resistance to ageing, weathering.\nExtensively used in packaging panel boards as well', '2026-02-24 10:58:56', '2026-02-24 10:58:56'),
(26, 'SILICON RUBBER SHEET', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-sty', 'silicon-rubber-sheet', 21, '[\"images/products/21.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/21.png?width=283&height=306&x=571&y=284\"]', 'SILICON RUBBER SHEET', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">Silicon Rubber is recommended for use at extra high temperature</span><br style=\"box-sizing: border-box; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">between -80°C to 300°C. Silicon Rubber used in Pharmaceuticals,</span><br style=\"box-sizing: border-box; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">Medical and Food Processing industries</span></span>​<br></div>', '[\n    \"Silicon Rubber\"\n  ]', '[]', '[\n    \"Thickness: 1mm to 10mm | Size: 1200mm Width X 2000mm Length | Color: Red/White/\",\n    \"Thickness: 1mm to 10mm | Size: 1200mm Width X Long Length | Color: Milky Transparent/Red/White/\"\n  ]', '', '::1', 1, 'SILICON RUBBER SHEET', 'Silicon Rubber is recommended for use at extra high temperature\nbetween -80°C to 300°C. Silicon Rubber used in Pharmaceuticals,\nMedical and Food Processing industries', '2026-02-24 11:02:24', '2026-02-24 11:02:24'),
(27, 'HIGH PRESSURE SHEET', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-sty', 'high-pressure-sheet', 22, '[\"images/products/22.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/22.png?width=283&height=306&x=571&y=284\"]', 'HIGH PRESSURE SHEET', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">High pressure rubber sheet are used for application under extra high</span><br style=\"box-sizing: border-box; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">air pressure and water pressure such as in petrochemical industries,</span><br style=\"box-sizing: border-box; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">dams, water, treatment plants, steel and cement plants. High</span><br style=\"box-sizing: border-box; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">Pressure sheet also uses under machine packing and ï€‚ooring.</span></span>​<br></div>', '[]', '[]', '[\n  \"Thickness: 1mm to 10mm | Size: 1200mm Width X Long Length | Color: Black\"\n]', '', '::1', 1, 'HIGH PRESSURE SHEET', 'High pressure rubber sheet are used for application under extra high\nair pressure and water pressure such as in petrochemical industries,\ndams, water, treatment plants, steel and cement plants. High\nPressure sheet also uses under machine packing and ï€‚ooring.', '2026-02-24 11:05:04', '2026-02-24 11:05:04'),
(28, 'WHITE FOOD GRADE SHEET', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-sty', 'white-food-grade-sheet', 23, '[\"images/products/23.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/23.png?width=283&height=306&x=571&y=284\"]', 'WHITE FOOD GRADE SHEET', '<div><span style=\"font-size: 16px;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">White Food Grade Sheet used for food, beverages and</span><br style=\"box-sizing: border-box; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\">​<span style=\"color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial; float: none; display: inline !important;\">pharmaceutical where purity of the rubber compound is essential</span></span>​<br></div>', '[]', '[]', '[\n  \"Thickness: 2mm to 15mm | Size: 1200mm Width X Long Length | Color: Black Off White\"\n]', '', '::1', 1, 'WHITE FOOD GRADE SHEET', 'White Food Grade Sheet used for food, beverages and\npharmaceutical where purity of the rubber compound is essential', '2026-02-24 11:07:46', '2026-02-24 11:07:46'),
(29, 'HOLLOW MAT', '<div><span style=\"font-size: 16px;\">​<strong>Holomat Rubber</strong> is a high-performance industrial rubber material known for its excellent durability, flexibility, and resistance to wear and tear. It is widely used in applications where vibration absorption, impact resistance, and load distribution are critical. Holomat rubber offers strong resistance to oils, chemicals, and varying weather conditions, making it suitable for both indoor and outdoor environments. Due to its long service life a', 'hollow-mat', 24, '[\"images/products/24.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/24.png?width=283&height=306&x=571&y=284\"]', 'HOLLOW MAT', '<div><span style=\"font-size: 16px;\">​<strong>Holomat Rubber</strong> is a high-performance industrial rubber material known for its excellent durability, flexibility, and resistance to wear and tear. It is widely used in applications where vibration absorption, impact resistance, and load distribution are critical. Holomat rubber offers strong resistance to oils, chemicals, and varying weather conditions, making it suitable for both indoor and outdoor environments. Due to its long service life and reliable performance, it is commonly used in engineering, construction, automotive, and heavy machinery applications.</span><br></div>', '[]', '[]', '[\n  \"Thickness: 22mm | Size: 4Ft X 2.5 Ft | Color: Black\",\n  \"Thickness: 22mm | Size: 5Ft X 3.25 Ft | Color: Black\",\n  \"Thickness: 22mm | Size: 1Mtr X 1/5 Mtr | Color: Black\"\n]', '', '::1', 1, 'Holomat', 'Holomat Rubber is a high-performance industrial rubber material known for its excellent durability, flexibility, and resistance to wear and tear. It is widely used in applications where vibration absorption, impact resistance, and load distribution are critical. Holomat rubber offers strong resistance to oils, chemicals, and varying weather conditions, making it suitable for both indoor and outdoor environments. Due to its long service life and reliable performance, it is commonly used in engineering, construction, automotive, and heavy machinery applications.', '2026-02-24 11:15:23', '2026-02-24 11:15:23'),
(30, 'CAR FLOORING MAT', '<div><span style=\"font-size: 16px;\">​<strong>Car Flooring Mats</strong> are designed to protect your vehicle’s interior from dirt, dust, water, and wear while enhancing overall comfort and style. Made from high-quality rubber or premium materials, these mats offer excellent durability, anti-skid backing, and easy maintenance. They are precisely shaped to fit vehicle floors, ensuring maximum coverage and safety. Resistant to moisture, stains, and daily wear, car flooring mats help maintain cleanl', 'car-flooring-mat', 24, '[\"images/products/25.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/25.png?width=283&height=306&x=571&y=284\"]', 'CAR FLOORING MAT', '<div><span style=\"font-size: 16px;\">​<strong>Car Flooring Mats</strong> are designed to protect your vehicle’s interior from dirt, dust, water, and wear while enhancing overall comfort and style. Made from high-quality rubber or premium materials, these mats offer excellent durability, anti-skid backing, and easy maintenance. They are precisely shaped to fit vehicle floors, ensuring maximum coverage and safety. Resistant to moisture, stains, and daily wear, car flooring mats help maintain cleanliness and extend the life of your car’s interior, making them ideal for everyday and long-term use.</span><br></div>', '[]', '[]', '[\n  \"Thickness: 1mm to 10mm | Size: 1200mm Width X Long Length | Color: Black\"\n]', '', '::1', 1, 'CAR FLOORING MAT', 'Car Flooring Mats are designed to protect your vehicle’s interior from dirt, dust, water, and wear while enhancing overall comfort and style. Made from high-quality rubber or premium materials, these mats offer excellent durability, anti-skid backing, and easy maintenance. They are precisely shaped to fit vehicle floors, ensuring maximum coverage and safety. Resistant to moisture, stains, and daily wear, car flooring mats help maintain cleanliness and extend the life of your car’s interior, making them ideal for everyday and long-term use.', '2026-02-24 11:17:39', '2026-02-24 11:17:39'),
(31, 'SILICON HIGH TEMPERATURE HOSE', '<div><br></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); ', 'silicon-high-temperature-hose', 25, '[\"images/products/26.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/26.png?width=283&height=306&x=571&y=284\"]', 'SILICON HIGH TEMPERATURE HOSE', '<div>​<br></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Application : For Granulate dryers in the plastic Industries</li></ul><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\">&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;<strong> &nbsp; For Printing Machines, Blowers and Compressors</strong></span></p><p style=\"box-sizing: border-box; margin: 0px 0px 20px; color: rgb(119, 119, 119); line-height: 24px; font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><span style=\"font-size: 16px;\"><strong>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Use as conductor of Hot and Cold Air</strong></span></p><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Material : <strong>Silicon Coated Glass Fabric with Spring Steel Wire and Special Yarn</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Standard Color : <strong>Red</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Temperature Range :<strong> -72°C Approx. to + 260°C Approx.</strong></li></ul>', '[]', '[]', '[\n  \"Size: 25mm to 305mm | Standard Length: 4 Mtr\"\n]', '', '::1', 1, 'SILICON HIGH TEMPERATURE HOSE', 'Application : For Granulate dryers in the plastic Industries\n                              For Printing Machines, Blowers and Compressors\n\n                              Use as conductor of Hot and Cold Air\n\nMaterial : Silicon Coated Glass Fabric with Spring Steel Wire and Special Yarn\nStandard Color : Red\nTemperature Range : -72°C Approx. to + 260°C Approx.', '2026-02-24 11:20:08', '2026-02-24 11:20:08'),
(32, 'PVC SUCTION HOSE', '<div><br></div><div style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-s', 'pvc-suction-hose', 25, '[\"images/products/27.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/27.png?width=283&height=306&x=571&y=284\"]', 'PVC SUCTION HOSE', '<div><span style=\"font-size: 16px;\"><br></span></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Application : <strong>For Delivery of Water , Light Chemicals,</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\"><br style=\"box-sizing: border-box;\">Use in Agricultural, Industrial Applications and Construction</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\"><br></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Material : <strong>PVC</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\"><strong><br></strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Standard Color :<strong> Green / Orange and Parrot Radium / Transparent</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\"><strong><br></strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Temperature Range :<strong> up to +70°C</strong></li></ul>', '[\"PVC\"]', '[\"\"]', '[\"Size: 20mm to 150mm | Standard Length: 30mtr / 50mtr\"]', '', '::1', 1, 'PVC SUCTION HOSE', '\nApplication : For Delivery of Water , Light Chemicals,\nUse in Agricultural, Industrial Applications and Construction\nMaterial : PVC\nStandard Color : Green / Orange and Parrot Radium / Transparent\nTemperature Range : up to +70°C', '2026-02-24 11:25:52', '2026-02-24 11:25:52');
INSERT INTO `product_category` (`category_id`, `cat_name`, `short_des`, `product_cat_slug`, `sort_order`, `cat_image`, `banner_image`, `banner_details_image`, `cat_title`, `cat_des`, `cat_materials`, `cat_industries`, `cat_size`, `related_cat`, `ip`, `status`, `meta_title`, `meta_des`, `created_at`, `updated_at`) VALUES
(33, 'PVC NYLON BRAIDED HOSE', '<div><span style=\"font-size: 16px;\">​<br></span></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal;', 'pvc-nylon-braided-hose', 26, '[\"images/products/28.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/28.png?width=283&height=306&x=571&y=284\"]', 'PVC NYLON BRAIDED HOSE', '<div><span style=\"font-size: 16px;\">​<br></span></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Application : <strong>Use In Pneumatic Air, Heavy Duty Suction and&nbsp;Delivery of water and chemicals</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\"><br></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Material : <strong>PVC</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\"><br></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Standard Color : <strong>Transparent</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\"><br></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Temperature Range : <strong>up to +70°C</strong></li></ul>', '[\"PVC\"]', '[\"\"]', '[\"Size: 6mm to 63mm | Standard Length: 30mtr / 50mtr\"]', '', '::1', 1, 'PVC NYLON BRAIDED HOSE', '​ Application : For Delivery of Water , Light Chemicals,  Use in Agricultural, Industrial Applications and Construction  Material : PVC  Standard Color : Green / Orange and Parrot Radium / Transparent  Temperature Range : up to +70°C', '2026-02-24 11:34:01', '2026-02-24 11:34:01'),
(34, 'HYDRAULIC HOSES AND FITTINGS', '<div><br></div><ul style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-sl', 'hydraulic-hoses-and-fittings', 26, '[\"images/products/29.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/12.png?width=283&height=306&x=571&y=284\"]', 'HYDRAULIC HOSES AND FITTINGS', '<div><br></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><li style=\"box-sizing: border-box; line-height: 24px;\">Application: <strong>For High ,Medium Pressure Hydraulic Oil Lines , Fuel<br style=\"box-sizing: border-box;\">Oil , Gasoline , Water and air</strong></li><li style=\"box-sizing: border-box; line-height: 24px;\"><br></li><li style=\"box-sizing: border-box; line-height: 24px;\">Material: <strong>Black Oil Resistance Synthetic Rubber with High Tensile<br style=\"box-sizing: border-box;\">Steel Wire</strong></li><li style=\"box-sizing: border-box; line-height: 24px;\"><br></li><li style=\"box-sizing: border-box; line-height: 24px;\">Standard Color : <strong>Black</strong></li><li style=\"box-sizing: border-box; line-height: 24px;\"><br></li><li style=\"box-sizing: border-box; line-height: 24px;\">Temperature Range :<strong> -40°C Approx. to + 120°C Approx.</strong></li></ul>', '[\n    \"Synthetic Rubber\"\n  ]', '[]', '[\n    \"Size: 6mm to 75mm | Standard Length: Customized\"\n  ]', '', '::1', 1, 'HYDRAULIC HOSES AND FITTINGS', 'Application: For High ,Medium Pressure Hydraulic Oil Lines , Fuel\nOil , Gasoline , Water and air\n\nMaterial: Black Oil Resistance Synthetic Rubber with High Tensile\nSteel Wire\n\nStandard Color : Black\n\nTemperature Range : -40°C Approx. to + 120°C Approx.', '2026-02-24 11:38:42', '2026-02-24 11:38:42'),
(35, 'PU HOSE WITH COPPER WIRE', '<div><br></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); ', 'pu-hose-with-copper-wire', 26, '[\"images/products/pu_wire.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/pu_wire.png?width=283&height=306&x=571&y=284\"]', 'PU HOSE WITH COPPER WIRE', '<div><span style=\"font-size: 16px;\">​<br></span></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Application : For removal of dust collection equipment</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">For CNC Machining Area</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">For Abrasive Solids such as dust, powder, ï€bers etc</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">For industrial air movement and Fume control</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Material : <strong>Ester polyurethane with spring still wire</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Standard Color : <strong>Transparent</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Temperature Range : <strong>-42°C Approx. to + 90°C Approx</strong>.</li></ul>', '[]', '[]', '[]', '', '::1', 1, 'PU HOSE WITH COPPER WIRE', 'Application : For removal of dust collection equipment\nFor CNC Machining Area\nFor Abrasive Solids such as dust, powder, ï€bers etc\nFor industrial air movement and Fume control\nMaterial : Ester polyurethane with spring still wire\nStandard Color : Transparent\nTemperature Range : -42°C Approx. to + 90°C Approx.', '2026-02-24 11:51:44', '2026-02-24 11:51:44'),
(36, 'EVA HOSE / SWIMMING POOL HOSE / VACUUM CLEANER HOSE', '<div><br></div><div style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-s', 'eva-hose-swimming-pool-hose-vacuum-cleaner-hose', 27, '[\"images/products/31.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/31.png?width=283&height=306&x=571&y=284\"]', 'EVA HOSE / SWIMMING POOL HOSE / VACUUM CLEANER HOSE', '<div><span style=\"font-size: 16px;\">​<br></span></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Application : For Domestic and Industrial Vacuum Cleaners</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">For Cleaning of Swimming Pools</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Material : <strong>Eva</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Standard Color : <strong>Black</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Temperature Range : <strong>-45°C Approx. to + 65°C Approx.</strong></li></ul>', '[\n    \"EVA\"\n  ]', '[]', ' [\n    \"Size: 25mm to 50mm | Standard Length: 20 Mtr\"\n  ]', '', '::1', 1, '​ Application : For Domestic and Industrial Vacuum Cleaners For Cleaning of Swimming Pools Material : Eva Standard Color : Black Temperature Range : -45°C Approx. to + 65°C Approx.', '​ Application : For Domestic and Industrial Vacuum Cleaners For Cleaning of Swimming Pools Material : Eva Standard Color : Black Temperature Range : -45°C Approx. to + 65°C Approx.', '2026-02-24 11:53:47', '2026-02-24 11:53:47'),
(37, 'ALUMINUM FOIL AIR HOSE', '<div><br></div><div style=\"box-sizing: border-box; border-width: 0px; border-style: solid; border-color: rgb(226, 232, 240); --tw-border-spacing-x: 0; --tw-border-spacing-y: 0; --tw-translate-x: 0; --tw-translate-y: 0; --tw-rotate: 0; --tw-skew-x: 0; --tw-skew-y: 0; --tw-scale-x: 1; --tw-scale-y: 1; --tw-pan-x: ; --tw-pan-y: ; --tw-pinch-zoom: ; --tw-scroll-snap-strictness: proximity; --tw-gradient-from-position: ; --tw-gradient-via-position: ; --tw-gradient-to-position: ; --tw-ordinal: ; --tw-s', 'aluminum-foil-air-hose', 28, '[\"images/products/32.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/32.png?width=283&height=306&x=571&y=284\"]', 'ALUMINUM FOIL AIR HOSE', '<div><span style=\"font-size: 16px;\">​<br></span></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Application :For Removal Air Ventilation</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\"><br></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">For Electrical Component Manufacturer</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\"><br></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">For Ventilation Technology, Clean Rooms and</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Electrical Plant</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\"><br></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Material : <strong>Aluminum Foil with Galvanized Steel Bend</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px; font-weight: bold;\"><strong><br></strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Standard Color : <strong>Silver</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\"><br></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Temperature Range : <strong>-20°C Approx. to + 130°C Approx.</strong></li></ul>', '[]', '[]', '[\n  \"Size: 38mm to 200mm | Standard Length: 5 Mtr\"\n]', '', '::1', 1, 'ALUMINUM FOIL AIR HOSE', '​\nApplication :For Removal Air Ventilation\n\nFor Electrical Component Manufacturer\n\nFor Ventilation Technology, Clean Rooms and\nElectrical Plant\n\nMaterial : Aluminum Foil with Galvanized Steel Bend\n\nStandard Color : Silver\n\nTemperature Range : -20°C Approx. to + 130°C Approx.', '2026-02-24 11:57:52', '2026-02-24 11:57:52'),
(38, 'NON TOXIC FOOD GRADE FDA HIGH TEMPERATURE POLYESTER FIBER AND STEEL WIRE HOSE', '<div><br></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); ', 'non-toxic-food-grade-fda-high-temperature-polyester-fiber-and-steel-wire-hose', 28, '[\"images/products/33.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/33.png?width=283&height=306&x=571&y=284\"]', 'NON TOXIC FOOD GRADE FDA HIGH TEMPERATURE POLYESTER FIBER AND STEEL WIRE HOSE', '<div><br></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Application: For Suction and delivery of Food Liquid , Fruit Juices ,<br style=\"box-sizing: border-box;\">Beverages , Wine and Liquid</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">For Suction and delivery of Powder and high abrasive granules</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">To Convey Pharmaceuticals and cosmetic powders , pills and<br style=\"box-sizing: border-box;\">tablets of medicines To Convey Food , Flours and Grains, Sugar,<br style=\"box-sizing: border-box;\">Salt and Dry fruits</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Material: <strong>Food Grade Plasticized PVC</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Standard Color : <strong>Transparent</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Temperature Range : <strong>-5°C Approx. to + 90°C Approx.</strong></li></ul>', '[\"PVC\"]', '[\"\"]', '[\"Size: 25mm to 75mm | Standard Length: 30 Mtr\"]', '', '::1', 1, 'NON TOXIC FOOD GRADE FDA HIGH TEMPERATURE POLYESTER FIBER AND STEEL WIRE HOSE', 'Application: For Suction and delivery of Food Liquid , Fruit Juices ,\nBeverages , Wine and Liquid\nFor Suction and delivery of Powder and high abrasive granules\nTo Convey Pharmaceuticals and cosmetic powders , pills and\ntablets of medicines To Convey Food , Flours and Grains, Sugar,\nSalt and Dry fruits\nMaterial: Food Grade Plasticized PVC\nStandard Color : Transparent\nTemperature Range : -5°C Approx. to + 90°C Approx.', '2026-02-24 12:04:28', '2026-02-24 12:04:28'),
(39, 'PVC FLEXIBLE DUCT HOSE PIPE', '<div><br></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); ', 'pvc-flexible-duct-hose-pipe', 28, '[\"images/products/34.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/34.png?width=283&height=306&x=571&y=284\"]', 'PVC FLEXIBLE DUCT HOSE PIPE', '<div><span style=\"font-size: 16px;\">​<br></span></div><ul style=\"box-sizing: border-box; margin-top: 0px; margin-bottom: 10px; color: rgb(119, 119, 119); font-family: &quot;Open Sans&quot;, Arial, sans-serif; font-size: 14px; font-style: normal; font-variant-ligatures: normal; font-variant-caps: normal; font-weight: 400; letter-spacing: normal; orphans: 2; text-align: start; text-indent: 0px; text-transform: none; widows: 2; word-spacing: 0px; -webkit-text-stroke-width: 0px; white-space: normal; background-color: rgb(255, 255, 255); text-decoration-thickness: initial; text-decoration-style: initial; text-decoration-color: initial;\"><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Application : For Dust and Powder Collection . Vacuum Cleaning</li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Material : <strong>PVC</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Standard Color : <strong>Grey</strong></li><li style=\"box-sizing: border-box; line-height: 24px; font-size: 16px;\">Temperature Range :<strong> up to +70°C</strong></li></ul>', '[\"PVC\"]', '[]', '[\n  \"Size: 20mm to 250mm | Standard Length: 30mtr / 15mtr / 10mtr\"\n]', '', '::1', 1, 'PVC FLEXIBLE DUCT HOSE PIPE', 'Application : For Dust and Powder Collection . Vacuum Cleaning\nMaterial : PVC\nStandard Color : Grey\nTemperature Range : up to +70°C', '2026-02-24 12:07:49', '2026-02-24 12:07:49'),
(40, 'WEVELLER RUBBER ELEMENT (AL)', '<div><span style=\"font-size: 16px;\">​Weveller Rubber Element (AL) is a precision-engineered rubber component designed for effective vibration control, shock absorption, and load balancing in industrial applications. Manufactured using high-quality elastomer compounds with an aluminum (AL) bonding or housing, it provides excellent strength, stability, and long service life. This rubber element offers strong resistance to wear, fatigue, oil, and environmental conditions, making it ideal for use in', 'weveller-rubber-element-al-', 29, '[\"images/products/35.png?width=283&height=306&x=571&y=284\"]', '[\"images/banner_image/about_banner.png?width=763&height=219&x=1539&y=257\"]', '[\"images/products/35.png?width=283&height=306&x=571&y=284\"]', 'WEVELLER RUBBER ELEMENT (AL)', '<div><span style=\"font-size: 16px;\">​<strong>Weveller Rubber Element (AL)</strong> is a precision-engineered rubber component designed for effective vibration control, shock absorption, and load balancing in industrial applications. Manufactured using high-quality elastomer compounds with an aluminum (AL) bonding or housing, it provides excellent strength, stability, and long service life. This rubber element offers strong resistance to wear, fatigue, oil, and environmental conditions, making it ideal for use in machinery, compressors, generators, and heavy-duty equipment within the rubber and engineering industries. Its reliable performance helps reduce noise, minimize mechanical stress, and improve overall equipment efficiency.</span><br></div>', '[\n    \"Natural Rubber\"\n  ]', ' [\n    \"Automobile\"\n  ]', '[]', '', '::1', 1, 'WEVELLER RUBBER ELEMENT (AL)', 'Weveller Rubber Element (AL) is a precision-engineered rubber component designed for effective vibration control, shock absorption, and load balancing in industrial applications. Manufactured using high-quality elastomer compounds with an aluminum (AL) bonding or housing, it provides excellent strength, stability, and long service life. This rubber element offers strong resistance to wear, fatigue, oil, and environmental conditions, making it ideal for use in machinery, compressors, generators, and heavy-duty equipment within the rubber and engineering industries. Its reliable performance helps reduce noise, minimize mechanical stress, and improve overall equipment efficiency.', '2026-02-24 12:10:24', '2026-02-24 12:10:24');

-- --------------------------------------------------------

--
-- Table structure for table `product_category_map`
--

CREATE TABLE `product_category_map` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `category_id` int(11) NOT NULL,
  `status` tinyint(4) NOT NULL,
  `ip` varchar(30) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `product_category_map`
--

INSERT INTO `product_category_map` (`id`, `product_id`, `category_id`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(2, 12, 4, 1, '::1', '2026-02-21 15:27:04', '2026-02-21 15:27:04'),
(5, 12, 4, 1, '::1', '2026-02-21 15:28:37', '2026-02-21 15:28:37'),
(8, 12, 4, 1, '::1', '2026-02-21 15:33:11', '2026-02-21 15:33:11'),
(10, 12, 2, 1, '::1', '2026-02-21 15:38:38', '2026-02-21 15:38:38'),
(11, 12, 3, 1, '::1', '2026-02-21 15:38:38', '2026-02-21 15:38:38'),
(12, 12, 9, 1, '::1', '2026-02-21 15:39:06', '2026-02-21 15:39:06'),
(13, 2, 2, 1, '::1', '2026-02-23 14:26:55', '2026-02-23 14:26:55'),
(20, 1, 3, 1, '::1', '2026-02-23 14:38:15', '2026-02-23 14:38:15'),
(25, 1, 1, 1, '::1', '2026-02-24 12:24:06', '2026-02-24 12:24:06'),
(26, 1, 9, 1, '::1', '2026-02-24 12:24:06', '2026-02-24 12:24:06'),
(27, 1, 11, 1, '::1', '2026-02-24 12:24:06', '2026-02-24 12:24:06'),
(28, 1, 12, 1, '::1', '2026-02-24 12:24:06', '2026-02-24 12:24:06'),
(29, 1, 14, 1, '::1', '2026-02-24 12:24:06', '2026-02-24 12:24:06'),
(30, 1, 15, 1, '::1', '2026-02-24 12:24:06', '2026-02-24 12:24:06'),
(31, 1, 16, 1, '::1', '2026-02-24 12:24:06', '2026-02-24 12:24:06'),
(32, 1, 17, 1, '::1', '2026-02-24 12:24:06', '2026-02-24 12:24:06'),
(33, 1, 20, 1, '::1', '2026-02-24 12:24:06', '2026-02-24 12:24:06'),
(34, 1, 25, 1, '::1', '2026-02-24 12:24:06', '2026-02-24 12:24:06'),
(35, 2, 1, 1, '::1', '2026-02-24 12:26:59', '2026-02-24 12:26:59'),
(36, 2, 4, 1, '::1', '2026-02-24 12:26:59', '2026-02-24 12:26:59'),
(37, 2, 9, 1, '::1', '2026-02-24 12:26:59', '2026-02-24 12:26:59'),
(38, 2, 10, 1, '::1', '2026-02-24 12:27:00', '2026-02-24 12:27:00'),
(39, 2, 11, 1, '::1', '2026-02-24 12:27:00', '2026-02-24 12:27:00'),
(40, 2, 12, 1, '::1', '2026-02-24 12:27:00', '2026-02-24 12:27:00'),
(41, 2, 13, 1, '::1', '2026-02-24 12:27:00', '2026-02-24 12:27:00'),
(42, 2, 15, 1, '::1', '2026-02-24 12:27:00', '2026-02-24 12:27:00'),
(43, 2, 16, 1, '::1', '2026-02-24 12:27:00', '2026-02-24 12:27:00'),
(44, 2, 17, 1, '::1', '2026-02-24 12:27:00', '2026-02-24 12:27:00'),
(45, 2, 19, 1, '::1', '2026-02-24 12:27:00', '2026-02-24 12:27:00'),
(46, 2, 20, 1, '::1', '2026-02-24 12:27:00', '2026-02-24 12:27:00'),
(47, 3, 1, 1, '::1', '2026-02-24 12:28:05', '2026-02-24 12:28:05'),
(48, 3, 4, 1, '::1', '2026-02-24 12:28:05', '2026-02-24 12:28:05'),
(49, 3, 9, 1, '::1', '2026-02-24 12:28:05', '2026-02-24 12:28:05'),
(50, 3, 10, 1, '::1', '2026-02-24 12:28:05', '2026-02-24 12:28:05'),
(51, 3, 11, 1, '::1', '2026-02-24 12:28:05', '2026-02-24 12:28:05'),
(52, 3, 20, 1, '::1', '2026-02-24 12:28:05', '2026-02-24 12:28:05'),
(53, 4, 1, 1, '::1', '2026-02-24 12:29:14', '2026-02-24 12:29:14'),
(54, 4, 2, 1, '::1', '2026-02-24 12:29:14', '2026-02-24 12:29:14'),
(55, 4, 3, 1, '::1', '2026-02-24 12:29:14', '2026-02-24 12:29:14'),
(56, 4, 4, 1, '::1', '2026-02-24 12:29:14', '2026-02-24 12:29:14'),
(57, 4, 9, 1, '::1', '2026-02-24 12:29:14', '2026-02-24 12:29:14'),
(58, 4, 11, 1, '::1', '2026-02-24 12:29:14', '2026-02-24 12:29:14'),
(59, 4, 12, 1, '::1', '2026-02-24 12:29:14', '2026-02-24 12:29:14'),
(60, 4, 13, 1, '::1', '2026-02-24 12:29:14', '2026-02-24 12:29:14'),
(61, 4, 15, 1, '::1', '2026-02-24 12:29:14', '2026-02-24 12:29:14'),
(62, 4, 16, 1, '::1', '2026-02-24 12:29:14', '2026-02-24 12:29:14'),
(63, 4, 17, 1, '::1', '2026-02-24 12:29:14', '2026-02-24 12:29:14'),
(64, 4, 20, 1, '::1', '2026-02-24 12:29:14', '2026-02-24 12:29:14'),
(65, 5, 1, 1, '::1', '2026-02-24 12:29:51', '2026-02-24 12:29:51'),
(66, 5, 2, 1, '::1', '2026-02-24 12:29:51', '2026-02-24 12:29:51'),
(67, 5, 3, 1, '::1', '2026-02-24 12:29:51', '2026-02-24 12:29:51'),
(68, 5, 4, 1, '::1', '2026-02-24 12:29:51', '2026-02-24 12:29:51'),
(69, 5, 9, 1, '::1', '2026-02-24 12:29:51', '2026-02-24 12:29:51'),
(70, 5, 20, 1, '::1', '2026-02-24 12:29:51', '2026-02-24 12:29:51'),
(71, 7, 1, 1, '::1', '2026-02-24 12:30:32', '2026-02-24 12:30:32'),
(72, 7, 2, 1, '::1', '2026-02-24 12:30:32', '2026-02-24 12:30:32'),
(73, 7, 4, 1, '::1', '2026-02-24 12:30:32', '2026-02-24 12:30:32'),
(74, 7, 9, 1, '::1', '2026-02-24 12:30:32', '2026-02-24 12:30:32'),
(75, 7, 11, 1, '::1', '2026-02-24 12:30:32', '2026-02-24 12:30:32'),
(76, 7, 12, 1, '::1', '2026-02-24 12:30:32', '2026-02-24 12:30:32'),
(77, 7, 20, 1, '::1', '2026-02-24 12:30:32', '2026-02-24 12:30:32'),
(78, 8, 1, 1, '::1', '2026-02-24 12:32:11', '2026-02-24 12:32:11'),
(79, 8, 4, 1, '::1', '2026-02-24 12:32:11', '2026-02-24 12:32:11'),
(80, 8, 9, 1, '::1', '2026-02-24 12:32:11', '2026-02-24 12:32:11'),
(81, 8, 10, 1, '::1', '2026-02-24 12:32:11', '2026-02-24 12:32:11'),
(82, 8, 11, 1, '::1', '2026-02-24 12:32:11', '2026-02-24 12:32:11'),
(83, 8, 12, 1, '::1', '2026-02-24 12:32:11', '2026-02-24 12:32:11'),
(84, 8, 16, 1, '::1', '2026-02-24 12:32:11', '2026-02-24 12:32:11'),
(85, 8, 20, 1, '::1', '2026-02-24 12:32:11', '2026-02-24 12:32:11'),
(86, 8, 35, 1, '::1', '2026-02-24 12:32:11', '2026-02-24 12:32:11'),
(87, 9, 1, 1, '::1', '2026-02-24 12:35:37', '2026-02-24 12:35:37'),
(88, 9, 3, 1, '::1', '2026-02-24 12:35:37', '2026-02-24 12:35:37'),
(89, 9, 4, 1, '::1', '2026-02-24 12:35:37', '2026-02-24 12:35:37'),
(90, 9, 9, 1, '::1', '2026-02-24 12:35:37', '2026-02-24 12:35:37'),
(91, 9, 10, 1, '::1', '2026-02-24 12:35:37', '2026-02-24 12:35:37'),
(92, 9, 11, 1, '::1', '2026-02-24 12:35:37', '2026-02-24 12:35:37'),
(93, 9, 12, 1, '::1', '2026-02-24 12:35:37', '2026-02-24 12:35:37'),
(94, 9, 14, 1, '::1', '2026-02-24 12:35:37', '2026-02-24 12:35:37'),
(95, 9, 16, 1, '::1', '2026-02-24 12:35:37', '2026-02-24 12:35:37'),
(96, 9, 17, 1, '::1', '2026-02-24 12:35:37', '2026-02-24 12:35:37'),
(97, 9, 20, 1, '::1', '2026-02-24 12:35:37', '2026-02-24 12:35:37'),
(98, 10, 33, 1, '::1', '2026-02-24 12:36:42', '2026-02-24 12:36:42'),
(99, 11, 34, 1, '::1', '2026-02-24 12:37:16', '2026-02-24 12:37:16'),
(100, 13, 36, 1, '::1', '2026-02-24 12:38:16', '2026-02-24 12:38:16');

-- --------------------------------------------------------

--
-- Table structure for table `product_enquiry`
--

CREATE TABLE `product_enquiry` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(500) NOT NULL,
  `phone_no` int(15) NOT NULL,
  `product_name` varchar(500) NOT NULL,
  `message` text NOT NULL,
  `ip` varchar(30) NOT NULL,
  `status` tinyint(4) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `product_enquiry`
--

INSERT INTO `product_enquiry` (`id`, `name`, `email`, `phone_no`, `product_name`, `message`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, 'ytguyy uytuutu', 'Kunal@cometdigisol.com', 2147483647, '', '\nCategory: Stainless Steel Pipes2\n-----------------------------\ntest\n  ', '::1', 1, '2026-02-21 12:53:58', '2026-02-21 12:53:58'),
(2, 'mukesh', 'Kunal@cometdigisol.com', 2147483647, '', '\nCategory: Stainless Steel Pipes2\n-----------------------------\ntest\n  ', '::1', 1, '2026-02-21 13:04:42', '2026-02-21 13:04:42'),
(3, 'raja', 'Kunal@cometdigisol.com', 2147483647, '', '\nCategory: Stainless Steel Pipes2\n-----------------------------\ntest\n  ', '::1', 1, '2026-02-21 13:06:48', '2026-02-21 13:06:48'),
(4, 'test', 'test@gmail.com', 2147483647, '', '\nCategory: Stainless Steel Pipes2\n-----------------------------\ntest\n  ', '::1', 1, '2026-02-21 13:10:22', '2026-02-21 13:10:22'),
(5, 'sdfs', 'Kunal@cometdigisol.com', 2147483647, '', '\nCategory: Stainless Steel Pipes2\n-----------------------------\nsdfsdfsdf\n  ', '::1', 1, '2026-02-21 13:14:56', '2026-02-21 13:14:56'),
(6, 'sdfsd', 'Kunal@cometdigisol.com', 2147483647, 'Stainless Steel Pipes2', '\nCategory: Stainless Steel Pipes2\n-----------------------------\nsdfsdfsdf\n  ', '::1', 1, '2026-02-21 13:23:40', '2026-02-21 13:23:40'),
(7, 'sdasd', 'Kunal@cometdigisol.com', 2147483647, 'Stainless Steel Pipes2', 'asdasd', '::1', 1, '2026-02-21 13:27:04', '2026-02-21 13:27:04'),
(8, 'sdfsdfs', 'Kunal@cometdigisol.com', 2147483647, 'Stainless Steel Pipes2', 'asdssdsfd', '::1', 1, '2026-02-21 13:29:09', '2026-02-21 13:29:09'),
(9, 'cvcxcv', 'Kunal@cometdigisol.com', 2147483647, '', 'xcvxc', '::1', 1, '2026-02-21 14:06:50', '2026-02-21 14:06:50'),
(10, 'dfdfs', 'pm7244875@gmail.com', 2147483647, '', 'sdfsd', '::1', 1, '2026-02-21 14:11:03', '2026-02-21 14:11:03');

-- --------------------------------------------------------

--
-- Table structure for table `store_setting`
--

CREATE TABLE `store_setting` (
  `store_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `tagline` varchar(255) DEFAULT NULL,
  `overview` text DEFAULT NULL,
  `logo1` varchar(255) DEFAULT NULL,
  `logo2` varchar(255) DEFAULT NULL,
  `notify_email` varchar(255) DEFAULT NULL,
  `career_email` varchar(255) DEFAULT NULL,
  `conf_email` varchar(255) DEFAULT NULL,
  `conf_password` varchar(255) DEFAULT NULL,
  `conf_host` varchar(255) DEFAULT NULL,
  `conf_port` int(11) DEFAULT NULL,
  `conf_secure` tinyint(1) DEFAULT 0,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_desc` text DEFAULT NULL,
  `status` tinyint(4) DEFAULT 1,
  `ip` varchar(30) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `store_setting`
--

INSERT INTO `store_setting` (`store_id`, `name`, `tagline`, `overview`, `logo1`, `logo2`, `notify_email`, `career_email`, `conf_email`, `conf_password`, `conf_host`, `conf_port`, `conf_secure`, `meta_title`, `meta_desc`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, 'New Compan dfdgdfgdgddgd', 'New', 'Updated company overview.', '[\"images/logo-2.png\"]', '[\"images/logo-2.png\"]', 'notify@new.com', 'careers@new.com', 'smtp@new.com', 'newpass123', 'smtp.newhost.com', 587, 1, 'Updated Meta Title', 'Updated Meta Description', 1, '::1', '2025-08-01 06:10:10', '2026-02-20 09:36:42'),
(2, 'New ', 'New', 'Updated company overview.', 'new-logo1.png', 'new-logo2.png', 'notify@new.com', 'careers@new.com', 'smtp@new.com', 'newpass123', 'smtp.newhost.com', 587, 1, 'Updated Meta Title', 'Updated Meta Description', 1, '::1', '2025-08-01 06:10:19', '2025-08-01 06:27:03');

-- --------------------------------------------------------

--
-- Table structure for table `testimonial`
--

CREATE TABLE `testimonial` (
  `testimonial_id` int(11) NOT NULL,
  `customer_img` varchar(255) DEFAULT NULL,
  `customer_name` varchar(255) NOT NULL,
  `customer_post` varchar(255) NOT NULL,
  `review` varchar(255) NOT NULL,
  `ip` varchar(255) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `status` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `testimonial`
--

INSERT INTO `testimonial` (`testimonial_id`, `customer_img`, `customer_name`, `customer_post`, `review`, `ip`, `created_at`, `updated_at`, `status`) VALUES
(1, '[\"images/testimonials/author-1.jpg\"]', 'Sneha Joshi', 'SEO', 'Excellent customer support and fast delivery. I’ll definitely buy again!', '::1', '2025-10-13 15:32:34', '2026-02-17 10:28:02', 1),
(2, '[\"images/testimonials/author-2.jpg\"]', 'Karan Singh', 'Digital Marketer', 'I had an excellent experience with Perfect Electrica! The team was professional, punctual, and extremely knowledgeable.', '::1', '2025-10-13 15:32:34', '2026-02-18 15:17:38', 1),
(3, '[\"images/testimonials/author-1.jpg\"]', 'Rohit Sharma', 'Entrepreneur', 'Excellent customer support and fast delivery. I’ll definitely buy again!', '192.168.1.12', '2025-10-13 15:32:34', '2026-02-18 15:17:44', 1),
(4, '[\"images/testimonials/author-2.jpg\"]', 'Rohan Mehta', 'Nutritionist', 'They quickly resolved my electrical issues and even provided helpful advice to prevent future problems.', '::1', '2025-10-13 15:32:34', '2026-02-18 15:18:05', 1),
(6, '[\"img/blog/author-1-2.png?width=155&height=155&x=0&y=0\"]', 'Sneha Patil', 'Digital Market', 'Loved the herbal teas! The aroma and taste are refreshing. Great service and packaging.catsch', '::1', '2025-10-29 10:58:37', '2025-10-29 11:21:26', -1),
(7, '[\"img/blog/author-1-2.png?width=155&height=155&x=0&y=0\"]', 'Sneha Joshi', 'SEO', 'I highly recommend Perfect Electrica for anyone looking for reliable and trustworthy electrical services.', '::1', '2025-10-29 11:07:02', '2025-11-07 09:40:38', 1);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(255) NOT NULL,
  `password` text NOT NULL,
  `status` tinyint(4) NOT NULL DEFAULT 1,
  `ip` varchar(30) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(2, 'admin@jaynidhi', '$2b$10$1rw/yzjBggrfxfaOOBYjneLPKO5hjj6kR0uLb08QAvfoGNcXSpbbS', 1, '::1', '2026-02-11 10:34:30', '2026-02-11 10:34:30');

-- --------------------------------------------------------

--
-- Table structure for table `web_about`
--

CREATE TABLE `web_about` (
  `id` int(11) NOT NULL,
  `banner_image` text NOT NULL,
  `breadcrumb` varchar(255) NOT NULL,
  `about_heading` varchar(500) NOT NULL,
  `about_image` text NOT NULL,
  `about_title` varchar(500) NOT NULL,
  `about_des` text NOT NULL,
  `about_tag` text NOT NULL,
  `mv_heading` varchar(500) NOT NULL,
  `mv_title` varchar(500) NOT NULL,
  `mission_title` varchar(500) NOT NULL,
  `mission_des` text NOT NULL,
  `mission_image` text NOT NULL,
  `vision_image` text NOT NULL,
  `vision_title` varchar(30) NOT NULL,
  `vision_des` text NOT NULL,
  `meta_title` varchar(500) NOT NULL,
  `meta_des` text NOT NULL,
  `ip` varchar(30) NOT NULL,
  `status` tinyint(4) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_about`
--

INSERT INTO `web_about` (`id`, `banner_image`, `breadcrumb`, `about_heading`, `about_image`, `about_title`, `about_des`, `about_tag`, `mv_heading`, `mv_title`, `mission_title`, `mission_des`, `mission_image`, `vision_image`, `vision_title`, `vision_des`, `meta_title`, `meta_des`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(4, '[\"images/banner_image/about_banner.png\"]', 'About Us', 'Jaynidhi Rubber Industries', '[\"images/about/about.png\"]', 'We Build Industrial Solutions', 'Promoter\n\nMr. Jatin Bafna, Partner in M/S. Jaynidhi Rubber Industries has an experience of more than 15 years. He has been involved directly in various businesses such as lubricants, greases, paper, cement and rubber molding. Mr. Jatin Bafna directly looks at all aspects of business namely production, marketing  and finance. He is well-versed and experienced in producing rubber molded products.\n\nWe have been dealing in Lubricants & Greases since last 26 Years.\"Jaynidhi Enterprises\"- Proprietor- Mr. Praveen k. Bafna is Authorised CFA & Distributors for Lubricants & greases manufactured by M/s Hindustan Petroleum Corporation Ltd for both industrial and Automative Lubes.To know more about it visit - www.jaynidhi.com\n\nMr. Praveen Bafna aka P.K.Bafna has established \"Jaynidhi\" since 1999.He has been managing more companies under the group -\n\nSiddhi Transport\nRiddhi Transport\nJaynidhi Financial Services\nHe has an experience of Last 40 years in Various fields.\n', '[\"Industry\",\"Engineering\",\"Automation\"]', 'Mission & Vision', 'Our Purpose', 'Our Mission', 'To manufacture high-quality rubber molded products that meet the precise needs of diverse industries, delivering reliable and customized solutions through advanced technology, strict quality control, and continuous innovation.', '[\"images/about/mission.png\"]', '[\"images/about/vision.png\"]', 'Our Vision', 'To become a trusted and leading rubber manufacturing company by consistently delivering innovative, high-quality products and building long-term partnerships across industries.', 'About Us | Industrial Company', 'Learn more about our industrial engineering expertise and solutions.', '::1', 1, '2026-02-16 15:40:35', '2026-02-16 15:40:35');

-- --------------------------------------------------------

--
-- Table structure for table `web_contact`
--

CREATE TABLE `web_contact` (
  `c_id` int(11) NOT NULL,
  `banner_image` text NOT NULL,
  `breadcrumb` varchar(255) NOT NULL,
  `contact_title` varchar(500) NOT NULL,
  `map` text NOT NULL,
  `form_heading` varchar(500) NOT NULL,
  `form_title` varchar(500) NOT NULL,
  `ip` varchar(30) NOT NULL,
  `status` tinyint(4) NOT NULL,
  `meta_title` varchar(500) NOT NULL,
  `meta_des` text NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_contact`
--

INSERT INTO `web_contact` (`c_id`, `banner_image`, `breadcrumb`, `contact_title`, `map`, `form_heading`, `form_title`, `ip`, `status`, `meta_title`, `meta_des`, `created_at`, `updated_at`) VALUES
(1, '[\"images/banner_image/about_banner.png\"]', 'Contact', 'Office Near You.', '<iframe src=\"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3740.883626238376!2d72.95055251128464!3d20.34642568105901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0ce60b1a894e1%3A0x1d4dd9a018af8aca!2sJaynidhi%20Rubber%20Industries!5e0!3m2!1sen!2sin!4v1771410367300!5m2!1sen!2sin\" width=\"600\" height=\"450\" style=\"border:0;\" allowfullscreen=\"\" loading=\"lazy\" referrerpolicy=\"no-referrer-when-downgrade\"></iframe>', 'Submit Question', 'Needs Help? Let’s Get in Touch', '::ffff:127.0.0.1', 1, 'Contact Us - Jaynidhi Company', 'Get in touch with Jaynidhi Company for business enquiries.', '2026-02-11 10:54:26', '2026-02-11 10:54:26');

-- --------------------------------------------------------

--
-- Table structure for table `web_footer`
--

CREATE TABLE `web_footer` (
  `id` int(11) NOT NULL,
  `footer_logo` varchar(255) NOT NULL,
  `footer_desc` text NOT NULL,
  `ip` varchar(30) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `status` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_footer`
--

INSERT INTO `web_footer` (`id`, `footer_logo`, `footer_desc`, `ip`, `created_at`, `updated_at`, `status`) VALUES
(1, '[\"images/logo-2.png\"]', 'Contact info Keep up on our always evolving product features and technology. Enter your e-mail and subscribe to our newsletter. ', '::ffff:127.0.0.1', '2025-10-13 13:59:43', '2026-02-20 14:51:43', 1);

-- --------------------------------------------------------

--
-- Table structure for table `web_home`
--

CREATE TABLE `web_home` (
  `home_id` int(11) NOT NULL,
  `about_heading_title` varchar(255) NOT NULL,
  `about_years_experience` int(10) NOT NULL,
  `about_title` varchar(500) NOT NULL,
  `about_des` text NOT NULL,
  `about_image` text NOT NULL,
  `about_image_small` text NOT NULL,
  `infrastructure_heading` varchar(500) NOT NULL,
  `infrastructure_title` varchar(500) NOT NULL,
  `product_heading` varchar(500) NOT NULL,
  `product_title` varchar(500) NOT NULL,
  `testimonial_heading` varchar(500) NOT NULL,
  `testimonial_title` varchar(500) NOT NULL,
  `counter_icon` text NOT NULL,
  `counter_name` varchar(500) NOT NULL,
  `counter_number` varchar(500) NOT NULL,
  `client_heading` varchar(500) NOT NULL,
  `client_title` varchar(500) NOT NULL,
  `client_logo` varchar(500) NOT NULL,
  `meta_title` varchar(500) NOT NULL,
  `meta_des` text NOT NULL,
  `status` tinyint(4) NOT NULL,
  `ip` varchar(30) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_home`
--

INSERT INTO `web_home` (`home_id`, `about_heading_title`, `about_years_experience`, `about_title`, `about_des`, `about_image`, `about_image_small`, `infrastructure_heading`, `infrastructure_title`, `product_heading`, `product_title`, `testimonial_heading`, `testimonial_title`, `counter_icon`, `counter_name`, `counter_number`, `client_heading`, `client_title`, `client_logo`, `meta_title`, `meta_des`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(4, 'About Jaynidhi Company', 12, 'Who We Are', 'Jaynidhi Group has been serving customers since last 20 years.We believe in providing product to customers after understanding their need for the product.\nWe are involved in continuous research to develop new products that can match better with the customer needs with best price effectiveness.\nWe have served industrial as well as a retail market since more than a decade creating a high customer relationship.', '[\"images/about/about_home.png\"]', '[\"images/resource/about-2.jpg\"]', 'Our Infrastructure', 'State-of-the-Art Manufacturing Facilities', 'Our Products', 'Premium Quality Products for Every Need', 'What Our Clients Say', 'Trusted by Industry Leaders Worldwide', '[   \"images/icons/c1.png\",   \"images/icons/c2.png\",   \"images/icons/product.png\",   \"images/icons/materials.png\" ]', '[\"Projects\",\"Clientele\",\"Years\",\"Station\"]', '[15000,80,30,143]', 'Our Valued Clients', 'Partnering with Industry Leaders', '[\n  \"images/clients/client1.png\",\n  \"images/clients/client2.png\",\n  \"images/clients/client3.png\",\n  \"images/clients/client4.png\"\n]\n', 'Home - Your Company Name', 'Discover premium manufacturing solutions.', 1, '::1', '2026-02-16 13:45:03', '2026-02-16 13:45:03');

-- --------------------------------------------------------

--
-- Table structure for table `web_infrastructure`
--

CREATE TABLE `web_infrastructure` (
  `id` int(11) NOT NULL,
  `banner_image` text NOT NULL,
  `breadcrumb` varchar(500) NOT NULL,
  `infrastructure_heading` varchar(500) NOT NULL,
  `infrastructure_title` varchar(500) NOT NULL,
  `meta_title` varchar(500) NOT NULL,
  `meta_des` text NOT NULL,
  `ip` varchar(30) NOT NULL,
  `status` tinyint(4) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_infrastructure`
--

INSERT INTO `web_infrastructure` (`id`, `banner_image`, `breadcrumb`, `infrastructure_heading`, `infrastructure_title`, `meta_title`, `meta_des`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, '[\"images/banner_image/about_banner.png\"]', 'Infrastructure', 'Advanced Manufacturing Infrastructure', 'Empowered by advanced machinery and efficient production systems.', 'Updated Meta Title', 'Updated meta description content', '::ffff:127.0.0.1', 1, '2026-02-11 12:35:09', '2026-02-11 12:35:09');

-- --------------------------------------------------------

--
-- Table structure for table `web_product`
--

CREATE TABLE `web_product` (
  `id` int(11) NOT NULL,
  `banner_image` text NOT NULL,
  `breadcrumb` varchar(255) NOT NULL,
  `breadcrumb_name` varchar(255) NOT NULL,
  `product_heading` varchar(500) NOT NULL,
  `product_title` varchar(500) NOT NULL,
  `meta_title` varchar(255) NOT NULL,
  `meta_des` text NOT NULL,
  `ip` varchar(30) NOT NULL,
  `status` tinyint(4) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_product`
--

INSERT INTO `web_product` (`id`, `banner_image`, `breadcrumb`, `breadcrumb_name`, `product_heading`, `product_title`, `meta_title`, `meta_des`, `ip`, `status`, `created_at`, `updated_at`) VALUES
(1, '[\"images/banner_image/about_banner.png\"]', ' Our Products', 'Our Products', 'Premium Quality Products', 'Innovative Solutions for Every Industry', 'Products - High-Quality Manufacturing Solutions', 'Discover our wide range of premium quality products designed to meet the highest standards of excellence and innovation in manufacturing.', '::1', 1, '2026-02-16 15:04:07', '2026-02-16 15:06:33');

-- --------------------------------------------------------

--
-- Table structure for table `web_slider`
--

CREATE TABLE `web_slider` (
  `slider_id` int(11) NOT NULL,
  `image` text NOT NULL,
  `title` varchar(255) NOT NULL,
  `subtitle` text NOT NULL,
  `status` tinyint(4) NOT NULL,
  `ip` varchar(30) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `web_slider`
--

INSERT INTO `web_slider` (`slider_id`, `image`, `title`, `subtitle`, `status`, `ip`, `created_at`, `updated_at`) VALUES
(1, '[\"images/main-slider/slider2.png\"]', 'Welcome to <span style=\"color:#f2bc00;\">Jaynidhi Rubber</span> Industries\n', 'We are a trusted manufacturer of high-quality rubber products, delivering reliable and durable solutions tailored to meet the needs of diverse industries with precision and consistency.', 1, '::ffff:127.0.0.1', '2026-02-11 11:27:02', '2026-02-11 11:27:02'),
(2, '[\"images/main-slider/slider1.png\"]', 'Premium <span style=\"color:#f2bc00;\">Industrial Rubber</span> Solutions ', 'Specializing in customized rubber components engineered for superior performance, we produce durable solutions designed to withstand demanding industrial and commercial applications.', 1, '::ffff:127.0.0.1', '2026-02-11 11:28:19', '2026-02-11 11:28:19'),
(3, '[\"images/main-slider/slider3.png\"]', 'Premium <span style=\"color:#f2bc00;\">Industrial Rubber</span> Solutions\n', 'We design and manufacture innovative rubber products that meet today’s industrial demands, ensuring quality, performance, and durability across every application we serve.', 1, '::ffff:127.0.0.1', '2026-02-11 11:30:47', '2026-02-11 11:30:47');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `address`
--
ALTER TABLE `address`
  ADD PRIMARY KEY (`address_id`);

--
-- Indexes for table `enquiries`
--
ALTER TABLE `enquiries`
  ADD PRIMARY KEY (`enquiry_id`);

--
-- Indexes for table `infrastructure`
--
ALTER TABLE `infrastructure`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `product`
--
ALTER TABLE `product`
  ADD PRIMARY KEY (`product_id`);

--
-- Indexes for table `product_category`
--
ALTER TABLE `product_category`
  ADD PRIMARY KEY (`category_id`);

--
-- Indexes for table `product_category_map`
--
ALTER TABLE `product_category_map`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `product_enquiry`
--
ALTER TABLE `product_enquiry`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `store_setting`
--
ALTER TABLE `store_setting`
  ADD PRIMARY KEY (`store_id`);

--
-- Indexes for table `testimonial`
--
ALTER TABLE `testimonial`
  ADD PRIMARY KEY (`testimonial_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_about`
--
ALTER TABLE `web_about`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_contact`
--
ALTER TABLE `web_contact`
  ADD PRIMARY KEY (`c_id`);

--
-- Indexes for table `web_footer`
--
ALTER TABLE `web_footer`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_home`
--
ALTER TABLE `web_home`
  ADD PRIMARY KEY (`home_id`);

--
-- Indexes for table `web_infrastructure`
--
ALTER TABLE `web_infrastructure`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_product`
--
ALTER TABLE `web_product`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `web_slider`
--
ALTER TABLE `web_slider`
  ADD PRIMARY KEY (`slider_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `address`
--
ALTER TABLE `address`
  MODIFY `address_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `enquiries`
--
ALTER TABLE `enquiries`
  MODIFY `enquiry_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `infrastructure`
--
ALTER TABLE `infrastructure`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `product`
--
ALTER TABLE `product`
  MODIFY `product_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `product_category`
--
ALTER TABLE `product_category`
  MODIFY `category_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;

--
-- AUTO_INCREMENT for table `product_category_map`
--
ALTER TABLE `product_category_map`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=101;

--
-- AUTO_INCREMENT for table `product_enquiry`
--
ALTER TABLE `product_enquiry`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `store_setting`
--
ALTER TABLE `store_setting`
  MODIFY `store_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `testimonial`
--
ALTER TABLE `testimonial`
  MODIFY `testimonial_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `web_about`
--
ALTER TABLE `web_about`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `web_contact`
--
ALTER TABLE `web_contact`
  MODIFY `c_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `web_footer`
--
ALTER TABLE `web_footer`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `web_home`
--
ALTER TABLE `web_home`
  MODIFY `home_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `web_infrastructure`
--
ALTER TABLE `web_infrastructure`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `web_product`
--
ALTER TABLE `web_product`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `web_slider`
--
ALTER TABLE `web_slider`
  MODIFY `slider_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
