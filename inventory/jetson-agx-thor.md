# Hardware Inventory: NVIDIA Jetson AGX Thor Developer Kit

- **Captured:** 2026-12-26 (read-only SSH discovery)
- **Sanitized:** hostname, username, IPs, MACs, serials and private image names removed
- **Machine-readable copy:** [`jetson-agx-thor.json`](./jetson-agx-thor.json)

## Hardware

| Item | Value |
|---|---|
| Model | NVIDIA Jetson AGX Thor Developer Kit (p4071-0000 + p3834-0008) |
| SoC | tegra264 |
| CPU | 14 × Arm cores, aarch64, 1 cluster, up to 2601 MHz; SVE2, BF16, I8MM |
| GPU | NVIDIA Thor, driver 580.00, CUDA driver API 13.0 |
| Memory | 128 GB unified LPDDR5X (122 GiB reported usable), no swap |
| Storage | 1 TB NVMe, ext4 root (937G, 24% used) |
| Networking | 4× MGBE, 1× PCIe Ethernet, Wi‑Fi, 4× CAN, USB device mode |
| Cameras | None attached |

## Software

| Component | Version | Notes |
|---|---|---|
| OS | Ubuntu 24.04.3 LTS | |
| Kernel | 6.8.12-tegra | OOT kernel variant |
| Jetson Linux | **R38.2.0** | JetPack 7.0 base |
| `nvidia-jetpack` meta-package | **Not installed** | 7.0-b128 available in apt |
| CUDA toolkit (host) | **Not installed** | `libcuda.so` driver present; no `nvcc` |
| cuDNN / TensorRT (host) | **Not installed** | |
| Python | 3.12.3 | |
| PyTorch (host) | 2.9.0**+cpu** | `torch.cuda.is_available() == False` |
| Ultralytics | 8.3.223 | Host torch has no CUDA, so it runs CPU-only |

## Containers

| Component | Version |
|---|---|
| Docker Engine | 28.5.1 |
| Docker Compose | v2.40.2 |
| containerd / runc | 1.7.28 / 1.3.0 |
| NVIDIA Container Toolkit | 1.18.0-rc.4 (release candidate) |
| Default runtime | `nvidia` (mode `auto`) |
| CDI specs | Not generated |
| GPU-in-container | ✅ `nvidia-smi` sees *NVIDIA Thor* inside `cuda:13.0.0-devel-ubuntu24.04` |

Public images already on the device: `nvcr.io/nvidia/cuda:13.0.0-devel-ubuntu24.04`, `nvcr.io/nvidia/pytorch:25.08-py3` (21.9 GB), `docker/model-runner:latest-cuda`, `ubuntu:22.04`, plus 17 dangling layers.

## Power & thermal

- nvpmodel modes: `0 = MAXN`, `1 = 120W` (**current, default**)
- Idle draw: VIN ≈ 27.8 W, GPU rail ≈ 8.3 W, CPU/SOC rail ≈ 7.1 W
- Idle temps: tj ≈ 43 °C, GPU ≈ 42.7 °C
- Tools: `tegrastats` ✅, `nvpmodel` ✅, `jetson_clocks` ✅ (needs sudo), `jtop` ❌
