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

echo "[1/5] Kiem tra va cai dat cac thu vien phu dependencies..."
if [ ! -d node_modules ]; then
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

echo "[2/5] Tao icon ung dung..."
node tools/make-icon.js || true

echo "[3/5] Bien dich ma nguon bot (TypeScript)..."
npm run build:bot

echo "[4/5] Khoi dong ung dung AutoQuest..."
echo ""

ELECTRON_BIN="node_modules/.bin/electron"
if [ ! -x "$ELECTRON_BIN" ]; then
    ELECTRON_BIN="node_modules/electron/dist/electron"
fi

exec "$ELECTRON_BIN" .
