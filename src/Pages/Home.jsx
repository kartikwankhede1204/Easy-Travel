import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { FaPlane, FaUtensils, FaBus, FaHotel } from "react-icons/fa";


const Home = () => {
    const [date, setDate] = useState(null);
    const [price, setPrice] = useState(5000);
    const [destination, setDestination] = useState("Dublin");
    const [searchResult, setSearchResult] = useState(null);

    const handleSearch = () => {
        setSearchResult({
            destination,
            date: date ? format(date, "dd MMM yyyy") : "Not selected",
            price,
        });
    };
    const navigate = useNavigate();

    const destinations = [
        { name: "Europe", image: "https://assets-news.housing.com/news/wp-content/uploads/2022/11/25104135/LONDON-SIGHTSEEING-FEATURE-compressed.jpg" },
        { name: "Andaman", image: "https://images.emtcontent.com/holiday-img/home-img/andaman-handpckd.webp" },
        { name: "Cancun, Mexico", image: "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/blt6ed2879a50add03b/646b91460c2fbc205b0ffb9d/Cancun.webp?format=webp&auto=webp&crop=3%3A2&quality=80&width=768" },
        { name: "Peru", image: "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/blt0d7895174dccb0d4/646bd0246dd039ad20c1ffc4/Peru.webp?format=webp&auto=webp&crop=3%3A2&quality=80&width=768" },
    ];

    const services = [
        {
            icon: <FaPlane size={88} />,
            title: 'Flight Services',
            description: 'Arrival and Departure',
        },
        {
            icon: <FaUtensils size={88} />,
            title: 'Food Services',
            description: 'Catering',
        },
        {
            icon: <FaBus size={88} />,
            title: 'Travel Services',
            description: 'Pick-up/drop',
        },
        {
            icon: <FaHotel size={88} />,
            title: 'Hotel Services',
            description: 'Check-in/out'
        },
    ];
    const ServicesSection = () => {
    };

    const Navigate = useNavigate();
    const handleContactClick = () => {
        Navigate("/Contact");
    };
    const handleBronzeClick = () => {
        Navigate("/Bronze");
    };
    const handleSilverClick = () => {
        Navigate("/Silver");
    };
    const handleGoldClick = () => {
        Navigate("/Gold");
    };
    const handleEuropeClick = () => {
        Navigate("/Europe");
    };
    const handleAndamanClick = () => {
        Navigate("/Andaman");
    };
    const handleMexicoClick = () => {
        Navigate("/Mexico");
    }

    return (
        <section>
            <div className="min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1454942901704-3c44c11b2ad1?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVvcGxlJTIwb24lMjBtb3VudGFpbnxlbnwwfHwwfHx8MA%3D%3D')" }}>
                <nav className=" w-full top-0 left-0 flex justify-between items-center p-5 bg-white shadow-md">
                    <h1 className="text-3xl font-bold">Travel</h1>
                    <ul className="flex gap-4">
                        <li>
                            <a href="#Home">
                                <button className="px-4 py-2 text-black rounded hover:bg-blue-500">Home</button>
                            </a>
                        </li>
                        <li>
                            <a href="#Trending">
                                <button className="px-4 py-2 text-black rounded hover:bg-blue-500">Trending</button>
                            </a>
                        </li>
                        <li>
                            <a href="#services">
                                <button className="px-4 py-2 text-black rounded hover:bg-blue-500">Services</button>
                            </a>
                        </li>
                        <li>
                            <a href="#packages">
                                <button className="px-4 py-2 text-black rounded hover:bg-blue-500">Packages</button>
                            </a>
                        </li>
                    </ul>
                    <button onClick={() => navigate("/Book")} className="w-25 bg-blue-600 text-white py-2 rounded-lg disabled:opacity-50 hover:bg-yellow-500">Book Now</button>
                    <button onClick={handleContactClick}
                        className="w-25 bg-blue-600 text-white py-2 rounded-lg disabled:opacity-50 hover:bg-yellow-500">Contact us</button>
                </nav>
                <section id="Home">

                    <div className="flex flex-col items-center justify-center mt-20 text-white text-center">
                        <h2 className="text-4xl font-bold">Search Your <span className="text-blue-500">Holiday</span></h2>
                        <div className="mt-10 p-6 bg-white text-black rounded-lg shadow-lg w-full max-w-3xl">
                            <div className="flex flex-col md:flex-row gap-4">
                                <input className="border p-2 rounded w-full" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Search your destination" />
                                <input type="date" className="border p-2 rounded" onChange={(e) =>setDate(new Date(e.target.value))} />
                                <div className="flex items-center gap-2">
                                    <span>Max price:</span>
                                    <input type="range" min={100} max={50000} value={price} onChange={(e) => setPrice(e.target.value)} />
                                    <span>${price}</span>
                                </div>
                            </div>
                            <div className="flex justify-center mt-4">
                                <button className="bg-blue-500 text-white p-2 rounded" onClick={handleSearch}>Search</button>
                            </div>
                        </div>
                        {searchResult && (
                            <div className="mt-6 p-4 bg-white text-black rounded-lg shadow-md">
                                <h3 className="text-lg font-bold">Search Results</h3>
                                <p><strong>Destination:</strong> {searchResult.destination}</p>
                                <p><strong>Date:</strong> {searchResult.date}</p>
                                <p><strong>Max price:</strong> {searchResult.price}</p>
                            </div>
                        )}

                    </div>
                </section>
            </div>
            <div id="Trending" className="text-center py-10 px-5">
                <h2 className="text-4xl font-bold">Top Trnding Destinations</h2>
                <p className="text-gray-600 mt-2">Explore the hottest travel spots around the globe</p>
                <div className="flex flex-wrap justify-center gap-6 mt-6">
                    {destinations.map((dest, index) => (
                        <div key={index} className="w-40 sm:w-48 md:w-56" 
                        onClick={() =>{
                            if(dest.name === "Europe") {
                                handleEuropeClick();
                            }
                            if(dest.name === "Andaman") {
                                handleAndamanClick();
                            }
                            if(dest.name === "Mexico") {
                                handleMexicoClick();
                            }
                        }}>
                            <img
                                src={dest.image}
                                alt={dest.name}
                                className="w-full h-40 sm:h-48 md:h-56 object-cover rounded-xl shadow-md hover:scale-120" />
                            <p className="mt-2 font-medium text-lg">{dest.name}</p>
                        </div>
                    ))}
                </div>
            </div>
            <section id="services">
                <div className="text-center py-10 px-5">
                    <h2 className="text-4xl font-bold mb-10">We have the best services available for you !</h2>
                    <div className="grid grid-cols-11 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        {services.map((service, index) => (
                            <div key={index}
                                className="border rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                                <div className="text-black mb-4 flex justify-center ">
                                    {service.icon}
                                </div>
                                <h3 className="font-semibold text-lg mb-1">{service.title}</h3>
                                <p className="texxt-gray-500 text-sm">{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section id="packages">
                <div className="text-center py-10 px-5">
                    <h2 className="text-4xl font-bold mb-10">Trending Pakages!</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

                        <div onClick={handleBronzeClick} className="bg-white rounded-xl shadow-md p-4">
                                <div className="relative hover:scale-110">
                                    <img
                                        src="https://mohdrahil101.github.io/firstflight-travels/files/p1.jpg"
                                        alt="Bronza package"
                                        className="rounded-xl h-60 w-full object-cover"
                                    />
                                    <span className="absolute top-2 left-2 bg-white text-black font-bold px-2 py-1 rounded">Rs.9,999/-</span>
                                </div>
                                <h3 className="mt-4 font-bold text-xl">Bronze</h3>
                                <ul className="text-sm mt-2 list-disc text-left list-inside">
                                    <li>2 star hotel</li>
                                    <li>2 nights stay</li>
                                    <li>free photo session</li>
                                    <li>friendly tour guide</li>
                                    <li>24/7 customer help center</li>
                                </ul>
                        </div>

                        <div onClick={handleSilverClick} className="bg-white rounded-xl shadow-md p-4">

                            <div className="relative hover:scale-110">
                                <img
                                    src="https://mohdrahil101.github.io/firstflight-travels/files/p2.jpg"
                                    alt="silver"
                                    className="rounded-xl h-60 w-full object-cover"
                                />
                                <span className="absolute top-2 left-2 bg-white text-black font-bold px-2 py-1 rounded">Rs.14,999/-</span>
                            </div>
                            <h3 className="mt-4 font-bold text-xl">Silver</h3>
                            <ul className="text-sm mt-2 list-disc text-left list-inside">
                                <li>3 star hotel</li>
                                <li>5 night stay</li>
                                <li>free photo session</li>
                                <li>friendly tour guid</li>
                                <li>24/7 customer help center</li>
                            </ul>
                        </div>

                        <div onClick={handleGoldClick} className="bg-white rounded-xl shadow-md p-4">
                            <div className="relative hover:scale-110">
                                <img
                                    src="https://mohdrahil101.github.io/firstflight-travels/files/p3.jpg"
                                    alt="Gold"
                                    className="rounded-xl h-60 w-full object-cover"
                                />
                                <span className="absolute top-2 left-2 bg-white text-black font-bold px-2 py-1 rounded">Rs.19,999/-</span>
                            </div>
                            <h3 className="mt-4 font-bold text-xl">Gold</h3>
                            <ul className="text-sm mt-2 list-disc text-left list-inside">
                                <li>4 star hotel</li>
                                <li>10 night stay</li>
                                <li>Breakfast and Dinner</li>
                                <li>free photo session</li>
                                <li>friendly tour guid</li>
                                <li>24/7 customer help center</li>
                            </ul>
                        </div>
                        <div className="bg-white rounded-xl shadow-md p-4">
                            <div className="relative hover:scale-110">
                                <img
                                    src="https://mohdrahil101.github.io/firstflight-travels/files/p4.jpg"
                                    alt="Platinum"
                                    className="rounded-xl h-60 w-full object-cover"
                                />
                                <span className="absolute top-2 left-2 bg-white text-black font-bold px-2 py-1 rounded">Rs.24,999/-</span>
                            </div>
                            <h3 className="mt-4 font-bold text-xl">Platinum</h3>
                            <ul className="text-sm mt-2 list-disc text-left list-inside">
                                <li>5 star hotel</li>
                                <li>15 night stay</li>
                                <li>Breakfast,Lunch and Dinner</li>
                                <li>Bornfire</li>
                                <li>free photo session</li>
                                <li>friendly tour guid</li>
                                <li>24/7 customer help center</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </section>
    );
};

export default Home;