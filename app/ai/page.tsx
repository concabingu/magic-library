"use client";

import { useState } from "react";

export default function AIPage() {
  const [material, setMaterial] = useState("Giấy carton");
  const [age, setAge] = useState("6 - 8 tuổi");
  const [topic, setTopic] = useState("Động vật");
  const [level, setLevel] = useState("Dễ");

  const [prompt, setPrompt] = useState("");
  const copyPrompt = async () => {
  await navigator.clipboard.writeText(prompt);
  alert("Đã sao chép Prompt!");
};

  function createPrompt() {
  setPrompt(`
Bạn là một chuyên gia thiết kế sách minh họa và giáo dục STEAM.

## Mục tiêu

Hãy giúp tôi thiết kế một bức tranh minh họa sách có thể làm hoàn toàn từ vật liệu tái chế.

============================

THÔNG TIN

• Vật liệu:
${material}

• Độ tuổi:
${age}

• Chủ đề:
${topic}

• Độ khó:
${level}

============================

Hãy trả lời theo đúng cấu trúc sau:

1. Ý tưởng tổng quan.

2. Câu chuyện ngắn phù hợp với chủ đề.

3. Danh sách vật liệu cần chuẩn bị.

4. Hướng dẫn thực hiện từng bước.

5. Cách phối màu.

6. Cách bố trí tranh.

7. Gợi ý thêm vật liệu tái chế khác.

8. Những lỗi thường gặp.

9. Mẹo để sản phẩm đẹp hơn.

10. Viết mô tả ngắn để đăng lên thư viện cộng đồng.

Yêu cầu:

- Thân thiện môi trường.
- Phù hợp trẻ em.
- Dễ chụp ảnh.
- Có tính sáng tạo.
- Có thể dùng làm ebook.
`);
}

  return (
    <main className="max-w-4xl mx-auto p-10">

      <h1 className="text-4xl font-bold text-green-700">
        🤖 AI Prompt Generator
      </h1>

      <p className="mt-3 text-gray-600">
        Chọn thông tin rồi tạo Prompt để sử dụng với ChatGPT.
      </p>

      <div className="mt-10 space-y-6">

        <div>
          <label className="font-semibold">
            Loại vật liệu
          </label>

          <select
            className="mt-2 w-full rounded-lg border p-3"
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
          >
            <option>Giấy carton</option>
            <option>Que kem</option>
            <option>Lá cây</option>
            <option>Ống hút giấy</option>
            <option>Vải vụn</option>
            <option>Nắp chai nhựa</option>
          </select>
        </div>

        <div>
          <label className="font-semibold">
            Độ tuổi
          </label>

          <select
            className="mt-2 w-full rounded-lg border p-3"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          >
            <option>3 - 5 tuổi</option>
            <option>6 - 8 tuổi</option>
            <option>9 - 12 tuổi</option>
            <option>THCS</option>
          </select>
        </div>

        <div>
          <label className="font-semibold">
            Chủ đề
          </label>

          <select
            className="mt-2 w-full rounded-lg border p-3"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option>Động vật</option>
            <option>Đại dương</option>
            <option>Không gian</option>
            <option>Cổ tích</option>
            <option>Lịch sử Việt Nam</option>
            <option>Bảo vệ môi trường</option>
          </select>
        </div>

        <div>
          <label className="font-semibold">
            Độ khó
          </label>

          <select
            className="mt-2 w-full rounded-lg border p-3"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option>Dễ</option>
            <option>Trung bình</option>
            <option>Khó</option>
          </select>
        </div>

        <button
          onClick={createPrompt}
          className="w-full rounded-xl bg-green-600 py-4 text-lg font-bold text-white hover:bg-green-700"
        >
          ✨ Tạo Prompt
        </button>

      </div>
      <button
  onClick={copyPrompt}
  className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
>
  📋 Copy Prompt
</button>

      {prompt && (
        <div className="mt-10 rounded-xl border bg-white p-6 shadow">
          <h2 className="mb-4 text-2xl font-bold">
            Prompt
          </h2>

          <pre className="whitespace-pre-wrap text-gray-700">
            {prompt}
          </pre>
        </div>
      )}

    </main>
  );
}