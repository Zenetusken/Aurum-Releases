# Aurum desktop

[**Download the Windows x64 beta**](https://zenetusken.github.io/Aurum-Releases/beta/) · [macOS](#macos) · [Linux](#linux) · [First launch](#start-with-a-demo) · [Release history](https://github.com/Zenetusken/Aurum-Releases/releases)

Track Canadian and US investments on your computer. Try the demo with simulated prices and sample data. Analytics and PDF import are included. You can install Aurum without a GitHub account, terminal commands or developer tools. Only custom Python strategies require Docker.

**Only the Windows x64 beta is available today.** The [stable downloads page](https://zenetusken.github.io/Aurum-Releases/) will list Windows, macOS and Linux installers once approved.

## Windows x64 beta

> [!IMPORTANT]
> This beta has no verified Windows publisher. Windows may warn or block installation or updates. Keep protections enabled. If blocked, wait for a publisher-signed build.

1. Open the [Windows beta page](https://zenetusken.github.io/Aurum-Releases/beta/) and select **Download beta**.
2. Expand **Check the file before installing** on that page. Select the downloaded `.exe`. Your browser checks it locally. If the check fails, discard the file.
3. Once the file matches, open it and choose **Install**, then **Finish**. Find **Aurum Beta** in the Windows Start menu.

## macOS

**Pending release.** Both Mac installers will appear on the [stable downloads page](https://zenetusken.github.io/Aurum-Releases/).

1. Open **Apple menu → About This Mac**. If **Chip** shows an Apple M-series chip, choose **macOS · Apple silicon** (`arm64`). If **Processor** shows Intel, choose **macOS · Intel** (`x64`). [Identify your Mac](https://support.apple.com/en-us/116943)
2. Confirm the matching option under **Choose your computer** and select **Download Aurum**. Open the `.dmg` from **Downloads** and drag **Aurum** into **Applications**. The `.zip` is for updates.
3. Once the copy finishes, eject the disk image in Finder. Open **Applications → Aurum** and [start with a demo](#start-with-a-demo). If macOS cannot verify the developer, stop and keep security protections enabled.

## Linux

**Pending release.** The planned packages support x64 desktops (AMD64 or x86_64). Linux ARM packages are unavailable.

1. Check your distribution under **About** in system settings. Once available, select your system under **Choose your computer** on the [stable downloads page](https://zenetusken.github.io/Aurum-Releases/).
   - Ubuntu or Debian — **Linux · Ubuntu / Debian (x64)**, `.deb`
   - Fedora Workstation — **Linux · Fedora / RPM (x64)**, `.rpm`
2. Select **Download Aurum**. Open the package in **Downloads** with your desktop’s software installer. If an archive viewer opens, right-click the file and select **Open With** to choose the installer.
3. Review the package, select **Install** and approve the system prompt. Search for **Aurum** in the applications menu and [start with a demo](#start-with-a-demo). If installation is blocked, check the file type and keep verification enabled.

## Start with a demo

1. On **Choose your workspace**, select **Try a demo**. The first launch can take a minute. If prompted for a separate workspace passphrase, save it offline. It cannot be reset.
2. Enter your name, email and a strong password of at least 12 characters. Confirm your password, review and accept the terms and privacy policy, then select **Create Account**.
3. Save your one-time recovery code offline and select **I’ve saved my code**. If you enable two-factor authentication, save its backup codes separately. Choose **Continue to workspace**.
4. Confirm your name and currency display. Choose **Save & skip tour** to open Command Center immediately, or **Continue** to try the guided example.

**Try a purchase.** Continue past **Portfolio** without creating one. In **Practice**, choose **CAD** and **10 shares**. Your C$1,000 deposit covers ten shares at C$50 and a C$5 fee, leaving **C$495**. Nothing is saved during practice. Reopen **Setup guide** in Command Center or Learn & SDK.

## After setup

- **Save a demo transaction.** Choose **Portfolios → New Portfolio**. Open it and select **Add Transaction → Deposit**. Check **Recent Transactions** for your entry.
- **Switch workspaces.** Go to **Settings → System → Switch or restore a workspace**. Choose **Track my portfolio** for live data. Live and demo have separate local accounts. Beta data stays separate from the stable app.
- **Reset a password.** Select **Forgot password?** in the right workspace. Use your email and recovery code, then save the new code.
- **Back up your work.** In **Settings → System**, set a backup passphrase and select **Save encrypted backup**. Save the `.aurum` file and passphrase separately. To restore, choose **Import an existing installation or backup** on the welcome screen. Back up the destination first. A restore replaces its contents.
- **Get updates.** Aurum checks at launch and daily while running. Verified updates download automatically for your release channel. Quit and reopen the app, or choose **Restart now** in **Settings → System** when ready. If background mode is on, quit from the tray. Linux may request administrator approval.

## Verify a release

Choose the installer for your operating system. GitHub’s source archives contain the files in this distribution repository. The [release files](https://github.com/Zenetusken/Aurum-Releases/releases) include a detached OpenPGP signature, signed checksums, build information and a software inventory.

The OpenPGP fingerprint is `D3E3 3345 F5E9 FED4 85E3 1280 5DED C7FE EB3E EAD8`. Confirm it independently with the maintainer before trusting the key. OpenPGP verification is separate from Windows publisher verification.

## Third-party software

TradingView Lightweight Charts™<br>
Copyright (с) 2025 TradingView, Inc. [www.tradingview.com](https://www.tradingview.com/)

[Third-party notices and Poppler source for v2.1.0-beta.3](third-party/v2.1.0-beta.3/)
