# Worklog — nha-khoa-abc

Nhật ký các thay đổi do AI thực hiện trên dự án.

---

## 2026-05-21 — Bỏ nút "Phòng khám Hada" trên Navbar

**Yêu cầu**: User muốn bỏ nút logo dropdown ở góc trái Navbar, chỉ giữ lại text tên phòng khám.

**Thay đổi**: `src/components/Navbar.jsx`

- Xoá `<button>` wrapper kèm icon tooth (`Icon name="whitening"`) và mũi tên chevron.
- Xoá dropdown menu "Đăng nhập hệ thống" liệt kê các `portalRoles`.
- Xoá state `portalOpen` + ref `portalRef` + `useEffect` lắng nghe click outside / Esc.
- Xoá import `useRef` (không còn dùng) và `portalRoles` từ `../data`.
- Thay khối logo bằng `<a href="#" className="text-lg font-extrabold tracking-tight text-brand-700">{clinic.name}</a>` — text tên phòng khám, click về đầu trang.

**Lý do**: Yêu cầu UI đơn giản hơn, bỏ chức năng portal role chuyển trang admin trên trang giới thiệu công khai.

**Lưu ý**:
- `portalRoles` vẫn còn trong `src/data.js` — chưa xoá để tránh ảnh hưởng nơi khác. Nếu confirm không còn dùng ở đâu khác có thể dọn sau.
- Vite HMR sẽ tự reload, không cần restart dev server (đang chạy ở port 5173 từ process 3440).
