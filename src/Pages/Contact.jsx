import React from "react"

const Contact = () => {
    return (
        <div className="min-h-screen text-white items-center justify-center bg-no-repeat bg-cover bg-center py-20 px-7 md:px-60"
            style={{ backgroundImage: "url(https://www.shutterstock.com/image-photo/night-moon-meadow-600nw-148018814.jpg)" }}
        >
            <h1 className="font-bold text-5xl text-center">Coontact Us</h1>
            <p className="font-bold text-xl text-center mt-5">Questions or Comments? We’d love to hear from you.<br></br> Please provide your contact information and a brief message and we will reach out as soon as possible. <br></br><br></br>Thank you!</p>
            <div className="flex flex-col justify-between items-center md:flex-row mt-30 space-y-6 md:space-y-0 md:space-x-6">
                {/*left section */}
                <div className="text-white space-y-6 mb-20 w-full md-w-1/2 ml-30">
                    <div>
                        <span>
                            <i class="fa-solid fa-location-dot"></i></span>
                        <p>441302 katol,Nagpur ,Maharashtra </p>
                    </div>
                    <div>
                        <span>
                            <i className="fa-solid fa-phone"></i>
                        </span>
                        <p>8767594676</p>
                    </div>
                    <div>
                        <span>
                            <i className="fa-solid fa-envelope"></i>
                        </span>
                        <p>e-farming@gmail.com</p>
                    </div>
                </div>

                {/* <right section> */}
                <div className="bg-white text-gray-800 p-6 rounded-lg shadow-lg w-full md-w-1/2 max-w-md ">
                    <h3>Send Message</h3>
                    <input type="text" placeholder="Full Name" className="w-full p-2 mt-3 border-non border-b-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"></input>
                    <input type="email" placeholder="E-mail" className="w-full p-2 mt-3 border-non border-b-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"></input>
                    <textarea placeholder="Type Your Message " className="w-full p-2 mt-3 border-non border-b-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                    <button className="w-full bg-blue-500 py-2 mt-4 rounded hover:bg-blue-600 transition-all ">Send</button>

                </div>
            </div>
        </div>

    );
};

export default Contact;