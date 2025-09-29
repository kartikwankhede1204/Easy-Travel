import { title } from "framer-motion/client";
import React, { useState } from "react";

const Packages = [
    {
        title:"Andaman luxury packages",
        duration:"2 Night/3 Days",
        price:"7999",
        image:"https://www.bharatbooking.com/admin/webroot/img/uploads/holiday-package/thumbnail/1687586291_590234-Splendid-Himachal-Honeymoon-Package.jpg",
    },
    {
        title:"Luxury Holiday In Goa",
        duration:"2 Night/3 Days",
        price:"6599",
        image:"https://www.bharatbooking.com/admin/webroot/img/uploads/holiday-package/thumbnail/1699014407_222720-luxury-holiday-in-goa-package-image.webp",
    },
    {
        title:"Srinagar Luxury Tour",
        duration:"2 Night/3 Days",
        price:"8599",
        image:"https://www.bharatbooking.com/admin/webroot/img/uploads/holiday-package/thumbnail/1699964885_258219-luxury-himachal-tour-package-image.webp",
    },
    {
        title:"Kullu Manali Luxury Tour Package",
        duration:"2 Night/3 Days",
        price:"9999",
        image:"https://www.bharatbooking.com/admin/webroot/img/uploads/holiday-package/thumbnail/1699880654_868226-kullu-manali-luxury-tour-package-image.webp",
    },
];

const Bronze = () => {
    const [filter,setFilter] = useState(9999);

    const filteredBronze = Packages.filter(pkg => pkg.price <= filter);

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h2 className="text-5xl font-bold mb-6 text-center p-4">Bronze Tour Packages</h2>

            <div className="flex justify-center mb-6">
        <label className="mr-4 font-medium">Filter by Price (Below ₹):</label>
        <input
          type="range"
          min="5000"
          max="9999"
          step="1000"
          value={filter}
          onChange={(e) => setFilter(Number(e.target.value))}
          className="w-64"
        />
        <span className="ml-2 font-semibold">₹{filter}</span>
      </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-10">
                {filteredBronze.map((pkg, index) => (
                    <div key={index} className="bg-white shadowm-lg flex rounded-2xl border overflow-hidden">
                        <img src={pkg.image} alt={pkg.title} className="w-60 object-cover"/>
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

export default Bronze ;