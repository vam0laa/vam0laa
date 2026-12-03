import { writeFileSync } from 'node:fs';
import { C, frame, pills, esc } from './lib.mjs';
const out = (f, s) => writeFileSync(new URL(`../assets/${f}`, import.meta.url), s);

/* ---------- banner (identity + fetch in one card) ---------- */
{
  const W = 900, H = 330;
  const rows = [
    ['OS', 'Arch Linux (Hyprland / Wayland)'],
    ['Focus', 'Linux tools in Go, web applications'],
    ['Stack', 'Go, Next.js, TypeScript, React, Node.js, Python'],
    ['Infra', 'Azure VM, Cloudflare WAF/CDN, Git, Bash'],
    ['Web', 'vamola.dev  •  karia.live'],
    ['Contact', 'contact@vamola.dev'],
  ];
  let r = `<text x="300" y="90" font-size="30" font-weight="700" class="t">vam0laa<tspan class="a blink">_</tspan></text>
<text x="300" y="118" font-size="15" class="d">Web design &amp; coding student · Ankara</text>
<line x1="300" y1="136" x2="${W - 40}" y2="136" stroke="${C.line}"/>`;
  rows.forEach(([k, v], i) => {
    const y = 166 + i * 25;
    r += `<g class="in" style="animation-delay:${(0.1 + i * 0.08).toFixed(2)}s"><text x="300" y="${y}" font-size="14" font-weight="700" class="a">${k}</text><text x="390" y="${y}" font-size="14" class="t">${esc(v)}</text></g>`;
  });
  const logo = `
<g transform="translate(46 82)">
<g class="ring"><circle cx="100" cy="100" r="92" fill="none" stroke="${C.line}" stroke-width="1.5" stroke-dasharray="3 9"/></g>
<path class="tri" d="M100 22 L168 162 Q100 132 32 162 Z" fill="none" stroke="${C.accent}" stroke-width="2.5" stroke-linejoin="round" pathLength="100"/>
<path class="tri2" d="M100 62 L132 138 Q100 124 68 138 Z" fill="none" stroke="${C.text}" stroke-width="1.5" stroke-linejoin="round" pathLength="100" opacity=".7"/>
<circle class="pulse" cx="100" cy="22" r="4" fill="${C.accent}"/>
</g>`;
  const css = `
@keyframes draw{0%{stroke-dashoffset:100}55%,100%{stroke-dashoffset:0}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:.25}50%{opacity:1}}
.tri,.tri2{stroke-dasharray:100;animation:draw 6s ease-in-out infinite}
.tri2{animation-delay:.4s}
.ring{transform-box:fill-box;transform-origin:center;animation:spin 40s linear infinite}
.pulse{animation:pulse 2s ease-in-out infinite}
.blink{animation:blink 1s steps(1) infinite}`;
  out('banner.svg', frame(W, H, 'vam0laa@archlinux: ~', logo + r, css));
}

/* ---------- project cards ---------- */
function project(file, { path, name, desc, arch, tags, link }) {
  const W = 440, H = 300;
  const lines = desc.map((l, i) => `<text x="28" y="${128 + i * 22}" font-size="13.5" class="d">${esc(l)}</text>`).join('');
  const p = pills(tags, 28, 206, 0.3, 0.1);
  const inner = `
<text x="28" y="72" font-size="12" class="m">${esc(path)}</text>
<text x="28" y="104" font-size="24" font-weight="700" class="t">${esc(name)}<tspan class="a">_</tspan></text>
${lines}
<text x="28" y="188" font-size="12" class="a">⌘ <tspan class="m">${esc(arch)}</tspan></text>
${p.svg}
<line x1="28" y1="252" x2="${W - 28}" y2="252" stroke="${C.border}"/>
<text x="28" y="277" font-size="13" class="t">↗ <tspan class="a">${esc(link)}</tspan></text>`;
  out(file, frame(W, H, name, inner, ''));
}
project('project-kerna.svg', {
  path: '~/projects/kerna', name: 'kerna',
  desc: ['Explains why a Linux system is slow, hot or', 'draining the battery. Read-only, no dependencies.'],
  arch: 'PSI · /proc · /sys · DRM fdinfo',
  tags: ['Go', 'Linux', 'TUI'], link: 'vamola.dev/en/projects/kerna',
});
project('project-fragma.svg', {
  path: '~/projects/fragma', name: 'fragma',
  desc: ['Opens sites your ISP blocks (Discord, Roblox)', 'with one command, touching only those sites.'],
  arch: 'nftables redirect → TLS record fragmentation',
  tags: ['Go', 'nftables', 'DPI'], link: 'vamola.dev/en/projects/fragma',
});
project('project-triage.svg', {
  path: '~/projects/triage', name: 'triage',
  desc: ['One-command, read-only health check for', 'Arch Linux + Hyprland. Was vamola-doctor.'],
  arch: 'network · disk · SMART · journal · packages',
  tags: ['Go', 'Arch Linux', 'CLI'], link: 'vamola.dev/en/projects/triage',
});
project('project-karia.svg', {
  path: '~/projects/Karia', name: 'Karia',
  desc: ['High-performance multi-purpose Discord bot', 'with a custom web management dashboard.'],
  arch: 'Bot core ⇄ API ⇄ web dashboard',
  tags: ['Node.js', 'Discord API', 'Dashboard'], link: 'karia.live',
});

/* ---------- tech stack ---------- */
{
  const W = 900, H = 250;
  const groups = [
    ['frontend', ['Next.js', 'React', 'TypeScript', 'MDX', 'HTML / CSS']],
    ['backend & tools', ['Go', 'Node.js', 'Python', 'Discord API', 'REST', 'Bash']],
    ['cloud & linux', ['Azure VM', 'Cloudflare WAF/CDN', 'Git', 'Arch Linux', 'Hyprland']],
  ];
  let s = '';
  groups.forEach(([g, items], i) => {
    const y = 66 + i * 58;
    s += `<text x="32" y="${y}" font-size="13" class="m"># ${esc(g)}</text>`;
    s += pills(items, 32, y + 10, i * 0.3, 0.08).svg;
  });
  out('stack.svg', frame(W, H, 'stack.toml', s, ''));
}
console.log('static assets written');
