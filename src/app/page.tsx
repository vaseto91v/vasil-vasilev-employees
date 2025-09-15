"use client";

import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import Papa from "papaparse";
import { FiUpload, FiDownloadCloud } from "react-icons/fi";
import {
  RecordRow,
  ResultRow,
  processRecords,
  supportedFormats,
} from "@/utils/processRecords";
import EmployeeTable from "@/components/EmployeeTable";
import ThemeToggle from "@/components/ThemeToggle";

export default function HomePage() {
  const [resultRows, setResultRows] = useState<ResultRow[]>([]);
  const [totalDays, setTotalDays] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [dark, setDark] = useState(true);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError(null);
    const file = acceptedFiles[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete(results) {
        if (!Array.isArray(results.data)) {
          setError("Invalid CSV format.");
          return;
        }

        const cleaned = results.data.filter(
          (row: any) => row.EmpID && row.ProjectID && row.DateFrom
        ) as RecordRow[];

        if (!cleaned.length) {
          setError("CSV contains no valid rows.");
          return;
        }

        try {
          const { rows, totalDays } = processRecords(cleaned);
          setResultRows(rows);
          setTotalDays(totalDays);
        } catch (err) {
          console.error(err);
          setError("Failed to process the CSV file.");
        }
      },
      error(err) {
        setError("Failed to parse CSV file.");
        console.error(err);
      },
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "text/csv": [".csv"] },
    multiple: false,
  });

  const downloadCSV = () => {
    if (!resultRows.length) return;

    const csv = Papa.unparse(resultRows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "employee-pairs.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <ThemeToggle onToggle={(isDark) => setDark(isDark)} />

      <main
        className={`min-h-screen transition-colors font-sans ${
          dark ? "bg-[#0e0e10] text-gray-100" : "bg-white text-black"
        } p-4 md:p-8`}
      >
        {dark ? (
          <div className="max-w-6xl mx-auto shadow-lg rounded-lg p-6 md:p-10 space-y-6 bg-white dark:bg-[#1c1c1f]">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-sky-400">
                👥 Employee Pair Tracker
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Upload a CSV to find the pair of employees who worked together
                the longest across common projects.
              </p>
            </div>

            {/* Dropzone */}
            <div
              {...getRootProps()}
              className={`border-2 border-dashed p-6 rounded-lg text-center cursor-pointer transition ${
                isDragActive
                  ? "border-sky-500 bg-sky-100 dark:bg-sky-800/30"
                  : "border-gray-300 bg-gray-50 dark:border-[#2e2e33] dark:bg-[#17171a]"
              }`}
            >
              <input {...getInputProps()} />
              <p className="text-gray-700 dark:text-gray-300 mb-2">
                Drag & drop your CSV file here, or click to select
              </p>
              <FiUpload className="mx-auto text-3xl text-sky-600 dark:text-sky-400" />
            </div>

            {/* Supported formats */}
            <div className="bg-gray-100 dark:bg-[#17171a] p-4 rounded border border-gray-300 dark:border-[#2e2e33] text-sm">
              <p className="font-semibold mb-2 text-gray-700 dark:text-gray-200">
                📅 Supported date formats:
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                {supportedFormats.map((format) => (
                  <li key={format}>{format}</li>
                ))}
              </ul>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-600 p-4 rounded">
                ⚠️ {error}
              </div>
            )}

            {/* Results */}
            {resultRows.length > 0 && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                    Total Days Worked Together:{" "}
                    <span className="text-sky-500">{totalDays}</span>
                  </h2>
                  <button
                    onClick={downloadCSV}
                    className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded transition"
                  >
                    <FiDownloadCloud />
                    Download CSV
                  </button>
                </div>

                <EmployeeTable data={resultRows} />
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center bg-white justify-center min-h-[50vh] text-center">
            <img
              src="/lightmode-joke.png"
              alt="Bug flying into light"
              className="w-48 h-48 object-contain mb-4"
            />
            <h2 className="text-2xl font-bold mb-2">💡 Turn off the lights</h2>
            <p className="text-lg text-gray-700">It attracts bugs 😅</p>
          </div>
        )}
      </main>
    </>
  );
}
