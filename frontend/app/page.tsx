"use client";

import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<any[]>([]);
  const [mappedData, setMappedData] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a CSV file");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/upload",
        formData
      );

      setPreview(res.data.preview);
      setMappedData(res.data.mappedData);

    } catch (err) {
      console.log(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 flex justify-center items-center p-8">

      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-5xl">

        <h1 className="text-4xl font-bold text-center text-blue-600">
          GrowEasy AI CSV Importer
        </h1>

        <p className="text-center mt-2 text-gray-500">
          Upload CSV and let AI map your data automatically.
        </p>

        <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 mt-8 text-center">

          <input
            type="file"
            accept=".csv"
            onChange={(e) => {
              if (e.target.files) {
                setFile(e.target.files[0]);
              }
            }}
          />

          <br />
          <br />

          <button
            onClick={handleUpload}
            disabled={loading}
            className={`px-8 py-3 rounded-lg text-white font-semibold ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Uploading..." : "Upload CSV"}
          </button>

        </div>

        {preview.length > 0 && (
          <div className="mt-10">

            <h2 className="text-2xl font-bold mb-4">
              CSV Preview
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full border border-gray-300">

                <thead>
                  <tr>
                    {Object.keys(preview[0]).map((key) => (
                      <th
                        key={key}
                        className="border bg-gray-200 p-3"
                      >
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {preview.map((row, index) => (
                    <tr key={index}>
                      {Object.values(row).map((value: any, i) => (
                        <td
                          key={i}
                          className="border p-3"
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </div>
        )}

        {mappedData && (
          <div className="mt-10">

            <h2 className="text-2xl font-bold text-green-600 mb-4">
              AI Mapped Output
            </h2>

            <pre className="bg-gray-900 text-green-400 p-5 rounded-lg overflow-auto whitespace-pre-wrap">
              {mappedData}
            </pre>

          </div>
        )}

      </div>

    </main>
  );
}