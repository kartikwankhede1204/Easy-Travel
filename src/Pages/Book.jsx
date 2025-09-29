import React from "react";
import Calendar from "react-calendar";


const Book = () => {
    return(
        <div className="fixed items-center justify-center inset-0 flex">
            <form className="w-full max-w-md">
                <div className="shadow-lg rounded-2xl p-6 border text-center border-white border-opacity-30">
                    <h1 className="font-semibold ">Book Now</h1>
                </div>
                <div className="flex mt-15">
                <div className="items-center w-50%">
                    <label>Full Name</label>
                    <div>
                        <input
                        type="text"
                        className="border rounded-2xl mb-5 shadow-lg "
                        placeholder=""/>
                    </div>
                    <label>Select Package</label>
                    <div>
                        <input
                        list="options"
                        className="border rounded-2xl mb-5 shadow-lg"
                        placeholder="  choose an option"/>
                        <datalist id="options">
                            <option value={"bronze"}/>
                            <option value={"golden"}/>
                            <option value={"silver"}/>
                            <option value={"platinum"}/>
                        </datalist>
                    </div>
                    <label>Tour Name</label>
                    <div>
                        <input
                        type="text"
                        className="border rounded-2xl shadow-lg"
                        placeholder=""/>
                    </div>
                </div>
                <div className="ml-20">
                    <label>Mobile No.</label>
                    <div>
                        <input
                        type="number"
                        className="border rounded-2xl mb-5 shadow-lg"/>
                    </div>
                    <label>Select Date</label>
                    <div>
                        <input
                        className="border rounded-2xl shadow-lg"/>
                    </div>
                </div>
                </div>
            </form>
        </div>
    );
};

export default Book;