# Third-party software for Aurum Beta for Linux x64

[Download supplementary notices](third-party-notices.zip) for JavaScript, Python and Linux components. The installation includes Electron and Chromium notices. The [v2.1.0-linux-beta.1 release](https://github.com/Zenetusken/Aurum-Releases/releases/tag/v2.1.0-linux-beta.1) includes a software inventory in SPDX format. The Linux package manager supplies Poppler.

TradingView Lightweight Charts™<br>
Copyright (с) 2025 TradingView, Inc. [www.tradingview.com](https://www.tradingview.com/)

## GNU Readline

The bundled Linux runtime includes GNU Readline 8.2 from Ubuntu 24.04. The library notices and GNU GPL license text are in the notices archive. The source files below come from the [Ubuntu Readline archive](https://archive.ubuntu.com/ubuntu/pool/main/r/readline/).

| File | SHA-256 |
| --- | --- |
| [Source package description](readline_8.2-4build1.dsc) | `442c688eb851652987a0b1a7f85d236c6fa445757f188bc275ec475d0fabf22f` |
| [Readline source](readline_8.2.orig.tar.gz) | `3feb7171f16a84ee82ca18a36d7b9be109a52c04f492a053331d7d1095007c35` |
| [Packaging, build scripts and patches](readline_8.2-4build1.debian.tar.xz) | `d3b4bfa92d0026f5d3f5d2b21e2bf6d8ae163f9ccdebdcef20afde77901c7b70` |

To inspect the source, put all three files in one directory. On a Debian or Ubuntu development system with dpkg-dev installed, run `dpkg-source -x readline_8.2-4build1.dsc`. The source package description lists the build dependencies, and `debian/rules` contains the build instructions.
