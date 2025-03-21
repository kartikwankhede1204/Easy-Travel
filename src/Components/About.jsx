import React from "react";

const About = () => {
    return (
        <div className="bg-[#f8f1e4] min-h-screen flex-col items-center text-center">
            
            <main>
                <div className="relative w-full h-[400px]">
                    <img src="https://wallpapers.com/images/hd/pakistan-solemn-land-92garivxad8gofu1.jpg"
                        alt=" "
                        className="w-full h-full object-cover" 
                        />
                        <div className="absolute inset-0 flex flex-col justify-center">
                            <h1 className="text-7xl font-bold text-yellow-300">WELCOME TO E-FARMING</h1>
                            <p className="text-white text-3xl font-bold">Efficient. Economic. Electric.</p>
                        </div>
                </div>
                <section className="bg-white shadow-lg rounded-xl p-8 mt-6 text-gray-800 text-2xl max-w-5xl mx-auto">
                    <p>The E-Farming program tests electric farming equipment, compares it to
                        traditional combustion models, and works to reduce barriers to
                        electrifying working lands. We lend electric tractors, pickup trucks,
                        UTVs, and more to farmers, ranchers, and other users at no cost. In
                        turn, we collect feedback on benefits and limitations, comparability
                        to non-electric equipment, and consumer preferences.</p>
                </section>

                <section className="bg-[#f8f1e4] py-12">
                    <img
                        src="https://images.squarespace-cdn.com/content/v1/65f9dfc266d95b474dc5a055/ed6acdf0-f0c8-4dae-8107-5aa883b2d1db/E-Farms+Website+Photos-63.jpg?format=2500w"
                        alt=""
                        className="h-[400px] w-full rounded-lg shadow-lg" />
                    <div className="flex max-w-6xl mx-auto">
                        <div className="w-110">
                            <h2 className="mt-15 text-6xl font-bold text-orange-400 ">WHY GO ELECTRIC ?</h2>
                        </div>
                        <div className=" w-full ml-10">
                            <p className="tracking-wide text-xl  font-bold text-gray-700 text-left ml-20 mt-15">
                                <li className="mt-2">Electric motors can be quieter</li>
                                <li className="mt-2">cost less to operate, and reduce harmful emissions.</li>
                                <li className="mt-2">By transitioning to electric farming,</li>
                                <li className="mt-2">By transitioning to electric farming,</li>
                                <li className="mt-2">By transitioning to electric farming,</li>
                                <li className="mt-2">By transitioning to electric farming,</li>
                                <li className="mt-2">Benefits include lower maintenance, reduced fuel costs.</li>
                            </p>
                        </div>
                    </div>
                </section>
                <section className="bg-[#0c3b5e] py-12">
                    <div className="flex max-w-6xl mx-auto">
                        <img src="https://images.squarespace-cdn.com/content/v1/65f9dfc266d95b474dc5a055/fe95ccd0-780f-40df-a852-d37fbbfc0935/SustainableNorthwest_20230800337.jpg?format=1000w"
                            alt=""
                            className="mt-16 mb-10 ml-20 h-[300px] w-[40%]" />
                        <div className=" w-full ml-10">
                            <p className="tracking-wide text-xl   text-white text-left ml-2 mt-15">
                                The E-Farms team is made up of four nonprofit organizations – Sustainable Northwest, Forth, Wy'East RC&D, and Bonneville Environmental Foundation. Together, we brought the first electric tractors to farms in Oregon in 2021 to evaluate the new technology.
                                We work to understand where electric farming equipment is best suited and its potential limitations. As the initiative grows, we continue to test and demonstrate new brands, models, and types of equipment including electric trucks and UTVs.
                            </p>
                            <div className="mt-6">
                            <button className="border-2 border-yellow-400 text-yellow-400 px-6 py-2 rounded-lg hover:bg-yellow-400 hover:text-blue-900 transition">E-farming program</button>
                            <button className="border-2 border-yellow-400 text-yellow-400 px-6 py-2 rounded-lg hover:bg-yellow-400 hover:text-blue-900 transition ml-20">EQUIPMENT TYPES</button>
                            </div>
                        </div>
                    </div>
                </section>
                <div className="container bg-[#f8f1e4] h-[120px]">
                    <div className="triangle bg-[#0c3b5e] h-[100px]" style={{clipPath:"polygon(0% 100%, 0 0%, 100% 0, 60% 0)"}}>
                    </div>
                </div>
                        <div>
                            <h2 className="mt-15 ml-20 text-4xl font-bold p-8 text-left">Interested in hosting an electric <br></br>tractor or other farm equipment?</h2>
                        </div>
                        <div>
                            <p className="tracking-wide ml-20 text-xl p-8 font-bold text-gray-700 text-left mt-1">
                            Connect with us and help grow this movement towards healthy, efficient, electric farms! Fill out the interest form below if you’re interested in learning more about whether an electric tractor or other electric equipment is the right fit for your farm or operation. Questions or comments about the E-Farms program or equipment? Contact us!
                            </p>
                            <div className="mt-6 text-2xl font-bold">
                            <button className="border-3 mb-10 border-blue-400 text-blue-400 px-6 py-2 rounded-lg hover:bg-blue-700 hover:text-black transition">INTRESTED FROM</button>
                            <button className="border-3 mb-10 border-blue-400 text-blue-400 px-6 py-2 rounded-lg hover:bg-blue-700 hover:text-black transition ml-20">CONTACT US</button>
                            </div>
                        </div>

            </main>
        </div>
    );
};


export default About;