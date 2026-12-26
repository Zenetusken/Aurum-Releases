'use strict';

const repo = 'https://github.com/Zenetusken/Aurum-Releases/releases/';
const element = id => document.getElementById(id);
const channel = document.documentElement.dataset.channel || 'stable';
const beta = channel === 'beta';
const windows = 'win32-x64.exe';
const linux = {
  'linux-x64.deb': ['Linux · Ubuntu / Debian x64 (.deb)', 'Open the .deb file with your software installer.'],
  'linux-x64.rpm': ['Linux · Fedora Workstation x64 (.rpm)', 'Open the .rpm file with your software installer.'],
};
const platforms = beta ? {
  'win32-x64.exe': ['Windows · 64-bit (.exe)', 'Verify the checksum, then open the installer and follow the setup wizard.'],
  ...linux,
} : {
  'win32-x64.exe': ['Windows · 64-bit', 'Open the installer and check the publisher before continuing.'],
  'darwin-arm64.dmg': ['macOS · Apple silicon', 'On your Mac, choose About This Mac. Use this installer for an Apple M-series chip.'],
  'darwin-x64.dmg': ['macOS · Intel', 'On your Mac, choose About This Mac. Use this installer for an Intel processor.'],
  'linux-x64.deb': ['Linux · Ubuntu / Debian (x64)', linux['linux-x64.deb'][1]],
  'linux-x64.rpm': ['Linux · Fedora / RPM (x64)', linux['linux-x64.rpm'][1]],
};
const bytes = file => Math.ceil(file.bytes / 1024 ** 2) + ' MB';
const asset = (version, platform) => repo + 'download/v' + version + '/Aurum-' + version + '-' + platform;
const stable = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

// Standard FIPS 180-4 streaming SHA-256 so 250+ MB installers hash in 4 MiB chunks
// without loading the entire file into one ArrayBuffer (prevents browser OOM).
const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function createSha256() {
  const h = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);
  const buf = new Uint8Array(64);
  const w = new Uint32Array(64);
  let bufLen = 0;
  let totalBytes = 0;

  function compress(block, offset) {
    for (let i = 0; i < 16; i++) {
      const j = offset + i * 4;
      w[i] = ((block[j] << 24) | (block[j + 1] << 16) | (block[j + 2] << 8) | block[j + 3]) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
      const s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
    for (let i = 0; i < 64; i++) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      hh = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    h[0] = (h[0] + a) >>> 0; h[1] = (h[1] + b) >>> 0; h[2] = (h[2] + c) >>> 0; h[3] = (h[3] + d) >>> 0;
    h[4] = (h[4] + e) >>> 0; h[5] = (h[5] + f) >>> 0; h[6] = (h[6] + g) >>> 0; h[7] = (h[7] + hh) >>> 0;
  }

  return {
    update(chunk) {
      totalBytes += chunk.length;
      let offset = 0;
      if (bufLen > 0) {
        const take = Math.min(64 - bufLen, chunk.length);
        buf.set(chunk.subarray(0, take), bufLen);
        bufLen += take;
        offset += take;
        if (bufLen === 64) { compress(buf, 0); bufLen = 0; }
      }
      while (offset + 64 <= chunk.length) {
        compress(chunk, offset);
        offset += 64;
      }
      if (offset < chunk.length) {
        buf.set(chunk.subarray(offset), 0);
        bufLen = chunk.length - offset;
      }
    },
    digestHex() {
      const bitHi = Math.floor(totalBytes / 0x20000000);
      const bitLo = (totalBytes * 8) >>> 0;
      buf[bufLen++] = 0x80;
      if (bufLen > 56) {
        buf.fill(0, bufLen, 64);
        compress(buf, 0);
        bufLen = 0;
      }
      buf.fill(0, bufLen, 56);
      const view = new DataView(buf.buffer);
      view.setUint32(56, bitHi, false);
      view.setUint32(60, bitLo, false);
      compress(buf, 0);
      return Array.from(h, x => x.toString(16).padStart(8, '0')).join('');
    },
  };
}

async function sha256File(file, onProgress) {
  const CHUNK = 4 * 1024 * 1024;
  const hasher = createSha256();
  for (let offset = 0; offset < file.size; offset += CHUNK) {
    const slice = await file.slice(offset, Math.min(file.size, offset + CHUNK)).arrayBuffer();
    hasher.update(new Uint8Array(slice));
    if (onProgress && file.size > CHUNK) {
      onProgress(Math.min(99, Math.round(((offset + slice.byteLength) / file.size) * 100)));
    }
  }
  return hasher.digestHex();
}

