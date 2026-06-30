"use client";

import { useState } from "react";

export default function CreateBookPage() {
  const [cover, setCover] = useState<string | null>(null);
  const [pages, setPages] = useState<string[]>([]);
  const [music, setMusic] = useState<File | null>(null);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");

  function uploadCover(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    setCover(URL.createObjectURL(file));
  }

  function uploadPages(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;

    if (!files) return;

    const urls = Array.from(files).map((file) =>
      URL.createObjectURL(file)
    );

    setPages(urls);
  }

  function uploadMusic(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    setMusic(file);
  }

  function createBook() {
    alert("📖 Ebook Prototype đã được tạo!");
  }

  return (
    <main className="max-w-6xl mx-auto p-10">

      <h1 className="text-4xl font-bold text-sky-700">
        📖 Tạo Ebook
      </h1>

      <p className="mt-3 text-gray-600">
        Upload ảnh và tạo sách minh họa.
      </p>

      <div className="mt-10 space-y-8">

        {/* Tiêu đề */}

        <div>
          <label className="font-semibold">
            Tên sách
          </label>

          <input
            className="mt-2 w-full rounded-lg border p-3"
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
          />
        </div>

        {/* Tác giả */}

        <div>
          <label className="font-semibold">
            Tác giả
          </label>

          <input
            className="mt-2 w-full rounded-lg border p-3"
            value={author}
            onChange={(e)=>setAuthor(e.target.value)}
          />
        </div>

        {/* Mô tả */}

        <div>
          <label className="font-semibold">
            Mô tả
          </label>

          <textarea
            className="mt-2 w-full rounded-lg border p-3"
            rows={4}
            value={description}
            onChange={(e)=>setDescription(e.target.value)}
          />
        </div>

        {/* Upload bìa */}

        <div>

          <label className="font-semibold">
            📕 Ảnh bìa
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={uploadCover}
            className="mt-3 block"
          />

          {cover && (

            <img
              src={cover}
              className="mt-5 h-64 rounded-xl shadow"
              alt=""
            />

          )}

        </div>

        {/* Upload nội dung */}

        <div>

          <label className="font-semibold">
            📄 Các trang sách
          </label>

          <input
            type="file"
            multiple
            accept="image/*"
            onChange={uploadPages}
            className="mt-3 block"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-6">

            {pages.map((page,index)=>(

              <img
                key={index}
                src={page}
                className="rounded-lg shadow"
                alt=""
              />

            ))}

          </div>

        </div>

        {/* Upload nhạc */}

        <div>

          <label className="font-semibold">
            🎵 Nhạc nền
          </label>

          <input
            type="file"
            accept=".mp3,.wav,.ogg"
            onChange={uploadMusic}
            className="mt-3 block"
          />

          {music && (

            <p className="mt-3 text-green-700">
              Đã chọn: {music.name}
            </p>

          )}

        </div>

        <button
          onClick={createBook}
          className="rounded-xl bg-sky-600 px-8 py-4 text-white font-bold hover:bg-sky-700"
        >
          📖 Tạo Ebook
        </button>

      </div>

    </main>
  );
}