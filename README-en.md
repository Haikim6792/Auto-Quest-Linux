# AutoQuest — Linux Version

**AutoQuest** is a desktop application that runs **entirely locally** on your machine, featuring an intuitive **graphical user interface (GUI)** to automatically register and complete active **Discord Quests**. Simply enter your token, click **Start**, and the app will automatically process and update progress in real time.

This is the **Linux version**, launched via the `run.sh` All-in-One script.

---

## 🏷️ Source & Original Author

This project is ported from the original source code by **tiendung-c**:

> 🔗 **Original source:** https://github.com/tiendung-c/AutoQuest

The Linux version retains all core functionality and adds support for running on Linux (AppImage, deb, tar.gz) plus the `run.sh` All-in-One launcher.

---

## ⚠️ Safety Warning & Disclaimer

> **IMPORTANT WARNING.** Automating actions on a Discord user account may violate [Discord's Terms of Service](https://discord.com/terms). Using this application may result in your Discord account being warned, restricted, or permanently banned.
>
> - **Use only on an alt account**, not your main account.
> - **You assume full responsibility** for account risks, data loss, or any consequences arising from using this software.
> - The developer of this Linux version **accepts no liability** for any misuse or violation of Discord's terms.

### Disclaimer

This software is provided **as-is**, without any warranty, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement. To the maximum extent permitted by law, the author or any person who modifies and/or distributes the software under the license terms shall **not be liable** for any damages whatsoever, including general, special, incidental, or consequential damages arising from the use or inability to use the software (including but not limited to loss of data, data inaccuracy, or failure of the software to operate with other programs), even if the author or such party has been advised of the possibility of such damages.

---

## 🌟 Key Features

- 🖥️ **Modern, easy-to-use interface:** No need to configure `.env` files or set up complex environments. Enter your token and run immediately with one click via `run.sh`.
- 📦 **All-in-One Launcher (`run.sh`):** Automatically scans and installs Node.js 24+ (via system package manager or direct download from nodejs.org), installs system libraries for Electron, installs npm packages, generates icons, compiles TypeScript source, and launches the application — all in one command.
- 🔄 **Auto-update:** When running `run.sh`, the app checks GitHub; if a new version is available, it automatically pulls and rebuilds.
- ⚡ **Automatically completes many quest types:**
  - `WATCH_VIDEO` / `WATCH_VIDEO_ON_MOBILE`: Automatically simulates video watching to complete quickly.
  - `PLAY_ON_DESKTOP` / `PLAY_ON_XBOX` / `PLAY_ON_PLAYSTATION`: Automatically sends simulated gameplay signals on PC/Console for the required duration.
  - `PLAY_ACTIVITY` / `ACHIEVEMENT_IN_ACTIVITY`: Automatically completes in-game activities and achievements on Discord.
- 🎁 **Automatic reward claiming:** Automatically claims rewards immediately after completion or claims rewards for previously completed quests.
- 🛡️ **Smart rate-limit handling:** Automatically controls API call frequency so the app does not freeze when Discord limits new quest acceptance.
- 🔒 **Token security:** Tokens are securely encrypted using the system key and are not stored as plain text.
- 🔔 **Discord Webhook support:** Optionally sends automatic notifications to your Discord channel when each quest is completed.

---

## 1. How to Use on Linux

You can run directly from source via `run.sh` (no need to package first, no need to pre-install Node.js):

### System Requirements
- Linux operating system (Ubuntu/Debian/Fedora/Arch/openSUSE...)
- Execute permission on `run.sh`
- Internet connection (to automatically install Node.js and required libraries)

### Steps to Run

```bash
# 1. Navigate to the project directory
cd "yourfolder/yourfolder"

# 2. Grant execute permission to run.sh (first time only)
chmod +x run.sh

# 3. Run the application (run.sh will automatically scan and install everything needed)
bash run.sh
```

Or run directly:

```bash
./run.sh
```

### First Run Notes
- `run.sh` is an All-in-One launcher: it will automatically:
  1. Check GitHub and update source code if a new version is available
  2. Check Node.js (if missing or outdated, it will prompt you to install via package manager or download directly from [nodejs.org](https://nodejs.org/en/download))
  3. Ask you to select your system package manager (apt, dnf, yum, pacman, zypper) to install Electron libraries
  4. Install required system libraries (may require `sudo` password)
  5. Install npm packages
  6. Generate application icons
  7. Compile TypeScript source code
  8. Launch the Electron application

- If you choose to install Node.js via package manager, you may need the `sudo` password depending on your Linux distribution:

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

  Or download directly from [nodejs.org](https://nodejs.org/en/download) if you prefer not to use a package manager.

### Using the Application
1. Paste your **Discord Token** into the input field (supports the **Paste** button to extract automatically from clipboard).
2. *(Optional)* Enter a **Webhook URL** if you want to receive Discord notifications when a quest is completed.
3. Click **Start** and monitor quest progress in real time.
4. Click **Stop** at any time to pause.
5. Click the language toggle button at the top right to switch between English and Vietnamese.

---

## 2. How to Get Your Discord Token

> **Account Security:** Your token represents access to your account. Never share your token with anyone. If you suspect a token leak, change your Discord password immediately to invalidate the old token.

How to get the token via browser (Chrome, Edge, Brave...):

1. Go to [discord.com/app](https://discord.com/app) and log in to your Discord account.
2. Press **F12** (or `Ctrl + Shift + I`) to open Developer Tools.
3. Switch to the **Console** tab.
4. Paste the script below and press Enter:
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
5. The token will be copied to your clipboard. Paste it into the AutoQuest Token field.

---

## 3. Supported Quest Types

| Quest Type | Processing Method |
| :--- | :--- |
| `WATCH_VIDEO` / `WATCH_VIDEO_ON_MOBILE` | Simulates video progress quickly |
| `PLAY_ON_DESKTOP` | Simulates PC gameplay (periodic heartbeat signal) |
| `PLAY_ON_XBOX` / `PLAY_ON_PLAYSTATION` | Simulates gameplay on Console |
| `PLAY_ACTIVITY` | Simulates voice call activity |
| `ACHIEVEMENT_IN_ACTIVITY` | Grants permissions and confirms achievement completion |
| `STREAM_ON_DESKTOP` | *Not supported automatically (must manually share screen in Discord app)* |

---

## 4. Packaging for Linux (Optional)

To package into distribution files (AppImage, deb, tar.gz):

```bash
npm run build:linux
```

Output files will be in the `release/` directory.

---

## 5. License

This project is distributed under the **GPL-3.0 License**. See the `LICENSE` file for details.

As this is open-source software (GPL-3.0), you have the freedom to:
- Use the software for any purpose
- Study how it works and modify it
- Distribute copies
- Distribute copies of your modified versions

However, due to GPL copyright, all distributions or modifications must be re-licensed under GPL-3.0 and include the source code.

---

## 6. Contact & Contributions

If you would like to contribute to this Linux version, please open an **issue** or submit a **pull request** on this repository.

Original source: https://github.com/tiendung-c/AutoQuest

---

> [!NOTE]
> Automating actions on a Discord account may violate Discord's Terms of Service. Use only on alt accounts and at your own risk.
