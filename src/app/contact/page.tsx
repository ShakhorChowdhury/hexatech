import React from "react";
import Image from "next/image";

const Contact = () => {
  return (
    <div className="min-h-[90vh]">
      <div className="container mx-auto">
        <h1 className="text-center text-4xl font-manrope font-semibold pt-12 mb-4">
          Contact Us!
        </h1>
        <p className="font-manrope text-center text-base text-slate-700">Have a question? We'd love to hear from you!</p>
        <div className="shadow-xs flex gap-4 shadow-black/40 rounded-4xl p-4 my-12">
          {/* Left */}
          <div className="min-h-[100%] relative flex flex-col rounded-2xl p-12 w-[40%] bg-linear-to-b from-purple-950 via-purple-900 to-purple-800">
            <h1 className="text-white text-3xl mb-4">Contact Information</h1>
            <h2 className="text-white text-lg">
              Fill up the Form and we will get back to you in 24 hours!
            </h2>

            <div className="flex flex-col gap-8 text-white mt-12">
              <div className="flex items-center gap-2">
                <Image
                  src="/icons/phone.png"
                  alt="phone"
                  width={512}
                  height={512}
                  className="w-6 h-6"
                />{" "}
                {/* Your Icon */}
                <span className="text-xl">+123-456789</span>
              </div>
              <div className="flex items-center gap-2">
                <Image
                  src="/icons/email.png"
                  alt="phone"
                  width={512}
                  height={512}
                  className="w-6 h-6"
                />
                <span className="text-xl"> hexatech@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Image
                  src="/icons/pin.png"
                  alt="phone"
                  width={512}
                  height={512}
                  className="w-6 h-6"
                />
                <span className="text-xl">123 Mymensingh</span>
              </div>
            </div>

            <div className="flex flex-row gap-8 mt-auto font-manrope">
              <Image
                src="/icons/facebook.png"
                alt="Image 1"
                width={50}
                height={50}
                className="h-12 w-12"
              />
              <Image
                src="/icons/instagram.png"
                alt="Image 2"
                width={50}
                height={50}
                className="h-12 w-12"
              />
              <Image
                src="/icons/whatsapp.png"
                alt="Image 3"
                width={50}
                height={50}
                className="h-12 w-12"
              />
              <Image
                src="/icons/linkedin.png"
                alt="Image 3"
                width={50}
                height={50}
                className="h-12 w-12"
              />
              <div className="absolute right-0 bottom-0"></div>
            </div>
          </div>
          {/* Right */}
          <div className="w-[60%]">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <input
                type="text"
                placeholder="Name"
                className="border p-4 rounded-xl w-full"
              />

              {/* Email */}
              <input
                type="email"
                placeholder="Email"
                className="border p-4 rounded-xl w-full "
              />

              {/* Phone */}
              <input
                type="tel"
                placeholder="Phone Number"
                className="border border-black/50 p-4 rounded-xl w-full"
              />

              {/* Website */}
              <input
                type="url"
                name="website"
                placeholder="Website Link"
                className="border border-black/50 p-4 rounded-xl w-full"
              />

              {/* Service Dropdown */}
              <select name="service" className="border border-black/50 p-4 rounded-xl w-full">
                <option value="">Select Service</option>
                <option value="design">Design</option>
                <option value="development">Development</option>
                <option value="other">Other</option>
              </select>

              {/* Timeline Dropdown */}
              <select name="timeline" className="border border-black/50 p-4 rounded-xl w-full">
                <option value="">Select Timeline</option>
                <option value="asap">ASAP</option>
                <option value="1-month">Within 1 Month</option>
                <option value="3-months">Within 3 Months</option>
                <option value="flexible">Flexible</option>
              </select>

              {/* Budget Dropdown */}
              <select name="budget" className="border border-black/50 p-4 rounded-xl w-full">
                <option value="">Select Budget</option>
                <option value="under-1k">Under $1,000</option>
                <option value="1k-5k">$1,000 - $5,000</option>
                <option value="5k-10k">$5,000 - $10,000</option>
                <option value="10k-plus">$10,000+</option>
              </select>

              {/* Project Goal Dropdown */}
              <select
                name="projectGoal"
                className="border border-black/50 p-4 rounded-xl w-full"
              >
                <option value="">What is the goal of this project?</option>
                <option value="launch-new-website">Launch a new website</option>
                <option value="redesign-existing-website">
                  Redesign an existing website
                </option>
                <option value="increase-conversions-sales">
                  Increase conversions / sales
                </option>
                <option value="improve-ux">Improve UX</option>
                <option value="build-web-app">Build a web app</option>
                <option value="other">Other</option>
              </select>

              {/* File Upload */}
              <input
                type="file"
                name="attachment"
                className="border border-black/50 p-4 rounded-xl md:col-span-2 w-full"
              />

              {/* Message */}
              <textarea
                placeholder="Message"
                rows={4}
                className="border border-black/70 p-4 rounded-xl md:col-span-2 w-full"
              />

              {/* Submit */}
              <button
                type="submit"
                className="w-[40%] ml-auto bg-[#5B21B6] text-lg text-white p-6 rounded-xl md:col-span-2 hover:bg-[#3c157c]"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
