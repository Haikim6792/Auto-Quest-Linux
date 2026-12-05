#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "========================================"
echo "  AutoQuest - Linux Launcher"
echo "========================================"
echo ""

# Kiem tra Node.js
if ! command -v node &>/dev/null; then
    echo "Khong tim thay Node.js. Vui long cai dat Node.js 24+ truoc."
    echo "  Ubuntu/Debian: sudo apt update && sudo apt install -y nodejs npm"
    echo "  Hoac tai tu: https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v | sed 's/v//' | cut -d. -f1)
if [ "$NODE_VERSION" -lt 24 ]; then
    echo "Canh bao: Node.js hien tai la v$(node -v). Khuyen khich dung Node.js 24+."
fi

# =====================================================================
# MENU CHON QUAN LY GOI HE THONG
# =====================================================================
echo "========================================"
echo "  Chon quan ly goi he thong (Package Manager)"
echo "========================================"
echo ""
echo "1) apt        (Ubuntu, Debian, Linux Mint, ...)"
echo "2) dnf        (Fedora, RHEL 8+, ...)"
echo "3) yum        (RHEL 7, CentOS, ...)"
echo "4) pacman     (Arch Linux, Manjaro, ...)"
echo "5) zypper     (openSUSE, ...)"
echo "6) Bo qua     (Khong cai dat thu vien he thong)"
echo ""

read -p "Nhap lua chon [1-6]: " PKG_CHOICE
echo ""

case "$PKG_CHOICE" in
    1) PKG_MANAGER="apt" ;;
    2) PKG_MANAGER="dnf" ;;
    3) PKG_MANAGER="yum" ;;
    4) PKG_MANAGER="pacman" ;;
    5) PKG_MANAGER="zypper" ;;
    6) PKG_MANAGER="skip" ;;
    *) echo "Lua chon khong hop le. Mac dinh bo qua cai dat thu vien he thong."; PKG_MANAGER="skip" ;;
esac

# Cau lenh cai dat goi he thong theo tung quan ly
install_system_pkgs() {
    local pkgs="$*"
    case "$PKG_MANAGER" in
        apt)
            # libasound2 la goi ao tren Ubuntu 24.04, thay bang libasound2t64
            pkgs=$(echo "$pkgs" | sed 's/libasound2/libasound2t64/g')
            sudo apt-get update -y && sudo apt-get install -y $pkgs || true
            ;;
        dnf)
            sudo dnf install -y $pkgs || true
            ;;
        yum)
            sudo yum install -y $pkgs || true
            ;;
        pacman)
            sudo pacman -Sy --needed --noconfirm $pkgs || true
            ;;
        zypper)
            sudo zypper install -y $pkgs || true
            ;;
        *)
            echo "Khong the tu dong cai dat goi he thong. Vui long cai dat thu cong: $pkgs"
            return 1
            ;;
    esac
}

echo "========================================"
echo "  Quet cac goi can thiet he thong"
echo "========================================"
echo ""

# Cac thu vien can thiet de chay Electron tren Linux
ELECTRON_LIBS="libgtk-3-0 libnss3 libxss1 libxtst6 libatk1.0-0 libcairo2 libgbm1 libasound2"

MISSING_LIBS=""
for lib in $ELECTRON_LIBS; do
    # Kiem tra thu vien co ton tai khong (dpkg/ldconfig)
    # libasound2 la goi ao tren Ubuntu 24.04, kiem tra libasound2t64 thay the
    check_lib="$lib"
    if [ "$lib" = "libasound2" ]; then
        check_lib="libasound2t64"
    fi
    if command -v dpkg-query &>/dev/null; then
        if ! dpkg-query -W -f='${Status}' "$check_lib" 2>/dev/null | grep -q "ok installed"; then
            MISSING_LIBS="$MISSING_LIBS $lib"
        fi
    elif command -v ldconfig &>/dev/null; then
        if ! ldconfig -p 2>/dev/null | grep -q "$lib"; then
            MISSING_LIBS="$MISSING_LIBS $lib"
        fi
    fi
done

if [ "$PKG_MANAGER" = "skip" ]; then
    echo "Bo qua cai dat thu vien he thong theo lua chon cua ban."
