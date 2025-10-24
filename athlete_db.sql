-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 03, 2025 at 09:19 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `athlete_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `athletes`
--

CREATE TABLE `athletes` (
  `idnumber` varchar(50) NOT NULL,
  `lastname` varchar(100) DEFAULT NULL,
  `firstname` varchar(100) DEFAULT NULL,
  `middlename` varchar(100) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `course` varchar(100) DEFAULT NULL,
  `yearlevel` varchar(20) DEFAULT NULL,
  `bdate` date DEFAULT NULL,
  `gender` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `athletes`
--

INSERT INTO `athletes` (`idnumber`, `lastname`, `firstname`, `middlename`, `address`, `course`, `yearlevel`, `bdate`, `gender`) VALUES
('1010', 'Reindeer', 'Elsa', 'rednosed', 'sj', 'BSIT', '3', '2024-09-19', 'Female'),
('22102723', 'Garcia', 'Darlene', 'P', 'SFC', 'BSEd', '3', '2025-01-16', 'Female'),
('221027237', 'Garcia', 'asdfasdf', 'Hdjfy', 'sj', 'BSPA', '3', '2024-04-09', 'Female'),
('2312312', 'Reindeer', 'Rudolph', 'rednosed', 'sj', 'BSCrim', '3', '2024-04-09', 'Male');

-- --------------------------------------------------------

--
-- Table structure for table `athletes_performance`
--

CREATE TABLE `athletes_performance` (
  `id` int(11) NOT NULL,
  `idnumber` varchar(50) NOT NULL,
  `sportid` varchar(50) NOT NULL,
  `eventname` varchar(100) NOT NULL,
  `coach` varchar(100) DEFAULT NULL,
  `rank` varchar(50) DEFAULT NULL,
  `remarks` text DEFAULT NULL,
  `schoolyr` varchar(20) DEFAULT NULL,
  `semester` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sports`
--

CREATE TABLE `sports` (
  `sportid` varchar(50) NOT NULL,
  `sportname` varchar(100) DEFAULT NULL,
  `sporttype` varchar(100) DEFAULT NULL,
  `sportdes` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sports`
--

INSERT INTO `sports` (`sportid`, `sportname`, `sporttype`, `sportdes`) VALUES
('231', 'Soccer', 'Team Sports', 'soccersoccer'),
('23123123123', 'Badminton', 'Individual Sports', 'juefhuwehfuwe'),
('4545', 'Badminton', 'Dual Sports', 'badminton'),
('5656', 'Basketball', 'Team Sports', 'juefhuwehfuwe'),
('5678', 'Basketball', 'Individual Sports', 'lsfpsdfkpsdlfpsdlfpsdlfpsd'),
('89089', 'Volleyball', 'Team Sports', 'basta volleyball'),
('9000', 'Volleyball', 'Dual Sports', 'yuyuyuy');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `athletes`
--
ALTER TABLE `athletes`
  ADD PRIMARY KEY (`idnumber`);

--
-- Indexes for table `athletes_performance`
--
ALTER TABLE `athletes_performance`
  ADD PRIMARY KEY (`idnumber`,`sportid`,`id`) USING BTREE,
  ADD KEY `sportid` (`sportid`),
  ADD KEY `idnumber` (`idnumber`);

--
-- Indexes for table `sports`
--
ALTER TABLE `sports`
  ADD PRIMARY KEY (`sportid`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `athletes_performance`
--
ALTER TABLE `athletes_performance`
  ADD CONSTRAINT `athletes_performance_ibfk_1` FOREIGN KEY (`idnumber`) REFERENCES `athletes` (`idnumber`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `athletes_performance_ibfk_2` FOREIGN KEY (`sportid`) REFERENCES `sports` (`sportid`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
