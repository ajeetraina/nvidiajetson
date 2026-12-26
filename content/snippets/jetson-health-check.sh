#!/usr/bin/env bash
# jetson-health-check.sh: one-screen summary of a Jetson's state. Read-only.
set -u
model=$(tr -d '\0' </proc/device-tree/model 2>/dev/null || echo unknown)
l4t=$(head -1 /etc/nv_tegra_release 2>/dev/null | sed -E 's/^# R([0-9]+) \(release\), REVISION: ([0-9.]+).*/\1.\2/')
jp=$(dpkg-query -W -f='${Version}' nvidia-jetpack 2>/dev/null || echo "not installed")
mode=$(nvpmodel -q 2>/dev/null | head -1 | sed 's/NV Power Mode: //')
mem=$(free -h | awk '/^Mem:/ {print $3 " used / " $2 " total"}')
disk=$(df -h / | awk 'NR==2 {print $4 " free of " $2}')
gpu=$(nvidia-smi --query-gpu=name,driver_version --format=csv,noheader 2>/dev/null || echo "nvidia-smi unavailable")
echo "Model        : $model"
echo "Jetson Linux : R$l4t"
echo "JetPack pkg  : $jp"
echo "Power mode   : ${mode:-unknown}"
echo "GPU          : $gpu"
echo "Memory       : $mem"
echo "Root disk    : $disk"
echo "Temperatures :"
for z in /sys/class/thermal/thermal_zone*; do
  printf '  %-15s %5.1f C\n' "$(cat "$z/type")" "$(awk '{print $1/1000}' "$z/temp")"
done
