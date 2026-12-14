# Installers

Double-click installers for people who would rather not type commands. Both look for the Claude app on the computer,
run `claude plugin install clawd-claw-meter --marketplace pi0trdotsys/clawd-claw-meter`, and say what happened.
Nothing is sent anywhere except the plugin download from this repository.

| File | For | How |
| --- | --- | --- |
| `Install-ClawMeter.cmd` | Windows 10 and 11 | Double-click. A small window opens with one button. |
| `Install-ClawMeter.command` | macOS | Ships inside `Install-ClawMeter-macOS.zip` (that keeps the file runnable). Unzip, double-click. |

Both are attached to every release. The latest ones:

- https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/Install-ClawMeter.cmd
- https://github.com/pi0trdotsys/clawd-claw-meter/releases/latest/download/Install-ClawMeter-macOS.zip

**First-run warnings.** The files are not signed, so Windows SmartScreen ("More info", then "Run anyway") or macOS Gatekeeper
(right-click the file, choose "Open") may ask you to confirm once. Read the file first if you like: it is plain text.

**Testing.** The Windows installer has two maintainer switches: set `CLAWD_CLAUDE` to a stand-in program to avoid a real install,
and `CLAWD_TEST` to `auto`, `find`, `shot:<png>` or `shotrun:<png>` to run without clicking. The macOS script honours `CLAWD_CLAUDE` too.
