function Footer() {
  return (
    <footer className="w-full min-h-[600px] bg-gradient-to-b from-red-500 to-red-700 text-white">

     <div className="w-full px-12 md:px-24 lg:px-32 py-24">

        <div className="grid md:grid-cols-3 gap-20">

          {/* Left */}
          <div className="space-y-8">
            <h2 className="text-4xl font-bold leading-tight">
              Become our <br />
              franchise partner
            </h2>

            <h1 className="text-6xl font-extrabold">
              Fiery Pot Foods
            </h1>

            <p className="text-xl text-white/90">
              India's fastest growing food franchise brand.
            </p>
          </div>

          {/* Middle */}
          <div className="space-y-8">

            <h2 className="text-4xl font-bold">
              Contact Us
            </h2>

            <div className="space-y-5 text-xl">
              <p>📞 +91-9220922048</p>
              <p>✉️ info@fierypotfoods.com</p>
            </div>

            <div className="pt-6">
              <h3 className="text-3xl font-bold">
                Order Now
              </h3>

              <p className="mt-3 text-lg">
                Available on all major food delivery platforms
              </p>
            </div>

          </div>

          {/* Right */}
          <div className="space-y-8">

            <h2 className="text-4xl font-bold">
              Our Policies
            </h2>

            <div className="space-y-5 text-xl">

              <p className="cursor-pointer hover:translate-x-2 transition">
                Privacy Policy
              </p>

              <p className="cursor-pointer hover:translate-x-2 transition">
                Refund Policy
              </p>

              <p className="cursor-pointer hover:translate-x-2 transition">
                Terms & Condition
              </p>

              <button className="font-bold text-2xl hover:underline pt-4">
                Download Brand PDF
              </button>

            </div>

          </div>

        </div>

        {/* Bottom line */}
        <div className="border-t border-white/30 mt-20 pt-8">

          <p className="text-center text-lg">
            © 2024 All Rights Reserved
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;