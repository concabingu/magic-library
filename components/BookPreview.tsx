"use client";

import { useState } from "react";

type Props = {
  title: string;
  author: string;
  cover: string;
  pages: string[];
};
export default function BookPreview({
  title,
  author,
  cover,
  pages,
}: Props) {

  const allPages = [cover, ...pages];

  const [currentPage, setCurrentPage] = useState(0);

  function nextPage() {
    if (currentPage < allPages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  }

  function previousPage() {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  }

  return (

    <div className="mt-12 flex flex-col items-center">

      <div className="rounded-3xl border-8 border-amber-100 bg-gradient-to-br from-white to-slate-100 p-6 shadow-2xl">
<div className="mb-6 text-center">
</div>
<div className="mb-6 text-center">

  <h2 className="text-3xl font-bold text-emerald-700">
    {title || "Chưa đặt tên sách"}
  </h2>

  <p className="mt-2 text-gray-500">
    {author || "Chưa có tác giả"}
  </p>

</div>
        <img
          src={allPages[currentPage]}
          alt=""
          className="h-[550px] w-[400px] rounded-xl border object-cover transition-all duration-500"
        />

      </div>

      <p className="mt-5 font-semibold">
        Trang {currentPage + 1} / {allPages.length}
      </p>

      <div className="mt-8 flex gap-8">

        <button
          onClick={previousPage}
         className="rounded-xl bg-gray-200 px-6 py-3 hover:bg-gray-300 transition"
        >
          ◀ Trang trước
        </button>

        <button
          onClick={nextPage}
          className="rounded-xl bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700 transition"
        >
          Trang sau ▶
        </button>

      </div>

    </div>

  );
}