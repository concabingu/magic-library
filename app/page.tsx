import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center p-10">

      <h1 className="text-5xl font-bold text-green-700">
        📖 GreenBook AI
      </h1>

      <p className="mt-4 text-gray-600 text-center max-w-xl">
        Biến vật liệu tái chế thành tranh minh họa sách với sự hỗ trợ của AI,
        sau đó chia sẻ tác phẩm vào thư viện cộng đồng.
      </p>

      <div className="mt-12 w-full max-w-md flex flex-col gap-5">

        <Link
          href="/ai"
          className="rounded-xl bg-green-500 p-5 text-center text-white text-xl font-semibold hover:bg-green-600"
        >
          🤖 AI Gợi ý tái chế
        </Link>

        <Link
          href="/create-book"
          className="rounded-xl bg-sky-500 p-5 text-center text-white text-xl font-semibold hover:bg-sky-600"
        >
          📷 Tạo Ebook
        </Link>

        <Link
          href="/library"
          className="rounded-xl bg-emerald-500 p-5 text-center text-white text-xl font-semibold hover:bg-emerald-600"
        >
          📚 Thư viện cộng đồng
        </Link>

        <Link
          href="/profile"
          className="rounded-xl bg-cyan-500 p-5 text-center text-white text-xl font-semibold hover:bg-cyan-600"
        >
          👤 Hồ sơ
        </Link>

        <Link
          href="/about"
          className="rounded-xl bg-teal-500 p-5 text-center text-white text-xl font-semibold hover:bg-teal-600"
        >
          ℹ️ Giới thiệu
        </Link>

      </div>

    </main>
  );
}