// Render basic Markdown (headings, bullets, bold) safely using DOM text nodes only.
function renderInline(parent, text) {
  const parts = String(text || '').split(/(\*\*[^*]+\*\*)/g);
  for (const part of parts) {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      const strong = document.createElement('strong');
      strong.textContent = part.slice(2, -2);
      parent.append(strong);
    } else if (part) {
      parent.append(document.createTextNode(part));
    }
  }
}

function renderNotes(notes) {
  const container = document.createElement('div');
  container.className = 'notes';
  let list = null;
  for (const rawLine of String(notes || '').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) { list = null; continue; }
    if (/^#{1,3}\s+/.test(line)) {
      list = null;
      const heading = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = line.replace(/^#{1,3}\s+/, '');
      heading.append(strong);
      container.append(heading);
    } else if (/^[-*]\s+/.test(line)) {
      if (!list) {
        list = document.createElement('ul');
        container.append(list);
      }
      const li = document.createElement('li');
      renderInline(li, line.replace(/^[-*]\s+/, ''));
      list.append(li);
    } else {
      list = null;
      const p = document.createElement('p');
      renderInline(p, line);
      container.append(p);
    }
  }
  return container;
}

async function detectClient() {
  const ua = navigator.userAgent || '';
  let platform = navigator.userAgentData?.platform || navigator.platform || '';
  let arch = '';
  if (navigator.userAgentData?.getHighEntropyValues) {
    try {
      const hints = await navigator.userAgentData.getHighEntropyValues(['architecture', 'platform']);
      if (hints.platform) platform = hints.platform;
      if (hints.architecture) arch = hints.architecture;
    } catch { /* fallback to UA/platform */ }
  }
  const mobile = /Android|iPhone|iPad|iPod/i.test(ua) || /Android|iPhone|iPad/i.test(platform);
  const arm = /arm|aarch64/i.test(arch) || /aarch64|arm64|armv/i.test(platform);
  const fedora = /Fedora|Red Hat|RHEL|Rocky|Alma|CentOS|SUSE/i.test(ua);
  return { platform, ua, mobile, arm, fedora };
}

function versionEntry(release, index) {
  const { version, files, notes, published } = release;
  if (typeof version !== 'string' || !files || typeof files !== 'object') throw Error('Missing version');
  if (beta) {
    const parts = version.split('-beta.');
    const legacyWinBeta = release.channel === 'windows-beta';
    if ((release.channel !== 'beta' && !legacyWinBeta) || parts.length !== 2 || !stable.test(parts[0]) ||
        !/^[1-9]\d{0,4}$/.test(parts[1]) || Number(parts[1]) > 65535) {
      throw Error('Invalid beta');
    }
    if (index === 0) {
      const expected = legacyWinBeta ? [windows] : Object.keys(platforms);
      if (Object.keys(files).length !== expected.length || expected.some(id => !files[id])) {
        throw Error('Incomplete beta files');
      }
    }
  } else if (!stable.test(version) || release.channel) throw Error('Invalid stable release');
  const entry = document.createElement('details');
  entry.open = index === 0;
  const summary = document.createElement('summary');
  summary.textContent = 'v' + version + (index ? '' : beta ? ' · Latest beta' : ' · Latest stable') + ' · ' + (published || '');
  const text = renderNotes(notes);
  const links = document.createElement('div');
  links.className = 'files';
  let validCount = 0;
  for (const [platform, [name]] of Object.entries(platforms)) {
    const file = files[platform];
    if (!file) {
      if (index === 0 && (!beta || release.channel === 'beta')) throw Error('Incomplete checksums');
      continue;
    }
    if (!/^[0-9a-f]{64}$/.test(file.sha256) || !Number.isSafeInteger(file.bytes) || file.bytes < 1 || file.bytes >= 2 ** 31) {
      throw Error('Incomplete checksums');
    }
    validCount++;
    if (index && !release.supported) continue;
    const link = document.createElement('a');
    link.href = asset(version, platform);
    link.textContent = name + ' · ' + bytes(file);
    links.append(link);
  }
  if (!validCount) throw Error('Incomplete checksums');
  const signatures = document.createElement('a');
  signatures.href = repo + 'tag/v' + version;
  signatures.textContent = 'Signatures & checksums ↗';
  links.append(signatures);
  entry.append(summary, text, links);
  return entry;
}

