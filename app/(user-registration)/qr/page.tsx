"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { LogOut, Download, Edit3 } from "lucide-react";
import Footer from "@/components/Footer";

// Simple QR Code generator implementation
interface QRCodeGeneratorProps {
  value: string;
  size?: number;
}

const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({
  value,
  size = 200,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Simple QR-like pattern generator (placeholder implementation)
    const generateQRPattern = (data: string, gridSize: number) => {
      const grid: boolean[][] = [];
      const hash = data
        .split("")
        .reduce((acc, char) => acc + char.charCodeAt(0), 0);

      // Initialize grid
      for (let i = 0; i < gridSize; i++) {
        grid[i] = [];
        for (let j = 0; j < gridSize; j++) {
          grid[i][j] = false;
        }
      }

      // Add finder patterns (corners)
      const addFinderPattern = (x: number, y: number) => {
        for (let i = 0; i < 7; i++) {
          for (let j = 0; j < 7; j++) {
            if (x + i < gridSize && y + j < gridSize) {
              grid[x + i][y + j] =
                i === 0 ||
                i === 6 ||
                j === 0 ||
                j === 6 ||
                (i >= 2 && i <= 4 && j >= 2 && j <= 4);
            }
          }
        }
      };

      addFinderPattern(0, 0);
      addFinderPattern(0, gridSize - 7);
      addFinderPattern(gridSize - 7, 0);

      // Fill data pattern based on hash
      let seed = hash;
      for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
          if (!grid[i][j]) {
            seed = (seed * 1103515245 + 12345) % (1 << 31);
            grid[i][j] = seed % 100 < 50;
          }
        }
      }

      return grid;
    };

    const gridSize = 25;
    const cellSize = size / gridSize;
    const pattern = generateQRPattern(value, gridSize);

    // Clear canvas
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);

    // Draw QR pattern
    ctx.fillStyle = "#000000";
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        if (pattern[i][j]) {
          ctx.fillRect(j * cellSize, i * cellSize, cellSize, cellSize);
        }
      }
    }
  }, [value, size]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      className="border border-gray-200"
    />
  );
};

const RapcioQRPage = () => {
  const [qrData, setQrData] = useState("https://rapcio.example.com");
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(qrData);

  const handleEditToggle = () => {
    if (isEditing) {
      setQrData(editValue);
    } else {
      setEditValue(qrData);
    }
    setIsEditing(!isEditing);
  };

  const handleDownload = () => {
    const canvas = document.querySelector("canvas");
    if (canvas) {
      const link = document.createElement("a");
      link.download = "rapcio-qr-license.png";
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 p-4">
      {/* Header */}
      <div className="bg-gray-300 rounded-lg p-2 mb-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* RAPCIO Logo */}
          <div className="w-[6rem] mx-6 my-6">
            <img src="./rapcio-logo.png" alt="" className="rounded-2xl" />
          </div>

          {/* Navigation Buttons */}
          <nav className="flex justify-between gap-8 p-4 bg-[#FFFF] rounded-2xl text-white">
            <Link href="/" className="bg-[#000000] p-2 rounded-md transition ">
              HOME
            </Link>
            <Link
              href="/registration"
              className="bg-[#000000] p-2 rounded-md transition"
            >
              REGISTER
            </Link>
            <Link
              href="/verify"
              className="bg-[#000000] p-2 rounded-md transition"
            >
              VERIFY
            </Link>
          </nav>
        </div>

        {/* Logout */}
        <button className="flex items-center text-gray-600 hover:text-gray-800 transition-colors">
          <LogOut className="w-4 h-4 mr-1" />
          <span className="text-sm">Log out</span>
        </button>
      </div>

      {/* QR Code Section */}
      <div className="flex flex-col items-center space-y-4">
        {/* QR Code Container */}
        <div className="bg-white rounded-lg p-8 shadow-lg border-4 border-blue-500 relative">
          <div className="relative">
            {/* Concentric circles background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-80 border-4 border-blue-600 rounded-full opacity-60"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 border-4 border-blue-600 rounded-full opacity-70"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 border-4 border-blue-600 rounded-full opacity-80"></div>
            </div>

            {/* QR Code */}
            <div className="relative z-10 bg-white p-4 rounded-lg shadow-lg">
              <QRCodeGenerator value={qrData} size={200} />
              {/* RAPCIO logo overlay in center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-purple-500 rounded-lg p-2 text-white font-bold text-xs shadow-lg">
                  R
                </div>
              </div>
            </div>

            {/* "SCAN ME" text */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-blue-600 font-bold tracking-wider text-lg">
              SCAN ME
            </div>
          </div>
        </div>

        {/* QR Data Input/Display */}
        <div className="w-full max-w-md bg-white rounded-lg p-4 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">
              QR Code Data:
            </label>
            <button
              onClick={handleEditToggle}
              className="flex items-center text-purple-600 hover:text-purple-800 text-sm transition-colors"
            >
              <Edit3 className="w-4 h-4 mr-1" />
              {isEditing ? "Save" : "Edit"}
            </button>
          </div>

          {isEditing ? (
            <textarea
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              className="w-full h-24 p-2 border border-gray-300 rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Enter any text, URL, or data for the QR code..."
            />
          ) : (
            <div className="w-full h-24 p-2 bg-gray-50 border border-gray-200 rounded-md text-sm overflow-auto">
              {qrData}
            </div>
          )}
        </div>

        {/* Download License Button */}
        <button
          onClick={handleDownload}
          className="bg-purple-400 hover:bg-purple-500 text-white px-8 py-3 rounded-full text-lg font-medium transition-colors flex items-center shadow-lg hover:shadow-xl"
        >
          <Download className="w-5 h-5 mr-2" />
          Download license
        </button>

        {/* Core Values Section */}
        <Footer />
      </div>
    </div>
  );
};

export default RapcioQRPage;
