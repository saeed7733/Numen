"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { MoreHorizontal, Download } from "lucide-react"

export default function PastPredictionsPage() {
  const [activeTab, setActiveTab] = useState("audience")
  const [activeView, setActiveView] = useState("summary")

  return (
    <div className="flex min-h-screen bg-black relative overflow-hidden">
      <div className="fixed right-0 top-0 w-[500px] h-[500px] opacity-30 pointer-events-none z-0">
        <img
          src="/images/screenshot-202025-12-19-20at-2016.png"
          alt="World globe visualization"
          className="w-full h-full object-contain"
          style={{ filter: "brightness(0.6)" }}
        />
      </div>

      {/* Sidebar */}
      <div className="w-[220px] bg-[#2E3134] flex-shrink-0 flex flex-col relative z-10">
        {/* Logo and Brand */}
        <div className="px-5 pt-8 mb-12">
          <div className="flex items-center gap-3">
            <div className="w-[27px] h-[32px] relative flex-shrink-0">
              <Image
                src="/images/lumen-logo.png"
                alt="Lumen Technologies Logo"
                width={27}
                height={32}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-normal text-[18px] leading-6 text-white">Numen</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1">
          {/* Connections */}
          <Link
            href="/connections"
            className="flex items-center gap-3 h-9 px-3 rounded-md hover:bg-[#3A3D40] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M8 2V8M8 8V14H14V2M8 2L3 1H13L14 2"
                stroke="#A9A9A9"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-light text-[14px] leading-[17px] text-[#A9A9A9]">Connections</span>
          </Link>

          {/* New Prediction */}
          <Link
            href="/new-prediction"
            className="flex items-center gap-3 h-9 px-3 rounded-md hover:bg-[#3A3D40] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M2 2H14M2 2V14H14V2M2 2L3 1H13L14 2"
                stroke="#A9A9A9"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-light text-[14px] leading-[17px] text-[#A9A9A9]">New Prediction</span>
          </Link>

          {/* Past Predictions - Active */}
          <div>
            <div className="flex items-center gap-3 h-9 px-3 bg-[#3A3D40] rounded-md">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="3" width="12" height="10" rx="1" stroke="white" strokeWidth="1.5" />
                <path d="M5 3V1M11 3V1M2 6H14" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span className="font-light text-[14px] leading-[17px] text-white">Past Predictions</span>
            </div>

            <div className="mt-3 ml-9 space-y-2.5">
              {Array.from({ length: 13 }).map((_, i) => (
                <div
                  key={i}
                  className="font-light text-[13px] leading-[15px] text-[#787878] hover:text-white transition-colors cursor-pointer"
                >
                  Predicting Costumer Impact
                </div>
              ))}
            </div>
          </div>
        </nav>

        {/* Bottom Navigation */}
        <div className="px-4 pb-8 space-y-4">
          <Link
            href="/settings"
            className="flex items-center gap-3 px-3 h-9 hover:bg-[#3A3D40] rounded-md transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M8 10C9.10457 10 10 9.10457 10 8C10 6.89543 9.10457 6 8 6C6.89543 6 6 6.89543 6 8C6 9.10457 6.89543 10 8 10Z"
                stroke="white"
                strokeWidth="1.5"
              />
              <path
                d="M13 8C13 8 11.5 10.5 8 10.5C4.5 10.5 3 8 3 8C3 8 4.5 5.5 8 5.5C11.5 5.5 13 8 13 8Z"
                stroke="white"
                strokeWidth="1.5"
              />
            </svg>
            <span className="font-light text-[13px] leading-[15px] text-white">Settings</span>
          </Link>

          <Link
            href="/logout"
            className="flex items-center gap-3 px-3 h-9 hover:bg-[#3A3D40] rounded-md transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M6 14H3C2.44772 14 2 13.5523 2 13V3C2 2.44772 2.44772 2 3 2H6M11 11L14 8M14 8L11 5M14 8H6"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-light text-[13px] leading-[15px] text-white">Logout</span>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-h-screen relative z-10">
        <div className="mx-8 mt-6 mb-6">
          <div
            className="rounded-[10px] px-6 py-4 backdrop-blur-[20px]"
            style={{
              background: "rgba(32, 32, 32, 0.8)",
              border: "1px solid rgba(83, 83, 83, 0.3)",
            }}
          >
            <div className="flex items-center justify-between">
              {/* Project Name and Tabs */}
              <div className="flex items-center gap-10">
                <h1 className="font-light text-[18px] leading-6 text-white">Project name</h1>

                <div className="flex items-center gap-8">
                  {/* Audience Insight Tab - Active */}
                  <button onClick={() => setActiveTab("audience")} className="flex items-center gap-2.5">
                    <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M1 14L1 4M1 4L7 1M1 4L7 7M7 1L13 4M7 1V7M13 4V14M13 4L7 7M7 7V14"
                        stroke="white"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="font-light text-[15px] leading-[18px] text-white">Audience Insight</span>
                  </button>

                  {/* Prepare & Train Data Tab - Inactive */}
                  <button onClick={() => setActiveTab("prepare")} className="flex items-center gap-2.5 opacity-50">
                    <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="2" y="2" width="10" height="11" rx="1" stroke="#7A7A7A" strokeWidth="1.2" />
                      <path d="M5 6H9M5 9H9" stroke="#7A7A7A" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                    <span className="font-light text-[15px] leading-[18px] text-[#7A7A7A]">Prepare & Train Data</span>
                  </button>
                </div>
              </div>

              {/* AI Assistant and Export Report */}
              <div className="flex items-center gap-4">
                <button className="h-8 px-4 rounded-md flex items-center gap-2 border border-[#565656] hover:bg-[#2E2E2E] transition-colors">
                  <span className="font-light text-[14px] leading-[17px] text-white">AI Assistant</span>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="7" cy="7" r="5.5" stroke="white" strokeWidth="1" />
                  </svg>
                </button>

                <button className="h-8 px-4 rounded-md flex items-center gap-2 border border-[#565656] hover:bg-[#2E2E2E] transition-colors">
                  <span className="font-light text-[14px] leading-[17px] text-white">Export Report</span>
                  <Download className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-8 mb-6">
          <div className="flex gap-px rounded-[10px] overflow-hidden">
            {/* KPI 1 */}
            <div
              className="flex-1 px-5 py-4"
              style={{
                background: "rgba(32, 32, 32, 0.8)",
                backdropFilter: "blur(20px)",
                borderRight: "1px solid #535353",
              }}
            >
              <div className="font-light text-[14px] leading-[17px] text-white mb-4">KPI 1</div>
              <div className="font-light text-[32px] leading-[38px] text-white mb-2">0000</div>
              <p className="font-light text-[11px] leading-[13px] text-[#787878]">
                The plan is to generate a new predictive audience by identifying all users who match the s
              </p>
            </div>

            {/* KPI 2 */}
            <div
              className="flex-1 px-5 py-4"
              style={{
                background: "rgba(32, 32, 32, 0.8)",
                backdropFilter: "blur(20px)",
                borderRight: "1px solid #535353",
              }}
            >
              <div className="font-light text-[14px] leading-[17px] text-white mb-4">KPI 2</div>
              <div className="font-light text-[32px] leading-[38px] text-white mb-2">0000</div>
              <p className="font-light text-[11px] leading-[13px] text-[#787878]">
                The plan is to generate a new predictive audience by identifying all users who match the s
              </p>
            </div>

            {/* KPI 3 */}
            <div
              className="flex-1 px-5 py-4"
              style={{
                background: "rgba(32, 32, 32, 0.8)",
                backdropFilter: "blur(20px)",
                borderRight: "1px solid #535353",
              }}
            >
              <div className="font-light text-[14px] leading-[17px] text-white mb-4">KPI 3</div>
              <div className="font-light text-[32px] leading-[38px] text-white mb-2">0000</div>
              <p className="font-light text-[11px] leading-[13px] text-[#787878]">
                The plan is to generate a new predictive audience by identifying all users who match the s
              </p>
            </div>

            {/* KPI 4 */}
            <div
              className="flex-1 px-5 py-4"
              style={{
                background: "rgba(32, 32, 32, 0.8)",
                backdropFilter: "blur(20px)",
              }}
            >
              <div className="font-light text-[14px] leading-[17px] text-white mb-4">KPI 4</div>
              <div className="font-light text-[32px] leading-[38px] text-white mb-2">0000</div>
              <p className="font-light text-[11px] leading-[13px] text-[#787878]">
                The plan is to generate a new predictive audience by identifying all users who match the s
              </p>
            </div>
          </div>
        </div>

        <div className="mx-8 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="font-light text-[38px] leading-[45px] text-white">1,590,800</div>
            <div className="font-light text-[16px] leading-[19px] text-[#BBBBBB]">Members</div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView("summary")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition-colors ${
                activeView === "summary" ? "bg-[#2E2E2E]" : ""
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="7" cy="7" r="6" stroke="white" strokeWidth="1" />
                <circle cx="7" cy="7" r="2" fill="white" />
              </svg>
              <span className="font-light text-[13px] leading-[16px] text-white">Summary</span>
            </button>

            <button
              onClick={() => setActiveView("table")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition-colors ${
                activeView === "table" ? "bg-[#2E2E2E]" : ""
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="4" height="4" stroke="white" strokeWidth="1" />
                <rect x="6" y="1" width="7" height="4" stroke="white" strokeWidth="1" />
                <rect x="1" y="6" width="4" height="7" stroke="white" strokeWidth="1" />
                <rect x="6" y="6" width="7" height="7" stroke="white" strokeWidth="1" />
              </svg>
              <span className="font-light text-[13px] leading-[16px] text-white">Table</span>
            </button>
          </div>
        </div>

        <div className="mx-8 mb-8 grid grid-cols-2 gap-6">
          {/* Chart 1 */}
          <div
            className="rounded-[10px] p-5"
            style={{
              background: "rgba(32, 32, 32, 0.8)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(83, 83, 83, 0.3)",
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-light text-[16px] leading-[19px] text-white mb-3">Chart 1</h3>
                <p className="font-light text-[12px] leading-[14px] text-[#B5B5B5] pr-4">
                  The plan is to generate a new predictive audience by identifying all users who match the selected
                  behavioural and demographic signals, then cross-referencing them with the attributes stored in our
                  dataset.
                </p>
              </div>
              <button className="w-6 h-6 rounded-md bg-[#2E2E2E] flex items-center justify-center flex-shrink-0 hover:bg-[#3E3E3E] transition-colors ml-2">
                <MoreHorizontal className="w-4 h-4 text-white rotate-90" />
              </button>
            </div>

            {/* Chart Placeholder */}
            <div className="rounded-[8px] h-[320px] bg-black flex items-center justify-center">
              <button className="w-10 h-10 rounded-full bg-[#2E2E2E] flex items-center justify-center hover:bg-[#3E3E3E] transition-colors">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="8" cy="8" r="6" stroke="white" strokeWidth="1" />
                </svg>
              </button>
            </div>
          </div>

          {/* Chart 2 */}
          <div
            className="rounded-[10px] p-5"
            style={{
              background: "rgba(32, 32, 32, 0.8)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(83, 83, 83, 0.3)",
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-light text-[16px] leading-[19px] text-white mb-3">Chart 2</h3>
                <p className="font-light text-[12px] leading-[14px] text-[#B5B5B5] pr-4">
                  The plan is to generate a new predictive audience by identifying all users who match the selected
                  behavioural and demographic signals, then cross-referencing them with the attributes stored in our
                  dataset.
                </p>
              </div>
              <button className="w-6 h-6 rounded-md bg-[#2E2E2E] flex items-center justify-center flex-shrink-0 hover:bg-[#3E3E3E] transition-colors ml-2">
                <MoreHorizontal className="w-4 h-4 text-white rotate-90" />
              </button>
            </div>

            {/* Chart Placeholder */}
            <div className="rounded-[8px] h-[320px] bg-black flex items-center justify-center">
              <button className="w-10 h-10 rounded-full bg-[#2E2E2E] flex items-center justify-center hover:bg-[#3E3E3E] transition-colors">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="8" cy="8" r="6" stroke="white" strokeWidth="1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
