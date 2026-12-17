<p align="center">
  <a href="https://lucel.app"><img src=".github/assets/banner.png" width="800" alt="Lucel. One app. Your whole Mac. Approve agents from the notch, close the lid while they work, and never hit a limit by surprise."></a>
</p>

<p align="center">
  <a href="https://github.com/Lucel-App/Lucel/releases/latest"><img src=".github/assets/download.png" width="300" alt="Download Lucel for Mac: latest release, notarized DMG"></a>
</p>

<p align="center">
  <a href="https://lucel.app"><b>Website</b></a> &nbsp;·&nbsp;
  <a href="https://lucel.app/changelog"><b>Changelog</b></a> &nbsp;·&nbsp;
  <a href="https://github.com/Lucel-App/Lucel/releases"><b>All releases</b></a> &nbsp;·&nbsp;
  <a href="https://github.com/Lucel-App/Lucel/issues"><b>Issues</b></a>
</p>

<p align="center">
  <sub>For Macs with Apple silicon on macOS 26 or later.<br>
  Try every module for 2 days, no account. Then $19.99 once (Early Access price), bought in the app.</sub>
</p>

<br>

## What Lucel does

<p align="center">
  <img src=".github/assets/island.png" width="800" alt="Island: Claude Code asks in the notch to change PayButton.tsx, with the diff, the risk and Deny, For this session and Allow buttons.">
</p>
<p align="center">
  <b>Island.</b> Claude Code, Codex and Cursor ask right where you look, with the diff, the risk and the scope in view.<br>
  You answer without leaving what you were doing.
</p>

<br>

<p align="center">
  <img src=".github/assets/guard.png" width="800" alt="Guard: a forced git push is stopped by an Always ask rule, next to rules that protect .env, always ask for rm -rf and allow ~/Projects.">
</p>
<p align="center">
  <b>Guard.</b> Protected files, folders an agent may touch and commands that always ask.<br>
  Guard holds the line while you watch and while the lid is closed, and every decision is logged.
</p>

<br>

<p align="center">
  <img src=".github/assets/hub.png" width="800" alt="Hub: dev servers with branch, port, preview and CI, next to sessions and AI limits with a forecast in the menu bar.">
</p>
<p align="center">
  <b>Hub.</b> Sessions, limits with a forecast, today’s cost and which agent runs which server,<br>
  one click away in the menu bar.
</p>

<br>

<p align="center">
  <img src=".github/assets/dock.png" width="800" alt="Dock: apps on the left, live widgets for agents, calendar, CPU, limits, dev servers and a timer on the right, with a Downloads stack open.">
</p>
<p align="center">
  <b>Dock.</b> Apps on the left, live widgets on the right. A click runs the quick action, holding opens a card,<br>
  and your old macOS Dock comes back the moment you want it.
</p>

<br>

<p align="center">
  <img src=".github/assets/widgets.png" width="800" alt="Desktop widgets: clock, AI usage, calendar, battery, moon, activity, GitHub pull requests, now playing, dev servers and Git.">
</p>
<p align="center">
  <b>Widgets and gadgets.</b> 70 real macOS widgets for your desktop, fed by the same data as the rest of Lucel.<br>
  Gadgets bring music, the shelf and the weather into the notch, each one on or off.
</p>

<br>

<p align="center">
  <img src=".github/assets/unlock.png" width="800" alt="Unlock: the lock screen with the notch showing Looking for you.">
</p>
<p align="center">
  <b>Unlock.</b> When you come back, the notch looks for you for a few seconds, then types your password.<br>
  It is off by default and made for convenience: Touch ID stays the safer lock.
</p>

<br>

## Install

<p align="center">
  <img src=".github/assets/install.png" width="800" alt="Install in three steps: download the DMG, drag Lucel to Applications, open Lucel.">
</p>

1. Download the DMG from the [latest release](https://github.com/Lucel-App/Lucel/releases/latest).
2. Open it and drag **Lucel** into **Applications**.
3. Open Lucel from Applications.

Every DMG is notarized by Apple. After that, updates come inside the app (Sparkle), so you don't need to come back here for new versions.

## Report a bug

The quickest way is in Lucel: **Settings › Report a Bug**. You see the exact text before it is sent, and it lands here as an issue with the label [`from-app`](https://github.com/Lucel-App/Lucel/issues?q=label%3Afrom-app). You can also [open an issue](https://github.com/Lucel-App/Lucel/issues/new/choose) by hand, or a feature request if something is missing.

**A good report has**

- what happened, and what you expected instead,
- the steps to make it happen again,
- your Lucel version (Lucel › About Lucel) and macOS version,
- your Mac, and whether it has a notch,
- for agent problems: which agent and which terminal,
- a screenshot if it shows the problem, with nothing private in it.

Please search the [open issues](https://github.com/Lucel-App/Lucel/issues) first, and keep one problem per issue.

**What a report from the app contains**

- Your title, what happened and the steps you wrote.
- The Lucel version and build and your macOS version.
- If you left the box checked: a short diagnosis with module states and counters. Paths to your home folder and anything that looks like a secret are blacked out before sending.
- Never your email address. If you leave one so we can reply, it is kept out of the public issue.

Everything in an issue is public. Please don't paste license keys, tokens or private code.

**Security problems** don't belong in a public issue. Use [Report a vulnerability](https://github.com/Lucel-App/Lucel/security/advisories/new) instead, which only the maintainers can read.

## Privacy

None of your content leaves your Mac: prompts, code, screenshots and transcripts stay local. There are no third-party analytics, no crash reporters, no account and no ads.

On its own, Lucel talks to `lucel.app` for:

- **Updates.**
- **Weather:** your location, rounded to about 1 km, passed on through lucel.app to MET Norway.
- **Bug reports** that you send yourself.
- **An anonymous usage statistic**, once a day: version, macOS, Mac model, language, Free or Premium, the modules you turned on and a counter per feature. It is always on and has no switch. It never holds content, names or paths.

It also checks your license with Polar. Everything else, such as GitHub, Spotify, lyrics or AI providers, happens only when you turn that module on, and only with your own accounts and keys.

The details are in the [privacy policy](https://lucel.app/datenschutz).

<br>

<p align="center">
  <sub>This repository holds releases and issues. Lucel's source code is not public.</sub><br>
  <sub>Lucel is not affiliated with the makers of the agents and services named here. All names and logos are trademarks of their owners. Mac, MacBook and macOS are trademarks of Apple Inc.</sub><br>
  <sub>Copyright © 2026 Gekkos GbR. All rights reserved.</sub>
</p>
