import Link from "next/link"
import Image from "next/image"

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-8">
      <div className="w-full max-w-[1400px] flex items-center justify-center gap-8 lg:gap-16">
        {/* Left Card */}
        <div className="w-full max-w-[600px] aspect-[792/936] bg-[#1F2224] rounded-[32px] flex-shrink-0 relative">
          {/* Logo */}
          <div className="absolute left-[30px] top-[34px] w-[66px] h-[64px]">
            <Image
              src="/images/lumen-logo.png"
              alt="Lumen Technologies Logo"
              width={66}
              height={64}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Get Started Text */}
          <div className="absolute left-[46px] top-[48%] w-[418px] -translate-y-1/2">
            <h2 className="font-light text-[48px] leading-[58px] text-[#9D9D9D]">
              Get Started
              <br />
              with us
            </h2>
          </div>

          {/* Three placeholder boxes */}
          <div className="absolute bottom-[35px] left-[35px] right-[35px] flex gap-[33px]">
            <div className="flex-1 aspect-square bg-[#2E2E2E] rounded-[28px]" />
            <div className="flex-1 aspect-square bg-[#2E2E2E] rounded-[28px]" />
            <div className="flex-1 aspect-square bg-[#2E2E2E] rounded-[28px]" />
          </div>
        </div>

        {/* Right Form Section */}
        <div className="w-full max-w-[500px] flex-shrink-0">
          {/* Title */}
          <h1 className="font-light text-[40px] lg:text-[48px] leading-tight text-white mb-6">Sign Up Account</h1>

          {/* Subtitle */}
          <p className="font-light text-[20px] lg:text-[24px] leading-relaxed text-[#787878] mb-12">
            Enter your personal data to create your account
          </p>

          {/* Form */}
          <form className="space-y-10">
            {/* First Name and Last Name Row */}
            <div className="flex gap-6">
              <div className="flex-1">
                <label className="block font-light text-[18px] lg:text-[20px] leading-6 text-white mb-3">
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full h-[57px] bg-[#2E2E2E] rounded-[7px] px-5 font-light text-[18px] leading-[22px] text-[#787878] placeholder:text-[#787878] border-none outline-none focus:ring-0"
                />
              </div>
              <div className="flex-1">
                <label className="block font-light text-[18px] lg:text-[20px] leading-6 text-white mb-3">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Surname"
                  className="w-full h-[57px] bg-[#2E2E2E] rounded-[7px] px-5 font-light text-[18px] leading-[22px] text-[#787878] placeholder:text-[#787878] border-none outline-none focus:ring-0"
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="block font-light text-[18px] lg:text-[20px] leading-6 text-white mb-3">Email</label>
              <input
                type="email"
                placeholder="Name.surname@gmail.com"
                className="w-full h-[57px] bg-[#2E2E2E] rounded-[7px] px-5 font-light text-[18px] leading-[22px] text-[#787878] placeholder:text-[#787878] placeholder:underline border-none outline-none focus:ring-0"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block font-light text-[18px] lg:text-[20px] leading-6 text-white mb-3">Password</label>
              <input
                type="password"
                placeholder="Enter your Password"
                className="w-full h-[57px] bg-[#2E2E2E] rounded-[7px] px-5 font-light text-[18px] leading-[22px] text-[#787878] placeholder:text-[#787878] border-none outline-none focus:ring-0"
              />
            </div>

            {/* Sign Up Button */}
            <div className="flex justify-center pt-8">
              <button
                type="submit"
                className="w-full max-w-[356px] h-[52.69px] rounded-[10px] font-light text-[18px] leading-[22px] text-white text-center backdrop-blur-[40px]"
                style={{
                  background:
                    "radial-gradient(90.16% 143.01% at 15.32% 21.04%, rgba(204, 204, 204, 0.2) 0%, rgba(204, 204, 204, 0.0447917) 77.08%, rgba(217, 217, 217, 0) 100%)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                Sign Up
              </button>
            </div>

            {/* Already have account text */}
            <div className="flex justify-center pt-6">
              <p className="font-light text-[18px] leading-[22px] text-[#787878]">
                Already have an account ?{" "}
                <Link href="/login" className="text-white hover:underline">
                  Log in
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
