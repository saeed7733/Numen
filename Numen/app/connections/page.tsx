"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Database, Upload, FileUp } from "lucide-react"

export default function ConnectionsPage() {
  const [selectedConnection, setSelectedConnection] = useState<string | null>(null)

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
          {/* Connections - Active */}
          <Link href="/connections" className="flex items-center gap-3 h-[28px] px-[11px] bg-[#2E2E2E] rounded-md">
            <Database className="w-4 h-4 text-white" />
            <span className="font-light text-[14px] leading-[17px] text-white">Connections</span>
          </Link>

          {/* New Prediction */}
          <Link
            href="/new-prediction"
            className="flex items-center gap-3 h-[28px] px-[11px] rounded-md hover:bg-[#2E2E2E]"
          >
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.5 1.5V8.5M8.5 8.5V15.5M8.5 8.5H15.5M8.5 8.5H1.5" stroke="white" strokeWidth="1.5" />
            </svg>
            <span className="font-light text-[14px] leading-[17px] text-white">New Prediction</span>
          </Link>

          {/* Past Predictions */}
          <div>
            <Link
              href="/past-predictions"
              className="flex items-center gap-3 h-[28px] px-[11px] rounded-md hover:bg-[#2E2E2E]"
            >
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M1 1H11M1 1V9H11V1M1 1L2 0H10L11 1"
                  stroke="white"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-light text-[14px] leading-[17px] text-white">Past Predictions</span>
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
      <div className="flex-1 p-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-light text-[48px] leading-tight text-white mb-4">Connections</h1>
          <p className="font-light text-[20px] leading-relaxed text-[#787878] mb-12">
            Connect your data sources to start making predictions
          </p>

          {/* Integration Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* AWS Connection */}
            <div
              onClick={() => setSelectedConnection("aws")}
              className={`bg-[#1F2224] rounded-[20px] p-8 cursor-pointer transition-all hover:bg-[#2E2E2E] ${
                selectedConnection === "aws" ? "ring-2 ring-white" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-[#2E2E2E] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Database className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-light text-[24px] leading-tight text-white mb-2">AWS</h3>
                  <p className="font-light text-[14px] leading-relaxed text-[#787878]">
                    Connect to Amazon Web Services databases including RDS, Redshift, and DynamoDB
                  </p>
                </div>
              </div>
            </div>

            {/* Salesforce Connection */}
            <div
              onClick={() => setSelectedConnection("salesforce")}
              className={`bg-[#1F2224] rounded-[20px] p-8 cursor-pointer transition-all hover:bg-[#2E2E2E] ${
                selectedConnection === "salesforce" ? "ring-2 ring-white" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-[#2E2E2E] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Database className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-light text-[24px] leading-tight text-white mb-2">Salesforce</h3>
                  <p className="font-light text-[14px] leading-relaxed text-[#787878]">
                    Integrate with your Salesforce CRM data for customer analytics and predictions
                  </p>
                </div>
              </div>
            </div>

            {/* CSV Upload */}
            <div
              onClick={() => setSelectedConnection("csv")}
              className={`bg-[#1F2224] rounded-[20px] p-8 cursor-pointer transition-all hover:bg-[#2E2E2E] ${
                selectedConnection === "csv" ? "ring-2 ring-white" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-[#2E2E2E] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Upload className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-light text-[24px] leading-tight text-white mb-2">CSV Upload</h3>
                  <p className="font-light text-[14px] leading-relaxed text-[#787878]">
                    Upload CSV files directly from your computer for quick data analysis
                  </p>
                </div>
              </div>
            </div>

            {/* Parquet Upload */}
            <div
              onClick={() => setSelectedConnection("parquet")}
              className={`bg-[#1F2224] rounded-[20px] p-8 cursor-pointer transition-all hover:bg-[#2E2E2E] ${
                selectedConnection === "parquet" ? "ring-2 ring-white" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-[#2E2E2E] rounded-xl flex items-center justify-center flex-shrink-0">
                  <FileUp className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-light text-[24px] leading-tight text-white mb-2">Parquet Upload</h3>
                  <p className="font-light text-[14px] leading-relaxed text-[#787878]">
                    Upload Parquet files for efficient columnar data storage and processing
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Connection Button */}
          {selectedConnection && (
            <div className="flex justify-center mt-12">
              <button
                className="px-12 py-4 rounded-[10px] font-light text-[18px] leading-[22px] text-white backdrop-blur-[40px] hover:opacity-90 transition-opacity"
                style={{
                  background:
                    "radial-gradient(90.16% 143.01% at 15.32% 21.04%, rgba(204, 204, 204, 0.2) 0%, rgba(204, 204, 204, 0.0447917) 77.08%, rgba(217, 217, 217, 0) 100%)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
              >
                Connect to {selectedConnection.toUpperCase()}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
