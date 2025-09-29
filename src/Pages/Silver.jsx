import React, { useState } from "react";

const Packages = [
    {
        title:"Shimla Manali Luxury Tour Package",
        duration:"5 Night/6 Days",
        price:"12999",
        image:"https://www.bharatbooking.com/admin/webroot/img/uploads/holiday-package/thumbnail/1699862287_683741-shimla-manali-luxury-tour-package-image.webp",
    },
    {
        title:"Kashmir Luxury Tour Package",
        duration:"5 Night/6 Days",
        price:"13999",
        image:"https://www.bharatbooking.com/admin/webroot/img/uploads/holiday-package/thumbnail/1674537220_839842-Charismatic-Luxury-tour-of-Kashmir.jpg",
    },
    {
        title:"Luxury Jaipur Holiday Package",
        duration:"5 Night/6 Days",
        price:"10999",
        image:"https://www.bharatbooking.com/admin/webroot/img/uploads/holiday-package/thumbnail/1700215249_922285-luxury-jaipur-holiday-package-image.webp",
    },
    {
        title:"Mahabaleshwar Tour Package",
        duration:"5 Night/6 Days",
        price:"12999",
        image:"https://www.bharatbooking.com/admin/webroot/img/uploads/holiday-package/thumbnail/1708344027_986674-mahabales-war-tour-package-image.webp",
    },
];

const Silver = () => {
    const [filter,setFilter] = useState(15000);

    const filteredSilver = Packages.filter(pkg => pkg.price <= filter);

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h2 className="text-5xl font-bold mb-6 text-center p-4">Silver Tour Packages</h2>

            <div className="flex justify-center mb-6">
        <label className="mr-4 font-medium">Filter by Price (Below ₹):</label>
        <input
          type="range"
          min="5000"
          max="15000"
          step="1000"
          value={filter}
          onChange={(e) => setFilter(Number(e.target.value))}
          className="w-64"
        />
        <span className="ml-2 font-semibold">₹{filter}</span>
      </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-10">
                {filteredSilver.map((pkg, index) => (
                    <div key={index} className="bg-white shadowm-lg flex rounded-2xl border overflow-hidden">
                        <img src={pkg.image} alt={pkg.title} className="h-30 object-cover"/>
                        <div className="p-4">
                            <h3 className="text-xl font-semibold mb-1">{pkg.title}</h3>
                            <p className="text-gray-600">{pkg.duration}</p>
                            <p className="text-lg font-bold text-orange-600 mt-2">{pkg.price}/<span className="text-sm text-gray-500">Per Person</span></p>
                            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Call to Expert</button>
                            <button className="mt-2 ml-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-600">WhatsApp</button>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    );

};

export default Silver ;