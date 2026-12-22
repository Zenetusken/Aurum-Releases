'use strict';

const repo = 'https://github.com/Zenetusken/Aurum-Releases/releases/';
const element = id => document.getElementById(id);
const channel = document.documentElement.dataset.channel || 'stable';
const beta = channel !== 'stable';
const linuxBeta = channel === 'linux-beta';
const windows = 'win32-x64.exe';
const linux = {
  'linux-x64.deb': ['Ubuntu / Debian · x64 (.deb)', 'Open the .deb file with your software installer.'],
  'linux-x64.rpm': ['Fedora Workstation · x64 (.rpm)', 'Open the .rpm file with your software installer.'],
};
const platforms = linuxBeta ? linux : beta ? { [windows]: ['Windows · 64-bit'] } : {
  'win32-x64.exe': ['Windows · 64-bit', 'Open the installer and check the publisher before continuing.'],
  'darwin-arm64.dmg': ['macOS · Apple silicon', 'On your Mac, choose About This Mac. Use this installer for an Apple M-series chip.'],
  'darwin-x64.dmg': ['macOS · Intel', 'On your Mac, choose About This Mac. Use this installer for an Intel processor.'],
  'linux-x64.deb': ['Linux · Ubuntu / Debian (x64)', linux['linux-x64.deb'][1]],
  'linux-x64.rpm': ['Linux · Fedora / RPM (x64)', linux['linux-x64.rpm'][1]],
};
const bytes = file => Math.ceil(file.bytes / 1024 ** 2) + ' MB';
const asset = (version, platform) => repo + 'download/v' + version + '/Aurum-' + version + '-' + platform;
const stable = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

function versionEntry(release, index) {
  const { version, files, notes, published } = release;
  if (typeof version !== 'string') throw Error('Missing version');
  if (beta) {
    const parts = version.split(linuxBeta ? '-linux-beta.' : '-beta.');
    if (release.channel !== channel || parts.length !== 2 || !stable.test(parts[0]) ||
        !/^[1-9]\d{0,4}$/.test(parts[1]) || Number(parts[1]) > 65535 || Object.keys(files).length !== Object.keys(platforms).length) {
      throw Error('Invalid beta');
    }
  } else if (!stable.test(version) || release.channel) throw Error('Invalid stable release');
  const entry = document.createElement('details');
  entry.open = index === 0;
  const summary = document.createElement('summary');
  summary.textContent = 'v' + version + (index ? '' : beta ? ' · Latest beta' : ' · Latest stable') + ' · ' + published;
  const text = document.createElement('p');
  text.className = 'notes';
  text.textContent = notes;
  const links = document.createElement('div');
  links.className = 'files';
  for (const [platform, [name]] of Object.entries(platforms)) {
    const file = files[platform];
    if (!/^[0-9a-f]{64}$/.test(file.sha256) || !Number.isSafeInteger(file.bytes) || file.bytes < 1 || file.bytes >= 2 ** 31) {
      throw Error('Incomplete checksums');
    }
    if (index && !release.supported) continue;
    const link = document.createElement('a');
    link.href = asset(version, platform);
    link.textContent = name + ' · ' + bytes(file);
    links.append(link);
  }
  const signatures = document.createElement('a');
  signatures.href = repo + 'tag/v' + version;
  signatures.textContent = 'Signatures & checksums ↗';
  links.append(signatures);
  entry.append(summary, text, links);
  return entry;
}

async function load() {
  const response = await fetch('releases.json', { cache: 'no-cache', redirect: 'error' });
  // A beta can be published before the first stable catalog exists.
  const beforeStable = !beta && response.status === 404;
  if (!response.ok && !beforeStable) throw Error('Unavailable');
  const releases = beforeStable ? [] : await response.json();
  if (!beta && Array.isArray(releases) && !releases.length) {
    element('status').textContent = 'Stable installers for Windows, macOS and Linux are pending.';
    element('status').hidden = false;
    return;
  }
  if (!Array.isArray(releases) || !releases.length) throw Error('No release');
  const entries = releases.map(versionEntry);
  const { version, files } = releases[0];
  element('releases').replaceChildren(...entries);
  if (beta) {
    element('stable').textContent = 'Public beta  /  v' + version;
    const picker = element('check-file');
    const result = element('result');
    const select = element('platform');
    if (select) {
      for (const [id, [name]] of Object.entries(platforms)) select.add(new Option(name, id));
      select.onchange = choose;
    }
    function choose() {
      const id = select ? select.value : windows;
      const file = files[id];
      element('download').href = asset(version, id);
      element('download').textContent = 'Download beta · ' + (select ? id.split('.')[1].toUpperCase() + ' · ' : '') + bytes(file) + ' ↓';
      element('hash').textContent = file.sha256;
      picker.accept = '.' + id.split('.')[1];
      picker.value = '';
      result.textContent = '';
    }
    choose();
    picker.onchange = async () => {
      const selected = picker.files[0];
      const file = files[select ? select.value : windows];
      result.textContent = '';
      if (!selected) return;
      picker.disabled = true;
      if (select) select.disabled = true;
      result.textContent = 'Checking file…';
      try {
        if (selected.size !== file.bytes) throw Error('Unexpected size');
        const hash = await crypto.subtle.digest('SHA-256', await selected.arrayBuffer());
        const actual = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
        if (actual !== file.sha256) throw Error('Checksum mismatch');
        result.textContent = 'File matches Aurum Beta ' + version + '.';
      } catch {
        result.textContent = 'Unable to verify this file. Do not install it.';
      } finally {
        picker.disabled = false;
        if (select) select.disabled = false;
      }
    };
    element('status').hidden = true;
    element('installer').hidden = false;
    return;
  }
  const select = element('platform');
  for (const [id, [name]] of Object.entries(platforms)) select.add(new Option(name, id));
  const os = navigator.userAgentData?.platform || navigator.platform;
  if (/Mac/i.test(os)) select.value = 'darwin-arm64.dmg';
  if (/Linux/i.test(os)) select.value = 'linux-x64.deb';
  function pick() {
    const id = select.value;
    element('download').href = asset(version, id);
    element('download').textContent = 'Download Aurum · ' + bytes(files[id]) + ' ↓';
    element('hint').textContent = platforms[id][1];
    element('hash').textContent = files[id].sha256;
  }
  select.onchange = pick;
  pick();
  element('stable').textContent = 'Latest stable  /  v' + version;
  element('availability').hidden = true;
  element('stable-history').hidden = false;
  element('installer').hidden = false;
}
load().catch(() => {
  element('status').textContent = beta
    ? 'No approved installer is available for the ' + (linuxBeta ? 'Linux' : 'Windows') + ' beta right now.'
    : 'No approved installer could be loaded for the stable channel. Please try again later.';
  element('status').hidden = false;
});
