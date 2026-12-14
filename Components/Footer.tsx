import { Calendar } from "lucide-react";
import Image from "next/image";
import React from "react";
import { CgProfile } from "react-icons/cg";
import { ImProfile } from "react-icons/im";
import { PiCarProfileFill } from "react-icons/pi";
import {
  RiProfileFill,
  RiShieldCrossFill,
  RiShieldUserFill,
} from "react-icons/ri";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-start justify-between gap-6">
        <div className="flex items-center gap-3">
          <Image src={"/favicon.ico"} width={44} height={44} alt="360" />
          <div>
            <div className="text-lg font-bold">360 Group</div>
            <div className="text-sm text-muted">Pass provider & event partners since 2022</div>
          </div>
        </div>

        <div className="text-sm text-muted">
          <div>We have sold <span className="font-semibold text-primary">5L+</span> passes</div>
          <div className="mt-2">Contact: +91 96387 70089</div>
        </div>

        <div className="text-sm text-muted">
          <div>Follow us</div>
          <div className="mt-2">Events • Partners • Support</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