function wireFileChecker(picker, select, result, version, files, label) {
  if (!picker || !result) return;
  picker.onchange = async () => {
    const selected = picker.files[0];
    const id = select ? select.value : windows;
    const file = files[id];
    result.textContent = '';
    if (!selected || !file) return;
    picker.disabled = true;
    if (select) select.disabled = true;
    result.textContent = 'Checking file…';
    try {
      if (selected.size !== file.bytes) throw Error('Unexpected size');
      const actual = await sha256File(selected, pct => {
        result.textContent = 'Checking file… ' + pct + '%';
      });
      if (actual !== file.sha256) throw Error('Checksum mismatch');
      result.textContent = 'File matches ' + label + ' ' + version + '.';
    } catch {
      result.textContent = 'Unable to verify this file. Do not install it.';
    } finally {
      picker.disabled = false;
      if (select) select.disabled = false;
    }
  };
}

async function load() {
  const client = await detectClient();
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
  const picker = element('check-file');
  const result = element('result');
  const select = element('platform');

  if (beta) {
    element('stable').textContent = 'Public beta  /  v' + version;
    const winWarning = element('win-warning');
    const hint = element('hint');
    if (select) {
      for (const [id, [name]] of Object.entries(platforms)) {
        if (files[id]) select.add(new Option(name, id));
      }
      if (!client.mobile && /Linux/i.test(client.platform) && !client.arm) {
        if (client.fedora && files['linux-x64.rpm']) select.value = 'linux-x64.rpm';
        else if (files['linux-x64.deb']) select.value = 'linux-x64.deb';
      }
      select.onchange = choose;
    }
    function choose() {
      const id = select ? select.value : windows;
      const file = files[id];
      element('download').href = asset(version, id);
      element('download').textContent = 'Download beta · ' + id.split('.')[1].toUpperCase() + ' · ' + bytes(file) + ' ↓';
      element('hash').textContent = file.sha256;
      if (winWarning) winWarning.hidden = id !== windows;
      if (hint) {
        hint.textContent = !client.mobile && /Linux/i.test(client.platform) && client.arm
          ? 'Linux ARM64 is not supported yet. Choose an x64 package on an AMD64/x86_64 PC.'
          : (platforms[id]?.[1] || '');
      }
      if (picker) {
        picker.accept = '.' + id.split('.')[1];
        picker.value = '';
      }
      if (result) result.textContent = '';
    }
    choose();
    wireFileChecker(picker, select, result, version, files, 'Aurum Beta');
    element('status').hidden = true;
    element('installer').hidden = false;
    return;
  }

  for (const [id, [name]] of Object.entries(platforms)) select.add(new Option(name, id));
  if (!client.mobile) {
    if (/Mac/i.test(client.platform)) {
      select.value = client.arm || !/x86/i.test(client.ua) ? 'darwin-arm64.dmg' : 'darwin-x64.dmg';
      if (navigator.userAgentData?.getHighEntropyValues && !client.arm) {
        select.value = 'darwin-x64.dmg';
      }
    } else if (/Linux/i.test(client.platform) && !client.arm) {
      select.value = client.fedora ? 'linux-x64.rpm' : 'linux-x64.deb';
    }
  }
  function pick() {
    const id = select.value;
    element('download').href = asset(version, id);
    element('download').textContent = 'Download Aurum · ' + bytes(files[id]) + ' ↓';
    element('hint').textContent = client.mobile
      ? 'Aurum Desktop runs on Windows, macOS and Linux computers. ' + platforms[id][1]
      : /Linux/i.test(client.platform) && client.arm
        ? 'Linux ARM64 is not supported yet. Choose an x64 package on an AMD64/x86_64 PC.'
        : platforms[id][1];
    element('hash').textContent = files[id].sha256;
    if (picker) {
      picker.accept = '.' + id.split('.')[1];
      picker.value = '';
    }
    if (result) result.textContent = '';
  }
  select.onchange = pick;
  pick();
  wireFileChecker(picker, select, result, version, files, 'Aurum');
  element('stable').textContent = 'Latest stable  /  v' + version;
  element('availability').hidden = true;
  element('stable-history').hidden = false;
  element('installer').hidden = false;
}
load().catch(() => {
  element('status').textContent = beta
    ? 'No approved installer is available for the public beta right now.'
    : 'No approved installer could be loaded for the stable channel. Please try again later.';
  element('status').hidden = false;
});
