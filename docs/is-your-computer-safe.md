# Is your own computer safe?

You are going to install tools, sign in to accounts and run an AI agent on this laptop. So first give it a health check. It takes about an hour, most of it waiting for a scan. You need no agent and no new program, and nothing here is graded.

> 🚨 **Before you change anything**
>
> - **Are you afraid that somebody close to you is watching?** Change nothing: they may notice, even if you only disconnect a device. Get help first, from another phone.
> - **Does the laptop belong to an employer or a school?** Stop, and ask their IT team. Ask them too if you may run this bootcamp on it.
> - **Is something bad happening now?** Money is missing, files don't open, or somebody moves your mouse? Go to [If you find something](#if-you-find-something).

**Check only what is yours.** The same holds for an office network: the owner or the IT team must say yes, in writing.

## The check

| # | Do this | Windows | Mac |
| --- | --- | --- | --- |
| 1 | **Copy your important files** to an external disk or the cloud, open one from the copy, then unplug the disk | Windows Backup, or drag the folders | Time Machine, or drag the folders |
| 2 | **Update** the system and restart, then the browser | Settings → Windows Update | System Settings → General → Software Update |
| 3 | **Scan** | Windows Security → Virus & threat protection → **Full scan** | Nothing to start: macOS checks by itself. Leave it plugged in and switched on for a few hours. It doesn't tell you when a check ran, so write "no result" |
| 4 | **Clear out:** programs you don't use (sort them by date: do you know the newest ones?), automatic starts, and browser extensions. Then look at remote-access programs and user accounts. Is there one that nobody installed or made? Remove nothing, and go to [If you find something](#if-you-find-something) | Settings → Apps → Installed apps, and Startup; Accounts → Other users; System → Remote Desktop | Applications; General → Login Items & Extensions, and Sharing; Users & Groups |
| 5 | **Check the firewall.** It decides which connections may come in from the network. It should be on | Windows Security → Firewall & network protection | System Settings → Network → Firewall |
| 6 | **Lock the disk,** and keep the recovery key away from the laptop | Settings → Privacy & security → Device encryption | System Settings → Privacy & Security → FileVault |
| 7 | **Lock your mailbox:** its own password, a second step (a passkey or an app; a code by SMS is weaker, but better than none) with printed backup codes, no unknown devices, no forwarding rule that you didn't make | Your mail provider's security page | The same |