elif [ -n "$MISSING_LIBS" ]; then
    echo "Da phat hien cac thu vien he thong chua cai dat:$MISSING_LIBS"
    echo ""
    read -p "Ban co muon tu dong cai dat cac thu vien nay? (can mat khau sudo) [y/N]: " AUTO_INSTALL
    echo ""
    if [[ "$AUTO_INSTALL" =~ ^[Yy]$ ]]; then
        if [ "$PKG_MANAGER" = "skip" ] || [ "$PKG_MANAGER" = "" ]; then
            echo "Chua chon quan ly goi he thong. Vui long cai dat thu cong: $MISSING_LIBS"
        else
            echo "Dang cai dat cac thu vien he thong..."
            install_system_pkgs $MISSING_LIBS || {
                echo "Cai dat that hoac bi loi. Ban co the tiep tuc, nhung app co the khong chay dung."
            }
        fi
    else
        echo "Bo qua cai dat thu vien he thong. App co the khong chay neu thieu thu vien."
    fi
else
    echo "Tat ca thu vien he thong can thiet da duoc cai dat."
fi

echo ""
echo "========================================"
echo "  Kiem tra va cai dat cac thu vien phu dependencies"
echo "========================================"
echo ""

if [ ! -d node_modules ]; then
    echo "Chua co node_modules. Dang cai dat npm packages..."
    npm install --foreground-scripts
else
    echo "node_modules da ton co, bo qua cai dat."
fi

# Dam bao nhi phan Electron duoc tai ve (postinstall co the bi bloc)
ELECTRON_DIST="node_modules/electron/dist"
if [ ! -f "$ELECTRON_DIST/electron" ]; then
    echo "Da phat hien chua cai dat nhi phan Electron. Dang tai ve..."
    cd node_modules/electron && node install.js || true
    cd "$SCRIPT_DIR"
fi

# Dam bao nhi phan co quyen thuc thi
if [ -f "$ELECTRON_DIST/electron" ]; then
    chmod +x "$ELECTRON_DIST/electron" 2>/dev/null || true
fi

# Dam bao path.txt chuan khong ky tu xuong dong
if [ -f "node_modules/electron/path.txt" ]; then
    printf 'electron' > node_modules/electron/path.txt 2>/dev/null || true
fi

echo ""
echo "========================================"
echo "  Tao icon ung dung"
echo "========================================"
echo ""
node tools/make-icon.js || true

echo ""
echo "========================================"
echo "  Bien dich ma nguon bot (TypeScript)"
echo "========================================"
echo ""
npm run build:bot

echo ""
echo "========================================"
echo "  Kiem tra cap nhat tu GitHub"
echo "========================================"
echo ""

if git rev-parse --is-inside-work-tree &>/dev/null 2>&1; then
    REMOTE_URL=$(git remote get-url origin 2>/dev/null || echo "")
    if [ -n "$REMOTE_URL" ]; then
        echo "Dang kiem tra cap nhat moi tu GitHub..."
        git fetch origin --quiet 2>/dev/null || true
        LOCAL=$(git rev-parse HEAD 2>/dev/null || echo "")
        REMOTE=$(git rev-parse @{u} 2>/dev/null || echo "")
        BASE=$(git merge-base HEAD @{u} 2>/dev/null || echo "")

        if [ "$LOCAL" = "$REMOTE" ]; then
            echo "Ban dang su dung phien ban moi nhat."
        elif [ "$LOCAL" = "$BASE" ]; then
            echo "Tim thay phien ban moi tren GitHub. Dang cap nhat..."
            # Luu thanh phan da sua doi neu co
            if ! git diff --quiet 2>/dev/null || ! git diff --cached --quiet 2>/dev/null; then
                echo "Phat hien file da sua doi luoc tam. Dang luu tam (stash)..."
                git stash push -m "AutoQuest auto-update stash $(date)" 2>/dev/null || true
            fi
            git pull --ff-only origin main 2>/dev/null || {
                echo "Khong the tu dong cap nhat. Vui long kiem tra loi git loi xung dot."
            }
            echo "Da cap nhat xong. Dang bien dich lai ma nguon..."
            npm run build:bot 2>/dev/null || true
        else
            echo "Ban chuan phat trien phien ban ro nhieu khac remote. Bo qua tu dong cap nhat."
        fi
    else
        echo "Chua cau hinh remote GitHub. Bo qua kiem tra cap nhat."
    fi
else
    echo "Khong phai thu muc git. Bo qua kiem tra cap nhat."
fi

echo ""
echo "========================================"
echo "  Khoi dong ung dung AutoQuest"
echo "========================================"
echo ""

ELECTRON_BIN="node_modules/.bin/electron"
if [ ! -x "$ELECTRON_BIN" ]; then
    ELECTRON_BIN="node_modules/electron/dist/electron"
fi

exec "$ELECTRON_BIN" .
