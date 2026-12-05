#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# =====================================================================
# BIEN TOAN CUC
# =====================================================================
NODE_MIN_MAJOR=24
NODE_DOWNLOAD_URL="https://nodejs.org/dist"
NODE_ARCH="$(uname -m)"
case "$NODE_ARCH" in
    x86_64) NODE_ARCH="x64" ;;
    aarch64|arm64) NODE_ARCH="arm64" ;;
    *) NODE_ARCH="x64" ;;
esac

echo "========================================"
echo "  AutoQuest - All-in-One Linux Launcher"
echo "========================================"
echo ""

# =====================================================================
# HAM HOTRO
# =====================================================================
detect_pkg_manager() {
    if command -v apt-get &>/dev/null; then echo "apt"; return; fi
    if command -v dnf &>/dev/null; then echo "dnf"; return; fi
    if command -v yum &>/dev/null; then echo "yum"; return; fi
    if command -v pacman &>/dev/null; then echo "pacman"; return; fi
    if command -v zypper &>/dev/null; then echo "zypper"; return; fi
    echo "unknown"
}

install_system_pkgs() {
    local pkgs="$*"
    case "$PKG_MANAGER" in
        apt)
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
            echo "  Khong the tu dong cai dat goi he thong. Vui long cai dat thu cong: $pkgs"
            return 1
            ;;
    esac
}

download_file() {
    local url="$1" out="$2"
    if command -v curl &>/dev/null; then
        curl -fL --retry 3 --connect-timeout 30 -o "$out" "$url"
    elif command -v wget &>/dev/null; then
        wget -q --tries=3 --timeout=30 -O "$out" "$url"
    else
        echo "  Khong tim thay curl hoac wget de tai file."
        return 1
    fi
}

# =====================================================================
# BUOC 0: CAP NHAT TU GITHUB
# =====================================================================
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
            echo "  Ban dang su dung phien ban moi nhat."
        elif [ "$LOCAL" = "$BASE" ]; then
            echo "  Tim thay phien ban moi tren GitHub. Dang cap nhat..."
            if ! git diff --quiet 2>/dev/null || ! git diff --cached --quiet 2>/dev/null; then
                echo "  Phat hien file da sua doi luoc tam. Dang luu tam (stash)..."
                git stash push -m "AutoQuest auto-update stash $(date)" 2>/dev/null || true
            fi
            git pull --ff-only origin main 2>/dev/null || {
                echo "  Khong the tu dong cap nhat. Vui long kiem tra loi git loi xung dot."
            }
            echo "  Da cap nhat xong. Dang bien dich lai ma nguon..."
            npm run build:bot 2>/dev/null || true
        else
            echo "  Ban chuan phat trien phien ban ro nhieu khac remote. Bo qua tu dong cap nhat."
        fi
    else
        echo "  Chua cau hinh remote GitHub. Bo qua kiem tra cap nhat."
    fi
else
    echo "  Khong phai thu muc git. Bo qua kiem tra cap nhat."
fi

echo ""
echo "========================================"
echo "  Kiem tra va cai dat Node.js"
echo "========================================"
echo ""

# =====================================================================
# BUOC 1: KIEM TRA NODE.JS
# =====================================================================
NODE_FOUND=false
if command -v node &>/dev/null; then
    NODE_VER_FULL=$(node -v 2>/dev/null | sed 's/v//')
    NODE_VER_MAJOR=$(echo "$NODE_VER_FULL" | cut -d. -f1)
    if [ "$NODE_VER_MAJOR" -ge "$NODE_MIN_MAJOR" ] 2>/dev/null; then
        echo "  Node.js da ton tai: v$NODE_VER_FULL (du v$NODE_MIN_MAJOR+)"
        NODE_FOUND=true
    else
        echo "  Node.js hien tai: v$NODE_VER_FULL (can v$NODE_MIN_MAJOR+). Dang cai dat lai..."
    fi
else
    echo "  Chua tim thay Node.js. Dang cai dat..."
fi

