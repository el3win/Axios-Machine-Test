import React from "react";

const Pagination = ({ totalPages, currentPage, setCurrentPage }) => {
  if (totalPages <= 1) return null;
  return (
    <div className="flex gap-2 mt-4">
      <button
        onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
        disabled={currentPage === 1}
        className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
      >
        prev
      </button>

      {[...Array(totalPages).keys()].map((num) => (
        <button
          key={num}
          onClick={() => setCurrentPage(num + 1)}
          className={`py-1 px-2 rounded ${
            currentPage === num + 1 ? "bg-blue-600 text-white " : "bg-gray-200 "
          }`}
        >
          {num + 1}
        </button>
      ))}

      <button
        onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
        disabled={currentPage === totalPages}
        className="px-2 py-1 bg-gray-200 rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
