# CostLike downloads

[CostLike](https://costlike.com) is a desktop app that shows what your cloud costs. It runs on
Windows, macOS and Linux.

This repository holds the installers and the release notes. The app's source code is not here, and
the "Source code" archives GitHub adds to each release contain only this page.

## Get the app

The easiest way is [costlike.com/download](https://costlike.com/download), which offers the right
file for your computer. Every version is also under
[Releases](https://github.com/cloudcertainty/costlike-app-download/releases).

| Computer | File |
|---|---|
| Windows (Intel or AMD) | `CostLike-<version>-x64-setup.exe` |
| Windows (ARM) | `CostLike-<version>-arm64-setup.exe` |
| macOS (Apple silicon) | `CostLike-<version>-arm64.dmg` |
| macOS (Intel) | `CostLike-<version>-x64.dmg` |
| Linux (x86-64) | `CostLike-<version>-x86_64.AppImage` or `CostLike-<version>-amd64.deb` |
| Linux (ARM64) | `CostLike-<version>-arm64.AppImage` or `CostLike-<version>-arm64.deb` |

## Check a file

Each release has a `SHA256SUMS.txt`. Compare it with the file you downloaded:

```bash
# macOS
shasum -a 256 CostLike-*
# Linux
sha256sum CostLike-*
```

```powershell
# Windows
Get-FileHash .\CostLike-*-setup.exe -Algorithm SHA256
```

## Help

The guides are at [docs.costlike.com](https://docs.costlike.com). For anything else, write to
[support@costlike.com](mailto:support@costlike.com).

CostLike is commercial software. Its use is covered by the
[terms](https://costlike.com/terms).
