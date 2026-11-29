#!/usr/bin/env bash
# 本地预览：首次运行自动安装依赖，然后启动开发服务器并尝试打开浏览器。
set -euo pipefail
cd "$(dirname "$0")"

# 关闭 Astro 遥测，避免首次运行往 ~/.config 写配置。
export ASTRO_TELEMETRY_DISABLED=1

if ! command -v node >/dev/null 2>&1; then
  echo "[错误] 没有找到 Node.js。"
  echo "请先安装 Node.js 22.23.4 或更高版本：https://nodejs.org/"
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "首次运行，正在安装依赖，可能需要几分钟..."
  npm install
fi

url="http://127.0.0.1:4321"
echo "正在启动：$url"
echo "浏览器会在几秒后自动打开；按 Ctrl+C 停止服务。"

# 无图形环境时 xdg-open 会失败，忽略即可。
(
  sleep 5
  if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$url" >/dev/null 2>&1 || true
  fi
) &

exec npm run dev -- --host 127.0.0.1 --port 4321
