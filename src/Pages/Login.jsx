import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const Login = ({ onLogin} ) => {
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

const handleLogin = (e) => {
    e.preventDefault();
    if(mobile === "" && password === "") {
        onLogin();
        navigate("/");
    } else {
        alert("Invalid mobile or paassword");
    }
};


return (

    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
        <video autoPlay loop muted className="absolute top-0 left-0 w-full h-full object-cover z-0">
            <source src="https://www.shutterstock.com/shutterstock/videos/3441250445/preview/stock-footage-aerial-view-of-many-colorful-hot-air-balloons-fly-in-the-sky-over-a-mountain-valley-at-summer.webm" type="video/mp4"/>
        </video>
        <form onSubmit={handleLogin} className="relative z-20 w-full max-w-md text-black">
        <div className=" shadow-lg rounded-2xl p-6 border border-black border-opacity-30">
            <h2 className="text-2xl font-bold text-center mb-4 text-black">Login to Your Account</h2>
            <div className="flex justify-center mb-4">
                <button className="px-4 py-2 text-xl font-bold border-b-2 border-blue-600 ">Personal Account</button>
            </div>
            <div className="mb-4">
                <label className="block text-sm mb-2">Mobile Number</label>
                <div className="flex items-center border border-black rounded-lg p-2">
                    <span className=" mr-2">+91</span>
                    <input
                        type="number"
                        className="w-full outline-none"
                        placeholder="Enter Mobile Number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)} />
                </div>
                <input
                         type="password" placeholder="password"
                        className="w-full border border-black px-3 py-2 mt-5 rounded"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}/>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg disabled:opacity-50">Continue</button>
            <div className="text-center my-4 text-white">Or login/Signup With</div>
            <button className="w-full border border-gray-300 text-white py-2 rounded-lg flex items-center justify-center gap-2">Login With Google</button>
        </div>
        </form>
    </div>
);
};

export default Login;