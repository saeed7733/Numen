"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ChevronDown } from "lucide-react"

export default function NewPredictionPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState("all")

  const simulations = Array.from({ length: 9 }, (_, i) => ({
    id: "123",
    name: "Chat Name",
    date: "24/08/2025",
    coverage: "96.7 %",
    error: "2.3 %",
    tag: "Momentum",
  }))

  return (
    <div className="flex min-h-screen bg-black">
      {/* Sidebar */}
      <div className="w-[244px] bg-[#1F2224] flex-shrink-0 flex flex-col relative">
        {/* Logo and Brand */}
        <div className="px-[21px] pt-11 mb-16">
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
            <span className="font-semibold text-[20px] leading-6 text-white">Numen</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-[19px] space-y-2">
          {/* Connections */}
          <Link
            href="/connections"
            className="flex items-center gap-3 h-[28px] px-[11px] rounded-md hover:bg-[#2E2E2E]"
          >
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.5 1.5L8.5 8.5M8.5 8.5L8.5 15.5M8.5 8.5H15.5M8.5 8.5H1.5" stroke="#A9A9A9" strokeWidth="1.5" />
            </svg>
            <span className="font-light text-[14px] leading-[17px] text-[#A9A9A9]">Connections</span>
          </Link>

          {/* New Prediction - Active */}
          <div className="flex items-center gap-3 h-[28px] px-[11px] bg-[#2E2E2E] rounded-md">
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M2 2H15M2 2V15H15V2M2 2L3 1H14L15 2"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-light text-[14px] leading-[17px] text-white">New Prediction</span>
          </div>

          {/* Past Predictions */}
          <div>
            <Link
              href="/past-predictions"
              className="flex items-center gap-3 h-[28px] px-[11px] rounded-md hover:bg-[#2E2E2E]"
            >
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M1 1H11M1 1V9H11V1M1 1L2 0H10L11 1"
                  stroke="#A9A9A9"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-light text-[14px] leading-[17px] text-[#A9A9A9]">Past Predictions</span>
            </Link>

            {/* Past Predictions List */}
            <div className="mt-2 ml-[35px] space-y-2.5">
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={i}
                  className={`font-light text-[12px] leading-[14px] ${i === 3 ? "text-white" : "text-[#787878]"}`}
                >
                  Predicting Costumer Impact
                </div>
              ))}
            </div>
          </div>
        </nav>

        {/* Bottom Navigation */}
        <div className="px-[19px] pb-8 space-y-6">
          <Link href="/settings" className="flex items-center gap-3 px-[11px]">
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="13" height="13" rx="1.5" stroke="white" strokeWidth="1.5" />
              <rect x="5.5" y="5.5" width="6" height="6" rx="0.5" stroke="white" strokeWidth="1" />
            </svg>
            <span className="font-light text-[12px] leading-[14px] text-white">Settings</span>
          </Link>

          <Link href="/logout" className="flex items-center gap-3 px-[11px]">
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M6 15H3C2.44772 15 2 14.5523 2 14V3C2 2.44772 2.44772 2 3 2H6M11 12L15 8.5M15 8.5L11 5M15 8.5H6"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-light text-[12px] leading-[14px] text-white">Logout</span>
          </Link>
        </div>

        {/* Gradient Overlay at bottom */}
        <div
          className="absolute bottom-[100px] left-[3px] w-[228px] h-[135px] pointer-events-none"
          style={{
            background: "linear-gradient(180deg, #1F2224 0%, rgba(31, 34, 36, 0) 100%)",
            borderRadius: "10px",
            transform: "matrix(1, 0, 0, -1, 0, 0)",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 min-h-screen">
        {/* Stats Bar */}
        <div className="mx-6 mt-8 mb-12">
          <div
            className="rounded-[10px] px-8 py-4 backdrop-blur-[40px]"
            style={{
              background:
                "radial-gradient(90.16% 143.01% at 15.32% 21.04%, rgba(204, 204, 204, 0.2) 0%, rgba(204, 204, 204, 0.0447917) 77.08%, rgba(217, 217, 217, 0) 100%)",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="text-center">
                <div className="font-light text-[11px] leading-[13px] text-[#A9A9A9] mb-1">Population Coverage</div>
                <div className="font-light text-[20px] leading-6 text-white">10,000,000</div>
              </div>
              <div className="text-center">
                <div className="font-light text-[11px] leading-[13px] text-[#A9A9A9] mb-1">Predictions Run</div>
                <div className="font-light text-[20px] leading-6 text-white">120</div>
              </div>
              <div className="text-center">
                <div className="font-light text-[11px] leading-[13px] text-[#A9A9A9] mb-1">Audiences Built</div>
                <div className="font-light text-[20px] leading-6 text-white">16</div>
              </div>
              <div className="text-center">
                <div className="font-light text-[11px] leading-[13px] text-[#A9A9A9] mb-1">Reports Generated</div>
                <div className="font-light text-[20px] leading-6 text-white">14</div>
              </div>
              <div className="text-center">
                <div className="font-light text-[11px] leading-[13px] text-[#A9A9A9] mb-1">Data Sources Connected</div>
                <div className="font-light text-[20px] leading-6 text-white">10</div>
              </div>
              <div className="text-center">
                <div className="font-light text-[11px] leading-[13px] text-[#A9A9A9] mb-1">Models Trained</div>
                <div className="font-light text-[20px] leading-6 text-white">9</div>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Interface */}
        <div className="flex flex-col items-center justify-center px-6 mb-16">
          <h1 className="font-light text-[48px] leading-[58px] text-center text-white mb-12">
            What would you like to predict ?
          </h1>

          {/* Input Bar */}
          <div className="w-full max-w-[870px] relative mb-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ask any prediction"
              className="w-full h-[60px] bg-transparent border border-white rounded-full px-8 font-light text-[16px] leading-[19px] text-white placeholder:text-[#787878] focus:outline-hidden focus:ring-2 focus:ring-white/50"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center hover:opacity-70 transition-opacity">
              <ArrowRight className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Filter and Search Buttons */}
          <div className="flex gap-4 mb-8">
            <button
              className="h-[24px] px-4 rounded-lg backdrop-blur-[40px] font-light text-[12px] leading-[14px] text-white hover:opacity-80 transition-opacity"
              style={{
                background:
                  "radial-gradient(90.16% 143.01% at 15.32% 21.04%, rgba(204, 204, 204, 0.2) 0%, rgba(204, 204, 204, 0.0447917) 77.08%, rgba(217, 217, 217, 0) 100%)",
              }}
            >
              Filter flows by Tags
            </button>
            <button
              className="h-[24px] px-4 rounded-lg backdrop-blur-[40px] font-light text-[12px] leading-[14px] text-white hover:opacity-80 transition-opacity"
              style={{
                background:
                  "radial-gradient(90.16% 143.01% at 15.32% 21.04%, rgba(204, 204, 204, 0.2) 0%, rgba(204, 204, 204, 0.0447917) 77.08%, rgba(217, 217, 217, 0) 100%)",
              }}
            >
              Search
            </button>
          </div>
        </div>

        {/* Recent Simulations History */}
        <div className="mx-6 mb-8">
          <div
            className="rounded-[10px] backdrop-blur-[40px] overflow-hidden"
            style={{
              background:
                "radial-gradient(90.16% 143.01% at 15.32% 21.04%, rgba(204, 204, 204, 0.2) 0%, rgba(204, 204, 204, 0.0447917) 77.08%, rgba(217, 217, 217, 0) 100%)",
            }}
          >
            {/* Header */}
            <div className="px-6 py-5">
              <h2 className="font-light text-[15px] leading-[18px] text-white mb-6">
                Recent Simulations History for Project Name
              </h2>

              {/* Filter Tabs */}
              <div className="flex items-center gap-4 mb-6">
                <button
                  onClick={() => setActiveFilter("all")}
                  className={`px-3 py-1 rounded-md font-light text-[11px] leading-[13px] transition-colors ${
                    activeFilter === "all" ? "bg-[#2E2E2E] text-white" : "text-[#787878] hover:text-white"
                  }`}
                >
                  All <span className="ml-1">10</span>
                </button>
                <button
                  onClick={() => setActiveFilter("trained")}
                  className={`px-3 py-1 rounded-md font-light text-[11px] leading-[13px] transition-colors ${
                    activeFilter === "trained" ? "bg-[#2E2E2E] text-white" : "text-[#787878] hover:text-white"
                  }`}
                >
                  Trained <span className="ml-1">10</span>
                </button>
                <button
                  onClick={() => setActiveFilter("live")}
                  className={`px-3 py-1 rounded-md font-light text-[11px] leading-[13px] transition-colors ${
                    activeFilter === "live" ? "bg-[#2E2E2E] text-white" : "text-[#787878] hover:text-white"
                  }`}
                >
                  Live <span className="ml-1">0</span>
                </button>
                <button
                  onClick={() => setActiveFilter("deleted")}
                  className={`px-3 py-1 rounded-md font-light text-[11px] leading-[13px] transition-colors ${
                    activeFilter === "deleted" ? "bg-[#2E2E2E] text-white" : "text-[#787878] hover:text-white"
                  }`}
                >
                  Deleted <span className="ml-1">2</span>
                </button>
              </div>

              {/* Table Header */}
              <div className="grid grid-cols-[60px_1fr_120px_140px_120px_140px] gap-4 pb-3 border-b border-[#404040]">
                <div className="font-light text-[11px] leading-[13px] text-white">ID</div>
                <div className="font-light text-[11px] leading-[13px] text-white">Predication name</div>
                <div className="font-light text-[11px] leading-[13px] text-white">Date</div>
                <div className="font-light text-[11px] leading-[13px] text-white">Population Coverage</div>
                <div className="font-light text-[11px] leading-[13px] text-white">Calibration Error</div>
                <div className="font-light text-[11px] leading-[13px] text-white">Strategy Tag</div>
              </div>
            </div>

            {/* Table Rows */}
            <div className="px-6">
              {simulations.map((sim, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[60px_1fr_120px_140px_120px_140px] gap-4 py-3 border-b border-[#404040] last:border-b-0"
                >
                  <div className="font-light text-[10px] leading-[12px] text-[#7A7A7A]">{sim.id}</div>
                  <div className="font-light text-[10px] leading-[12px] text-white">{sim.name}</div>
                  <div className="font-light text-[10px] leading-[12px] text-white">{sim.date}</div>
                  <div className="font-light text-[10px] leading-[12px] text-white">{sim.coverage}</div>
                  <div className="font-light text-[10px] leading-[12px] text-white">{sim.error}</div>
                  <div className="flex items-center">
                    <div className="bg-[#2E2E2E] rounded-md px-2 py-1 flex items-center gap-2">
                      <span className="font-light text-[10px] leading-[12px] text-white">{sim.tag}</span>
                      <ChevronDown className="w-3 h-3 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
