# Aurum desktop

[**Download the Windows x64 beta**](https://zenetusken.github.io/Aurum-Releases/beta/) · [**Download the Linux x64 beta**](https://zenetusken.github.io/Aurum-Releases/linux-beta/) · [macOS](#macos) · [First launch](#start-with-a-demo) · [Release history](https://github.com/Zenetusken/Aurum-Releases/releases)

Track Canadian and US investments on your computer. Try the demo with simulated prices and sample data. Analytics and PDF import are included. You can install Aurum without a GitHub account, terminal commands or developer tools. Only custom Python strategies require Docker.

Follow the setup guide for [Windows](#windows-x64-beta) or [Linux](#linux). The [macOS installers](#macos) are still in preparation.

## Windows x64 beta

> [!IMPORTANT]
> This beta has no verified Windows publisher. Windows may warn or block installation or updates. Keep protections enabled. If blocked, wait for a publisher-signed build.

1. Open the [Windows beta page](https://zenetusken.github.io/Aurum-Releases/beta/) and select **Download beta**.
2. Expand **Check the file before installing** on that page. Select the downloaded `.exe`. Your browser checks it locally. If the check fails, discard the file.
3. Once the file matches, open it and choose **Install**, then **Finish**. Find **Aurum Beta** in the Windows Start menu.

## macOS

**No Mac installer has been published yet.** To hear about releases, sign in to GitHub and choose **Watch → Custom → Releases** at the top of this repository. Save your preference, or bookmark this section if you don’t use GitHub.

<details>
<summary>How to install when a Mac release is available</summary>

1. Open **Apple menu → About This Mac**. Look for **Chip** (Apple silicon) or **Processor** (Intel). [Identify your Mac](https://support.apple.com/en-us/116943)
2. Open the release that lists macOS support. Under **Assets**, choose the file ending in `darwin-arm64.dmg` for Apple silicon or `darwin-x64.dmg` for Intel. The `.zip` is for updates.
3. Open the disk image and drag **Aurum** into **Applications**. Once the copy finishes, eject the image in Finder and open **Applications → Aurum**. If macOS cannot verify the developer, stop and keep security protections enabled.
4. Follow [Start with a demo](#start-with-a-demo).

</details>

## Linux

[**Download the Linux x64 beta**](https://zenetusken.github.io/Aurum-Releases/linux-beta/) · [Linux version history](https://zenetusken.github.io/Aurum-Releases/linux-beta/#history)

Check **Settings → About** for your distribution and processor. The packages require x64 (AMD64 or x86_64) and glibc 2.38 or later. ARM devices aren’t supported.

| Distribution | Choose on the download page |
| --- | --- |
| Ubuntu 24.04 or newer, Debian 13 or newer | Ubuntu / Debian (`.deb`) |
| Current Fedora Workstation | Fedora Workstation (`.rpm`) |

1. On the [Linux beta page](https://zenetusken.github.io/Aurum-Releases/linux-beta/), choose your distribution and select **Download beta**. Download only the matching package.
2. Expand **Check the file before installing** and select your download. Your browser checks it locally. If the check fails, discard the file.
3. In **Downloads**, open the package with your desktop’s software installer. If an archive viewer opens, right-click the file and select **Open With** to choose the installer.
4. Select **Install** and approve the system prompt. Stay online while the installer retrieves dependencies, including the PDF utility. If installation is blocked, keep security protections enabled.
5. Open **Aurum Beta** from Applications and [start with a demo](#start-with-a-demo). Linux beta updates and workspaces stay separate from stable releases.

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

- [Linux beta v2.1.0-linux-beta.1 notices and Readline source](third-party/v2.1.0-linux-beta.1/)
- [Windows beta v2.1.0-beta.3 notices and Poppler source](third-party/v2.1.0-beta.3/)
