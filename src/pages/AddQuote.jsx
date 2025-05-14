import React, { useRef, useState } from 'react';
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
import jsPDF from 'jspdf';
import { useNavigate } from 'react-router-dom';

const QuoteForm = () => {
  const contentRef = useRef();

  // State to store form data
  const [formData, setFormData] = useState({
    quotationNumber: 'QS-3115-2025',
    date: '2025-01-21',
    customerName: 'M/S. BYD MEGA MOTORS',
    contactName: 'Zawwar Ahmed',
    address: '',
    email: 'faisal.qureshi@byd-mega.com',
    phone: '',
    items: [
      {
        product: '',
        unitPrice: '',
        gst: '',
        qty: '',
        total: ''
      }
    ],
    itemTotal: '',
    addOnTotal: '',
    grandTotal: '',
    delivery: '',
    terms: '',
    validity: '',
    createdByName: 'Zeeshan Karimi',
    createdByPhone: '',
    createdByEmail: ''
  });

  const menuItems = [
    { label: 'Dashboard', icon: <FaClipboardList /> },
    { label: 'Users', icon: <FaUsers /> },
    { label: 'Contracts', icon: <FaFileContract /> },
    { label: 'Orders', icon: <FaClipboardList /> },
    { label: 'Inventory', icon: <FaWarehouse /> },
    { label: 'Quotes', icon: <FaFileInvoice /> },
    { label: 'Suppliers', icon: <FaTruck /> },
    { label: 'Customers', icon: <FaUserFriends /> },
    { label: 'Products', icon: <FaBox /> },
    { label: 'Reports', icon: <FaChartBar /> },
    { label: 'Settings', icon: <FaCog /> },
  ];

  // Handle form input changes
  const handleInputChange = (e, field, index = null) => {
    const updatedFormData = { ...formData };
    if (index !== null) {
      updatedFormData.items[index][field] = e.target.value;
    } else {
      updatedFormData[field] = e.target.value;
    }
    setFormData(updatedFormData);
  };

  // Add a new item row
  const addItemRow = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { product: '', unitPrice: '', gst: '', qty: '', total: '' }]
    });
  };

  const generatePDF = () => {
    const pdf = new jsPDF('p', 'pt', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 40;

    // Fonts and Colors
    pdf.setFont('Helvetica');
    pdf.setFontSize(10);

    // Header - KZK Logo and HELI Logo
    pdf.setFontSize(20);
    pdf.setTextColor(0, 51, 102); // Dark blue
    pdf.text('KZK', margin, 50);

    pdf.setFontSize(12);
    pdf.setTextColor(255, 0, 0); // Red
    pdf.text('HELI', pageWidth - margin - 30, 50);
    pdf.setTextColor(0);
    pdf.setFontSize(8);
    pdf.text('ENGINEERED PAKISTAN', pageWidth - margin - 80, 65);
    pdf.text('FOR TOMORROW', pageWidth - margin - 70, 75);

    // Title - Quotation
    pdf.setFontSize(14);
    pdf.setFont('Helvetica', 'bold');
    pdf.text('QUOTATION', pageWidth / 2, 80, { align: 'center' });
    pdf.setFontSize(10);
    pdf.setFont('Helvetica', 'normal');
    pdf.text(`${formData.quotationNumber}`, pageWidth / 2, 95, { align: 'center' });
    pdf.text(`January 21, 2025`, pageWidth / 2, 105, { align: 'center' });

    // Customer Details
    pdf.setFontSize(10);
    pdf.text(`${formData.customerName}`, margin, 130);
    pdf.text(`${formData.contactName}`, margin, 145);
    pdf.text(`Tel. Email: ${formData.email}`, margin, 160);

    // Horizontal Line
    pdf.setLineWidth(0.5);
    pdf.line(margin, 180, pageWidth - margin, 180);

    // Items Table Header
    pdf.setFont('Helvetica', 'bold');
    pdf.text('HELI NEW G2 SERIES - M SERIES', margin, 200);
    pdf.text('LITHIUM POWERED ELECTRIC FORKLIFT', margin, 215);
    pdf.setFont('Helvetica', 'normal');

    pdf.text('Unit Price', pageWidth - margin - 200, 200);
    pdf.text('GST', pageWidth - margin - 130, 200);
    pdf.text('Qty', pageWidth - margin - 100, 200);
    pdf.text('Total', pageWidth - margin - 40, 200, { align: 'right' });

    // Items Table Row
   const itemY = 230;

// Columns ke liye fixed X coordinates
const colX = {
  product: margin,
  unitPrice: pageWidth - margin - 230,
  gst: pageWidth - margin - 170,
  qty: pageWidth - margin - 110,
  total: pageWidth - margin - 50,
};

formData.items.forEach((item, index) => {
  const y = itemY + index * 15;

  pdf.text(`${item.product}`, colX.product, y);
  pdf.text(`${item.unitPrice}`, colX.unitPrice, y);
  pdf.text(`${item.gst}`, colX.gst, y);
  pdf.text(`${item.qty}`, colX.qty, y);
  pdf.text(`${item.total}`, colX.total, y, { align: 'right' });
});

    // Product Details
    let yPosition = itemY + formData.items.length * 15 + 20;
    const details = [
      'MODEL CPD35 GB3LI-M',
      'FULL ELECTRIC WITH DUAL AC IMMOTION CONTROLLERS',
      'Lifting Capacity: 3.5 tons (3500kgs)',
      'Lifting Height: 4.7 Meters – Mast ZSM470 – 3 Stage with Full Free Lift (Can operate inside container, Suitable 2” layer stacking)',
      'Overall Mast Height AT Lowered: 2230mm',
      'Free Lift: 1000 mm',
      'Weight Capacity at 3 Meters: 3500kgs',
      'Load Centre: 500 mm',
      'Fork Size: 1220x125x50 mm',
      'Service Weight with Battery: 5212Kgs',
      'Battery Type: LITHIUM IRON PHOSPHATE',
      'Battery Capacity: 404Ah',
      'Battery Voltage: 80 V',
      'Battery Charger: External Li Super Charger 200A with Auto Cutoff',
      'Tire Type: Solid Tires'
    ];

    details.forEach((detail, index) => {
      pdf.text(detail, margin, yPosition + index * 15);
    });

    yPosition += details.length * 15 + 20;

    // Total Values
    pdf.setFont('Helvetica', 'bold');
    pdf.text('TOTAL VALUE', margin, yPosition);
    pdf.text(`${formData.itemTotal || ''}`, pageWidth - margin - 40, yPosition, { align: 'right' });

    yPosition += 20;
    pdf.text('OPTIONS (if any)', margin, yPosition);
    pdf.text(`${formData.addOnTotal || ''}`, pageWidth - margin - 40, yPosition, { align: 'right' });

    yPosition += 20;
    pdf.text('GRAND TOTAL', margin, yPosition);
    pdf.text(`${formData.grandTotal || ''}`, pageWidth - margin - 40, yPosition, { align: 'right' });

    // Save PDF
    pdf.save('KZK-Quote.pdf');
  };

  const navigate = useNavigate();

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-[#2E4482] text-white flex flex-col justify-between">
        <div>
          <div className="text-center py-6">
            <h1 className="text-2xl font-bold">KZK</h1>
            <p className="text-xs">ESTB-1994</p>
          </div>
          <ul className="space-y-2 px-4">
            {menuItems.map((item, index) => (
              <li
                key={index}
                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${
                  item.label === 'Quotes'
                    ? 'bg-white text-[#2E4482]'
                    : 'hover:bg-blue-600'
                }`}
              >
                {item.icon}
                <span className="text-sm font-medium">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-[#1B2B5D] text-center py-3 text-sm">Zeeshan Karimi</div>
      </aside>

      {/* Main Content */}
      <main
        ref={contentRef}
        className="flex-1 bg-white overflow-y-auto p-6 text-sm text-gray-700"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <button className="text-xl text-[#2E4482] cursor-pointer">
            <FaArrowLeft onClick={() => navigate('/dashboard')} />
          </button>
          <div className="flex items-center gap-3">
            <span>Zeeshan Karimi</span>
            <button
              className="border px-2 cursor-pointer py-1 rounded text-xs"
              onClick={generatePDF}
            >
             Export PDF
            </button>
          </div>
        </div>

        {/* General Info */}
        <section className="mb-6">
          <h2 className="font-semibold text-lg mb-2">General Information</h2>
          <div className="grid grid-cols-3 gap-4">
            <input
              placeholder="Quotation #"
              className="border px-2 py-1 rounded"
              value={formData.quotationNumber}
              onChange={(e) => handleInputChange(e, 'quotationNumber')}
            />
            <input
              type="date"
              className="border px-2 py-1 rounded"
              value={formData.date}
              onChange={(e) => handleInputChange(e, 'date')}
            />
            <select
              className="border px-2 py-1 rounded"
              value={formData.customerName}
              onChange={(e) => handleInputChange(e, 'customerName')}
            >
              <option>M/S. BYD MEGA MOTORS</option>
            </select>
            <input
              placeholder="Name"
              className="border px-2 py-1 rounded"
              value={formData.contactName}
              onChange={(e) => handleInputChange(e, 'contactName')}
            />
            <input
              placeholder="Address"
              className="border px-2 py-1 rounded"
              value={formData.address}
              onChange={(e) => handleInputChange(e, 'address')}
            />
            <input
              placeholder="Email"
              className="border px-2 py-1 rounded"
              value={formData.email}
              onChange={(e) => handleInputChange(e, 'email')}
            />
            <input
              placeholder="Phone"
              className="border px-2 py-1 rounded"
              value={formData.phone}
              onChange={(e) => handleInputChange(e, 'phone')}
            />
          </div>
        </section>

        {/* Items Section */}
        <section className="mb-6">
          <h2 className="font-semibold text-lg mb-2">Items</h2>
          {formData.items.map((item, index) => (
            <div key={index} className="grid grid-cols-6 gap-4 items-center mb-2">
              <input
                placeholder="No"
                className="border px-2 py-1 rounded"
                value={index + 1}
                disabled
              />
              <input
                placeholder="Name here"
                className="border px-2 py-1 rounded"
                value={item.product}
                onChange={(e) => handleInputChange(e, 'product', index)}
              />
              <input
                placeholder="Unit Price"
                className="border px-2 py-1 rounded"
                value={item.unitPrice}
                onChange={(e) => handleInputChange(e, 'unitPrice', index)}
              />
              <input
                placeholder="GST"
                className="border px-2 py-1 rounded"
                value={item.gst}
                onChange={(e) => handleInputChange(e, 'gst', index)}
              />
              <input
                placeholder="Qty"
                className="border px-2 py-1 rounded"
                value={item.qty}
                onChange={(e) => handleInputChange(e, 'qty', index)}
              />
              <input
                placeholder="Total"
                className="border px-2 py-1 rounded"
                value={item.total}
                onChange={(e) => handleInputChange(e, 'total', index)}
              />
            </div>
          ))}
          <button
            className="mt-2 px-4 py-2 border rounded"
            onClick={addItemRow}
          >
            Add Item
          </button>
        </section>

        {/* Summary Section */}
        <section className="mb-6">
          <h2 className="font-semibold text-lg mb-2">Summary</h2>
          <div className="grid grid-cols-2 w-1/3 gap-2">
            <input
              placeholder="Item of Total"
              className="border px-2 py-1 rounded"
              value={formData.itemTotal}
              onChange={(e) => handleInputChange(e, 'itemTotal')}
            />
            <input
              placeholder="Add-On Total"
              className="border px-2 py-1 rounded"
              value={formData.addOnTotal}
              onChange={(e) => handleInputChange(e, 'addOnTotal')}
            />
            <input
              placeholder="Grand Total"
              className="border px-2 py-1 rounded col-span-2"
              value={formData.grandTotal}
              onChange={(e) => handleInputChange(e, 'grandTotal')}
            />
          </div>
        </section>

        {/* Additional Info */}
        <section className="mb-6">
          <h2 className="font-semibold text-lg mb-2">Additional Info</h2>
          <div className="grid grid-cols-3 gap-4">
            <input
              placeholder="Delivery"
              className="border px-2 py-1 rounded"
              value={formData.delivery}
              onChange={(e) => handleInputChange(e, 'delivery')}
            />
            <input
              placeholder="Terms"
              className="border px-2 py-1 rounded"
              value={formData.terms}
              onChange={(e) => handleInputChange(e, 'terms')}
            />
            <input
              placeholder="Validity"
              className="border px-2 py-1 rounded"
              value={formData.validity}
              onChange={(e) => handleInputChange(e, 'validity')}
            />
          </div>
        </section>

        {/* Created By */}
        <section className="mb-6">
          <h2 className="font-semibold text-lg mb-2">Created by</h2>
          <div className="grid grid-cols-3 gap-4">
            <input
              placeholder="Name"
              className="border px-2 py-1 rounded"
              value={formData.createdByName}
              onChange={(e) => handleInputChange(e, 'createdByName')}
            />
            <input
              placeholder="Phone"
              className="border px-2 py-1 rounded"
              value={formData.createdByPhone}
              onChange={(e) => handleInputChange(e, 'createdByPhone')}
            />
            <input
              placeholder="Email"
              className="border px-2 py-1 rounded"
              value={formData.createdByEmail}
              onChange={(e) => handleInputChange(e, 'createdByEmail')}
            />
          </div>
        </section>

        {/* Footer */}
        <div className="flex justify-between">
          <button className="px-4 py-2 border rounded">Cancel</button>
          <button className="px-4 py-2 bg-[#2E4482] text-white rounded">Create</button>
        </div>
      </main>
    </div>
  );
};

export default QuoteForm;