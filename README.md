# AutoQuest — Linux Version

**AutoQuest** là ứng dụng desktop **chạy hoàn toàn cục bộ** trên máy tính, giúp tự động hoá việc đăng ký và hoàn thành các **Discord Quests**. Chạy bằng file `run.sh` trên Linux.

Phiên bản này được port từ mã nguồn gốc: https://github.com/tiendung-c/AutoQuest

---

## 📖 Tài liệu chi tiết

| Ngôn ngữ | File |
|----------|------|
| 🇻🇳 Tiếng Việt | [README-vi.md](./README-vi.md) |
| 🇺🇸 English | [README-en.md](./README-en.md) |

Vui lòng đọc file README tương ứng với ngôn ngữ của bạn để xem hướng dẫn cài đặt, sử dụng, cảnh báo bảo mật và giấy phép chi tiết.

---

## 🚀 Chạy nhanh trên Linux

```bash
# 1. Truy cập thư mục dự án
cd "/home/xdev/Documents/AQL/Autoquest-source - 1"

# 2. Cấp quyền thực thi
chmod +x run.sh

# 3. Chạy ứng dụng
bash run.sh
```

Lần đầu chạy, `run.sh` sẽ tự quét và cài đặt các thư viện hệ thống cần thiết (có thể yêu cầu mật khẩu `sudo`), sau đó cài đặt npm packages, biên dịch mã nguồn và khởi động ứng dụng.

---

## ⚠️ Cảnh báo an toàn

Việc tự động hoá trên tài khoản Discord có thể vi phạm [Điều khoản dịch vụ của Discord](https://discord.com/terms). Chỉ sử dụng trên **tài khoản phụ** và tự chịu trách nhiệm.

---

## 📄 Giấy phép

Dự án được phân phối dưới giấy phép **GPL-3.0**. Xem file `LICENSE` để biết chi tiết.
