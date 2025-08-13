import React from "react";
import logo from "../images/Logo.png"; // Replace with your logo path
import { FaGooglePlay, FaAppStoreIos } from "react-icons/fa";

export default function Footer() {
  return (
    <div className="flex items-center bg-black justify-center w-[1520px] mb-[-31px]">
      <footer className="bg-[#1F1F1F] w-[1520px] text-white py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {/* For Clients */}
            <div className="text-center">
              <img src={logo} alt="HireFy" className="w-28 mb-4 ml-[3px] mx-auto" />
              <h4 className="font-semibold mb-3 text-start">For clients</h4>
              <ul className="space-y-4 text-gray-300 text-sm text-start">
                <li>How to Hire</li>
                <li>Talent Marketplace</li>
                <li>Project Catalog</li>
                <li>Talent Scout</li>
                <li>Enterprise</li>
                <li>Payroll Services</li>
                <li>Direct Contracts</li>
                <li>Hire Worldwide</li>
                <li>Hire in the USA</li>
              </ul>
            </div>

            {/* For Talent */}
            <div className="text-center">
              <h4 className="font-semibold mt-[50px] mb-3 text-start">For Talent</h4>
              <ul className="space-y-4 text-gray-300 text-sm text-start">
                <li>For Talent</li>
                <li>How to Find Work</li>
                <li>Direct Contracts</li>
                <li>Find Freelance Jobs Worldwide</li>
                <li>Find Freelance Jobs in the USA</li>
              </ul>
            </div>

            {/* Resources */}
            <div className="text-center">
              <h4 className="font-semibold mt-[50px] mb-3 text-start">Resources</h4>
              <ul className="space-y-4 text-gray-300 text-sm text-start">
                <li>Help & Support</li>
                <li>Success Stories</li>
                <li>Upwork Reviews</li>
                <li>Resources</li>
                <li>Blog</li>
                <li>Community</li>
                <li>Affiliate Program</li>
              </ul>
            </div>

            {/* Company */}
            <div className="text-center">
              <h4 className="font-semibold mt-[50px] mb-3 text-start">Company</h4>
              <ul className="space-y-4 text-gray-300 text-sm text-start">
                <li>About Us</li>
                <li>Leadership</li>
                <li>Investor Relations</li>
                <li>Careers</li>
                <li>Our Impact</li>
                <li>Press</li>
                <li>Contact Us</li>
                <li>Trust, Safety & Security</li>
                <li>UK Modern Slavery Statement</li>
              </ul>
            </div>

            {/* App Download */}
            <div className="flex flex-col items-center justify-center mr-[30px] mb-[225px]">
              <h4 className="font-semibold mb-3">Download our App</h4>
              <div className="flex gap-4">
                <FaGooglePlay className="text-3xl cursor-pointer hover:text-gray-400" />
                <FaAppStoreIos className="text-3xl cursor-pointer hover:text-gray-400" />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700 mt-8 pt-4 text-gray-400 text-sm text-center">
            © {new Date().getFullYear()} HireFy. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
