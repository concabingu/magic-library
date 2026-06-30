import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-white px-10 py-4 shadow">
      <h1 className="text-2xl font-bold text-emerald-700">
        🌿 Magic Library
      </h1>

      <div className="flex gap-8 font-medium">
        <Link href="/">Trang chủ</Link>
        <Link href="/ai">AI</Link>
        <Link href="/upload">Đăng sách</Link>
        <Link href="/library">Thư viện</Link>
        <Link href="/profile">Hồ sơ</Link>
      </div>
    </nav>
  );
}