# AutoQuest — Phiên bản Linux

**AutoQuest** là ứng dụng desktop **chạy hoàn toàn cục bộ** trên máy tính, sở hữu **giao diện đồ họa (GUI) tiếng Việt** trực quan, giúp tự động hoá việc đăng ký và hoàn thành các **Discord Quests** đang mở. Bạn chỉ cần nhập token, bấm **Bắt đầu**, ứng dụng sẽ tự động xử lý và cập nhật tiến trình theo thời gian thực.

Phiên bản này là **phiên bản cho Linux**, chạy bằng file `run.sh` (All-in-One launcher).

---

## 🏷️ Nguồn gốc & Tác giả gốc

Dự án này được port từ mã nguồn gốc của **tiendung-c**:

> 🔗 **Mã nguồn gốc:** https://github.com/tiendung-c/AutoQuest

Phiên bản Linux giữ nguyên toàn bộ chức năng lõi, thêm hỗ trợ chạy trên hệ điều hành Linux (AppImage, deb, tar.gz) và launcher `run.sh` All-in-One.

---

## ⚠️ Cảnh báo an toàn & Miễn trừ trách nhiệm

> **KHUYẾN CÁO QUAN TRỌNG.** Việc tự động hoá trên tài khoản người dùng Discord có thể vi phạm [Điều khoản dịch vụ của Discord](https://discord.com/terms). Sử dụng ứng dụng này có thể dẫn đến việc tài khoản Discord của bạn bị cảnh báo, hạn chế hoặc khóa vĩnh viễn.
>
> - **Chỉ dùng trên tài khoản phụ (alt account)**, không dùng tài khoản chính.
> - **Tự chịu toàn bộ trách nhiệm** về rủi ro tài khoản, mất dữ liệu, hoặc bất kỳ hậu quả nào phát sinh từ việc sử dụng phần mềm này.
> - Nhà phát triển của phiên bản Linux này **không chịu trách nhiệm** bất kỳ hình thức nào đối với việc sử dụng sai mục đích hoặc vi phạm điều khoản của Discord.

### Miễn trừ trách nhiệm

Phần mềm này được cung cấp theo tình trạng hiện tại, không có bảo hành gì, bao gồm nhưng không giới hạn ở các bảo hành về sự thương mại, phù hợp với một mục đích cụ thể, hoặc không vi phạm quyền. Trong phạm vi tối đa cho phép bởi pháp luật, tác giả hoặc bất kỳ bên nào sửa đổi và/hoặc truyền phần mềm theo điều khoản giấy phép sẽ **không chịu trách nhiệm** đối với bất kỳ thiệt hại nào, bao gồm thiệt hại chung, đặc biệt, tình huống hoặc hậu quả phát sinh từ việc sử dụng hoặc không thể sử dụng phần mềm (kể cả nhưng không giới hạn ở mất dữ liệu, dữ liệu bị sai lệch, hoặc thất bại của phần mềm hoạt động cùng với các chương trình khác), ngay cả khi tác giả hoặc bên đó đã được thông báo về khả năng xảy ra thiệt hại như vậy.

---

## 🌟 Tính năng nổi bật

- 🖥️ **Giao diện hiện đại, dễ dùng:** Không cần cấu hình file `.env` hay cài đặt môi trường phức tạp. Nhập token và chạy ngay chỉ với 1 click qua `run.sh`.
- 📦 **Launcher All-in-One (`run.sh`):** Tự động quét và cài đặt Node.js 24+ (từ package manager hoặc tải trực tiếp từ nodejs.org), tự động cài đặt thư viện hệ thống cho Electron, cài npm packages, tạo icon, biên dịch mã nguồn và khởi động ứng dụng — tất cả trong một lệnh.
- 🔄 **Tự động cập nhật:** Khi chạy `run.sh`, ứng dụng sẽ tự kiểm tra GitHub, nếu có phiên bản mới sẽ tự động pull và rebuild.
- ⚡ **Tự động làm nhiều loại nhiệm vụ:**
  - `WATCH_VIDEO` / `WATCH_VIDEO_ON_MOBILE`: Tự động giả lập xem video hoàn thành nhanh.
  - `PLAY_ON_DESKTOP` / `PLAY_ON_XBOX` / `PLAY_ON_PLAYSTATION`: Tự động gửi tín hiệu giả lập chơi game trên máy tính/Console đủ thời lượng yêu cầu.
  - `PLAY_ACTIVITY` / `ACHIEVEMENT_IN_ACTIVITY`: Tự động hoàn thành các nhiệm vụ hoạt động và thành tựu trong Discord.
- 🎁 **Tự động nhận quà:** Tự động nhận thưởng ngay sau khi làm xong hoặc nhận thưởng cho các quest đã hoàn thành trước đó.
- 🛡️ **Xử lý giới hạn tần suất thông minh:** Tự động kiểm soát tần suất gọi API, không làm treo ứng dụng khi Discord giới hạn lượt nhận quest mới.
- 🔒 **Bảo mật token:** Token được mã hoá an toàn bằng khóa bảo mật của hệ thống, không lưu mật mã dưới dạng văn bản thô.
- 🔔 **Hỗ trợ Discord Webhook:** Tùy chọn gửi thông báo tự động về kênh Discord của bạn khi hoàn thành mỗi nhiệm vụ.

---

## 1. Hướng dẫn sử dụng trên Linux

Bạn có thể chạy trực tiếp từ mã nguồn qua `run.sh` (không cần đóng gói trước, không cần cài sẵn Node.js):

### Yêu cầu hệ thống
- Hệ điều hành Linux (Ubuntu/Debian/Fedora/Arch/openSUSE...)
- Cấp quyền thực thi cho `run.sh`
- Kết nối internet (để tự động cài đặt Node.js và các thư viện cần thiết)

### Các bước chạy

```bash
# 1. Truy cập thư mục dự án
cd "thumuccuaban/thumuccuaban"

# 2. Cấp quyền thực thi cho run.sh (lần đầu tiên)
chmod +x run.sh

# 3. Chạy ứng dụng (run.sh sẽ tự động quét và cài đặt tất cả thứ cần thiết)
bash run.sh
```

Hoặc chạy trực tiếp:

```bash
./run.sh
```

### Lưu ý khi chạy lần đầu
- `run.sh` là launcher All-in-One: nó sẽ tự động:
  1. Kiểm tra GitHub và cập nhật mã nguồn nếu có phiên bản mới
  2. Kiểm tra Node.js (nếu chưa có hoặc phiên bản cũ, sẽ hỏi bạn cài từ package manager hoặc tải trực tiếp từ [nodejs.org](https://nodejs.org/en/download))
  3. Hỏi bạn chọn package manager hệ thống (apt, dnf, yum, pacman, zypper) để cài thư viện Electron
  4. Cài đặt các thư viện hệ thống cần thiết (có thể yêu cầu mật khẩu `sudo`)
  5. Cài đặt npm packages
  6. Tạo icon ứng dụng
  7. Biên dịch mã nguồn TypeScript
  8. Khởi động ứng dụng Electron

- Nếu chọn cài Node.js từ package manager, bạn có thể cần mật khẩu `sudo` tùy hệ điều hành:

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

### Sử dụng ứng dụng
1. Dán **Token Discord** của bạn vào ô nhập (hỗ trợ nút **Dán** tự động trích xuất từ bộ nhớ tạm).
2. *(Tuỳ chọn)* Nhập **Webhook URL** nếu muốn nhận thông báo qua Discord khi hoàn thành quest.
3. Bấm **Bắt đầu** và theo dõi tiến trình thực hiện.
4. Bấm **Dừng** bất cứ lúc nào nếu muốn tạm dừng.
5. Bấm nút chuyển ngôn ngữ ở góc phải trên để đổi giữa tiếng Việt và tiếng Anh.

---

## 2. Cách lấy token Discord cá nhân

> **Bảo mật tài khoản:** Token đại diện cho quyền truy cập tài khoản của bạn. Tuyệt đối không chia sẻ token cho người khác. Nếu nghi ngờ lộ token, hãy đổi mật khẩu Discord ngay để vô hiệu hoá token cũ.

Cách lấy token qua trình duyệt (Chrome, Edge, Brave...):

1. Truy cập [discord.com/app](https://discord.com/app) và đăng nhập tài khoản Discord.
2. Bấm phím **F12** (hoặc `Ctrl + Shift + I`) để mở Công cụ cho nhà phát triển.
3. Chuyển sang tab **Console**.
4. Dán script vào rồi nhấn Enter:
```javascript
window.webpackChunkdiscord_app.push([
	[Symbol()],
	{},
	req => {
		if (!req.c) return;
		for (let m of Object.values(req.c)) {
			try {
				if (!m.exports || m.exports === window) continue;
				if (m.exports?.getToken) return copy(m.exports.getToken());
				for (let ex in m.exports) {
					if (m.exports?.[ex]?.getToken && m.exports[ex][Symbol.toStringTag] !== 'IntlMessagesProxy') return copy(m.exports[ex].getToken());
				}
			} catch {}
		}
	},
]);
window.webpackChunkdiscord_app.pop();
console.log('%cWorked!', 'font-size: 50px');
console.log(`%cYou now have your token in the clipboard!`, 'font-size: 16px');
```
5. Token sẽ được copy vào bộ nhớ tạm, dán vào ô Token Discord của AutoQuest.

---

## 3. Các loại nhiệm vụ được hỗ trợ

| Loại nhiệm vụ | Cơ chế xử lý |
| :--- | :--- |
| `WATCH_VIDEO` / `WATCH_VIDEO_ON_MOBILE` | Giả lập xem video tiến độ nhanh |
| `PLAY_ON_DESKTOP` | Giả lập chơi game trên máy tính (tín hiệu heartbeat định kỳ) |
| `PLAY_ON_XBOX` / `PLAY_ON_PLAYSTATION` | Giả lập chơi game trên Console |
| `PLAY_ACTIVITY` | Giả lập hoạt động cuộc gọi thoại |
| `ACHIEVEMENT_IN_ACTIVITY` | Cấp quyền và xác nhận hoàn thành thành tựu |
| `STREAM_ON_DESKTOP` | *Không hỗ trợ tự động (cần mở Discord chia sẻ màn hình thủ công)* |

---

## 4. Đóng gói cho Linux (tùy chọn)

Nếu muốn đóng gói thành file phân phối (AppImage, deb, tar.gz):

```bash
npm run build:linux
```

File đầu ra sẽ nằm trong thư mục `release/`.

---

## 5. Giấy phép

Dự án được phân phối dưới giấy phép **GPL-3.0**. Chi tiết xem tại file `LICENSE`.

Vì đây là phần mềm mã nguồn mở (GPL-3.0), bạn có quyền tự do:
- Sử dụng phần mềm cho bất kỳ mục đích nào
- Nghiên cứu cách nó hoạt động và thay đổi nó
- Phân phối bản sao
- Phân phối các bản sao của bản đã thay đổi

Tuy nhiên, vì bản quyền GPL, mọi bản phân phối hoặc bản sửa đổi cũng phải được cấp lại theo giấy phép GPL-3.0 và cung cấp mã nguồn kèm theo.

---

## 6. Liên hệ & Đóng góp

Nếu bạn muốn đóng góp vào phiên bản Linux này, vui lòng mở **báo cáo lỗi** hoặc gửi **yêu cầu kéo** trên repository này.

Mã nguồn gốc: https://github.com/tiendung-c/AutoQuest

---

> [!LƯU Ý]
> Việc tự động hoá trên tài khoản Discord có thể vi phạm Điều khoản dịch vụ của Discord. Chỉ sử dụng trên tài khoản phụ và tự chịu trách nhiệm.
