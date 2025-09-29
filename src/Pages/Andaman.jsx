import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Packages = [
    {
        title:"Port Blair",
        description:"Andaman and Nikobar Islands, india",
        image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/23/54/ae/dal-thaman-tank-inside.jpg?w=600&h=600&s=1",
    },
    {
        title:"Baratang Island",
        description:"Andaman and Nikobar Islands, india",
        image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/6b/7a/fa/lime-stone-caves.jpg?w=600&h=600&s=1",
    },
    {
        title:"Diglipur",
        description:"Andaman and Nikobar Islands, India",
        image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/10/c7/57/diglipur-beach.jpg?w=600&h=600&s=1",
    },
    {
        title:"Rangat",
        description:"Andaman and Nikobar Island, India",
        image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/9d/70/93/dhani-nala-beach.jpg?w=600&h=600&s=1",
    },
];


const Andaman = () => {
    const Navigate = useNavigate();

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h2 className="text-5xl font-bold mb-6 text-center p-4">Top Tourist Places in Andaman</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-10 ml-20 mr-20 ">
                {Packages.map((pkg, index) => (
                    <div key={index} className="bg-white shadowm-lg  rounded-2xl border overflow-hidden">
                        <img src={pkg.image} alt={pkg.title} className="h-60 w-full object-cover"/>
                        <div className="p-4">
                            <h3 className="text-xl font-semibold mb-1">{pkg.title}</h3>
                            <p className="text-gray-600">{pkg.description}</p>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    );

};

export default Andaman ;