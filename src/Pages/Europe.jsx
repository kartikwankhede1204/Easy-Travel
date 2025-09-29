import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Packages = [
    {
        title:"Italy",
        description:"Europe",
        image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/33/f7/e9/italy.jpg?w=600&h=600&s=1",
    },
    {
        title:"United Kingdom",
        description:"Europe",
        image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/14/10/2f/fe/united-kingdom.jpg?w=400&h=400&s=1",
    },
    {
        title:"Spain",
        description:"Europe",
        image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/33/f7/8c/spain.jpg?w=1600&h=900&s=1",
    },
    {
        title:"France",
        description:"Europe",
        image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/04/84/9d/ff/france.jpg?w=400&h=400&s=1",
    },
];


const Europe = () => {
    const Navigate = useNavigate();

const handleItalyClick = () => {
    Navigate("/Italy");
};
const handleUkClick = () => {
    Navigate("/Uk");
};

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h2 className="text-5xl font-bold mb-6 text-center p-4">Top Tourist Places in Europe</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-10 ml-20 mr-20 ">
                {Packages.map((pkg, index) => (
                    <div key={index} className="bg-white shadowm-lg  rounded-2xl border overflow-hidden"
                    onClick={() =>{
                        if(pkg.title === "Italy") {
                            handleItalyClick();
                        }
                        if(pkg.title === "United Kingdom") {
                            handleUkClick();
                        }
                    }}>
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

export default Europe ;