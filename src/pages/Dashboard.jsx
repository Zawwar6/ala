import React from 'react';
import {
  FaUsers,
  FaFileContract,
  FaClipboardList,
  FaWarehouse,
  FaFileInvoice,
  FaTruck,
  FaUserFriends,
  FaBox,
  FaChartBar,
  FaCog,
  FaArrowLeft
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'; // 👈 import this

const Dashboard = () => {
  const navigate = useNavigate(); // 👈 initialize navigate function

  const menuItems = [
    { label: 'Dashboard', icon: <FaClipboardList /> },
    { label: 'Users', icon: <FaUsers /> },
    { label: 'Contracts', icon: <FaFileContract /> },
    { label: 'Orders', icon: <FaClipboardList /> },
    { label: 'Inventory', icon: <FaWarehouse /> },
    { label: 'Quotes', icon: <FaFileInvoice />,path: '/add-quote' },
    { label: 'Suppliers', icon: <FaTruck /> },
    { label: 'Customers', icon: <FaUserFriends /> },
    { label: 'Products', icon: <FaBox /> },
    { label: 'Reports', icon: <FaChartBar /> },
    { label: 'Settings', icon: <FaCog /> },
  ];

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-[#2E4482] text-white flex flex-col justify-between">
        <div>
          <div className="text-center py-6">
            <h1 className="text-2xl font-bold">KZK</h1>
            <p className="text-xs">ESTB-1994</p>
          </div>
          <ul className="space-y-2 px-4">
            {menuItems.map((item, i) => (
              <li
                key={i}
                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${
                  item.label === 'Dashboard' ? 'bg-white text-[#2E4482]' : 'hover:bg-blue-600'
                }`}
                onClick={() => navigate(item.path)}
              >
                {item.icon}
                <span className="text-sm font-medium">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-[#1B2B5D] text-center py-3 text-sm">Zeeshan Karimi</div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <div className="p-6 overflow-y-auto flex-1">
          <div className="flex justify-between items-center mb-4">
            {/* 👇 navigate to /login on click */}
            <FaArrowLeft
              size={20}
              className="cursor-pointer"
              onClick={() => navigate('/')}
            />
            <div className="flex gap-2 items-center">
              <span className="text-sm">Zeeshan Karimi</span>
              <img src="/user.jpg" alt="profile" className="w-8 h-8 rounded-full" />
            </div>
          </div>

          {/* Your actual content here */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
