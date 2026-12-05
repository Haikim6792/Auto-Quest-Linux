# AutoQuest — Linux Version

**AutoQuest** là ứng dụng desktop **chạy hoàn toàn cục bộ** trên máy tính, giúp tự động hoá việc đăng ký và hoàn thành các **Discord Quests**. Chạy bằng file `run.sh` (All-in-One launcher) trên Linux.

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

`run.sh` là launcher All-in-One: nó sẽ tự động quét và cài đặt Node.js 24+ (từ package manager hoặc tải trực tiếp từ [nodejs.org](https://nodejs.org/en/download)), cài đặt thư viện hệ thống cho Electron, cài npm packages, tạo icon, biên dịch mã nguồn và khởi động ứng dụng — tất cả trong một lệnh.

```bash
# 1. Truy cập thư mục dự án
cd "yourfolder/yourfolder"

# 2. Cấp quyền thực thi
chmod +x run.sh

# 3. Chạy ứng dụng (tự động cài đặt tất cả thứ cần thiết)
bash run.sh
```

Hoặc chạy trực tiếp:

```bash
./run.sh
```

Nếu chọn cài Node.js từ package manager, bạn có thể cần mật khẩu `sudo` tùy hệ điều hành:

**Ubuntu / Debian / Linux Mint:**
```bash
sudo apt update && sudo apt install -y nodejs npm
```

**Fedora / RHEL 8+:**
```bash
sudo dnf install -y nodejs npm
```

**RHEL 7 / CentOS:**
```bash
sudo yum install -y nodejs npm
```

**Arch Linux / Manjaro:**
```bash
sudo pacman -Sy --needed --noconfirm nodejs npm
```

**openSUSE:**
```bash
sudo zypper install -y nodejs npm
```

Hoặc tải trực tiếp từ [nodejs.org](https://nodejs.org/en/download) nếu không muốn dùng package manager.

---

## ⚠️ Cảnh báo an toàn

Việc tự động hoá trên tài khoản Discord có thể vi phạm [Điều khoản dịch vụ của Discord](https://discord.com/terms). Chỉ sử dụng trên **tài khoản phụ** và tự chịu trách nhiệm.

---

## 📄 Giấy phép

Dự án được phân phối dưới giấy phép **GPL-3.0**. Xem file `LICENSE` để biết chi tiết.
