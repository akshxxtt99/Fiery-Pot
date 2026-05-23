import founder from "../assets/founder.png"; 
import { Phone, Mail } from "lucide-react";

function ContactSection() {
  return (
    <section id="contact" className="relative bg-[#E4E5E5] min-h-screen overflow-hidden">

      {/* Bottom red strip */}
      {/* <div className="absolute bottom-0 w-full h-2 bg-red-600"></div> */}

      <div
    className="
    max-w-7xl
    mx-auto
    px-4
    sm:px-8
    md:px-16
    py-20
    grid
    grid-cols-1
    md:grid-cols-2
    items-center
    gap-10
    "
    >

        {/* Left side */}
        <div className="relative flex justify-center">

          {/* Red circle */}
          <div
            className="
            absolute
            bottom-5
            w-[220px]
            h-[220px]
            md:w-[380px]
            md:h-[380px]
            bg-red-600
            rounded-full
            "
            ></div>

          <img
            src={founder}
            alt=""
            className="
            relative
            z-10
            w-full
            max-w-[300px]
            md:max-w-[500px]
            h-auto
            object-contain
            "
          />

        

        </div>

        {/* Right side */}
        <div className="pl-24">

          <h1 className="text-6xl font-extrabold text-black leading-tight">
            GET IN <br />
            TOUCH!
          </h1>

          <div className="mt-14 space-y-10">

            <div className="flex items-center gap-5">
              <div className="bg-red-500 p-4 rounded-full">
                <Phone className="text-white" size={20}/>
              </div>

              <div>
                <p className="text-red-500 text-sm">
                  Call Us at
                </p>

                <h3 className="font-bold text-black">
                  +91-9220922048
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="bg-red-500 p-4 rounded-full">
                <Mail className="text-white" size={20}/>
              </div>

              <div>
                <p className="text-red-500 text-sm">
                  Drop us an Email
                </p>

                <h3 className="font-bold text-black">
                  info@fierypotfoods.com
                </h3>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default ContactSection;