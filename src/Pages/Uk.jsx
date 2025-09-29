import { id } from "date-fns/locale";
import { useState } from "react";

const Packages = [
    {
        title:"London",
        description:"England, United Kingdom",
        image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/af/70/3c/the-white-tower-the-norman.jpg?w=400&h=-1&s=1",
    },
    {
        title:"Edinburgh",
        description:"Scotand, United Kingdom",
        image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/53/5a/67/dean-village.jpg?w=400&h=400&s=1",
    },
    {
        title:"Belfast",
        description:"Northern Ireland, United Kingdom",
        image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/03/9b/2f/3e/belfast.jpg?w=400&h=400&s=1",
    },
    {
        title:"Glasgow",
        description:"Scotland, United Kingdom",
        image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/c7/ab/93/the-university-of-glasgow.jpg?w=400&h=400&s=1",
    },
];

const Uk = () => {
    return (
        <section>
            <div className="bg-white flex flex-wrap shadow-lg rounded-2xl p-6 w-full">
                <img src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/14/10/2f/fe/united-kingdom.jpg?w=400&h=400&s=1"
                    className="rounded-2xl object-cover w-150 h-84" />
                <p className="ml-15 text-center">
                    <h1 className="font-bold p-6 mt-10 text-4xl">Place to Visit in United Kingdom </h1>
                    <p className="text-gray-600"> Check out most-see sights and activities {" "}:<br></br>
                        <a className="text-blue-600 underline">Colosseum </a>
                        <a className="text-blue-600 underline">Pantheon </a>
                        <a className="text-blue-600 underline">Wine Tastings </a>
                        <a href="#Milan" className="text-blue-600 underline"> Beaches.</a></p></p>
            </div>
            <div className="p-6 bg-gray-100 min-h-screen">
            <h2 className="text-5xl font-bold mb-6 text-center p-4">Popular Cities in UK</h2>
            <div className="flex flex-wrap justify-center mt-6 gap-6 ">
                {Packages.map((pkg, index) => (
                    <div key={index} className="bg-white shadowm-lg w-60 rounded-2xl border overflow-hidden">
                        <img src={pkg.image} alt={pkg.title} className="h-60 w-full object-cover"/>
                        <div className="p-4">
                            <h3 className="text-xl font-semibold mb-1">{pkg.title}</h3>
                            <p className="text-gray-600">{pkg.description}</p>
                        </div>
                    </div>
                ))}

            </div>
        </div>
        </section>
    );
};

export default Uk;