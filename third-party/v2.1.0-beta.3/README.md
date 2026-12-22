# Third-party software for Aurum Beta 2.1.0-beta.3

[Download supplementary third-party notices](third-party-notices.zip) for JavaScript, Python and Windows dependencies. The installation also includes Electron and Chromium license files. The [release](https://github.com/Zenetusken/Aurum-Releases/releases/tag/v2.1.0-beta.3) provides a software inventory in SPDX format.

TradingView Lightweight Charts™<br>
Copyright (с) 2025 TradingView, Inc. [www.tradingview.com](https://www.tradingview.com/)

Portions of this software are copyright © 2026 The FreeType Project (www.freetype.org). All rights reserved.

## Poppler PDF utility

Aurum calls the standalone Poppler `pdftotext.exe` command for PDF import. The Windows utility and `poppler.dll` come from Poppler 26.09.0, conda-forge Windows x64 build `h924501e_0`, distributed by [poppler-windows v26.09.0-0](https://github.com/oschwartz10612/poppler-windows/releases/tag/v26.09.0-0). Aurum uses these binaries unchanged. The conda package identifies the license as GPL-2.0-or-later. See [COPYING](COPYING).

* [Download the corresponding Poppler source](poppler-26.09.0.tar.xz)
* [Download the Windows build recipe, configuration, patches and installation scripts](poppler-build.zip)
* [Upstream source archive](https://poppler.freedesktop.org/poppler-26.09.0.tar.xz)
* [Conda package used for comparison](https://conda.anaconda.org/conda-forge/win-64/poppler-26.09.0-h924501e_0.conda)

For a Windows build, extract the recipe archive. The rendered package recipe in `recipe/meta.yaml` records the exact source hash, patch sequence and dependencies. The parent recipe in `recipe/parent/` contains the four patches and Windows build and install scripts. Use conda-build with the conda-forge channel on Windows x64 and the parent recipe directory. To build from the local source archive, point the parent recipe’s source URL to that file and retain the SHA-256 check. See `bld.bat` for the compiler and CMake options.

| File | SHA-256 |
| --- | --- |
| poppler-26.09.0.tar.xz | `8059eadb6805340768f138c465b57f8164c92b4a0773c37ef031ea6c0d987b2e` |
| poppler-build.zip | `4817aa273dfd4eb1ab7f7c59d8c311b229f71a83139fbb7cf29474e6dc0f9c84` |
| third-party-notices.zip | `4f792296773aa063ac819ccfd397f68c31886bbe7e5ca49e313c148bc2a96806` |