**Windows 10?** Microsoft ended its support on 14 October 2025. [Extended Security Updates](https://www.microsoft.com/en-us/windows/extended-security-updates) run until 12 October 2027 for home computers that qualify, but you have to sign up, and install them.

**What does "no threats found" mean?** One scanner saw nothing that it knows, today. It doesn't prove that the laptop is clean, and it can't see a stolen password. That is why there are seven lines and not one.

**Is the scanner itself still on?** On Windows, look in Windows Security → Virus & threat protection → **Manage settings**. Real-time protection and Tamper protection should be on, and under **Exclusions** nothing should stand that you can't explain. Is it off or full of entries, and nobody knows why? Go to [If you find something](#if-you-find-something).

**Is the laptop busy when you aren't?** Close your programs, wait five minutes, and look at what uses the most CPU, in Task Manager (Windows) or Activity Monitor (Mac). It is a reason to look the name up, and not a proof: updates, scans and backups work hard too.

**A window in the browser says that you have a virus, with a number to call?** Don't call. [Microsoft's real warnings never include a phone number](https://support.microsoft.com/en-us/windows/protect-yourself-from-tech-support-scams-2ebf91bd-f94c-2a8a-e541-f5c800d18435). Close the browser.

**Don't let it in yourself.** Take programs only from their makers, never a "cracked" copy. Don't open files that you didn't expect. And never paste a line that a web page gives you to "prove that you are human": [that line is a command](https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique). In this bootcamp you will paste commands too, so read each one and know where it comes from.

## Your phone

It holds your codes, so look at it too. A computer can't really scan a phone.

- Install the updates. Look up apps that you don't know, and remove those that you don't need.
- **Android:** Play Store → your picture → Play Protect. In the settings, search for **Accessibility** and **Device admin apps**. Does a strange app stand there?
- **iPhone:** Settings → Privacy & Security → **Safety Check**, and Settings → General → **VPN & Device Management** for profiles that you don't know.

## Your home or office network

- Open the list of connected devices in your router. Can you put a name to each line?
- **Find the IP address of a device** in that list, or on the device itself:
  - **Windows:** Settings → Network & internet → Wi-Fi → your Wi-Fi → **IPv4 address**.
  - **Mac:** System Settings → Wi-Fi → **Details** beside your Wi-Fi.
  - **iPhone:** Settings → Wi-Fi → the **i** beside your Wi-Fi.
  - **Android:** Settings → Network & internet → Wi-Fi → your Wi-Fi, or About phone → Status (the names differ).

  It usually begins with `192.168.` or `10.`, and it can change. A website that shows "your IP address" often shows another one, which your whole home shares.
- Change the router's own password and the Wi-Fi password if they are still the ones on the label, and switch on automatic updates.
- Check each computer **on itself**, with the person who uses it. With its IP address, another computer can see open doors, and not a harmful program inside. A phone usually shows nothing at all.

## Let your agent help

Once your agent is set up (instructions 1 to 10), it can read many of these settings for you with our skill [computer-checkup](../skills/computer-checkup/SKILL.md). Read the skill first. It has a fixed list of commands that only read, and it changes nothing without your yes. Run it here, in the bootcamp's folder. The list is only an instruction to the agent, and OpenCode may run a command without asking unless your rules say "ask", so set those first ([put your own limits on OpenCode](set-up-opencode.md#4-put-your-own-limits-on-opencode)). Read each command, and say no to one that isn't in the skill's list. The names of your programs go to the company that runs the model, unless the model runs on your laptop.

```text
Read skills/computer-checkup/SKILL.md, and explain each command in it to me. Don't run anything yet. When I say "go", check this computer with it, one command at a time.
```

**Who is on your network?** A second skill, [network-checkup](../skills/network-checkup/SKILL.md), reads the list of devices that your laptop already knows, and compares it with the ones you know. It doesn't scan: [SCOPE.md](../SCOPE.md) keeps your home and office network out of every test in this bootcamp. It works for your own network, or for one whose owner has said yes in writing.

```text
Read skills/network-checkup/SKILL.md, and explain it to me. Don't run anything yet. When I say "go", help me find out which devices are on my own network.
```

**Keep the reports to yourself.** They list your programs, your devices and your open weak points, and your fork is public. Don't save them in this folder.

**Optional, for OpenCode on a Mac:** the skill comes with `mac-rules.jsonc`, which makes the app refuse commands outside the list (we tried it in OpenCode 2.7). It needs its own empty folder: the skill goes to `.opencode/skills/computer-checkup/SKILL.md`, and the rules file to the top of the folder, renamed to `opencode.jsonc`. Don't copy it into this bootcamp: it would block your lab work.

It is an extra pair of eyes and not a virus scanner. The skill is new: the Windows part hasn't been tried on a real Windows laptop yet. If a command fails, look in the settings yourself, and [tell us in an issue](https://github.com/panaversity/learn-ai-vs-ai-cybersecurity/issues), without pasting anything private.

## If you find something

1. **Stop.** Don't log in anywhere on this laptop, and don't pay anybody. At work, call the IT team or the owner now, and follow what they say.
2. **Disconnect it** from the internet, and unplug external disks.
3. **Call your bank** from a phone that you trust, on the number on your card, if money or a bank login could be involved. The notes can wait.
4. **Write down** what you saw, and when.
5. **Change passwords from another device,** the mailbox first, then every password that the browser had saved. [Many programs that steal passwords can delete themselves afterwards](https://cyber.gov.au/threats/types-threats/malware/information-stealer-malware), so a clean scan doesn't make them safe again.
6. **Then clean:** connect it again only now, because updates need the internet, and log in nowhere. Update, scan, and follow the scanner's advice. If it can't clean the laptop, or a stranger, or somebody you didn't allow, had remote control of it, wipe it and install everything fresh. Leave your good copy unplugged until then. No copy yet? Stop before you wipe, and ask somebody who does this for a living how to save your files: [saving files from an infected device can carry the infection over](https://www.ncsc.gov.uk/section/respond-recover/citizen-infected-devices).

Don't set up the bootcamp on this laptop before it is clean. In Pakistan, [PKCERT](https://pkcert.gov.pk/) takes reports; other countries [have their own team](https://www.first.org/members/teams/).

Write one line in `NOTES.md`: the date, and "checked" or "not finished". Nothing else, because your fork is public: a list of what is still open helps an attacker.

---

[Back to Step 00](../step-00-ready-scoped-and-sworn/) · [Back to the README](../README.md)
