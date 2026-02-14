"use client"
import { useState } from "react";

export function Header() {
    const [aboutOpen, setAboutOpen] = useState(false);
    const [docOpen, setDocOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobAboutOpen, setMobAboutOpen] = useState(false);
    const [mobDocOpen, setMobDocOpen] = useState(false);

    return (
    <header>
        <div className="text-center flex justify-center items-center py-10 md:h-40 h-auto bg-linear-to-r from-purple-900 to-blue-900">
            <img className="hidden md:block h-28 w-28 mr-4" src="/imgs/aps.png"/>
            <div className="grid">
                <h1 className="text-7xl md:text-5xl text-white uppercase font-bold md:font-stretch-90%">ashoka <span className="text-5xl block md:inline ">public school</span></h1>
                <div className="border-t-white border-t sm:w-2xl h-auto mt-3 mb-3 hidden sm:block"></div>
                <h3 className="hidden sm:block  sm:text-gray-200">Raipur raoad near tata moters, chhirha, Kawardha, Dist-Kabirdham(C.G.)</h3>
                <h3 className="hidden sm:block  sm:text-gray-200"><span>CBSE registration:</span><span>School code:</span></h3>
            </div>
        </div>
        <nav className="hidden sm:flex w-full">
            <ul className="w-full flex justify-center text-gray-900 bg-white py-4">
                <li className="mx-6 my-3"><a href="/" className="font-semibold hover:text-yellow-400">Home</a></li>
                {/* about section */}
                <div className="flex flex-col" onMouseEnter={() => setAboutOpen(true)} onMouseLeave={() => setAboutOpen(false)}>
                {/*root item */}
                <li className="mx-6 my-3" ><button id="about-btn" onClick={() => setAboutOpen(o => !o)} className="font-semibold hover:text-yellow-400 cursor-pointer">About Us</button></li>
                
                <div id="about-mnu" className={`bg-white drop-shadow-black text-gray-800 rounded-2xl ${aboutOpen ? "block" : "hidden"} absolute mt-9`}>
                    {/* dropdown items starts here*/}
                    <ul>
                        <li className="mx-6 my-3"><a href="/history" className="font-semibold hover:text-yellow-400">Our History</a></li>
                        <li className="mx-6 my-3"><a href="/mission" className="font-semibold hover:text-yellow-400">Our Mission</a></li>
                        <li className="mx-6 my-3"><a href="/vision" className="font-semibold hover:text-yellow-400">Our Vision</a></li>
                    </ul>
                    {/* items ends here */}
                </div>
                </div>
                {/* medatory documents */}
                <div className="flex flex-col" onMouseEnter={() => setDocOpen(true)} onMouseLeave={() => setDocOpen(false)}>
                {/* root item */}
                <li className="mx-6 my-3" ><button id="doc-btn" onClick={() => setDocOpen(d => !d)} className="font-semibold hover:text-yellow-400 cursor-pointer" >Documents</button></li>
                <div id="doc-mnu" className={`bg-white drop-shadow-black text-gray-800 rounded-2xl ${docOpen ? "block" : "hidden"} absolute mt-9`}>
                   {/* dropdown items starts here*/}
                    <ul>
                        <li className="mx-6 my-3"><a href="/documents" className="font-semibold hover:text-yellow-400">Mendatory Public Disclosour</a></li>
                        <li className="mx-6 my-3"><a href="/admissionform" className="font-semibold hover:text-yellow-400">Admission Form</a></li>
                        <li className="mx-6 my-3"><a href="/tcapplication" className="font-semibold hover:text-yellow-400">TC Application</a></li>
                    </ul>
                       {/* items ends here */}
                </div>
                </div>
                <li className="mx-6 my-3"><a href="/admission" className="font-semibold hover:text-yellow-400">Admission</a></li>
                <li className="mx-6 my-3"><a href="/academics" className="font-semibold hover:text-yellow-400">Academics</a></li>
                <li className="mx-6 my-3"><a href="/activities" className="font-semibold hover:text-yellow-400">Activities</a></li>
                <li className="mx-6 my-3"><a href="/contactus" className="font-semibold hover:text-yellow-400">Contact Us</a></li>
                <li className="mx-6 my-3"><a href="/inovation" className="font-semibold hover:text-yellow-400">Inovative Steps</a></li>
            </ul>
        </nav>
        <nav className="sm:hidden absolute flex justify-end w-full">
            <div className="text-3xl sticky flex text-purple-500 justify-end w-full">
                <button onClick={() => setMobileMenuOpen(d => !d)} id="mobile-menu-btn" className="cursor-pointer" type="button">&#9776;</button>
            </div>


            {/* mobile navigation starts here */}
             <nav id="mobile-nav" className={`${mobileMenuOpen ? "block" : "hidden"} w-full absolute z-10 mt-9`}> 
                <ul className="w-full flex flex-col justify-center text-gray-900 bg-white py-4">
                <li className="mx-6 my-3"><a href="/" className="font-semibold hover:text-yellow-400">Home</a></li>
                {/* about section */}
                <div className="flex flex-col">
                <li className="mx-6 my-3" ><button id="mob-about-btn" onClick={() => setMobAboutOpen(v => !v)} className="font-semibold hover:text-yellow-400" type="button">About Us</button></li>
                <div id="mob-about-mnu" className={`${mobAboutOpen ? "block" : "hidden"} text-gray-700 relative pl-4`}>
                    <ul>
                       <li className="mx-6 my-3"><a href="/history" className="font-semibold hover:text-yellow-400">Our History</a></li>
                        <li className="mx-6 my-3"><a href="/mission" className="font-semibold hover:text-yellow-400">Our Mission</a></li>
                        <li className="mx-6 my-3"><a href="/vision" className="font-semibold hover:text-yellow-400">Our Vision</a></li>
                    </ul>
                </div>
                </div>
                {/* medatory documents */}
                <div className="flex flex-col">
                <li className="mx-6 my-3" ><button id="mob-doc-btn" onClick={() => setMobDocOpen(v => !v)} className="font-semibold hover:text-yellow-400" type="button">Documents</button></li>
                <div id="mob-doc-mnu" className={`${mobDocOpen ? "block" : "hidden"} text-gray-700 relative pl-4`}>
                    <ul>
                         <li className="mx-6 my-3"><a href="/documents" className="font-semibold hover:text-yellow-400">Mendatory Public Disclosour</a></li>
                        <li className="mx-6 my-3"><a href="/admissionform" className="font-semibold hover:text-yellow-400">Admission Form</a></li>
                        <li className="mx-6 my-3"><a href="/tcapplication" className="font-semibold hover:text-yellow-400">TC Application</a></li>
                    </ul>
                </div>
                </div>
                <li className="mx-6 my-3"><a href="/admission" className="font-semibold hover:text-yellow-400">Admission</a></li>
                <li className="mx-6 my-3"><a href="/academics" className="font-semibold hover:text-yellow-400">Academics</a></li>
                <li className="mx-6 my-3"><a href="/activities" className="font-semibold hover:text-yellow-400">Activities</a></li>
                <li className="mx-6 my-3"><a href="/contactus" className="font-semibold hover:text-yellow-400">Contact Us</a></li>
                <li className="mx-6 my-3"><a href="/inovation" className="font-semibold hover:text-yellow-400">Inovative Steps</a></li>
            </ul>
        </nav>
        {/* Mobile navigation ends here */}
        </nav>
    </header>
  );
}