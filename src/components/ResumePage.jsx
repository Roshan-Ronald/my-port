import React, { useRef } from "react";
import { FaDownload, FaExternalLinkAlt, FaPrint, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function ResumePage() {
  const navigate = useNavigate();
  const imgRef = useRef(null);
  const pdfPath = "/SAHAYA_ROSHAN_RONALD_RESUME.pdf";
  const imgPath = "/resume-image.jpg";

  function downloadFile(url, filename) {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function openInNewTab(url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function printImage() {
    if (!imgRef.current) return;
    const w = window.open("");
    const imgHtml = `<img src="${imgPath}" style="max-width:100%;height:auto;display:block;margin:0 auto;" />`;
    w.document.write(`<html><head><title>Print Resume</title></head><body style="margin:0;padding:20px;">${imgHtml}</body></html>`);
    w.document.close();
    w.focus();
    setTimeout(() => {
      w.print();
      w.close();
    }, 300);
  }

  return (
    <section className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900">
            <FaArrowLeft /> Back
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={() => downloadFile(pdfPath, "Sahaya_Roshan_Ronald_Resume.pdf")}
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-md text-sm hover:opacity-95 transition"
              aria-label="Download PDF"
            >
              <FaDownload /> Download PDF
            </button>

            <button
              onClick={() => downloadFile(imgPath, "Sahaya_Roshan_Ronald_Resume.jpg")}
              className="inline-flex items-center gap-2 bg-yellow-400 text-black px-3 py-2 rounded-md text-sm hover:opacity-95 transition"
              aria-label="Download Image"
            >
              <FaDownload /> Download Image
            </button>

            <button
              onClick={() => openInNewTab(pdfPath)}
              className="inline-flex items-center gap-2 border border-gray-300 px-3 py-2 rounded-md text-sm hover:bg-gray-50 transition"
              aria-label="Open PDF"
            >
              <FaExternalLinkAlt /> Open
            </button>

            <button
              onClick={printImage}
              className="inline-flex items-center gap-2 border border-gray-300 px-3 py-2 rounded-md text-sm hover:bg-gray-50 transition"
              aria-label="Print Resume"
            >
              <FaPrint /> Print
            </button>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 shadow-sm">
          <div className="flex justify-center">
            <img
              ref={imgRef}
              src={imgPath}
              alt="Resume - Sahaya Roshan Ronald"
              className="max-w-full h-auto rounded-md shadow-md"
              style={{ maxHeight: "80vh" }}
            />
          </div>
          <div className="mt-4 text-center text-sm text-gray-600">
            If the resume doesn't display, you can <button onClick={() => openInNewTab(pdfPath)} className="underline">open the PDF</button> or <button onClick={() => downloadFile(pdfPath, "Sahaya_Roshan_Ronald_Resume.pdf")} className="underline">download it</button>.
          </div>
        </div>
      </div>
    </section>
  );
}
