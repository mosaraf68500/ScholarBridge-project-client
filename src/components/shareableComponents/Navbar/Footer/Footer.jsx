import {
  CircleArrowRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import React from "react";
import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white animate-fadeIn">
      <div className="max-w-7xl mx-auto py-12 px-6 lg:px-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        
        {/* About */}
        <div className="transition duration-500 hover:scale-[1.01]">
          <h2 className="text-xl font-bold mb-4 text-[#935EEF]">ScholarBridge</h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            Your trusted platform to find, apply, and manage scholarships and global opportunities.
          </p>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-[#935EEF] text-xl">📞</span>
              <span className="font-medium">+8801783176838</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#935EEF] text-xl">✉️</span>
              <span>mosaraf.cse8.bu@gmail.com</span>
            </div>
          </div>
        </div>

        {/* User Roles */}
        <div className="transition duration-500 hover:scale-[1.01]">
          <h2 className="text-xl font-semibold mb-4">User Roles</h2>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>🔹 <strong>User:</strong> Search and apply for scholarships.</li>
            <li>🔹 <strong>Moderator:</strong> Verify and manage applications.</li>
            <li>🔹 <strong>Admin:</strong> Control user roles and content.</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="transition duration-500 hover:scale-[1.01]">
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-gray-300 text-sm">
            {[
              "Browse Scholarships",
              "Search Universities",
              "Apply Now",
              "Student Dashboard",
              "Admin Dashboard",
            ].map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-2 cursor-pointer hover:text-[#935EEF] transition-all duration-300 hover:translate-x-1"
              >
                <CircleArrowRight size={18} className="text-[#935EEF]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div className="transition duration-500 hover:scale-[1.01]">
          <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
          <ul className="space-y-4 text-gray-300 text-sm">
            <li className="flex items-start gap-3 hover:text-[#935EEF] transition duration-300">
              <Mail size={18} className="text-[#935EEF]" />
              <span>mosaraf.cse8.bu@gmail.com</span>
            </li>
            <li className="flex items-start gap-3 hover:text-[#935EEF] transition duration-300">
              <Phone size={18} className="text-[#935EEF]" />
              <span>+8801873176838</span>
            </li>
            <li className="flex items-start gap-3 hover:text-[#935EEF] transition duration-300">
              <MapPin size={18} className="text-[#935EEF]" />
              <span>University of Barishal, Barishal, Bangladesh</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="border-t border-gray-700 py-4 px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 animate-fadeIn delay-200">
        <p className="mb-2 md:mb-0 text-center md:text-left">
          © 2025 <span className="text-[#935EEF] font-semibold">ScholarBridge</span> — Designed by Mosaraf Hossen
        </p>
        <div className="flex gap-3">
          {[FaInstagram, FaFacebook, FaTwitter, FaLinkedinIn, FaGithub].map((Icon, idx) => (
            <Link key={idx} className="hover:text-white transition-transform duration-300 hover:scale-125">
              <Icon size={20} />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
