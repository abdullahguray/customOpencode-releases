# OpenCode Custom: downloads

An **unofficial** Windows package of [OpenCode](https://github.com/anomalyco/opencode). It is not made, checked or
supported by the OpenCode team, and it is not affiliated with Anthropic.

One setup installs, without internet, OpenCode Desktop with an own window layout, the `opencode` terminal command, and
four plugins: an agent kit (memory, instructions, skills, plugins and connectors, live
progress), computer use, parallel tasks, and a session
table with export and import.

**[Download the newest setup](../../releases/latest)** · Windows 10 1809 or later, 64-bit

## Before you install

- An OpenCode that is already on the computer is **replaced**: its programs, settings, sign-ins, API keys and plugins
  are deleted permanently. Sessions and conversations are kept.
- The setup is not code-signed, so Windows SmartScreen warns about an unknown publisher. Compare the file with
  `SHA256SUMS.txt` of the same release: `Get-FileHash .\OpenCode-Custom-Setup-<version>.exe`
- Using AI models needs internet and your own provider sign-in. The package contains no keys, sessions or memories.

## Updates

Desktop looks here for a newer release, downloads it, checks its SHA-256 and then shows an Update button. Pressing it
closes OpenCode, installs the update and opens Desktop again. Settings and sessions stay.

## Licence

OpenCode is MIT licensed, see `LICENSE`. The names and descriptions on the Plugins page come from the marketplaces
`anthropics/claude-plugins-official` and `anthropics/knowledge-work-plugins` (Apache 2.0); each plugin has its own licence,
and is downloaded from its maker only when you choose it.