if [ "$NODE_FOUND" = false ]; then
    echo ""
    echo "  Chon phuong thuc cai dat Node.js:"
    echo "  1) Tu nguon goc he thong (apt/dnf/pacman/...)"
    echo "  2) Tai tu nodejs.org (khong can quyen root)"
    echo ""
    read -p "Nhap lua chon [1-2]: " NODE_INSTALL_CHOICE
    echo ""

    case "$NODE_INSTALL_CHOICE" in
        1)
            PKG_MANAGER=$(detect_pkg_manager)
            case "$PKG_MANAGER" in
                apt)
                    echo "  Dang cai dat Node.js qua apt..."
                    sudo apt-get update -y || true
                    # Thay bo NodeSource de lay Node 24
                    if ! command -v curl &>/dev/null; then sudo apt-get install -y curl gnupg ca-certificates || true; fi
                    curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash - || true
                    sudo apt-get install -y nodejs || true
                    ;;
                dnf)
                    sudo dnf install -y nodejs npm || true
                    ;;
                yum)
                    sudo yum install -y nodejs npm || true
                    ;;
                pacman)
                    sudo pacman -Sy --needed --noconfirm nodejs npm || true
                    ;;
                zypper)
                    sudo zypper install -y nodejs npm || true
                    ;;
                *)
                    echo "  Khong xac dinh duoc quan ly goi he thong."
                    ;;
            esac
            ;;
        2|*)
            # Tai nhi phan tu nodejs.org
            echo "  Dang tim phien ban Node.js $NODE_MIN_MAJOR LTS moi nhat..."
            LATEST_NODE_VER=""
            if command -v curl &>/dev/null; then
                LATEST_NODE_VER=$(curl -sL "https://nodejs.org/dist/index.json" 2>/dev/null | grep -o '"v[0-9]*\.[0-9]*\.[0-9]*"' | sort -V | tail -1 | tr -d '"' || echo "")
            elif command -v wget &>/dev/null; then
                LATEST_NODE_VER=$(wget -qO- "https://nodejs.org/dist/index.json" 2>/dev/null | grep -o '"v[0-9]*\.[0-9]*\.[0-9]*"' | sort -V | tail -1 | tr -d '"' || echo "")
            fi

            # Neu khong lay duoc danh sach, dung mac dinh v24 LTS
            if [ -z "$LATEST_NODE_VER" ]; then
                LATEST_NODE_VER="v24.9.1"
            fi

            # Neu phien ban duoc lay khong bat dau bang v24, thuc hien loc
            NODE_VER_MAJOR_FROM_LATEST=$(echo "$LATEST_NODE_VER" | sed 's/v//' | cut -d. -f1)
            if [ "$NODE_VER_MAJOR_FROM_LATEST" -lt "$NODE_MIN_MAJOR" ] 2>/dev/null; then
                LATEST_NODE_VER="v24.9.1"
            fi

            NODE_TAR="node-${LATEST_NODE_VER}-linux-${NODE_ARCH}.tar.xz"
            NODE_URL="${NODE_DOWNLOAD_URL}/${LATEST_NODE_VER}/${NODE_TAR}"
            NODE_INSTALL_DIR="$HOME/.local/autoquest-nodejs"
            NODE_TAR_PATH="/tmp/${NODE_TAR}"

            echo "  Dang tai Node.js ${LATEST_NODE_VER} ($NODE_ARCH) tu $NODE_URL ..."
            mkdir -p "$NODE_INSTALL_DIR"
            if download_file "$NODE_URL" "$NODE_TAR_PATH"; then
                echo "  Dang giai nen Node.js..."
                tar -xJf "$NODE_TAR_PATH" -C "$NODE_INSTALL_DIR" --strip-components=1 2>/dev/null || {
                    echo "  Giai nen that bai. Thu phuong phap khac..."
                    mkdir -p "$NODE_INSTALL_DIR/tmp"
                    tar -xJf "$NODE_TAR_PATH" -C "$NODE_INSTALL_DIR/tmp" 2>/dev/null || true
                    # Tim thu muc node truc tiep
                    FOUND_DIR=$(find "$NODE_INSTALL_DIR/tmp" -maxdepth 1 -type d -name "node-*" | head -1)
                    if [ -n "$FOUND_DIR" ]; then
                        cp -a "$FOUND_DIR/." "$NODE_INSTALL_DIR/" 2>/dev/null || true
                    fi
                    rm -rf "$NODE_INSTALL_DIR/tmp" 2>/dev/null || true
                }
                rm -f "$NODE_TAR_PATH" 2>/dev/null || true

                # Cap nhat PATH cho session hien tai
                export PATH="$NODE_INSTALL_DIR/bin:$PATH"

                # Cap nhat ~/.bashrc hoac ~/.profile de luu ket qua
                PROFILE_FILE="$HOME/.bashrc"
                if [ ! -f "$PROFILE_FILE" ]; then PROFILE_FILE="$HOME/.profile"; fi
                if ! grep -q "autoquest-nodejs" "$PROFILE_FILE" 2>/dev/null; then
                    echo "" >> "$PROFILE_FILE"
                    echo "# AutoQuest Node.js path" >> "$PROFILE_FILE"
                    echo "export PATH=\"$NODE_INSTALL_DIR/bin:\$PATH\"" >> "$PROFILE_FILE"
                fi

                echo "  Da cai dat Node.js tai $NODE_INSTALL_DIR"
            else
                echo "  Khong tai duoc Node.js tu nodejs.org. Vui long cai dat Node.js thu cong tai:"
                echo "    https://nodejs.org/en/download"
                exit 1
            fi
            ;;
    esac
