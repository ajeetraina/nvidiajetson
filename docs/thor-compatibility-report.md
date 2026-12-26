# Jetson AGX Thor Compatibility Report

**Device state:** Jetson Linux R38.2.0 (JetPack 7.0 base), checked 2026-12-26 against NVIDIA's public release pages.

## 1. Version position

| Release | Jetson Linux | CUDA | cuDNN | TensorRT | Status |
|---|---|---|---|---|---|
| JetPack 7.0 | 38.2 / 38.2.1 | 13.0.0 | 9.12.0 | 10.13.2 | **Device is on 38.2.0** |
| JetPack 7.1 | 38.4 | — | — | — | Newer |
| JetPack 7.2 | 39.2 | 13.2.1 | 9.20.0 | 10.16.2 | Adds Orin to JP7 |
| JetPack 7.2.2 | 39.2.2 | 13.2.2 | 9.20.0 | — | Latest listed |

**Consequence for content:** every article must state "Tested on JetPack 7.0 / L4T R38.2.0". Claims about 7.1 and 7.2 stay *Documentation Verified* until the device is upgraded (upgrade needs your approval).

## 2. Thor vs Orin differences

| Area | Orin (JetPack 5/6) | Thor (JetPack 7) | Impact |
|---|---|---|---|
| Ubuntu / kernel | 20.04/22.04, 5.10/5.15 | 24.04, 6.8 | Python 3.12 by default; older wheels break |
| CUDA stack | Jetson-specific (iGPU) | Unified SBSA CUDA 13 | Standard arm64 SBSA CUDA containers work |
| Container tags | `l4t-*`, `-igpu` tags | No `-igpu` tag needed on Thor | `dustynv/*:r36.*` images are **not** valid targets |
| GPU monitoring | `tegrastats`/`jtop`; no `nvidia-smi` | `nvidia-smi` works (no memory stats) | New command content needed |
| Power modes | Many nvpmodel IDs (e.g. 15W/30W/MAXN) | `MAXN` and `120W` only (on this unit) | Orin nvpmodel IDs don't apply |
| jtop | Widely used | Not installed; support for Thor unverified | Mark Experimental until tested |

## 3. Findings and blockers

1. **No host CUDA toolkit, cuDNN or TensorRT.** The `nvidia-jetpack` meta-package isn't installed. GPU work currently runs **only in containers**. Installing it (`sudo apt install nvidia-jetpack`, several GB) needs your approval.
2. **Host PyTorch is CPU-only** (`2.9.0+cpu`). Any host-side Ultralytics/YOLO run would silently use the CPU, which makes for a misleading benchmark. Use `nvcr.io/nvidia/pytorch:25.08-py3` (already present) for GPU work.
3. **NVIDIA Container Toolkit is a release candidate** (1.18.0-rc.4). It works for GPU access. Note it in tutorials.
4. **No CDI spec generated.** Fine with the legacy `nvidia` runtime. `--device nvidia.com/gpu=all` will fail until `nvidia-ctk cdi generate` runs (needs sudo).
5. **sudo needs a password.** Commands such as `jetson_clocks --show` and `nvpmodel -m` can't be validated by automation; they will be run by you, or marked *Documentation Verified*.
6. **No camera attached.** Camera and multimedia commands stay *Not Yet Tested*.
7. **No swap.** 122 GiB of RAM is ample, but note it for large-model experiments.
8. **Disk:** 677 GB free, so lightweight model experiments are safe; 17 dangling images could be pruned later (with approval).

## Sources
- [JetPack 7.0 archive & component versions](https://developer.nvidia.com/embedded/jetpack/downloads/archive-7.0)
- [JetPack 7.0 / Jetson Linux 38.2 announcement](https://forums.developer.nvidia.com/t/jetpack-7-0-jetson-linux-38-2-for-nvidia-jetson-thor-is-now-live/343127)
- [Jetson Linux r38.2 release notes](https://docs.nvidia.com/jetson/archives/r38.2/ReleaseNotes/Jetson_Linux_Release_Notes_r38.2.pdf)
- [JetPack 7.1 archive](https://developer.nvidia.com/embedded/jetpack/downloads/archive-7.1)
- [JetPack 7.2 archive](https://developer.nvidia.com/embedded/jetpack/downloads/archive-7.2)
- [JetPack 7.2.2 archive](https://developer.nvidia.com/embedded/jetpack/downloads/archive-7.2.2)
