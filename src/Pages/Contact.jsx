import React from "react";

function Contact() {
    return (
        <section>
        <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
        <video autoPlay loop muted className="absolute top-0 left-0 w-full h-full object-cover z-0">
            <source src="https://www.shutterstock.com/shutterstock/videos/3437015373/preview/stock-footage-fpv-aerial-shot-flying-a-river-flowing-through-a-verdant-forest-in-mountain-fpv-dynamic-drone-shot.webm" type="video/mp4"/>
        </video>
        </div>
        <div className="fixed inset-0 flex p-25 itens-center justify-center z-20 ">
        <form className="w-full max-w-md text-white">
        <div className=" shadow-lg rounded-2xl p-6 border border-white border-opacity-30">
            <h2 className="text-2xl font-bold text-center mb-4 text-white">Contact Us</h2>
            <div className="mb-4"> 
                <label className="block text-sm mb-2">Full Name</label>
                <div className="flex items-center border border-white rounded-lg p-2">
                    <input
                        type="text"
                        className="w-full flex outline-none"
                        placeholder="Full Name"
                        />
                </div>
                <label className="block text-sm mt-2 mb-2">E.mail</label>
                <div className="flex item-center border border-white rounded-lg p-2">
                    <input
                    type="e.mail"
                    className="w-full outline-none"
                    placeholder="Enter Your E.mail "/>
                </div>
                <label className="block text-sm mt-2 mb-2 ">E.mail</label>
                <div className="flex items-center border border-white rounded-lg p-2">
                    <input
                    type="text"
                    className="w-full h-25 outline-none"
                    placeholder="Enter your message"/>
                </div>
                <button type="submit" className="w-full bg-blue-500 border rounded-lg p-2 mt-4 hover:bg-blue-700">Submit</button>
            </div>
        </div>
        </form>
        </div>
        </section>
    );
};

export default Contact;