fi

# Xac minh lai Node.js sau khi cai dat
if command -v node &>/dev/null; then
    NODE_VER_FULL=$(node -v 2>/dev/null | sed 's/v//')
    NODE_VER_MAJOR=$(echo "$NODE_VER_FULL" | cut -d. -f1)
    if [ "$NODE_VER_MAJOR" -ge "$NODE_MIN_MAJOR" ] 2>/dev/null; then
        echo "  Node.js san sang: v$NODE_VER_FULL"
    else
        echo "  Canh bao: Node.js v$NODE_VER_FULL khong du v$NODE_MIN_MAJOR. App co the khong chay dung."
    fi
else
    echo "  Loi: Chua cai dat duoc Node.js. Vui long cai dat thu cong tai https://nodejs.org/en/download"
    exit 1
fi

echo ""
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

# =====================================================================
# BUOC 2: KIEM TRA THU VIEN HE THONG CHO ELECTRON
# =====================================================================
echo ""
echo "========================================"
echo "  Quet cac goi can thiet he thong"
echo "========================================"
echo ""

ELECTRON_LIBS="libgtk-3-0 libnss3 libxss1 libxtst6 libatk1.0-0 libcairo2 libgbm1 libasound2"

MISSING_LIBS=""
for lib in $ELECTRON_LIBS; do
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
    echo "  Bo qua cai dat thu vien he thong theo lua chon cua ban."
elif [ -n "$MISSING_LIBS" ]; then
    echo "  Da phat hien cac thu vien he thong chua cai dat:$MISSING_LIBS"
    echo ""
    read -p "Ban co muon tu dong cai dat cac thu vien nay? (can mat khau sudo) [y/N]: " AUTO_INSTALL
    echo ""
    if [[ "$AUTO_INSTALL" =~ ^[Yy]$ ]]; then
        if [ "$PKG_MANAGER" = "skip" ] || [ "$PKG_MANAGER" = "" ]; then
            echo "  Chua chon quan ly goi he thong. Vui long cai dat thu cong: $MISSING_LIBS"
        else
            echo "  Dang cai dat cac thu vien he thong..."
            install_system_pkgs $MISSING_LIBS || {
                echo "  Cai dat that hoac bi loi. Ban co the tiep tuc, nhung app co the khong chay dung."
            }
        fi
    else
        echo "  Bo qua cai dat thu vien he thong. App co the khong chay neu thieu thu vien."
    fi
else
    echo "  Tat ca thu vien he thong can thiet da duoc cai dat."
fi

echo ""
echo "========================================"
echo "  Kiem tra va cai dat cac thu vien phu dependencies"
echo "========================================"
echo ""

if [ ! -d node_modules ]; then
    echo "  Chua co node_modules. Dang cai dat npm packages..."
    npm install --foreground-scripts
else
    echo "  node_modules da ton co, bo qua cai dat."
fi

# Dam bao nhi phan Electron duoc tai ve (postinstall co the bi bloc)
ELECTRON_DIST="node_modules/electron/dist"
if [ ! -f "$ELECTRON_DIST/electron" ]; then
    echo "  Da phat hien chua cai dat nhi phan Electron. Dang tai ve..."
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
echo "  Khoi dong ung dung AutoQuest"
echo "========================================"
echo ""

ELECTRON_BIN="node_modules/.bin/electron"
if [ ! -x "$ELECTRON_BIN" ]; then
    ELECTRON_BIN="node_modules/electron/dist/electron"
fi

exec "$ELECTRON_BIN" .
