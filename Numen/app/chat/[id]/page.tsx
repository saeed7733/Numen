"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"

export default function ChatPage() {
  const [inputValue, setInputValue] = useState("")

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#000000",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Sidebar - Collapsed */}
      <div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: "67px",
          height: "100vh",
          background: "#1F2224",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: "44px",
          gap: "30px",
          zIndex: 20,
        }}
      >
        <div style={{ width: "27px", height: "32px", position: "relative", marginBottom: "90px" }}>
          <Image
            src="/images/lumen-logo.png"
            alt="Lumen Technologies Logo"
            width={27}
            height={32}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Navigation Icons */}
        <nav className="flex-1 flex flex-col items-center gap-[30px]">
          <Link href="/connections" className="w-[17px] h-[17px] opacity-60">
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="13" height="13" rx="1.5" stroke="#7A7A7A" strokeWidth="1" />
            </svg>
          </Link>

          <Link href="/new-prediction" className="w-[17px] h-[17px] opacity-60">
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 2H15L15 15L2 15L2 2Z" stroke="#7A7A7A" strokeWidth="1" />
            </svg>
          </Link>

          <Link href="/past-predictions" className="w-[17px] h-[17px] opacity-60">
            <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1H11V9H1V1Z" stroke="#7A7A7A" strokeWidth="1" />
            </svg>
          </Link>
        </nav>

        {/* Bottom Icons */}
        <div className="mb-[60px] flex flex-col items-center gap-[30px]">
          <Link href="/settings" className="w-[17px] h-[17px]">
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="13" height="13" rx="1.5" stroke="white" strokeWidth="1.5" />
            </svg>
          </Link>

          <Link href="/logout" className="w-[17px] h-[17px]">
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M6 15H3C2.44772 15 2 14.5523 2 14V3C2 2.44772 2.44772 2 3 2H6M11 12L15 8.5M15 8.5L11 5M15 8.5H6"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </Link>
        </div>

        {/* Bottom Indicator Lines */}
        <div className="absolute bottom-[115px] left-[12px] space-y-[3px]">
          <div className="w-[8px] h-[1px] bg-white" />
          <div className="w-[8px] h-[1px] bg-white" />
        </div>

        {/* Slider Icon */}
        <div className="absolute bottom-[50px] left-[24px]">
          <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="13" height="13" stroke="white" strokeWidth="1" />
          </svg>
        </div>
      </div>

      <div
        className="fixed left-[92px] top-[22px] w-[692px] h-[937px] rounded-[10px]"
        style={{
          background: "#202020",
          backdropFilter: "blur(40px)",
          opacity: 0.95,
        }}
      >
        {/* Header Section */}
        <div className="relative px-[21px] pt-[27px]">
          <h2 className="text-[20px] leading-[24px] text-white mb-[16px]" style={{ fontWeight: 300 }}>
            Project name
          </h2>

          {/* Tab Navigation */}
          <div className="flex items-center gap-[24px] mb-[8px]">
            <button className="flex items-center gap-[8px]">
              <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 2H15V15H2V2Z" stroke="white" strokeWidth="1" />
              </svg>
              <span className="text-[15px] leading-[18px] text-white" style={{ fontWeight: 300 }}>
                Audience Insight
              </span>
            </button>

            <button className="flex items-center gap-[8px]">
              <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 2H16V17H2V2Z" stroke="#7A7A7A" strokeWidth="1" />
              </svg>
              <span className="text-[15px] leading-[18px] text-[#7A7A7A]" style={{ fontWeight: 300 }}>
                Prepare & Train Data
              </span>
            </button>
          </div>

          {/* Active Tab Indicator */}
          <div className="w-[145px] h-[2px] bg-white mb-[16px]" />

          {/* AI Assistant Button */}
          <button
            className="absolute top-[44px] right-[27px] h-[32px] px-[12px] flex items-center gap-[8px] rounded-[6px]"
            style={{
              background: "#2E2E2E",
              border: "1px solid #565656",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="8" cy="8" r="6" stroke="white" strokeWidth="1" />
            </svg>
            <span className="text-[15px] leading-[18px] text-white" style={{ fontWeight: 300 }}>
              AI Assistant
            </span>
          </button>
        </div>

        {/* Divider Line */}
        <div className="w-[692px] h-[1px] bg-[#535353] mb-[9px]" />

        <div className="px-[21px] overflow-y-auto" style={{ height: "calc(937px - 200px)" }}>
          {/* AI Question */}
          <p className="text-[14px] leading-[20px] text-white mb-[15px] max-w-[543px]" style={{ fontWeight: 300 }}>
            Does this approach align with your goals? Would you like me to proceed with creating this predicted
            audience?
          </p>

          {/* Strategy Approach Card */}
          <div className="w-[645px] h-[53px] bg-[#2E2E2E] rounded-[10px] px-[14px] flex items-center justify-between mb-[20px]">
            <h3 className="text-[15px] leading-[20px] text-white" style={{ fontWeight: 600 }}>
              Strategy Approach
            </h3>
            <button
              className="h-[32px] px-[14px] flex items-center gap-[8px] rounded-[6px]"
              style={{
                background: "#2E2E2E",
                border: "1px solid #565656",
              }}
            >
              <span className="text-[14px] leading-[20px] text-white" style={{ fontWeight: 600 }}>
                Confirmed
              </span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 8L7 12L13 4" stroke="white" strokeWidth="1" />
              </svg>
            </button>
          </div>

          {/* Strategy Description */}
          <p className="text-[14px] leading-[20px] text-white mb-[20px] max-w-[570px]" style={{ fontWeight: 300 }}>
            The plan is to generate a new predictive audience by identifying all users who match the selected
            behavioural and demographic signals, then cross-referencing them with the attributes stored in our dataset.
          </p>

          {/* High-Probability Return Purchasers Card */}
          <div className="w-[645px] h-[53px] bg-[#2E2E2E] rounded-[10px] px-[14px] flex items-center justify-between mb-[18px]">
            <h3 className="text-[15px] leading-[20px] text-white" style={{ fontWeight: 600 }}>
              High-Probability Return Purchasers
            </h3>
            <button
              className="h-[32px] px-[14px] flex items-center gap-[8px] rounded-[6px]"
              style={{
                background: "#2E2E2E",
                border: "1px solid #565656",
              }}
            >
              <span className="text-[14px] leading-[20px] text-white" style={{ fontWeight: 600 }}>
                Confirmed
              </span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 8L7 12L13 4" stroke="white" strokeWidth="1" />
              </svg>
            </button>
          </div>

          {/* Audience Summary Section */}
          <h3 className="text-[15px] leading-[20px] text-white mb-[12px]" style={{ fontWeight: 600 }}>
            Audience Summary - High Probability Return Purchases
          </h3>

          <p className="text-[14px] leading-[20px] text-white mb-[12px] max-w-[601px]" style={{ fontWeight: 300 }}>
            The prediction run assessed 1,590,800 customers, identifying a focused audience with a high likelihood of
            making a repeat purchase in the next cycle. This group is defined by strong behavioral consistency, stable
            feature patterns, and elevated model confidence.
          </p>

          <p className="text-[14px] leading-[20px] text-white mb-[8px]" style={{ fontWeight: 300 }}>
            Key KPIs generated:
          </p>

          {/* Checkmark List */}
          <div className="space-y-[4px] mb-[12px]">
            <div className="flex items-start gap-[8px]">
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mt-[2px] flex-shrink-0"
              >
                <path d="M2 7.5L6 11.5L13 3" stroke="white" strokeWidth="1" />
              </svg>
              <span className="text-[14px] leading-[20px] text-white" style={{ fontWeight: 300 }}>
                Prediction Confidence – overall certainty of the model
              </span>
            </div>
            <div className="flex items-start gap-[8px]">
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mt-[2px] flex-shrink-0"
              >
                <path d="M2 7.5L6 11.5L13 3" stroke="white" strokeWidth="1" />
              </svg>
              <span className="text-[14px] leading-[20px] text-white" style={{ fontWeight: 300 }}>
                Coverage Rate – percentage of customers successfully scored
              </span>
            </div>
            <div className="flex items-start gap-[8px]">
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mt-[2px] flex-shrink-0"
              >
                <path d="M2 7.5L6 11.5L13 3" stroke="white" strokeWidth="1" />
              </svg>
              <span className="text-[14px] leading-[20px] text-white" style={{ fontWeight: 300 }}>
                Stability Index – alignment with training data distributions
              </span>
            </div>
            <div className="flex items-start gap-[8px]">
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mt-[2px] flex-shrink-0"
              >
                <path d="M2 7.5L6 11.5L13 3" stroke="white" strokeWidth="1" />
              </svg>
              <span className="text-[14px] leading-[20px] text-white" style={{ fontWeight: 300 }}>
                Conversion Likelihood Density – concentration of high-probability users
              </span>
            </div>
          </div>

          <p className="text-[14px] leading-[20px] text-white mb-[8px]" style={{ fontWeight: 300 }}>
            Supporting charts included:
          </p>

          {/* Bullet List */}
          <ul className="space-y-[4px] mb-[12px] pl-[20px]">
            <li className="text-[14px] leading-[20px] text-white list-disc" style={{ fontWeight: 300 }}>
              Confidence distribution curve
            </li>
            <li className="text-[14px] leading-[20px] text-white list-disc" style={{ fontWeight: 300 }}>
              Purchase-history correlation plot
            </li>
            <li className="text-[14px] leading-[20px] text-white list-disc" style={{ fontWeight: 300 }}>
              Demographic breakdown by age and region
            </li>
            <li className="text-[14px] leading-[20px] text-white list-disc" style={{ fontWeight: 300 }}>
              Probability ranking histogram
            </li>
          </ul>

          <p className="text-[14px] leading-[20px] text-white max-w-[601px]" style={{ fontWeight: 300 }}>
            This audience represents a strategic segment with strong return potential and actionable behavioral signals.
          </p>
        </div>

        <div className="absolute bottom-[35px] left-[27px]">
          <div
            className="w-[645px] h-[52.69px] rounded-[45px] px-[20px] flex items-center"
            style={{
              background:
                "radial-gradient(90.16% 143.01% at 15.32% 21.04%, rgba(204, 204, 204, 0.2) 0%, rgba(204, 204, 204, 0.0447917) 77.08%, rgba(217, 217, 217, 0) 100%)",
              backdropFilter: "blur(40px)",
            }}
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Describe your audience ...."
              className="flex-1 bg-transparent border-none outline-none text-[14px] leading-[17px] text-white placeholder:text-white"
              style={{ fontWeight: 300 }}
            />
            <button className="ml-[10px]">
              <svg width="17" height="14" viewBox="0 0 17 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 7H16M16 7L10 1M16 7L10 13" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="fixed left-[811px] top-0 right-0 h-screen">
        {/* Globe Background - Using div with gradient instead of image */}
        <div
          className="absolute left-0 top-[22px] w-[645px] h-[397px] rounded-[21px] opacity-40"
          style={{
            background: "radial-gradient(circle at 50% 50%, #3a3a3a 0%, #1a1a1a 50%, transparent 70%)",
          }}
        />

        {/* Review Report Button */}
        <button
          className="absolute top-[44px] right-[36px] h-[32px] px-[12px] flex items-center gap-[8px] rounded-[6px] z-10"
          style={{
            background: "#2E2E2E",
            border: "1px solid #565656",
          }}
        >
          <span className="text-[15px] leading-[18px] text-white" style={{ fontWeight: 300 }}>
            Review Report
          </span>
          <svg width="17" height="14" viewBox="0 0 17 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 7H16M16 7L10 1M16 7L10 13" stroke="white" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        {/* Member Count Section */}
        <div className="absolute top-[402px] left-[5px]">
          <div className="flex items-baseline gap-[12px] mb-[9px]">
            <span className="text-[32px] leading-[38px] text-white" style={{ fontWeight: 300 }}>
              1,590,800
            </span>
            <span className="text-[15px] leading-[18px] text-[#BBBBBB]" style={{ fontWeight: 300 }}>
              Members
            </span>
          </div>

          {/* Summary / Table Toggle */}
          <div className="flex items-center gap-[16px] absolute top-[19px] right-[-628px]">
            <button className="flex items-center gap-[6px]">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="8" stroke="white" strokeWidth="1" />
              </svg>
              <span className="text-[14px] leading-[17px] text-white" style={{ fontWeight: 300 }}>
                Summary
              </span>
            </button>

            <button className="flex items-center gap-[6px]">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="16" height="16" stroke="#7A7A7A" strokeWidth="1" />
              </svg>
              <span className="text-[14px] leading-[17px] text-[#7A7A7A]" style={{ fontWeight: 300 }}>
                Table
              </span>
            </button>
          </div>
        </div>

        {/* Divider Line */}
        <div className="absolute top-[447px] left-[5px] w-[668px] h-[1px] bg-[#535353]" />

        {/* Description Text */}
        <p
          className="absolute top-[462px] left-[5px] w-[617px] text-[14px] leading-[20px] text-[#B5B5B5]"
          style={{ fontWeight: 300 }}
        >
          The plan is to generate a new predictive audience by identifying all users who match the selected behavioural
          and demographic signals, then cross-referencing them with the attributes stored in our dataset.
        </p>

        <div
          className="absolute top-[535px] left-[-10px] w-[687px] h-[188px] rounded-[10px]"
          style={{
            background: "linear-gradient(180deg, #202020 26.44%, rgba(30, 30, 30, 0) 68.75%)",
            backdropFilter: "blur(40px)",
            opacity: 0.95,
          }}
        >
          <div className="grid grid-cols-4 h-full divide-x divide-[#535353]">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="px-[16px] pt-[15px]">
                <h4 className="text-[15px] leading-[18px] text-white mb-[24px]" style={{ fontWeight: 300 }}>
                  KPI {i}
                </h4>
                <div className="text-[25px] leading-[30px] text-white mb-[18px]" style={{ fontWeight: 300 }}>
                  0000
                </div>
                <p className="text-[12px] leading-[17px] text-[#787878]" style={{ fontWeight: 300 }}>
                  The plan is to generate a new predictive audience by identifying all users who match the s
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 1 */}
        <div
          className="absolute top-[715px] left-[-10px] w-[687px] h-[267px] rounded-[10px]"
          style={{
            background: "linear-gradient(180deg, #202020 0%, rgba(30, 30, 30, 0) 100%)",
            backdropFilter: "blur(40px)",
            opacity: 0.95,
          }}
        >
          <h4 className="text-[15px] leading-[18px] text-white pt-[26px] pl-[20px]" style={{ fontWeight: 300 }}>
            Chart 1
          </h4>
        </div>

        {/* Chart 2 */}
        <div
          className="absolute top-[772px] left-[-10px] w-[687px] h-[202px] rounded-[10px]"
          style={{
            background: "linear-gradient(180deg, #202020 0%, rgba(30, 30, 30, 0) 100%)",
            backdropFilter: "blur(40px)",
            opacity: 0.95,
          }}
        >
          <h4 className="text-[15px] leading-[18px] text-white pt-[26px] pl-[20px]" style={{ fontWeight: 300 }}>
            Chart 2
          </h4>
        </div>

        {/* Chart 3 */}
        <div
          className="absolute top-[832px] left-[-10px] w-[687px] h-[150px] rounded-[10px]"
          style={{
            background: "linear-gradient(180deg, #202020 0%, rgba(30, 30, 30, 0) 100%)",
            backdropFilter: "blur(40px)",
            opacity: 0.95,
          }}
        >
          <h4 className="text-[15px] leading-[18px] text-white pt-[26px] pl-[20px]" style={{ fontWeight: 300 }}>
            Chart 3
          </h4>
        </div>

        {/* Chart 4 */}
        <div
          className="absolute top-[887px] left-[-10px] w-[687px] h-[95px] rounded-[10px]"
          style={{
            background: "linear-gradient(180deg, #202020 0%, rgba(30, 30, 30, 0) 100%)",
            backdropFilter: "blur(40px)",
            opacity: 0.95,
          }}
        >
          <h4 className="text-[15px] leading-[18px] text-white pt-[26px] pl-[20px]" style={{ fontWeight: 300 }}>
            Chart 4
          </h4>
        </div>
      </div>
    </div>
  )
}
