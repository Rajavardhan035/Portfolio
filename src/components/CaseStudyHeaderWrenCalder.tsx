/**
 * CaseStudyHeaderWrenCalder — CaseStudyHeaderWrenCalder
 * 100% self-contained: one file, React 18 + the imports below. Fonts load from
 * Google Fonts; images/media load from cdn.header.design.
 *
 *
 */
'use client'
// @ts-nocheck
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'


const FONTS = ["https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=DM+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap"]

const CSS = String.raw`
.hd-wren-calder { position: relative; min-height: 100vh; }
.hd-wren-calder {
  --pine: #0f3b22;
  --felt: #1f6534;
  --cream: #f1e9d4;
  --paper: #f3ecdb;
  --red: #ff4b2b;
  --ink: #10241a;

  --f-big: "Big Shoulders Display", "Arial Narrow", sans-serif;
  --f-mono: "DM Mono", ui-monospace, monospace;
  --f-body: "Inter", system-ui, sans-serif;

  --ease-out: cubic-bezier(.22, .61, .36, 1);
  --ease-expo: cubic-bezier(.16, 1, .3, 1);
  --ease-spring: cubic-bezier(.34, 1.4, .64, 1);
}
.hd-wren-calder, .hd-wren-calder * { box-sizing: border-box; margin: 0; padding: 0; }
.hd-wren-calder { background: #174d27; color: var(--cream); font-family: var(--f-body); overflow-x: clip; -webkit-font-smoothing: antialiased; }
.hd-wren-calder button, .hd-wren-calder input, .hd-wren-calder textarea { font: inherit; color: inherit; }
.hd-wren-calder button { cursor: pointer; background: none; border: 0; }
.hd-wren-calder img { display: block; }
.hd-wren-calder .mono, .hd-wren-calder .kicker, .hd-wren-calder .hint, .hd-wren-calder .dock-head small { font-family: var(--f-mono); font-weight: 500; text-transform: uppercase; letter-spacing: .08em; }
.hd-wren-calder .hero { position: relative; width: 100%; height: 100vh; height: 100svh; overflow: hidden; user-select: none; -webkit-user-select: none; }
.hd-wren-calder .table { display: block; position: absolute; inset: 0; transform-origin: 0 0; will-change: transform; }
.hd-wren-calder .felt { position: absolute; inset: -4%;
  background:
    radial-gradient(ellipse 55% 60% at 64% 48%, rgba(120, 200, 110, .28), transparent 70%),
    radial-gradient(ellipse 120% 90% at 50% 50%, #26763c 0%, #1c5c2e 55%, #113d1d 100%); }
.hd-wren-calder .felt::before { content: ""; position: absolute; inset: 0; box-shadow: inset 0 0 220px 40px rgba(4, 22, 10, .55); }
.hd-wren-calder .felt::after { content: ""; position: absolute; inset: 0; opacity: .9; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E"); }
.hd-wren-calder .mat span { position: absolute; opacity: .35; }
.hd-wren-calder .mat-x { left: 0; right: 0; bottom: 0; height: 14px;
  background: repeating-linear-gradient(90deg, var(--cream) 0 1px, transparent 1px 10px) bottom / 100% 6px no-repeat,
              repeating-linear-gradient(90deg, var(--cream) 0 1px, transparent 1px 50px) bottom / 100% 14px no-repeat; }
.hd-wren-calder .mat-y { top: 0; bottom: 0; right: 0; width: 14px;
  background: repeating-linear-gradient(180deg, var(--cream) 0 1px, transparent 1px 10px) right / 6px 100% no-repeat,
              repeating-linear-gradient(180deg, var(--cream) 0 1px, transparent 1px 50px) right / 14px 100% no-repeat; }
.hd-wren-calder .cards { position: absolute; inset: 0; }
.hd-wren-calder .grain { position: absolute; inset: 0; pointer-events: none; opacity: .2; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E"); }
.hd-wren-calder .card { position: absolute; left: 0; top: 0; width: var(--cw); height: var(--ch); padding: calc(var(--cs) * 11px);
  display: flex; flex-direction: column; gap: calc(var(--cs) * 8px); color: var(--ink); cursor: grab; touch-action: none;
  background: var(--paper);
  box-shadow: 0 calc(2px + var(--lift, 0) * 26px) calc(4px + var(--lift, 0) * 40px) rgba(4, 20, 10, calc(.35 + var(--lift, 0) * .1)), 0 1px 1px rgba(0,0,0,.25);
  will-change: transform; }
.hd-wren-calder .card::before { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .5; mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.4' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .55 0 0 0 0 .5 0 0 0 0 .4 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E"); }
.hd-wren-calder .card::after { content: ""; position: absolute; left: 50%; top: calc(var(--cs) * -9px); width: calc(var(--cs) * 70px); height: calc(var(--cs) * 20px); translate: -50% 0; rotate: var(--tape, -3deg);
  background: rgba(241, 233, 212, .62); box-shadow: 0 1px 2px rgba(0,0,0,.12); }
.hd-wren-calder .card.held { cursor: grabbing; }
.hd-wren-calder .card:focus-visible { outline: 3px solid var(--cream); outline-offset: 4px; }
.hd-wren-calder .card > * { pointer-events: none; }
.hd-wren-calder .c-top { display: flex; justify-content: space-between; font-family: var(--f-mono); font-weight: 500; font-size: calc(var(--cs) * 9.5px); letter-spacing: .08em; text-transform: uppercase; }
.hd-wren-calder .c-top b { font-weight: 500; color: var(--red); }
.hd-wren-calder .c-mock { flex: 1; min-height: 0; }
.hd-wren-calder .c-mock .mock { height: 100%; }
.hd-wren-calder .c-name { font-family: var(--f-big); font-weight: 900; text-transform: uppercase; font-size: calc(var(--cs) * 34px); line-height: .86; }
.hd-wren-calder .c-line { font-size: calc(var(--cs) * 12px); line-height: 1.35; opacity: .75; }
.hd-wren-calder .c-foot { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(16,36,26,.25); padding-top: calc(var(--cs) * 7px); font-family: var(--f-mono); font-size: calc(var(--cs) * 9px); letter-spacing: .08em; text-transform: uppercase; }
.hd-wren-calder .c-foot span:last-child { background: var(--ink); color: var(--paper); padding: calc(var(--cs) * 3px) calc(var(--cs) * 7px); border-radius: 99px; }
.hd-wren-calder .top { position: absolute; left: 0; right: 0; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 22px 28px; z-index: 6; pointer-events: none; }
.hd-wren-calder .top > * { pointer-events: auto; }
.hd-wren-calder .logo { width: 40px; height: 40px; color: var(--cream); display: block; transition: transform .5s var(--ease-spring); }
.hd-wren-calder .logo:hover { transform: rotate(-12deg) scale(1.08); }
.hd-wren-calder .logo svg { width: 100%; height: 100%; }
.hd-wren-calder .top-nav { display: flex; gap: 6px; }
.hd-wren-calder .pill { padding: 10px 16px; border-radius: 99px; background: rgba(10, 36, 22, .72); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  font-family: var(--f-mono); font-size: 11px; letter-spacing: .1em; text-transform: uppercase; box-shadow: inset 0 0 0 1px rgba(241,233,212,.14); transition: background .25s, color .25s; }
.hd-wren-calder .pill:hover { background: var(--cream); color: var(--pine); }
.hd-wren-calder .pill-red { background: var(--red); box-shadow: none; }
.hd-wren-calder .copy { position: absolute; left: 28px; top: 13vh; z-index: 4; pointer-events: none; }
.hd-wren-calder .kicker { display: flex; align-items: center; gap: 8px; font-size: 11px; color: rgba(241,233,212,.85); margin-bottom: 1.6vh; }
.hd-wren-calder .kicker i { width: 7px; height: 7px; border-radius: 50%; border: 1.5px solid currentColor; }
.hd-wren-calder .headline { font-family: var(--f-big); font-weight: 900; text-transform: uppercase; line-height: .8; letter-spacing: -.005em;
  font-size: min(12.5vw, 19vh); display: flex; flex-direction: column; color: var(--cream);
  filter: drop-shadow(0 .035em 0 rgba(6, 30, 14, .55)) drop-shadow(0 .1em .14em rgba(0, 0, 0, .25)); }
.hd-wren-calder .headline .ln { display: block; white-space: nowrap; }
.hd-wren-calder .headline .ch { display: inline-block; }
.hd-wren-calder .headline .ln, .hd-wren-calder .headline .ch {
  background: var(--cream) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.3' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .62 0 0 0 0 .58 0 0 0 0 .48 0 0 0 1.6 -.55'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E");
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.hd-wren-calder .headline .ln:has(.ch) { background: none; -webkit-text-fill-color: initial; }
.hd-wren-calder .hint { position: absolute; left: 0; top: 0; z-index: 4; pointer-events: none; display: flex; flex-direction: column; gap: 1px; background: rgba(10,36,22,.82); padding: 6px 9px 5px; font-size: 10px; white-space: nowrap; opacity: 0; transition: opacity .4s; }
.hd-wren-calder .hint span { opacity: .6; }
.hd-wren-calder .hero.show-hint .hint { opacity: 1; }
.hd-wren-calder .hint::before { content: ""; position: absolute; left: -26px; top: 50%; width: 22px; border-top: 1px dashed rgba(241,233,212,.7); }
.hd-wren-calder .dock { position: absolute; left: 28px; bottom: 26px; z-index: 5; width: 360px; }
.hd-wren-calder .dock-head small { font-size: 9.5px; color: rgba(241,233,212,.75); }
.hd-wren-calder .dock-head h2 { font-family: var(--f-big); font-weight: 900; text-transform: uppercase; font-size: 46px; line-height: .85; margin-top: 4px; text-shadow: 0 3px 0 rgba(6,30,14,.5); }
.hd-wren-calder .dock-nums { display: grid; grid-template-columns: repeat(6, 1fr); margin-top: 10px; border-top: 1.5px solid rgba(241,233,212,.85); border-bottom: 1.5px solid rgba(241,233,212,.85); }
.hd-wren-calder .dock-nums button { font-family: var(--f-big); font-weight: 800; font-size: 20px; padding: 6px 0 5px; border-right: 1px solid rgba(241,233,212,.35); transition: background .25s, color .25s; }
.hd-wren-calder .dock-nums button:last-child { border-right: 0; }
.hd-wren-calder .dock-nums button:hover, .hd-wren-calder .dock-nums button.on { background: var(--cream); color: var(--pine); }
.hd-wren-calder .tidy { display: inline-flex; align-items: center; gap: 8px; margin-top: 12px; font-family: var(--f-mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; padding: 7px 12px 6px; border-radius: 99px; box-shadow: inset 0 0 0 1.2px rgba(241,233,212,.6); transition: background .25s, color .25s; }
.hd-wren-calder .tidy:hover { background: var(--cream); color: var(--pine); }
.hd-wren-calder .tidy i { width: 12px; height: 10px; background: linear-gradient(currentColor 0 0) 0 0 / 5px 4px no-repeat, linear-gradient(currentColor 0 0) 100% 0 / 5px 4px no-repeat, linear-gradient(currentColor 0 0) 0 100% / 5px 4px no-repeat, linear-gradient(currentColor 0 0) 100% 100% / 5px 4px no-repeat; }
.hd-wren-calder .sun { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 3; pointer-events: none; mix-blend-mode: soft-light; opacity: 0; transition: opacity 2.4s var(--ease-out); }
.hd-wren-calder .sun.on { opacity: 1; }
.hd-wren-calder .sun.soft { filter: blur(3px); }
.hd-wren-calder .drawer { position: absolute; inset: 0; z-index: 10; visibility: hidden; transition: visibility 0s .6s; }
.hd-wren-calder .drawer.open { visibility: visible; transition: none; }
.hd-wren-calder .dr-scrim { position: absolute; inset: 0; background: rgba(6, 22, 12, .5); opacity: 0; transition: opacity .45s var(--ease-out); }
.hd-wren-calder .drawer.open .dr-scrim { opacity: 1; }
.hd-wren-calder .dr-panel { isolation: isolate; position: absolute; right: 0; top: 0; bottom: 0; width: min(660px, 100vw); background: var(--paper); color: var(--pine); display: flex; flex-direction: column;
  transform: translateX(104%); transition: transform .6s var(--ease-expo); box-shadow: -30px 0 60px -20px rgba(0,0,0,.4); user-select: text; -webkit-user-select: text; }
.hd-wren-calder .drawer.open .dr-panel { transform: none; }
.hd-wren-calder .dr-top { display: flex; justify-content: space-between; align-items: center; padding: 18px 22px; border-bottom: 1.5px solid var(--pine); }
.hd-wren-calder .dr-tabs { display: flex; gap: 4px; }
.hd-wren-calder .dr-tabs button { font-family: var(--f-mono); font-size: 11px; letter-spacing: .1em; text-transform: uppercase; padding: 8px 12px 7px; border-radius: 99px; transition: background .25s, color .25s; }
.hd-wren-calder .dr-tabs button.on { background: var(--pine); color: var(--paper); }
.hd-wren-calder .dr-tabs button:not(.on):hover { box-shadow: inset 0 0 0 1px var(--pine); }
.hd-wren-calder .dr-x { width: 38px; height: 38px; border-radius: 50%; font-size: 24px; line-height: 1; box-shadow: inset 0 0 0 1.5px var(--pine); transition: background .25s, color .25s; }
.hd-wren-calder .dr-x:hover { background: var(--red); color: #fff; box-shadow: none; }
.hd-wren-calder .dr-body { flex: 1; overflow: auto; padding: 26px 28px 44px; overscroll-behavior: contain; }
.hd-wren-calder .pane { display: none; }
.hd-wren-calder .pane.on { display: block; animation: hd-wren-calder-paneIn .5s var(--ease-expo); }
@keyframes hd-wren-calder-paneIn { from { opacity: 0; translate: 0 12px; } }
.hd-wren-calder .pane .mono { font-size: 10.5px; opacity: .7; margin-top: 22px; }
.hd-wren-calder .pane > .mono:first-child { margin-top: 0; }
.hd-wren-calder .dr-h { font-family: var(--f-big); font-weight: 900; text-transform: uppercase; font-size: clamp(44px, 6vw, 68px); line-height: .86; margin: 8px 0 20px; }
.hd-wren-calder .index { border-top: 1.5px solid var(--pine); }
.hd-wren-calder .ix { width: 100%; display: grid; grid-template-columns: 44px 1fr auto 74px; align-items: center; gap: 14px; text-align: left; padding: 12px 4px; border-bottom: 1px solid rgba(15,59,34,.25); transition: background .25s; }
.hd-wren-calder .ix:hover { background: rgba(15,59,34,.07); }
.hd-wren-calder .ix .no { font-family: var(--f-big); font-weight: 900; font-size: 36px; line-height: .9; }
.hd-wren-calder .ix .nm b { display: block; font-family: var(--f-big); font-weight: 800; text-transform: uppercase; font-size: 24px; line-height: 1; }
.hd-wren-calder .ix .nm span { font-size: 13px; opacity: .7; }
.hd-wren-calder .ix .kd { font-family: var(--f-mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; opacity: .7; text-align: right; }
.hd-wren-calder .ix .th { height: 54px; }
.hd-wren-calder .ix .th .mock { height: 100%; }
.hd-wren-calder .case-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-family: var(--f-mono); font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; }
.hd-wren-calder .case-back { text-decoration: underline; text-underline-offset: 4px; font-family: inherit; letter-spacing: inherit; text-transform: inherit; }
.hd-wren-calder .case-sum { font-size: 19px; line-height: 1.45; font-weight: 500; margin-bottom: 18px; }
.hd-wren-calder .case-meta { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1.5px solid var(--pine); border-bottom: 1px solid rgba(15,59,34,.25); margin-bottom: 20px; }
.hd-wren-calder .case-meta div { padding: 8px 10px 9px 0; }
.hd-wren-calder .case-meta small, .hd-wren-calder .outcomes small { display: block; font-family: var(--f-mono); font-size: 9.5px; letter-spacing: .08em; text-transform: uppercase; opacity: .65; }
.hd-wren-calder .case-meta b { display: block; font-size: 13px; font-weight: 600; margin-top: 3px; line-height: 1.3; }
.hd-wren-calder .case-hero { height: 320px; margin-bottom: 22px; }
.hd-wren-calder .case-hero .mock { height: 100%; }
.hd-wren-calder .case-sec h4 { font-family: var(--f-mono); font-weight: 500; font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; margin: 20px 0 8px; }
.hd-wren-calder .case-sec p { font-size: 15.5px; line-height: 1.6; }
.hd-wren-calder .case-sec ul { list-style: none; counter-reset: d; }
.hd-wren-calder .case-sec li { counter-increment: d; display: grid; grid-template-columns: 34px 1fr; font-size: 15px; line-height: 1.5; padding: 7px 0; border-bottom: 1px solid rgba(15,59,34,.15); }
.hd-wren-calder .case-sec li::before { content: counter(d, decimal-leading-zero); font-family: var(--f-mono); font-size: 11px; opacity: .55; padding-top: 3px; }
.hd-wren-calder .outcomes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 6px; }
.hd-wren-calder .outcomes div { background: var(--pine); color: var(--paper); padding: 12px 12px 10px; }
.hd-wren-calder .outcomes b { display: block; font-family: var(--f-big); font-weight: 900; font-size: 34px; line-height: .9; margin-bottom: 6px; }
.hd-wren-calder .outcomes small { opacity: .8; line-height: 1.35; text-transform: none; letter-spacing: 0; font-family: var(--f-body); font-size: 12.5px; }
.hd-wren-calder .quote { margin-top: 24px; padding-left: 14px; border-left: 3px solid var(--red); }
.hd-wren-calder .quote p { font-family: var(--f-big); font-weight: 800; text-transform: uppercase; font-size: 30px; line-height: .95; }
.hd-wren-calder .quote small { display: block; margin-top: 8px; font-family: var(--f-mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; opacity: .7; }
.hd-wren-calder .case-next { margin-top: 26px; display: flex; justify-content: space-between; align-items: center; width: 100%; padding: 16px 0; border-top: 1.5px solid var(--pine); font-family: var(--f-big); font-weight: 900; text-transform: uppercase; font-size: 34px; text-align: left; }
.hd-wren-calder .case-next span { font-family: var(--f-mono); font-size: 10.5px; letter-spacing: .08em; opacity: .7; font-weight: 500; }
.hd-wren-calder .dr-panel::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: 0; transition: opacity .45s var(--ease-out);
  background:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E"),
    radial-gradient(ellipse 120% 80% at 35% 25%, #2a7a40 0%, #1d5d2f 55%, #123f1f 100%);
  background-blend-mode: overlay, normal; }
.hd-wren-calder .drawer.is-felt .dr-panel::before { opacity: 1; }
.hd-wren-calder .dr-top { transition: color .35s, border-color .35s; }
.hd-wren-calder .drawer.is-felt .dr-top { color: var(--cream); border-color: rgba(241,233,212,.3); }
.hd-wren-calder .drawer.is-felt .dr-tabs button.on { background: var(--cream); color: var(--pine); }
.hd-wren-calder .drawer.is-felt .dr-tabs button:not(.on):hover { box-shadow: inset 0 0 0 1px var(--cream); }
.hd-wren-calder .drawer.is-felt .dr-x { box-shadow: inset 0 0 0 1.5px var(--cream); }
.hd-wren-calder .pane-felt { color: var(--cream); }
.hd-wren-calder .pane-felt > .mono { opacity: .75; }
.hd-wren-calder .pane-felt > .dr-h { filter: drop-shadow(0 .05em 0 rgba(6, 30, 14, .7)); }
.hd-wren-calder .doc, .hd-wren-calder .label { position: relative; background: #f7f1e2; color: var(--pine);
  box-shadow: 0 2px 4px rgba(0,0,0,.12), 0 26px 40px -20px rgba(0,0,0,.6); }
.hd-wren-calder .doc { padding: 20px 24px 22px; margin: 4px 2px 18px; }
.hd-wren-calder .doc::before { content: ""; position: absolute; inset: 10px -6px -8px 10px; z-index: -1; background: #e6dcc2; rotate: 1.8deg; box-shadow: 0 20px 30px -16px rgba(0,0,0,.55); }
.hd-wren-calder .doc .mono { font-size: 10px; opacity: .65; margin-top: 18px; }
.hd-wren-calder .dk-head { display: flex; justify-content: space-between; align-items: end; gap: 16px; padding-bottom: 12px; border-bottom: 1.5px solid var(--pine); }
.hd-wren-calder .dk-head small { display: block; font-family: var(--f-mono); font-size: 9.5px; letter-spacing: .1em; text-transform: uppercase; opacity: .6; }
.hd-wren-calder .dk-head b { font-family: var(--f-big); font-weight: 800; text-transform: uppercase; font-size: 22px; line-height: 1; }
.hd-wren-calder .dk-route { display: flex; align-items: end; gap: 12px; text-align: left; }
.hd-wren-calder .dk-route i { font-style: normal; font-size: 20px; line-height: 1; color: var(--red); }
.hd-wren-calder .dk-band { display: flex; justify-content: space-between; gap: 10px; margin: 0 -24px 18px; padding: 7px 24px 6px; background: var(--red); color: #fff;
  font-family: var(--f-mono); font-size: 10px; letter-spacing: .16em; text-transform: uppercase; }
.hd-wren-calder .dk-main { display: grid; grid-template-columns: 186px 1fr; gap: 24px; align-items: start; }
.hd-wren-calder .dk-main .mono:first-child { margin-top: 0; }
.hd-wren-calder .polaroid { position: relative; background: #fff; padding: 9px 9px 32px; rotate: -3deg; margin-top: 8px; box-shadow: 0 2px 3px rgba(0,0,0,.15), 0 14px 22px -12px rgba(0,0,0,.45); }
.hd-wren-calder .polaroid::after { content: ""; position: absolute; left: 50%; top: -11px; width: 78px; height: 22px; translate: -50% 0; rotate: 5deg; background: rgba(236, 226, 190, .82); box-shadow: 0 1px 2px rgba(0,0,0,.1); }
.hd-wren-calder .polaroid img { width: 100%; aspect-ratio: 4/5; object-fit: cover; filter: saturate(.85) contrast(1.03); }
.hd-wren-calder .polaroid figcaption { position: absolute; left: 10px; right: 10px; bottom: 10px; font-family: var(--f-mono); font-size: 9px; letter-spacing: .06em; text-transform: uppercase; opacity: .7; }
.hd-wren-calder .dk-bio .dr-h { font-size: clamp(40px, 5vw, 56px); margin: 6px 0 14px; }
.hd-wren-calder .dk-bio p { font-size: 14.5px; line-height: 1.6; margin-bottom: 10px; }
.hd-wren-calder .dk-bio .lead { font-size: 16.5px; line-height: 1.45; font-weight: 500; }
.hd-wren-calder .dk-stats { display: grid; grid-template-columns: repeat(3, 1fr); margin: 18px 0 2px; border: 1.5px solid var(--pine); }
.hd-wren-calder .dk-stats div { padding: 8px 12px 10px; }
.hd-wren-calder .dk-stats div + div { border-left: 1.5px solid var(--pine); }
.hd-wren-calder .dk-stats dt { font-family: var(--f-mono); font-size: 9.5px; letter-spacing: .08em; text-transform: uppercase; opacity: .65; }
.hd-wren-calder .dk-stats dd { font-family: var(--f-big); font-weight: 900; font-size: 46px; line-height: .9; margin-top: 2px; }
.hd-wren-calder .dk-cols { display: grid; grid-template-columns: 1.15fr 1fr; gap: 26px; }
.hd-wren-calder .route { list-style: none; position: relative; margin-top: 12px; padding-left: 22px; }
.hd-wren-calder .route::before { content: ""; position: absolute; left: 5px; top: 8px; bottom: 22px; border-left: 2px dashed rgba(15,59,34,.45); }
.hd-wren-calder .route li { position: relative; padding-bottom: 14px; }
.hd-wren-calder .route li::before { content: ""; position: absolute; left: -22px; top: 4px; width: 12px; height: 12px; border-radius: 50%; background: #f7f1e2; box-shadow: inset 0 0 0 2px var(--pine); }
.hd-wren-calder .route li.now::before { background: var(--red); box-shadow: inset 0 0 0 2px var(--red), 0 0 0 4px rgba(255,75,43,.2); }
.hd-wren-calder .route span { display: block; font-family: var(--f-mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; opacity: .65; }
.hd-wren-calder .route b { display: block; font-family: var(--f-big); font-weight: 800; text-transform: uppercase; font-size: 20px; line-height: 1.05; margin-top: 2px; }
.hd-wren-calder .route em { font-style: normal; font-size: 13.5px; opacity: .75; }
.hd-wren-calder .packing { list-style: none; margin-top: 10px; }
.hd-wren-calder .packing li { display: grid; grid-template-columns: 16px 1fr; gap: 10px; align-items: center; font-size: 14px; padding: 7px 0; border-bottom: 1px dotted rgba(15,59,34,.4); }
.hd-wren-calder .packing li::before { content: "✓"; width: 16px; height: 16px; box-shadow: inset 0 0 0 1.5px var(--pine); color: var(--red); font-weight: 700; font-size: 13px; line-height: 16px; text-align: center; }
.hd-wren-calder .clients { list-style: none; display: flex; flex-wrap: wrap; gap: 7px; margin: 10px 0 20px; }
.hd-wren-calder .clients li { font-family: var(--f-big); font-weight: 800; text-transform: uppercase; font-size: 17px; line-height: 1; padding: 5px 9px 4px; border: 1.5px solid currentColor; rotate: -1deg; }
.hd-wren-calder .clients li:nth-child(even) { rotate: 1.2deg; }
.hd-wren-calder .clients li:nth-child(3n) { color: var(--red); }
.hd-wren-calder .dk-foot { display: flex; justify-content: space-between; align-items: end; gap: 16px; padding-top: 14px; border-top: 1.5px solid var(--pine); }
.hd-wren-calder .sign svg { display: block; width: 150px; height: 47px; }
.hd-wren-calder .sign path { fill: none; stroke: #1d3f8f; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; }
.hd-wren-calder .pane.on .sign path { animation: hd-wren-calder-sign 1.6s .45s cubic-bezier(.45, .05, .35, 1) forwards; }
@keyframes hd-wren-calder-sign { to { stroke-dashoffset: 0; } }
.hd-wren-calder .sign small { display: block; font-family: var(--f-mono); font-size: 9.5px; letter-spacing: .08em; text-transform: uppercase; opacity: .6; border-top: 1px solid rgba(15,59,34,.4); padding-top: 5px; width: 170px; }
.hd-wren-calder .btn { display: inline-flex; align-items: center; gap: 8px; padding: 12px 18px 11px; border-radius: 99px; font-family: var(--f-mono); font-size: 11px; letter-spacing: .08em; text-transform: uppercase; transition: background .25s, color .25s; }
.hd-wren-calder .btn-red { background: var(--red); color: #fff; }
.hd-wren-calder .btn-red:hover { background: var(--pine); }
.hd-wren-calder .btn-line { box-shadow: inset 0 0 0 1.5px currentColor; }
.hd-wren-calder .btn-line:hover { background: var(--cream); color: var(--pine); }
.hd-wren-calder .contact-intro { font-size: 16px; line-height: 1.5; margin-bottom: 20px; max-width: 480px; opacity: .9; }
.hd-wren-calder .label { display: block; border-radius: 14px; padding: 18px 20px 18px; margin: 0 2px; }
.hd-wren-calder .label::before { content: ""; position: absolute; inset: 7px; border: 1.5px dashed rgba(15,59,34,.4); border-radius: 9px; pointer-events: none; }
.hd-wren-calder .lb-head { display: flex; gap: 12px; margin-bottom: 14px; }
.hd-wren-calder .lb-fragile { flex: 1; display: flex; align-items: center; gap: 14px; background: var(--red); color: #fff; border-radius: 6px; padding: 9px 14px 8px; }
.hd-wren-calder .lb-fragile b { font-family: var(--f-big); font-weight: 900; text-transform: uppercase; font-size: 38px; line-height: .82; }
.hd-wren-calder .lb-fragile span { font-family: var(--f-mono); font-size: 9.5px; letter-spacing: .12em; text-transform: uppercase; line-height: 1.4; }
.hd-wren-calder .lb-stamp { width: 64px; flex: none; display: grid; place-items: center; gap: 2px; padding: 8px 6px; background: var(--pine); color: var(--cream); rotate: 3deg;
  -webkit-mask: radial-gradient(circle, transparent 2.4px, #000 2.8px) -4px -4px / 8px 8px, linear-gradient(#000 0 0) center / calc(100% - 8px) calc(100% - 8px) no-repeat;
          mask: radial-gradient(circle, transparent 2.4px, #000 2.8px) -4px -4px / 8px 8px, linear-gradient(#000 0 0) center / calc(100% - 8px) calc(100% - 8px) no-repeat; }
.hd-wren-calder .lb-stamp svg { width: 30px; height: 30px; }
.hd-wren-calder .lb-stamp small { font-family: var(--f-mono); font-size: 7.5px; letter-spacing: .08em; text-transform: uppercase; }
.hd-wren-calder .lb-to { padding: 10px 0 12px; border-top: 1.5px solid var(--pine); border-bottom: 1.5px solid var(--pine); }
.hd-wren-calder .lb-to small, .hd-wren-calder .lb-k, .hd-wren-calder .lb-from label > span, .hd-wren-calder .lb-msg > span, .hd-wren-calder .budget legend { display: block; font-family: var(--f-mono); font-size: 9.5px; letter-spacing: .1em; text-transform: uppercase; opacity: .6; margin-bottom: 4px; }
.hd-wren-calder .lb-to b { display: block; font-family: var(--f-big); font-weight: 900; text-transform: uppercase; font-size: 32px; line-height: .95; }
.hd-wren-calder .lb-to span { font-size: 13.5px; opacity: .8; }
.hd-wren-calder .lb-from { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; padding-top: 12px; }
.hd-wren-calder .lb-from .lb-k { grid-column: 1 / -1; color: var(--red); opacity: 1; }
.hd-wren-calder .label input:not([type=radio]), .hd-wren-calder .label textarea { width: 100%; border: 0; border-bottom: 1.5px solid var(--pine); background: transparent; padding: 6px 0; font-size: 17px; color: var(--pine); outline: none; resize: none; transition: border-color .2s; }
.hd-wren-calder .label input:focus, .hd-wren-calder .label textarea:focus { border-color: var(--red); }
.hd-wren-calder .label .bad { border-color: var(--red) !important; }
.hd-wren-calder .label ::placeholder { color: rgba(15,59,34,.35); }
.hd-wren-calder .budget { border: 0; display: flex; flex-wrap: wrap; gap: 8px 20px; padding: 14px 0 4px; }
.hd-wren-calder .budget legend { width: 100%; float: left; }
.hd-wren-calder .budget label { position: relative; }
.hd-wren-calder .budget input { position: absolute; opacity: 0; }
.hd-wren-calder .budget label span { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; cursor: pointer; }
.hd-wren-calder .budget label span::before { content: ""; width: 17px; height: 17px; box-shadow: inset 0 0 0 1.5px var(--pine); color: var(--red); font-weight: 700; font-size: 16px; line-height: 17px; text-align: center; transition: background .2s; }
.hd-wren-calder .budget input:checked + span::before { content: "✕"; }
.hd-wren-calder .budget label:hover span::before { background: rgba(15,59,34,.08); }
.hd-wren-calder .budget input:focus-visible + span { outline: 2px solid var(--red); outline-offset: 3px; }
.hd-wren-calder .lb-msg { display: block; padding-top: 12px; }
.hd-wren-calder .label textarea { border: 0; padding: 0; font-size: 15.5px; line-height: 28px; height: 112px;
  background: repeating-linear-gradient(transparent 0 27px, rgba(15,59,34,.25) 27px 28px); background-attachment: local; }
.hd-wren-calder .form-note { min-height: 1.2em; font-size: 13px; color: #c3260c; margin-top: 6px; }
.hd-wren-calder .lb-foot { display: flex; justify-content: space-between; align-items: end; gap: 14px; padding-top: 12px; border-top: 1.5px solid var(--pine); }
.hd-wren-calder .barcode i { display: block; width: 176px; height: 36px;
  background:
    repeating-linear-gradient(90deg, var(--pine) 0 2px, transparent 2px 5px),
    repeating-linear-gradient(90deg, var(--pine) 0 1px, transparent 1px 7px),
    repeating-linear-gradient(90deg, transparent 0 9px, var(--pine) 9px 12px, transparent 12px 17px); }
.hd-wren-calder .barcode small { display: block; font-family: var(--f-mono); font-size: 9.5px; letter-spacing: .24em; margin-top: 4px; }
.hd-wren-calder .postmark { position: absolute; right: 22px; top: 96px; width: 124px; height: 124px; color: var(--red); pointer-events: none; opacity: 0; rotate: -14deg; mix-blend-mode: multiply; }
.hd-wren-calder .postmark svg { width: 100%; height: 100%; }
.hd-wren-calder .postmark text { fill: currentColor; font-family: var(--f-mono); font-weight: 500; }
.hd-wren-calder .postmark b { position: absolute; inset: 0; display: grid; place-items: center; font-family: var(--f-big); font-weight: 900; font-size: 21px; line-height: .9; text-align: center; }
.hd-wren-calder .pm-waves { position: absolute; right: 92%; top: 36%; width: 150px; height: 34px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='34'%3E%3Cpath d='M0 4q10-6 20 0t20 0M0 13q10-6 20 0t20 0M0 22q10-6 20 0t20 0M0 31q10-6 20 0t20 0' fill='none' stroke='%23ff4b2b' stroke-width='2.4'/%3E%3C/svg%3E") 0 0 / 40px 34px repeat-x; }
.hd-wren-calder .pane.is-sent .postmark { animation: hd-wren-calder-postmark .5s cubic-bezier(.3, 1.5, .55, 1) forwards; }
@keyframes hd-wren-calder-postmark { from { opacity: 0; scale: 1.9; } to { opacity: .9; scale: 1; } }
.hd-wren-calder .pane.is-sent .label { animation: hd-wren-calder-thump .35s .14s ease-out; }
@keyframes hd-wren-calder-thump { 40% { translate: 0 3px; scale: .992; } }
.hd-wren-calder .pane.is-sent .label :is(input, textarea, label) { pointer-events: none; }
.hd-wren-calder .pane.is-sent .lb-foot .btn { visibility: hidden; }
.hd-wren-calder .sent { display: none; margin-top: 18px; }
.hd-wren-calder .sent p { font-size: 16px; line-height: 1.5; margin-bottom: 14px; max-width: 460px; }
.hd-wren-calder .pane.is-sent .sent { display: block; animation: hd-wren-calder-paneIn .6s .35s var(--ease-expo) backwards; }
.hd-wren-calder .links { margin-top: 28px !important; }
.hd-wren-calder .links a { color: inherit; }
.hd-wren-calder .loader { position: absolute; inset: 0; z-index: 20; pointer-events: none; }
.hd-wren-calder .loader.gone { display: none; }
.hd-wren-calder .ld-count { position: absolute; left: 28px; bottom: 26px; }
.hd-wren-calder .ld-count small { display: block; font-family: var(--f-mono); font-size: 10px; letter-spacing: .1em; text-transform: uppercase; color: rgba(241,233,212,.85); }
.hd-wren-calder .ld-count b { display: block; font-family: var(--f-big); font-weight: 900; font-size: clamp(72px, 10vw, 130px); line-height: .85; color: var(--cream); margin-top: 6px; text-shadow: 0 4px 0 rgba(6,30,14,.45); }
.hd-wren-calder .hero.loading .copy, .hd-wren-calder .hero.loading .dock, .hd-wren-calder .hero.loading .top-nav { opacity: 0; }
.hd-wren-calder .mock { position: relative; container-type: size; overflow: hidden; background: var(--tc); display: grid; place-items: center; pointer-events: none; color: #10241a; text-align: left; font-family: var(--f-body); text-transform: none; letter-spacing: 0; }
.hd-wren-calder .mock > * { --k: min(.735cqw, 1cqh); }
.hd-wren-calder .mock img { width: 100%; height: 100%; object-fit: cover; }
.hd-wren-calder .mock h4 { font-family: var(--f-big); font-weight: 900; text-transform: uppercase; letter-spacing: 0; line-height: .88; }
.hd-wren-calder .mk-phone { width: calc(var(--k) * 44); height: calc(var(--k) * 92); background: #111; border-radius: calc(var(--k) * 7.4); padding: calc(var(--k) * 1.3); box-shadow: 0 calc(var(--k) * 3) calc(var(--k) * 9) rgba(0,0,0,.3); }
.hd-wren-calder .mk-screen { height: 100%; border-radius: calc(var(--k) * 6.2); background: #fff; overflow: hidden; padding: calc(var(--k) * 2.6) calc(var(--k) * 3.2) calc(var(--k) * 3.4); display: flex; flex-direction: column; gap: calc(var(--k) * 1.8); font-size: calc(var(--k) * 2.4); }
.hd-wren-calder .mk-status { display: flex; justify-content: space-between; align-items: center; font-size: calc(var(--k) * 2.1); font-weight: 600; padding: 0 calc(var(--k) * 1.4); }
.hd-wren-calder .mk-status i { width: calc(var(--k) * 4.4); height: calc(var(--k) * 2); border-radius: calc(var(--k) * .6); background: currentColor; opacity: .85; }
.hd-wren-calder .mk-browser { width: calc(var(--k) * 122); height: calc(var(--k) * 84); background: #fff; border-radius: calc(var(--k) * 2.4); overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 calc(var(--k) * 3) calc(var(--k) * 8) rgba(0,0,0,.25); }
.hd-wren-calder .mk-browser.tablet { border: calc(var(--k) * 2) solid #111; border-radius: calc(var(--k) * 5); }
.hd-wren-calder .mk-bar { flex: none; height: calc(var(--k) * 6.4); display: flex; align-items: center; gap: calc(var(--k) * 1.1); padding: 0 calc(var(--k) * 2.6); background: #ece8df; }
.hd-wren-calder .mk-bar i { width: calc(var(--k) * 1.7); height: calc(var(--k) * 1.7); border-radius: 50%; background: #ff6159; }
.hd-wren-calder .mk-bar i:nth-child(2) { background: #ffbd2e; }
.hd-wren-calder .mk-bar i:nth-child(3) { background: #28c941; }
.hd-wren-calder .mk-bar span { margin-left: calc(var(--k) * 3); flex: 0 1 calc(var(--k) * 50); background: #fff; border-radius: calc(var(--k) * 1.2); padding: calc(var(--k) * .5) calc(var(--k) * 2.6); font-size: calc(var(--k) * 2.3); color: rgba(16,36,26,.6); white-space: nowrap; overflow: hidden; }
.hd-wren-calder .mk-page { flex: 1; min-height: 0; padding: calc(var(--k) * 3) calc(var(--k) * 4.4) calc(var(--k) * 3.6); display: flex; flex-direction: column; }
.hd-wren-calder .mk-page nav { display: flex; align-items: baseline; gap: calc(var(--k) * 3.2); font-size: calc(var(--k) * 2.4); }
.hd-wren-calder .mk-page nav b { font-family: var(--f-big); font-weight: 900; text-transform: uppercase; font-size: calc(var(--k) * 4.6); margin-right: calc(var(--k) * 2); }
.hd-wren-calder .mk-page nav em { margin-left: auto; font-style: normal; font-weight: 600; }
.hd-wren-calder .tide { background: #f3f7f8; color: #0f3a52; }
.hd-wren-calder .td-photo { position: relative; flex: none; height: calc(var(--k) * 20); border-radius: calc(var(--k) * 3); overflow: hidden; }
.hd-wren-calder .td-photo span { position: absolute; left: calc(var(--k) * 1.6); bottom: calc(var(--k) * 1.4); background: #fff; border-radius: 99px; padding: calc(var(--k) * .4) calc(var(--k) * 1.6); font-size: calc(var(--k) * 2); font-weight: 600; }
.hd-wren-calder .td-label { font-size: calc(var(--k) * 2.1); color: #1d7a5a; font-weight: 600; }
.hd-wren-calder .tide h4 { font-size: calc(var(--k) * 7.5); }
.hd-wren-calder .td-curve { width: 100%; height: calc(var(--k) * 11); background: linear-gradient(#dceef3, transparent); border-radius: calc(var(--k) * 2); }
.hd-wren-calder .td-row { display: flex; gap: calc(var(--k) * 1); margin-top: auto; }
.hd-wren-calder .td-row span { flex: 1; background: #e2eef1; border-radius: calc(var(--k) * 2); padding: calc(var(--k) * 1.4) calc(var(--k) * 1.8); font-size: calc(var(--k) * 1.9); }
.hd-wren-calder .td-row b { display: block; font-size: calc(var(--k) * 2.8); }
.hd-wren-calder .thistle { background: #faf7fd; color: #2c1b45; }
.hd-wren-calder .th-steps { display: flex; gap: calc(var(--k) * .8); }
.hd-wren-calder .th-steps i { flex: 1; height: calc(var(--k) * .8); border-radius: 9px; background: #e2d9ef; }
.hd-wren-calder .th-steps .on { background: #5b3b8c; }
.hd-wren-calder .thistle small { font-size: calc(var(--k) * 2); opacity: .6; }
.hd-wren-calder .thistle h4 { font-size: calc(var(--k) * 5.6); }
.hd-wren-calder .th-card { flex: 1; border-radius: calc(var(--k) * 3); background: #2c1b45; color: #fff; display: flex; flex-direction: column; justify-content: flex-end; padding: calc(var(--k) * 2); gap: calc(var(--k) * 1.4); font-size: calc(var(--k) * 2.2); }
.hd-wren-calder .th-scan { flex: 1; border: calc(var(--k) * .4) dashed rgba(255,255,255,.6); border-radius: calc(var(--k) * 2); background: linear-gradient(transparent 46%, rgba(255,75,43,.9) 48% 52%, transparent 54%); }
.hd-wren-calder .th-note { font-size: calc(var(--k) * 2.1); }
.hd-wren-calder .th-cta, .hd-wren-calder .bt-cta { text-align: center; background: #2c1b45; color: #fff; border-radius: calc(var(--k) * 3); padding: calc(var(--k) * 2); font-weight: 600; font-size: calc(var(--k) * 2.5); }
.hd-wren-calder .kelpie { background: #fbf7ec; }
.hd-wren-calder .kp-body { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr 1fr; gap: calc(var(--k) * 4); margin-top: calc(var(--k) * 3); }
.hd-wren-calder .kp-form { display: flex; flex-direction: column; gap: calc(var(--k) * 1.6); }
.hd-wren-calder .kp-form small { font-size: calc(var(--k) * 2); text-transform: uppercase; letter-spacing: .08em; opacity: .55; }
.hd-wren-calder .kp-form h4 { font-size: calc(var(--k) * 8.4); }
.hd-wren-calder .kp-days { display: flex; gap: calc(var(--k) * 1); }
.hd-wren-calder .kp-days span { flex: 1; text-align: center; font-size: calc(var(--k) * 1.8); padding: calc(var(--k) * .8) 0; border-radius: calc(var(--k) * 1.6); background: #f0e6cc; }
.hd-wren-calder .kp-days b { display: block; font-size: calc(var(--k) * 3); font-family: var(--f-big); }
.hd-wren-calder .kp-days .on, .hd-wren-calder .kp-sail .on { background: #12304a; color: #fff; }
.hd-wren-calder .kp-sail { list-style: none; display: flex; flex-direction: column; gap: calc(var(--k) * .8); }
.hd-wren-calder .kp-sail li { display: flex; gap: calc(var(--k) * 1.6); align-items: center; padding: calc(var(--k) * 1.2) calc(var(--k) * 1.6); border-radius: calc(var(--k) * 1.6); background: #f0e6cc; font-size: calc(var(--k) * 2.1); }
.hd-wren-calder .kp-sail em { margin-left: auto; font-style: normal; opacity: .7; }
.hd-wren-calder .kp-cta { margin-top: auto; text-align: center; background: #ff4b2b; color: #fff; border-radius: calc(var(--k) * 1.6); padding: calc(var(--k) * 1.6); font-weight: 600; font-size: calc(var(--k) * 2.4); }
.hd-wren-calder .kp-img { border-radius: calc(var(--k) * 2); overflow: hidden; }
.hd-wren-calder .gk { background: #f4f7ef; }
.hd-wren-calder .gk-body { flex: 1; min-height: 0; display: grid; grid-template-columns: 1.4fr 1fr; gap: calc(var(--k) * 4); margin-top: calc(var(--k) * 3); }
.hd-wren-calder .gk-holes { display: grid; grid-template-columns: repeat(6, 1fr); gap: calc(var(--k) * 1); }
.hd-wren-calder .gk-holes span { display: grid; place-items: center; border-radius: calc(var(--k) * 1.6); background: #cfe6bd; font-family: var(--f-big); font-weight: 800; font-size: calc(var(--k) * 3.6); }
.hd-wren-calder .gk-holes .dry { background: #f2c86b; }
.hd-wren-calder .gk-holes .wet { background: #9fd6e2; }
.hd-wren-calder .gk-side { display: flex; flex-direction: column; gap: calc(var(--k) * 1.4); }
.hd-wren-calder .gk-side small { font-size: calc(var(--k) * 2); text-transform: uppercase; letter-spacing: .08em; opacity: .55; }
.hd-wren-calder .gk-side h4 { font-size: calc(var(--k) * 8); }
.hd-wren-calder .gk-bars { flex: 1; display: flex; align-items: flex-end; gap: calc(var(--k) * .8); border-bottom: 1px solid rgba(0,0,0,.2); }
.hd-wren-calder .gk-bars i { flex: 1; background: #2f6a2b; border-radius: calc(var(--k) * .6) calc(var(--k) * .6) 0 0; }
.hd-wren-calder .gk-side p { font-size: calc(var(--k) * 2.1); opacity: .7; }
.hd-wren-calder .bothy { background: #fbf6ee; color: #2b2016; }
.hd-wren-calder .bt-photo { position: relative; flex: none; height: calc(var(--k) * 30); border-radius: calc(var(--k) * 3); overflow: hidden; }
.hd-wren-calder .bt-photo span { position: absolute; right: calc(var(--k) * 1.6); top: calc(var(--k) * 1.4); background: #2f6a2b; color: #fff; border-radius: 99px; padding: calc(var(--k) * .4) calc(var(--k) * 1.6); font-size: calc(var(--k) * 1.9); font-weight: 600; }
.hd-wren-calder .bothy h4 { font-size: calc(var(--k) * 5.6); }
.hd-wren-calder .bt-meta { font-size: calc(var(--k) * 2.2); opacity: .7; }
.hd-wren-calder .bt-code { background: #efe2cc; border-radius: calc(var(--k) * 2.4); padding: calc(var(--k) * 1.8) calc(var(--k) * 2.2); }
.hd-wren-calder .bt-code small { font-size: calc(var(--k) * 1.9); opacity: .6; }
.hd-wren-calder .bt-code b { display: block; font-family: var(--f-big); font-weight: 900; font-size: calc(var(--k) * 6.4); letter-spacing: .1em; }
.hd-wren-calder .bt-cta { margin-top: auto; background: #2b2016; }
.hd-wren-calder .fn { padding: 0; flex-direction: row; background: #eef0e2; }
.hd-wren-calder .fn-map { position: relative; flex: 1.5; background:
  radial-gradient(circle at 30% 40%, rgba(110,150,80,.5), transparent 40%),
  radial-gradient(circle at 70% 70%, rgba(80,120,160,.45), transparent 30%),
  repeating-radial-gradient(circle at 45% 55%, transparent 0 calc(var(--k) * 4), rgba(60,80,40,.18) calc(var(--k) * 4) calc(var(--k) * 4.4)), #dfe3c8; }
.hd-wren-calder .fn-map i { position: absolute; width: calc(var(--k) * 3.4); height: calc(var(--k) * 3.4); margin: calc(var(--k) * -1.7); border-radius: 50% 50% 50% 0; transform: rotate(-45deg); background: #2f6a2b; border: calc(var(--k) * .5) solid #fff; }
.hd-wren-calder .fn-map i.on { background: #ff4b2b; width: calc(var(--k) * 4.6); height: calc(var(--k) * 4.6); }
.hd-wren-calder .fn-note { flex: 1; background: #fff; padding: calc(var(--k) * 4) calc(var(--k) * 3.6); display: flex; flex-direction: column; gap: calc(var(--k) * 1.6); }
.hd-wren-calder .fn-note small { font-size: calc(var(--k) * 2); opacity: .55; }
.hd-wren-calder .fn-note h4 { font-size: calc(var(--k) * 6.2); }
.hd-wren-calder .fn-note p { font-size: calc(var(--k) * 2.5); line-height: 1.4; opacity: .75; }
.hd-wren-calder .fn-tags { display: flex; gap: calc(var(--k) * 1); margin-top: auto; }
.hd-wren-calder .fn-tags span { font-size: calc(var(--k) * 2); padding: calc(var(--k) * .6) calc(var(--k) * 1.6); border-radius: 99px; background: #eef0e2; }
.hd-wren-calder .fn-tags span + span { background: #ffd8cf; }
@media (max-width: 720px) {
.hd-wren-calder .top { padding: 16px; }
.hd-wren-calder .pill { padding: 9px 12px; font-size: 10px; }
.hd-wren-calder .copy { left: 16px; right: 16px; top: 68px; }
.hd-wren-calder .headline { font-size: min(17vw, 9.5vh); }
.hd-wren-calder .kicker { font-size: 9.5px; margin-bottom: 8px; }
.hd-wren-calder .dock { left: 16px; right: 16px; bottom: 14px; width: auto; display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 10px; }
.hd-wren-calder .dock-head { display: none; }
.hd-wren-calder .dock-nums { margin-top: 0; }
.hd-wren-calder .dock-nums button { font-size: 18px; }
.hd-wren-calder .tidy { margin: 0; padding: 9px 10px 8px; }
.hd-wren-calder .tidy span { display: none; }
.hd-wren-calder .hint { font-size: 9px; }
.hd-wren-calder .dk-main, .hd-wren-calder .dk-cols { grid-template-columns: 1fr; gap: 14px; }
.hd-wren-calder .polaroid { width: 60%; margin: 8px 0 6px 6px; }
.hd-wren-calder .dk-head { flex-wrap: wrap; }
.hd-wren-calder .dk-band span:nth-child(3) { display: none; }
.hd-wren-calder .doc { padding: 18px 18px 20px; }
.hd-wren-calder .dk-band { margin: 0 -18px 16px; padding: 7px 18px 6px; }
.hd-wren-calder .dk-stats dd { font-size: 38px; }
.hd-wren-calder .dk-foot { flex-direction: column; align-items: start; }
.hd-wren-calder .label { padding: 16px 16px; }
.hd-wren-calder .lb-fragile b { font-size: 30px; }
.hd-wren-calder .lb-from { grid-template-columns: 1fr; gap: 10px; }
.hd-wren-calder .postmark { width: 100px; height: 100px; right: 14px; top: 100px; }
.hd-wren-calder .barcode i { width: 120px; }
.hd-wren-calder .case-meta { grid-template-columns: repeat(2, 1fr); }
.hd-wren-calder .case-hero { height: 240px; }
.hd-wren-calder .outcomes { grid-template-columns: 1fr; }
.hd-wren-calder .ix { grid-template-columns: 36px 1fr 60px; }
.hd-wren-calder .ix .kd { display: none; }
.hd-wren-calder .dr-body { padding: 20px 18px 32px; }
}
@media (max-height: 720px) and (min-width: 721px) {
.hd-wren-calder .dock-head h2 { font-size: 36px; }
}
@media (prefers-reduced-motion: reduce) {
.hd-wren-calder, .hd-wren-calder *, .hd-wren-calder::before, .hd-wren-calder *::before, .hd-wren-calder::after, .hd-wren-calder *::after { animation-duration: .01s !important; transition-duration: .01s !important; }
}
`

/* static markup — the effect below brings it to life */
const MARKUP = String.raw`
<div class="hero" id="hero">
  <div class="table" id="table">
    <div class="felt" aria-hidden="true"></div>
    <div class="mat" aria-hidden="true"><span class="mat-x"></span><span class="mat-y"></span></div>
    <div class="cards" id="cards"></div>
  </div>
  <canvas class="sun" id="sun" aria-hidden="true"></canvas>
  <div class="grain" aria-hidden="true"></div>
  <header class="top">
    <a href="#" class="logo" id="logo" aria-label="Wren Calder — replay">
      <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M9 14l4.5 13 4-9 4 9 4.5-13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="30.5" cy="24" r="3" fill="currentColor"/></svg>
    </a>
    <nav class="top-nav">
      <button class="pill" data-open="about">About</button>
      <button class="pill pill-red" data-open="contact">Contact</button>
    </nav>
  </header>
  <section class="copy" id="copy">
    <p class="kicker"><i></i>Wren Calder · product designer, Edinburgh</p>
    <h1 class="headline" aria-label="Handle with care."><span class="ln">Handle</span><span class="ln">with</span><span class="ln">care.</span></h1>
  </section>
  <div class="hint" id="hint" aria-hidden="true"><b>Pick one up. Throw it.</b><span>Click a card to read the case</span></div>
  <div class="dock" id="dock">
    <div class="dock-head"><small>Selected work · 2022–2026</small><h2>The work</h2></div>
    <div class="dock-nums" id="dockNums"></div>
    <button class="tidy" id="tidy" aria-pressed="false"><i aria-hidden="true"></i><span>Lay them out</span></button>
  </div>
  <aside class="drawer" id="drawer" aria-hidden="true" aria-label="Wren Calder">
    <div class="dr-scrim" data-close></div>
    <div class="dr-panel">
      <div class="dr-top">
        <nav class="dr-tabs">
          <button data-tab="work">Work</button>
          <button data-tab="about">About</button>
          <button data-tab="contact">Contact</button>
        </nav>
        <button class="dr-x" data-close aria-label="Close">×</button>
      </div>
      <div class="dr-body" id="drBody">
        <section class="pane" data-pane="work">
          <p class="mono">Selected work · 2022–2026</p>
          <h3 class="dr-h">Six projects</h3>
          <div class="index" id="workIndex"></div>
        </section>
        <section class="pane" data-pane="case" id="casePane"></section>
        <section class="pane pane-felt" data-pane="about">
          <article class="doc docket">
            <header class="dk-head">
              <div><small>Delivery docket</small><b>No. WC–2026</b></div>
              <div class="dk-route"><span><small>From</small><b>Leith, Edinburgh</b></span><i aria-hidden="true">→</i><span><small>To</small><b>Your team</b></span></div>
            </header>
            <p class="dk-band" aria-hidden="true"><span>Handle with care</span><span>This way up ↑</span><span>Do not bend</span></p>
            <div class="dk-main">
              <figure class="polaroid"><img crossorigin="anonymous" src="https://cdn.header.design/assets/wren-calder/portrait.jpg" alt="Wren Calder" draggable="false"><figcaption>Wren · Leith shore, 2026</figcaption></figure>
              <div class="dk-bio">
                <p class="mono">Contents</p>
                <h3 class="dr-h">One product designer.</h3>
                <p class="lead">I make the next step obvious. For twelve years I’ve worked on services people rely on — banks, ferries, parks, places to stay — usually where the old process lived on paper and phone calls.</p>
                <p>I work across research, interaction design and front-end code, and I like to put something real in front of users in the second week. Today I lead product design at Thistle Bank and take on one outside project a season.</p>
              </div>
            </div>
            <dl class="dk-stats"><div><dt>Years in service</dt><dd>12</dd></div><div><dt>Products shipped</dt><dd>21</dd></div><div><dt>Teams led</dt><dd>4</dd></div></dl>
            <div class="dk-cols">
              <div>
                <p class="mono">Route so far</p>
                <ol class="route">
                  <li class="now"><span>2023 – now</span><b>Lead Product Designer</b><em>Thistle Bank, Edinburgh</em></li>
                  <li><span>2019 – 2023</span><b>Senior Product Designer</b><em>Northlight Studio, Glasgow</em></li>
                  <li><span>2016 – 2019</span><b>Product Designer</b><em>Harbour Lane Digital, Edinburgh</em></li>
                  <li><span>2014 – 2016</span><b>Interaction Designer</b><em>Freelance</em></li>
                </ol>
              </div>
              <div>
                <p class="mono">Packed inside</p>
                <ul class="packing"><li>Product strategy</li><li>UX &amp; interaction design</li><li>Design systems</li><li>Prototyping in code</li><li>User research</li><li>Service design</li></ul>
              </div>
            </div>
            <p class="mono">Delivered before to</p>
            <ul class="clients"><li>Thistle Bank</li><li>Kelpie Ferries</li><li>Links Trust</li><li>Scottish Parks Service</li><li>Bothy Stays</li><li>Tidewell</li><li>Firth Energy</li><li>Harbour Lane</li></ul>
            <footer class="dk-foot">
              <div class="sign">
                <svg viewBox="0 0 180 56" aria-hidden="true"><path pathLength="1" d="M6 18c6 18 8 26 12 26s8-30 11-30 4 30 9 30 9-34 12-34M58 34c4-8 12-10 12-4s-10 8-10 2c0-4 6-6 12-4 4 2 4 8 8 8s6-12 10-12-2 12 2 12 8-10 12-10 2 10 6 10M108 40c4 0 6-6 10-6s4 6 8 6 6-14 6-24-4 12-2 20c1 4 6 4 10 0M140 30c6-4 30-6 36-8"/></svg>
                <small>Signed for · W. Calder</small>
              </div>
              <button class="btn btn-red" data-tab="contact">Start a project <span aria-hidden="true">→</span></button>
            </footer>
          </article>
        </section>
        <section class="pane pane-felt" data-pane="contact">
          <p class="mono">Contact · one project for spring 2027</p>
          <h3 class="dr-h">Tell me what’s broken.</h3>
          <p class="contact-intro">Product design, design systems or a rescue mission. Fill in the label, post it, and I’ll reply within two working days.</p>
          <form class="contact label" id="contact" novalidate data-mailto="hello@wrencalder.studio">
            <div class="lb-head">
              <p class="lb-fragile"><b>Fragile</b><span>Handle with care · this way up</span></p>
              <div class="lb-stamp" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M9 14l4.5 13 4-9 4 9 4.5-13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="30.5" cy="24" r="3" fill="currentColor"/></svg><small>1st class</small></div>
            </div>
            <div class="lb-to"><small>Deliver to</small><b>Wren Calder</b><span>Studio 4, Coburg Street, Leith, Edinburgh</span></div>
            <div class="lb-from">
              <small class="lb-k">From</small>
              <label><span>Your name</span><input name="name" id="cName" autocomplete="name" placeholder="Morag Fraser"></label>
              <label><span>Your email</span><input name="email" id="cEmail" type="email" autocomplete="email" placeholder="you@company.com"></label>
            </div>
            <fieldset class="budget"><legend>Declared value</legend>
              <label><input type="radio" name="budget" value="Under £15k"><span>Under £15k</span></label>
              <label><input type="radio" name="budget" value="£15–40k" checked><span>£15–40k</span></label>
              <label><input type="radio" name="budget" value="£40k+"><span>£40k+</span></label>
            </fieldset>
            <label class="lb-msg"><span>Contents</span><textarea name="message" id="cMsg" rows="4" placeholder="What’s broken, who it’s for, and when you need it."></textarea></label>
            <p class="form-note" id="formNote" aria-live="polite"></p>
            <div class="lb-foot">
              <div class="barcode" aria-hidden="true"><i></i><small>WC 2026 0412 GB</small></div>
              <button class="btn btn-red" type="submit">Post it <span aria-hidden="true">→</span></button>
            </div>
            <div class="postmark" aria-hidden="true">
              <svg viewBox="0 0 120 120"><defs><path id="wc-pmRing" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1 -86 0"/></defs><circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="60" cy="60" r="32" fill="none" stroke="currentColor" stroke-width="2"/><text font-size="11.5" letter-spacing="2.4"><textPath href="#wc-pmRing">RECEIVED · LEITH · EDINBURGH ·</textPath></text></svg>
              <b id="pmDate">01 DEC</b>
              <i class="pm-waves"></i>
            </div>
          </form>
          <div class="sent" id="sent" aria-live="polite">
            <p>Thanks, <b id="sentName">friend</b>. It’s on my desk. I read every message myself and reply within two working days.</p>
            <button class="btn btn-line" type="button" id="another">Send another</button>
          </div>
          <p class="mono links">hello@wrencalder.studio · <a href="#">LinkedIn</a> · <a href="#">Read.cv</a></p>
        </section>
      </div>
    </div>
  </aside>
  <div class="loader" id="loader">
    <div class="ld-count"><small>Loading the work</small><b id="ldPct">0%</b></div>
  </div>
</div>
`

export default function CaseStudyHeaderWrenCalder() {
  // bumping the key remounts the hero, which replays its intro
  const [run, setRun] = useState(0)
  return <Scene key={run} onReplay={() => setRun((n) => n + 1)} />
}

function Scene({ onReplay }) {
  const ref = useRef(null)
  useEffect(() => {
    FONTS.forEach((href) => {
      if (document.querySelector(`link[href="${href}"]`)) return
      const l = document.createElement('link')
      l.rel = 'stylesheet'; l.href = href
      document.head.appendChild(l)
    })
    return runHero(ref.current, onReplay)
  }, [])
  return (
    <>
      <style>{CSS}</style>
      <div ref={ref} className="hd-wren-calder" dangerouslySetInnerHTML={{ __html: MARKUP }} />
    </>
  )
}

/* =====================================================================
   The hero's original scripts, run against this component only. `document`
   and `window` below are thin wrappers: queries stay inside the hero, the
   old <html>/<body> is this component's root, and every listener, timer and
   animation frame is released when the component unmounts.
   ===================================================================== */
function runHero(rootEl, onReplay) {
  let alive = true
  const cleanups = [], timers = new Set()
  const G = globalThis, D = G.document
  const __replay = () => { G.scrollTo(0, 0); onReplay() }
  const addEventListener = (t, f, o) => { G.addEventListener(t, f, o); cleanups.push(() => G.removeEventListener(t, f, o)) }
  const removeEventListener = (t, f, o) => G.removeEventListener(t, f, o)
  const requestAnimationFrame = (f) => (alive ? G.requestAnimationFrame(f) : 0)
  const cancelAnimationFrame = (id) => G.cancelAnimationFrame(id)
  const setTimeout = (f, ms, ...a) => { const id = G.setTimeout(() => { timers.delete(id); if (alive) f(...a) }, ms); timers.add(id); return id }
  const setInterval = (f, ms, ...a) => { const id = G.setInterval(() => { if (alive) f(...a) }, ms); timers.add(id); return id }
  const clearTimeout = (id) => { timers.delete(id); G.clearTimeout(id) }
  const clearInterval = (id) => { timers.delete(id); G.clearInterval(id) }
  const isRootSel = (s) => /^\s*(html|body|:root)\s*$/.test(s)
  const document = new Proxy(D, {
    get(t, k) {
      switch (k) {
        case 'documentElement': case 'body': return rootEl
        case 'querySelector': return (s) => (isRootSel(s) ? rootEl : rootEl.querySelector(s))
        case 'querySelectorAll': return (s) => rootEl.querySelectorAll(s)
        case 'getElementById': return (id) => rootEl.querySelector('#' + CSS_ESCAPE(id))
        case 'getElementsByClassName': return (c) => rootEl.getElementsByClassName(c)
        case 'getElementsByTagName': return (n) => rootEl.getElementsByTagName(n)
        case 'addEventListener': return (ty, f, o) => { t.addEventListener(ty, f, o); cleanups.push(() => t.removeEventListener(ty, f, o)) }
        case 'createElement': return (tag, o) => { const el = t.createElement(tag, o); if (String(tag).toLowerCase() === 'img') el.crossOrigin = 'anonymous'; return el }
      }
      const v = Reflect.get(t, k)
      return typeof v === 'function' ? v.bind(t) : v
    },
  })
  const LIBS = { gsap }
  const window = new Proxy(G, {
    get(t, k) {
      if (k in LIBS) return LIBS[k]
      switch (k) {
        case 'document': return document
        case 'addEventListener': return addEventListener
        case 'removeEventListener': return removeEventListener
        case 'requestAnimationFrame': return requestAnimationFrame
        case 'setTimeout': return setTimeout
        case 'setInterval': return setInterval
        case 'clearTimeout': return clearTimeout
        case 'clearInterval': return clearInterval
      }
      const v = Reflect.get(t, k)
      return typeof v === 'function' && /^[a-z]/.test(String(k)) ? v.bind(t) : v
    },
    set(t, k, v) { return Reflect.set(t, k, v) },
  })
  const self = window
  // CDN images are CORS-enabled: ask for it so canvases/WebGL can read them
  const Image = function (w, h) { const i = new G.Image(w, h); i.crossOrigin = 'anonymous'; return i }
  const CSS_ESCAPE = (s) => (G.CSS && G.CSS.escape ? G.CSS.escape(s) : s);
  ;

  /* classic (non-module) scripts share this scope, like globals on a page */
  /* Wren Calder — portfolio content: six case studies + their screen mockups.
   * Every field here is shown somewhere: card (no, sector, platform, year, name, line),
   * case study (summary, client, role, team, timeline, problem, did[], outcomes[], quote).
   * Mockups are plain HTML/CSS (.mk-* in styles.css); .mock is a size container with --k units.
   */
  window.Work = (() => {
    const img = n => `<img crossorigin="anonymous" src="https://cdn.header.design/assets/wren-calder/${n}.jpg" alt="" draggable="false">`;
    const projects = [
      {
        id: 'thistle', name: 'Thistle Bank', sector: 'Fintech', platform: 'iOS + Android', year: '2025', c: '#c9b5e6',
        line: 'Opening a bank account in four minutes instead of four days.',
        client: 'Thistle Bank', role: 'Design lead, onboarding', team: '2 designers, 6 engineers, 1 researcher', timeline: '7 months',
        summary: 'A regional bank was losing more than half of its new customers at the identity check. I led the redesign of account opening across mobile and web, from research to the design system it now runs on.',
        problem: 'Onboarding was a 23-screen form built around the bank’s back office. Applicants hit the passport step, waited up to four days for a manual check, and most never came back.',
        did: ['Mapped every drop-off with the data team and sat in on 40 support calls', 'Rebuilt the flow around one question per screen, with live document capture and instant checks', 'Added a “talk to a person” path from every step, staffed by the Dundee branch team', 'Turned the patterns into a shared component library for the bank’s other products'],
        outcomes: [['52% → 19%', 'drop-off at the ID step'], ['4 min', 'median time to an open account'], ['+31%', 'completed applications']],
        quote: ['It’s the first project where compliance and design left the room agreeing.', 'Head of Digital, Thistle Bank'],
        mock: () => `<div class="mk-phone"><div class="mk-screen thistle">
          <div class="mk-status"><span>9:41</span><i></i></div>
          <div class="th-steps"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></div>
          <small>Step 3 of 4</small>
          <h4>Show us your passport</h4>
          <div class="th-card"><div class="th-scan"></div><span>Hold it flat. We’ll snap it.</span></div>
          <p class="th-note">Stuck? <b>Call Morag</b> — she’s in Dundee.</p>
          <a class="th-cta">Open camera</a>
        </div></div>`,
      },
      {
        id: 'kelpie', name: 'Kelpie Ferries', sector: 'Travel', platform: 'Web', year: '2025', c: '#f2c86b',
        line: 'Island ferry tickets, booked as easily as a train.',
        client: 'Kelpie Ferries', role: 'Lead product designer', team: '1 designer, 4 engineers, product owner', timeline: '5 months',
        summary: 'Taking a car to the islands meant phoning a port office during working hours. I designed a route-first booking flow that shows live deck space and one honest price, car included.',
        problem: 'Car deck space was held in a spreadsheet at each port. The old website could only sell foot-passenger tickets, so 82% of bookings still came in by phone.',
        did: ['Ran a diary study with 14 island residents over a summer', 'Designed a route-first search with live car-deck availability per sailing', 'Showed one total price up front, including vehicle and cabin', 'Built a clickable prototype in code that ran against real timetable data'],
        outcomes: [['18% → 71%', 'of sailings booked online'], ['−40%', 'calls to port offices'], ['4.7★', 'average rating after launch']],
        quote: ['Our port staff finally get to talk to passengers instead of the phone.', 'Operations Director, Kelpie Ferries'],
        mock: () => `<div class="mk-browser"><div class="mk-bar"><i></i><i></i><i></i><span>kelpieferries.scot/book</span></div>
          <div class="mk-page kelpie">
            <nav><b>Kelpie</b><span>Routes</span><span>Timetables</span><span>Freight</span><em>Basket · 0</em></nav>
            <div class="kp-body">
              <div class="kp-form">
                <small>Route</small><h4>Oban → Mull</h4>
                <div class="kp-days"><span>Fri<b>12</b></span><span class="on">Sat<b>13</b></span><span>Sun<b>14</b></span></div>
                <ul class="kp-sail"><li><b>07:55</b><span>Car space</span><em>4 left</em></li><li class="on"><b>11:00</b><span>Car space</span><em>12 left</em></li></ul>
                <a class="kp-cta">Car + 2 adults · £96</a>
              </div>
              <div class="kp-img">${img('ferry')}</div>
            </div>
          </div></div>`,
      },
      {
        id: 'tidewell', name: 'Tidewell', sector: 'Outdoors', platform: 'iOS', year: '2026', c: '#9fd6e2',
        line: 'Tide tables sailors can read with wet hands.',
        client: 'Tidewell Sailing Co.', role: 'Product designer (contract)', team: 'Founder, 2 engineers', timeline: '4 months',
        summary: 'Sailors were screenshotting three apps to plan one trip out of harbour. I designed a single day view that folds tides, wind and harbour notes into one answer: go now, or wait.',
        problem: 'Tide data, wind forecasts and local notices lived in separate apps, each with tiny type that is unreadable on a moving deck in bright sun.',
        did: ['Interviewed skippers on the pontoon at North Berwick and Anstruther', 'Designed a scrubbable tide curve you can drag with a thumb', 'Built a type and colour system tested in direct sunlight and with gloves', 'Shipped a lock-screen widget with the next safe window'],
        outcomes: [['2×', 'day-one retention vs. the old app'], ['38%', 'of users add the widget'], ['#3', 'in UK Weather on launch week']],
        quote: ['I check it before I check the sky now.', 'Skipper, North Berwick'],
        mock: () => `<div class="mk-phone"><div class="mk-screen tide">
          <div class="mk-status"><span>06:12</span><i></i></div>
          <div class="td-photo">${img('harbour')}<span>North Berwick</span></div>
          <p class="td-label">Today · go before 11:40</p>
          <h4>High water<br>14:32</h4>
          <svg class="td-curve" viewBox="0 0 100 34" preserveAspectRatio="none"><path d="M0 26 C 18 26, 22 4, 40 4 S 62 30, 80 30 S 96 12, 100 10" fill="none" stroke="#0f3a52" stroke-width="2"/><circle cx="34" cy="6" r="3" fill="#ff4b2b"/></svg>
          <div class="td-row"><span>Wind<b>9 kn SW</b></span><span>Swell<b>0.6 m</b></span></div>
        </div></div>`,
      },
      {
        id: 'greenkeeper', name: 'Greenkeeper', sector: 'Operations', platform: 'Web + tablet', year: '2024', c: '#a9d98b',
        line: 'A whole estate’s morning checks on one screen.',
        client: 'Links Trust', role: 'Lead designer', team: '1 designer, 3 engineers, field staff panel', timeline: '6 months',
        summary: 'Grounds staff started every day walking the estate with a clipboard. Greenkeeper puts moisture readings, jobs and crew on one dawn screen that works on a tablet in a buggy.',
        problem: 'Sensor data existed but lived in a supplier dashboard nobody opened. Jobs were assigned on a whiteboard and lost by lunchtime.',
        did: ['Shadowed the 5 a.m. crew for two weeks', 'Designed a single “today” view: what needs water, what moved, who is where', 'Made every control usable with wet gloves and in low light', 'Ran weekly field tests with a staff panel of six'],
        outcomes: [['90 → 25 min', 'morning check'], ['−18%', 'water used in the first season'], ['6 sites', 'rolled out in year one']],
        quote: ['The first piece of software the crew asked for, not had forced on them.', 'Estates Manager, Links Trust'],
        mock: () => `<div class="mk-browser"><div class="mk-bar"><i></i><i></i><i></i><span>greenkeeper.app/today</span></div>
          <div class="mk-page gk">
            <nav><b>Greenkeeper</b><span>Today</span><span>Crew</span><span>Weather</span><em>05:48</em></nav>
            <div class="gk-body">
              <div class="gk-holes">${Array.from({ length: 18 }, (_, i) => `<span class="${[3, 11, 15].includes(i) ? 'dry' : [7].includes(i) ? 'wet' : ''}">${i + 1}</span>`).join('')}</div>
              <div class="gk-side"><small>Needs water</small><h4>4, 12, 16</h4><div class="gk-bars">${[60, 82, 45, 90, 70, 55, 78].map(h => `<i style="height:${h}%"></i>`).join('')}</div><p>Crew of 6 out</p></div>
            </div>
          </div></div>`,
      },
      {
        id: 'bothy', name: 'Bothy', sector: 'Hospitality', platform: 'iOS + Android', year: '2023', c: '#e7cfa9',
        line: 'Remote cabins that work with no signal at all.',
        client: 'Bothy Stays', role: 'Product designer', team: '2 designers, 5 engineers', timeline: '5 months',
        summary: 'Half of Bothy’s cabins sit in glens with no phone signal. I designed an app that downloads your whole stay the moment you book — door code, map and the walk in — and works fully offline after.',
        problem: 'Guests arrived after dark without a door code because the confirmation email never loaded. Support spent evenings reading codes out over the phone.',
        did: ['Mapped the arrival journey with 20 guests, from booking to first night', 'Designed an offline-first “your stay” screen that saves itself on booking', 'Added a printable walk-in card for people who would rather not use a phone', 'Worked with engineering on sync rules for when signal comes back'],
        outcomes: [['−94%', 'lost-door-code calls'], ['4.8★', 'App Store rating'], ['+22%', 'repeat bookings']],
        quote: ['We stopped getting the 10 p.m. calls.', 'Head of Guest Experience, Bothy Stays'],
        mock: () => `<div class="mk-phone"><div class="mk-screen bothy">
          <div class="mk-status"><span>18:20</span><i></i></div>
          <div class="bt-photo">${img('bothy')}<span>Saved offline</span></div>
          <h4>Glen Etive bothy</h4>
          <p class="bt-meta">3 nights · Fri 12 – Mon 15</p>
          <div class="bt-code"><small>Door code</small><b>4 7 1 9</b></div>
          <a class="bt-cta">Walk-in route · 2.4 km</a>
        </div></div>`,
      },
      {
        id: 'fieldnote', name: 'Fieldnote', sector: 'Public sector', platform: 'Tablet', year: '2022', c: '#c7d27f',
        line: 'Ranger notes that land on a map, not in a drawer.',
        client: 'Scottish Parks Service', role: 'Product designer', team: 'Service designer, 3 engineers', timeline: '8 months',
        summary: 'Park rangers logged sightings and repairs on paper and typed them up weeks later. Fieldnote turns a photo and a voice note into a pin on a shared map, even offline on the hill.',
        problem: 'Reports took an average of 19 days to reach the office, so repairs were scheduled from memory and wildlife records had gaps.',
        did: ['Spent five days out with rangers across two parks', 'Designed a capture flow: photo, voice note, auto-location, done', 'Built a shared map view for the office with filters by type and urgency', 'Wrote the service standard assessment with the delivery team'],
        outcomes: [['19 → 0 days', 'report lag'], ['3×', 'more wildlife records'], ['Passed', 'service assessment first time']],
        quote: ['It’s a notebook that talks to the office.', 'Senior Ranger, Scottish Parks Service'],
        mock: () => `<div class="mk-browser tablet"><div class="mk-page fn">
            <div class="fn-map"><i style="left:22%;top:30%"></i><i class="on" style="left:55%;top:48%"></i><i style="left:74%;top:22%"></i><i style="left:38%;top:70%"></i></div>
            <div class="fn-note"><small>Today · 10:14</small><h4>Fence down, east stile</h4><p>Sheep through to the loch path. Needs two posts.</p><div class="fn-tags"><span>Repair</span><span>Priority</span></div></div>
          </div></div>`,
      },
    ];
    const mock = p => `<div class="mock mock-${p.id}" style="--tc:${p.c}">${p.mock()}</div>`;
    return { projects, mock };
  })();

  /* Wren Calder — "Handle with care" portfolio hero.
   *
   * Table camera: .table gets translate(fs − focus·z) scale(z). Intro starts zoomed (z ≈ 2.3) on
   * the deck at the screen centre and glides to z = 1 (z = Z0^(1−g), like the reference).
   *
   * Timeline (reference V-table, seconds relative to the loader "flip"):
   *   loader: % counter .26–.98 s while the deck riffles (one card every 320 ms); holds at 90 %
   *   until fonts + images are ready → flip: counter fades .45 s → headline scramble .85 →
   *   camera glide 1.83–2.65 → cards dealt 2.05 (+.08 stagger, .9 s power3.out, lifted mid-air) →
   *   kicker 2.59 → dock + nav 3.3 → hint 4.0.
   *
   * Cards are DOM (fully readable/clickable) moved by a tiny 2D physics loop:
   *   free: position/angle integrate, friction e^(−3t) / spin e^(−4.5t), walls bounce (.5).
   *   held: the grab point stays under the pointer; pointer velocity × lever arm spins the card,
   *   so it swings from where you hold it. Release keeps the last ~70 ms of velocity (a throw).
   *   A press that moves < 6 px and lasts < 350 ms is a click → opens the case study.
   */
  (() => {
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const hero = $('#hero'), table = $('#table'), cardsEl = $('#cards');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const P = Work.projects, N = P.length;
    const pad2 = n => String(n).padStart(2, '0');

    /* ── layout ─────────────────────────────────────────── */
    let vw, vh, phone, cw, ch, deck;
    const SPOTS = {
      wide: [[.52, .32, -7], [.69, .27, 5], [.86, .34, -4], [.56, .70, 6], [.73, .69, -6], [.89, .72, 3]],
      tall: [[.28, .47, -7], [.72, .45, 6], [.50, .58, -3], [.27, .72, 5], [.73, .71, -6], [.52, .80, 2]],
    };
    function layout() {
      vw = hero.clientWidth || innerWidth; vh = hero.clientHeight || innerHeight;   // the hero's own box (embed-safe)
      phone = vw < 720 || vh > vw * 1.15;
      cw = phone ? Math.min(vw * 0.4, vh * 0.21) : Math.max(190, Math.min(vw * 0.17, vh * 0.3, 280));
      ch = cw * 1.3;
      hero.style.setProperty('--cw', cw + 'px'); hero.style.setProperty('--ch', ch + 'px'); hero.style.setProperty('--cs', (cw / 240).toFixed(3));
      hero.classList.toggle('small-cards', cw < 180);
      deck = phone ? [vw * 0.5, vh * 0.62] : [vw * 0.7, vh * 0.5];
    }
    const spot = i => { const s = SPOTS[phone ? 'tall' : 'wide'][i]; return { x: s[0] * vw, y: s[1] * vh, a: s[2] * Math.PI / 180, sc: 1 }; };
    function gridSpot(i) {
      if (phone) {
        const sc = 0.7, w = cw * sc, h = ch * sc, c = i % 2, r = (i / 2) | 0;
        return { x: vw / 2 + (c - 0.5) * (w + 12), y: vh * 0.37 + h / 2 + r * (h + 12), a: 0, sc };
      }
      const c = i % 3, r = (i / 3) | 0;
      return { x: deck[0] + (c - 1) * (cw + 24), y: deck[1] + (r - 0.5) * (ch + 28), a: 0, sc: 1 };
    }

    /* ── cards ── */
    cardsEl.innerHTML = P.map((p, i) => `
      <article class="card" tabindex="0" role="button" data-i="${i}" style="--tape:${[-3, 4, -6, 2, 5, -2][i]}deg" aria-label="${p.name} — ${p.line} Read the case study.">
        <div class="c-top"><span><b>${pad2(i + 1)}</b> · ${p.sector}</span><span>${p.year}</span></div>
        <div class="c-mock">${Work.mock(p)}</div>
        <h3 class="c-name">${p.name}</h3>
        <p class="c-line">${p.line}</p>
        <div class="c-foot"><span>${p.platform}</span><span>Read the case</span></div>
      </article>`).join('');
    const C = $$('.card', cardsEl).map((el, i) => ({ el, i, x: 0, y: 0, a: 0, sc: 1, lift: 0, vx: 0, vy: 0, va: 0, z: i, anim: false }));
    let zTop = N;
    function render(c) {
      c.el.style.transform = `translate(${c.x - cw / 2}px, ${c.y - ch / 2}px) rotate(${c.a}rad) scale(${c.sc * (1 + c.lift * 0.05)})`;
      c.el.style.setProperty('--lift', c.lift.toFixed(3));
      c.el.style.zIndex = c.z;
    }
    const toTop = c => { c.z = ++zTop; };

    /* ── physics loop ── */
    let held = null, intro = true, last = performance.now();
    function tick(now) {
      const dt = Math.min(0.04, (now - last) / 1000); last = now;
      const mx = cw * 0.32, my = ch * 0.3;
      C.forEach(c => {
        if (c !== held && !c.anim && !intro) {
          if (Math.abs(c.vx) + Math.abs(c.vy) + Math.abs(c.va) > 0.5) {
            c.x += c.vx * dt; c.y += c.vy * dt; c.a += c.va * dt;
            const f = Math.exp(-3 * dt), fa = Math.exp(-4.5 * dt);
            c.vx *= f; c.vy *= f; c.va *= fa;
            if (c.x < mx) { c.x = mx; c.vx = Math.abs(c.vx) * 0.5; c.va += c.vy * 0.002; }
            if (c.x > vw - mx) { c.x = vw - mx; c.vx = -Math.abs(c.vx) * 0.5; c.va -= c.vy * 0.002; }
            if (c.y < my + 40) { c.y = my + 40; c.vy = Math.abs(c.vy) * 0.5; c.va -= c.vx * 0.002; }
            if (c.y > vh - my) { c.y = vh - my; c.vy = -Math.abs(c.vy) * 0.5; c.va += c.vx * 0.002; }
          } else { c.vx = c.vy = c.va = 0; }
        }
        render(c);
      });
      placeHint();
      requestAnimationFrame(tick);
    }

    /* ── dragging + throwing ── */
    // pointer → hero-local coordinates (the hero may sit anywhere on a longer page)
    const loc = e => { const r = hero.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const drag = { lx: 0, ly: 0, ox: 0, oy: 0, vx: 0, vy: 0, t: 0, t0: 0, x0: 0, y0: 0, moved: 0, id: null };
    cardsEl.addEventListener('pointerdown', e => {
      const el = e.target.closest('.card'); if (!el || intro || e.button > 0) return;
      const c = C[+el.dataset.i];
      gsap.killTweensOf(c); c.anim = false;
      held = c; toTop(c); el.classList.add('held'); el.setPointerCapture(e.pointerId);
      // grab point in the card's own frame
      const [px, py] = loc(e);
      const dx = px - c.x, dy = py - c.y, ca = Math.cos(-c.a), sa = Math.sin(-c.a);
      drag.ox = dx * ca - dy * sa; drag.oy = dx * sa + dy * ca;
      Object.assign(drag, { lx: px, ly: py, x0: px, y0: py, vx: 0, vy: 0, t: performance.now(), t0: performance.now(), moved: 0, id: e.pointerId });
      c.vx = c.vy = c.va = 0;
      gsap.to(c, { lift: 1, duration: .25, ease: 'power2.out' });
      hero.classList.remove('show-hint'); hinted = true;
    });
    cardsEl.addEventListener('pointermove', e => {
      if (!held || e.pointerId !== drag.id) return;
      const c = held, now = performance.now(), dt = Math.max(1, now - drag.t) / 1000;
      const [px, py] = loc(e);
      const vx = (px - drag.lx) / dt, vy = (py - drag.ly) / dt;
      drag.vx = drag.vx * 0.3 + vx * 0.7; drag.vy = drag.vy * 0.3 + vy * 0.7;
      drag.moved = Math.max(drag.moved, Math.hypot(px - drag.x0, py - drag.y0));
      // swing: torque = lever arm × pointer velocity (cards turn around where you hold them)
      const ca = Math.cos(c.a), sa = Math.sin(c.a);
      const rx = drag.ox * ca - drag.oy * sa, ry = drag.ox * sa + drag.oy * ca;
      const torque = (rx * vy - ry * vx) / (rx * rx + ry * ry + (cw * 0.55) ** 2);
      c.va = Math.max(-3.5, Math.min(3.5, c.va * 0.82 + torque * 0.32));   // gentle swing, capped
      if (!reduced) c.a += c.va * dt;
      const ca2 = Math.cos(c.a), sa2 = Math.sin(c.a);
      c.x = px - (drag.ox * ca2 - drag.oy * sa2);
      c.y = py - (drag.ox * sa2 + drag.oy * ca2);
      drag.lx = px; drag.ly = py; drag.t = now;
    });
    const drop = e => {
      if (!held || (e && e.pointerId !== drag.id)) return;
      const c = held; held = null; c.el.classList.remove('held');
      const click = drag.moved < 6 && performance.now() - drag.t0 < 350;
      const stale = performance.now() - drag.t > 70;
      c.vx = stale ? 0 : Math.max(-3200, Math.min(3200, drag.vx));
      c.vy = stale ? 0 : Math.max(-3200, Math.min(3200, drag.vy));
      c.va = Math.max(-5, Math.min(5, c.va));
      if (reduced) { c.vx = c.vy = c.va = 0; }
      gsap.to(c, { lift: 0, duration: .45, ease: 'power2.out' });
      if (tidy && !click) setTidy(false, true);
      if (click) openCase(c.i);
    };
    cardsEl.addEventListener('pointerup', drop);
    cardsEl.addEventListener('pointercancel', drop);
    cardsEl.addEventListener('keydown', e => {
      const el = e.target.closest('.card'); if (!el) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCase(+el.dataset.i); }
    });

    /* ── hint (follows a card until you touch one) ── */
    let hinted = false;
    const hint = $('#hint');
    function placeHint() {
      if (hinted) return;
      const c = C[1];
      const x = Math.min(vw - 200, c.x + cw * 0.5 * c.sc + 30), y = c.y - ch * 0.42;
      hint.style.transform = `translate(${x}px, ${y}px)`;
    }

    /* ── tidy / scatter ── */
    let tidy = false;
    const tidyBtn = $('#tidy');
    function setTidy(on, silent) {
      tidy = on; tidyBtn.setAttribute('aria-pressed', on); tidyBtn.querySelector('span').textContent = on ? 'Throw them back' : 'Lay them out';
      if (silent) return;
      C.forEach((c, k) => {
        gsap.killTweensOf(c); c.vx = c.vy = c.va = 0;
        if (on) {
          const g = gridSpot(k); c.anim = true; c.z = 10 + k;
          c.a = Math.atan2(Math.sin(c.a), Math.cos(c.a));   // straighten the short way round
          gsap.timeline({ onComplete: () => { c.anim = false; } })
            .to(c, { lift: .8, duration: .2 }, k * .05)
            .to(c, { x: g.x, y: g.y, a: g.a, sc: g.sc, duration: reduced ? .01 : .7, ease: 'power3.inOut' }, k * .05)
            .to(c, { lift: 0, duration: .3 }, k * .05 + .55);
        } else {
          gsap.to(c, { sc: 1, duration: .3 });
          const s = spot(k);
          if (reduced) { Object.assign(c, { x: s.x, y: s.y, a: s.a }); return; }
          // velocity that slides it (friction 3/s) roughly back to its spot, plus a little chaos
          c.vx = (s.x - c.x) * 3.1 + (Math.random() - .5) * 300; c.vy = (s.y - c.y) * 3.1 + (Math.random() - .5) * 300;
          c.va = (s.a - c.a) * 4.5 + (Math.random() - .5) * 2.5;
        }
      });
    }
    tidyBtn.addEventListener('click', () => setTidy(!tidy));

    /* ── dock (work index) ── */
    $('#dockNums').innerHTML = P.map((p, i) => `<button data-case="${i}" aria-label="${pad2(i + 1)} ${p.name}">${i + 1}</button>`).join('');
    $('#dockNums').addEventListener('pointerover', e => { const b = e.target.closest('button'); if (!b || intro) return; const c = C[+b.dataset.case]; toTop(c); gsap.to(c, { lift: .7, duration: .2 }); });
    $('#dockNums').addEventListener('pointerout', e => { const b = e.target.closest('button'); if (!b) return; const c = C[+b.dataset.case]; if (c !== held) gsap.to(c, { lift: 0, duration: .35 }); });

    /* ── drawer ── */
    const drawer = $('#drawer');
    let drReturn = null;
    function openDrawer(tab) {
      drReturn = document.activeElement;
      drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false');
      if (tab) showTab(tab);
      setTimeout(() => $('.dr-x').focus({ preventScroll: true }), 80);
    }
    function closeDrawer() {
      if (!drawer.classList.contains('open')) return;
      drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true');
      if (drReturn && drReturn.focus) drReturn.focus({ preventScroll: true });
    }
    function showTab(tab) {
      $$('.dr-tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
      $$('.pane').forEach(p => p.classList.toggle('on', p.dataset.pane === tab));
      drawer.classList.toggle('is-felt', tab === 'about' || tab === 'contact'); // panel turns to felt
      $('#drBody').scrollTop = 0;
    }
    function openCase(i) {
      const p = P[i], nx = (i + 1) % N;
      $('#casePane').innerHTML = `
        <div class="case-top"><button class="case-back" data-tab="work">← All work</button><span>${pad2(i + 1)} / ${pad2(N)}</span></div>
        <p class="mono">${p.sector} · ${p.platform} · ${p.year}</p>
        <h3 class="dr-h">${p.name}</h3>
        <p class="case-sum">${p.summary}</p>
        <div class="case-meta"><div><small>Client</small><b>${p.client}</b></div><div><small>My role</small><b>${p.role}</b></div><div><small>Team</small><b>${p.team}</b></div><div><small>Timeline</small><b>${p.timeline}</b></div></div>
        <div class="case-hero">${Work.mock(p)}</div>
        <div class="case-sec"><h4>The problem</h4><p>${p.problem}</p></div>
        <div class="case-sec"><h4>What I did</h4><ul>${p.did.map(d => `<li>${d}</li>`).join('')}</ul></div>
        <div class="case-sec"><h4>Outcome</h4><div class="outcomes">${p.outcomes.map(o => `<div><b>${o[0]}</b><small>${o[1]}</small></div>`).join('')}</div></div>
        <blockquote class="quote"><p>“${p.quote[0]}”</p><small>${p.quote[1]}</small></blockquote>
        <button class="case-next" data-case="${nx}">${P[nx].name} <span>Next project →</span></button>`;
      if (!drawer.classList.contains('open')) openDrawer();
      $$('.dr-tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === 'work'));
      $$('.pane').forEach(pn => pn.classList.toggle('on', pn.dataset.pane === 'case'));
      drawer.classList.remove('is-felt');
      $('#drBody').scrollTop = 0;
    }
    $('#workIndex').innerHTML = P.map((p, i) => `
      <button class="ix" data-case="${i}">
        <span class="no">${pad2(i + 1)}</span>
        <span class="nm"><b>${p.name}</b><span>${p.line}</span></span>
        <span class="kd">${p.sector}<br>${p.year}</span>
        <span class="th">${Work.mock(p)}</span>
      </button>`).join('');
    document.addEventListener('click', e => {
      const c = e.target.closest('[data-case]'); if (c) { e.preventDefault(); openCase(+c.dataset.case); return; }
      const t = e.target.closest('[data-tab]'); if (t) { showTab(t.dataset.tab); return; }
      const o = e.target.closest('[data-open]'); if (o) { openDrawer(o.dataset.open); return; }
      if (e.target.closest('[data-close]')) closeDrawer();
    });
    addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

    // contact form: data-endpoint (Formspree etc.) posts JSON, otherwise the mail app opens pre-filled
    const form = $('#contact'), note = $('#formNote');
    const okEmail = v => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim());
    form.addEventListener('submit', async e => {
      e.preventDefault(); note.textContent = '';
      $$('.bad', form).forEach(n => n.classList.remove('bad'));
      const name = $('#cName'), email = $('#cEmail'), msg = $('#cMsg'), budget = (form.querySelector('[name=budget]:checked') || {}).value || '';
      if (!okEmail(email.value)) { note.textContent = 'I need an email to write back to.'; email.classList.add('bad'); email.focus(); return; }
      if (msg.value.trim().length < 3) { note.textContent = 'A line or two about the project, please.'; msg.classList.add('bad'); msg.focus(); return; }
      try {
        if (form.dataset.endpoint) await fetch(form.dataset.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: name.value, email: email.value, budget, message: msg.value }) });
        else if (!navigator.webdriver) setTimeout(() => { location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent('New project — ' + budget)}&body=${encodeURIComponent(msg.value + '\n\n— ' + name.value + ' (' + email.value + ')')}`; }, 700);
        $('#sentName').textContent = name.value.trim().split(' ')[0] || 'friend';
        const d = new Date(); // postmark: day over month
        $('#pmDate').innerHTML = String(d.getDate()).padStart(2, '0') + '<br>' + d.toLocaleString('en-GB', { month: 'short' }).toUpperCase();
        $('[data-pane="contact"]').classList.add('is-sent');
      } catch { note.textContent = 'That didn’t send. Try again?'; }
    });
    $('#another').addEventListener('click', () => { $('[data-pane="contact"]').classList.remove('is-sent'); form.reset(); });

    /* ── camera ── */
    const cam = { g: 1, Z0: 2.3 };
    function applyCam() {
      const z = Math.pow(cam.Z0, 1 - cam.g);
      const fs = [vw / 2 + (deck[0] - vw / 2) * cam.g, vh / 2 + (deck[1] - vh / 2) * cam.g];
      table.style.transform = cam.g >= 1 ? 'none' : `translate(${fs[0] - deck[0] * z}px, ${fs[1] - deck[1] * z}px) scale(${z})`;
    }

    /* ── headline scramble ── */
    const lines = $$('.headline .ln'), original = lines.map(l => l.textContent);
    function splitHeadline() { lines.forEach((l, i) => { l.innerHTML = original[i].split('').map(c => `<span class="ch">${c === ' ' ? '&nbsp;' : c}</span>`).join(''); }); }
    function scramble() {
      const glyphs = 'ABCDEFGHJKLMNPRSTUWXYZ0123456789';
      $$('.headline .ch').forEach((el, i) => {
        const final = el.textContent; if (!final.trim()) { gsap.set(el, { opacity: 1 }); return; }
        gsap.set(el, { opacity: 0, y: '0.12em' });
        const st = i * 0.045; let n = 0;
        gsap.to(el, { opacity: 1, y: 0, duration: .5, delay: st, ease: 'power3.out' });
        gsap.to({ v: 0 }, { v: 1, duration: .42, delay: st, ease: 'none', onUpdate: () => { if (++n % 2 === 0) el.textContent = glyphs[(Math.random() * glyphs.length) | 0]; }, onComplete: () => { el.textContent = final; } });
      });
    }

    /* ── loader + intro ─────────────────────────────────── */
    const loader = $('#loader'), pct = $('#ldPct');
    const kickerEl = $('.kicker', hero), dockEl = $('#dock'), navEl = $('.top-nav', hero);   // gsap gets elements, never selector strings
    const ready = Promise.all([document.fonts ? document.fonts.ready : 0, ...$$('img').filter(i => !i.complete).map(i => new Promise(r => { i.onload = i.onerror = r; }))]);
    let runId = 0, riffleT = null, introTl = null;
    function stackDeck() {
      C.forEach((c, k) => { gsap.killTweensOf(c); Object.assign(c, { x: deck[0] + (k - 2.5) * 1.5, y: deck[1] - k * 1.2, a: ((k * 37) % 9 - 4) * Math.PI / 180, sc: 1, lift: 0, vx: 0, vy: 0, va: 0, z: k + 1, anim: true }); });
      zTop = N;
    }
    function riffle() {           // top card slides out and goes back under the deck
      const top = C.reduce((m, c) => c.z > m.z ? c : m, C[0]);
      gsap.timeline()
        .to(top, { x: deck[0] + cw * 0.62, a: top.a + 0.14, lift: .6, duration: .14, ease: 'power2.out' })
        .call(() => { C.forEach(c => c.z++); top.z = 1; })
        .to(top, { x: deck[0] + (Math.random() - .5) * 4, a: (Math.random() - .5) * 0.12, lift: 0, duration: .16, ease: 'power2.inOut' });
    }
    async function playIntro() {
      const id = ++runId;
      if (introTl) introTl.kill();
      intro = true; hinted = false; held = null; setTidy(false, true);
      hero.classList.add('loading'); hero.classList.remove('show-hint');
      closeDrawer();
      layout(); stackDeck();
      cam.g = 0; applyCam();
      splitHeadline();
      gsap.set([kickerEl, dockEl, navEl], { opacity: 0, y: 14 });
      $$('.headline .ch').forEach(el => gsap.set(el, { opacity: 0 }));
      loader.classList.remove('gone'); gsap.set(loader, { opacity: 1 }); pct.textContent = '0%';

      if (reduced) {
        await ready; if (id !== runId) return;
        cam.g = 1; applyCam();
        C.forEach((c, k) => Object.assign(c, spot(k), { anim: false }));
        lines.forEach((l, i) => l.textContent = original[i]);
        gsap.set([kickerEl, dockEl, navEl], { opacity: 1, y: 0 });
        hero.classList.remove('loading'); loader.classList.add('gone'); intro = false; return;
      }

      clearInterval(riffleT); riffleT = setInterval(riffle, 320);
      const cnt = { v: 0 };
      await new Promise(r => gsap.to(cnt, { v: 90, duration: .72, delay: .26, ease: 'power1.inOut', onUpdate: () => { pct.textContent = Math.round(cnt.v) + '%'; }, onComplete: r }));
      await ready; if (id !== runId) return;
      await new Promise(r => gsap.to(cnt, { v: 100, duration: .22, ease: 'power1.out', onUpdate: () => { pct.textContent = Math.round(cnt.v) + '%'; }, onComplete: r }));
      clearInterval(riffleT);
      if (id !== runId) return;

      const tl = introTl = gsap.timeline();
      tl.to(loader, { opacity: 0, duration: .45, ease: 'power2.out', onComplete: () => loader.classList.add('gone') }, 0)
        .call(() => hero.classList.remove('loading'), null, .2)
        .call(scramble, null, .85)
        .to(cam, { g: 1, duration: .82, ease: 'power3.inOut', onUpdate: applyCam }, 1.83);
      // deal: top of the deck first, each card lifted on the way to its spot
      [...C].sort((a, b) => b.z - a.z).forEach((c, k) => {
        const s = spot(c.i), t = 2.05 + k * .08;
        tl.call(() => toTop(c), null, t)
          .to(c, { x: s.x, y: s.y, a: s.a, duration: .9, ease: 'power3.out' }, t)
          .to(c, { lift: 1, duration: .3, ease: 'power2.out' }, t)
          .to(c, { lift: 0, duration: .5, ease: 'power2.in' }, t + .3);
      });
      tl.to(kickerEl, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, 2.59)
        .to([dockEl, navEl], { opacity: 1, y: 0, duration: .6, ease: 'power3.out', stagger: .08 }, 3.3)
        .call(() => { C.forEach(c => c.anim = false); intro = false; }, null, 3.4)
        .call(() => { if (!hinted) hero.classList.add('show-hint'); }, null, 4.0);
    }
    $('#logo').addEventListener('click', e => { e.preventDefault(); playIntro(); });

    /* ── boot ── */
    layout();
    addEventListener('resize', () => {
      const ow = vw, oh = vh; layout(); applyCam();
      if (intro) return;
      C.forEach((c, k) => { if (tidy) Object.assign(c, gridSpot(k)); else { c.x *= vw / ow; c.y *= vh / oh; } });
    });
    requestAnimationFrame(tick);
    playIntro();
  })();

  /* Wren Calder — afternoon sun through a window, with a tree outside swaying in it.
   *
   * One small canvas (1/4 of the screen size, upscaled = free softness) sits above the felt and
   * the cards (under the copy) with mix-blend-mode: overlay:
   *   mask    = window panes (white) minus leaf + twig shadows (destination-out, blurred)
   *   output  = warm light where the mask is, a little shade everywhere else
   * The tree is generated once (seeded) as branches → twigs → leaves, then re-posed every frame:
   * each branch bends more towards its tip (sway), each leaf flutters on its own phase.
   * Wind = a slow breeze + gusts from how fast the pointer moves (move the mouse → the leaves rustle).
   * Two depths: a far branch (big, very soft, light) and the near ones (sharper, darker).
   * Reduced motion: one still frame.
   */
  (() => {
    const cv = document.getElementById('sun'); if (!cv) return;
    const ctx = cv.getContext('2d');
    const mask = document.createElement('canvas'), mx = mask.getContext('2d');
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const HAS_FILTER = 'filter' in ctx;
    if (!HAS_FILTER) cv.classList.add('soft'); // Safari < 18: blur in CSS instead
    const RES = 0.25;
    let W = 0, H = 0, U = 0, phone = false;

    /* ── the tree (normalised: positions in W/H fractions, lengths in U = max(W, H)) ── */
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const ROOTS = [ // base x, base y, angle (rad, 0 = right, y down), length, curvature, depth layer
      [1.03, -0.06, 2.35, 0.56, -0.55, 'near'],
      [0.70, -0.10, 1.90, 0.40, 0.75, 'near'],
      [1.06, 0.58, 3.00, 0.40, -0.45, 'near'],
      [0.46, -0.12, 1.55, 0.30, -0.6, 'near'],
      [0.92, -0.14, 2.15, 0.66, 0.35, 'far'],
      [0.60, -0.16, 1.75, 0.55, 0.5, 'far'],
    ];
    function grow(a, len, curv, depth, layer) {
      const b = { a, len, curv, ph: rnd() * 6.28, kids: [], leaves: [], layer, n: 12 };
      for (let k = 2; k <= b.n; k++) {
        const per = depth === 0 ? 2 : 3;
        for (let j = 0; j < per; j++) {
          if (rnd() < 0.2) continue;
          const tip = k / b.n;
          b.leaves.push({ k, side: (k + j) % 2 ? 1 : -1, off: 0.55 + rnd() * 0.45,
            s: (layer === 'far' ? 0.06 : 0.044) * (0.75 + rnd() * 0.5) * (1 - tip * 0.35), w: 0.32 + rnd() * 0.12,
            ph: rnd() * 6.28, f: 1.8 + rnd() * 1.6 });
        }
      }
      if (depth < 2) [0.3, 0.52, 0.74].forEach((t, i) => {
        if (depth === 1 && i === 0) return;
        const side = i % 2 ? 1 : -1;
        b.kids.push({ k: Math.round(t * b.n), b: grow(side * (0.5 + rnd() * 0.35), len * (0.42 - depth * 0.1) * (0.8 + rnd() * 0.4), curv * -0.6 + (rnd() - 0.5), depth + 1, layer) });
      });
      return b;
    }
    const tree = ROOTS.map(r => ({ x: r[0], y: r[1], b: grow(r[2], r[3], r[4], 0, r[5]) }));

    /* ── window: a parallelogram (origin + across + down vectors, in W/H fractions) of 2×3 panes ── */
    function panes() {
      const P = phone ? [0.05, -0.04] : [0.33, -0.08];
      const A = phone ? [1.0, 0.07] : [0.74, 0.11];
      const B = phone ? [-0.08, 1.12] : [-0.17, 1.16];
      const cols = 2, rows = 3, g = 0.028;
      mx.beginPath();
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const u0 = i / cols + (i ? g / 2 : 0), u1 = (i + 1) / cols - (i < cols - 1 ? g / 2 : 0);
        const v0 = j / rows + (j ? g / 2 : 0), v1 = (j + 1) / rows - (j < rows - 1 ? g / 2 : 0);
        const pt = (u, v) => [(P[0] + A[0] * u + B[0] * v) * W, (P[1] + A[1] * u + B[1] * v) * H];
        const c = [pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)];
        mx.moveTo(c[0][0], c[0][1]); c.slice(1).forEach(p => mx.lineTo(p[0], p[1])); mx.closePath();
      }
      mx.fill();
    }

    /* ── posing + drawing ── */
    let wind = 1, gust = 0;
    function pose(b, x, y, a0, sway, t, paths) {
      const seg = b.len * U / b.n, pts = [[x, y]];
      const sw = sway + wind * (0.035 * Math.sin(t * 0.55 + b.ph) + 0.016 * Math.sin(t * 1.35 + b.ph * 2)) + gust * 0.07 * Math.sin(t * 2.3 + b.ph);
      const angs = [];
      for (let k = 1; k <= b.n; k++) {
        const q = k / b.n, a = a0 + b.curv * q + sw * Math.pow(q, 1.4);
        angs[k] = a; x += Math.cos(a) * seg; y += Math.sin(a) * seg; pts.push([x, y]);
      }
      const st = paths[b.layer].stem; st.moveTo(pts[0][0], pts[0][1]); pts.forEach(p => st.lineTo(p[0], p[1]));
      const lf = paths[b.layer].leaf;
      for (const L of b.leaves) {
        const [px, py] = pts[L.k], s = L.s * U;
        const a = angs[L.k] + L.side * L.off + (0.1 + 0.32 * gust + 0.05 * wind) * Math.sin(t * L.f + L.ph);
        const ca = Math.cos(a), sa = Math.sin(a), tx = px + ca * s, ty = py + sa * s;
        const mxp = px + ca * s * 0.45, myp = py + sa * s * 0.45, nw = s * L.w;
        lf.moveTo(px, py);
        lf.quadraticCurveTo(mxp - sa * nw, myp + ca * nw, tx, ty);
        lf.quadraticCurveTo(mxp + sa * nw, myp - ca * nw, px, py);
      }
      for (const K of b.kids) pose(K.b, pts[K.k][0], pts[K.k][1], angs[K.k] + K.b.a, sw * 1.2, t, paths);
    }

    function frame(t) {
      const paths = { near: { stem: new Path2D(), leaf: new Path2D() }, far: { stem: new Path2D(), leaf: new Path2D() } };
      // the far branch is offset by the window depth and moves slower
      for (const r of tree) pose(r.b, r.x * W, r.y * H, r.b.a, 0, r.b.layer === 'far' ? t * 0.7 : t, paths);

      mx.globalCompositeOperation = 'source-over'; mx.filter = 'none';
      mx.clearRect(0, 0, W, H); mx.fillStyle = '#fff'; panes();
      mx.globalCompositeOperation = 'destination-out';
      const blur = px => (HAS_FILTER ? `blur(${px}px)` : 'none');
      mx.filter = blur(U * 0.01); mx.globalAlpha = 0.42; mx.fill(paths.far.leaf); mx.lineWidth = U * 0.006; mx.stroke(paths.far.stem);
      mx.filter = blur(U * 0.0018); mx.globalAlpha = 0.9; mx.fill(paths.near.leaf); mx.lineWidth = U * 0.0035; mx.stroke(paths.near.stem);
      mx.globalAlpha = 1; mx.filter = 'none';

      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, W, H);
      ctx.filter = blur(U * 0.0025); ctx.drawImage(mask, 0, 0); ctx.filter = 'none';
      ctx.globalCompositeOperation = 'source-in'; ctx.fillStyle = 'rgba(255, 212, 150, .72)'; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'destination-over'; ctx.fillStyle = 'rgba(0, 14, 6, .42)'; ctx.fillRect(0, 0, W, H);
    }

    function size() {
      const bw = cv.clientWidth || innerWidth, bh = cv.clientHeight || innerHeight;   // the canvas's own box (embed-safe)
      phone = bw < 720;
      W = Math.max(2, Math.round(bw * RES)); H = Math.max(2, Math.round(bh * RES)); U = Math.max(W, H);
      cv.width = mask.width = W; cv.height = mask.height = H;
      if (RM) frame(4);
    }
    size(); addEventListener('resize', size);

    // wind from the pointer: speed (px/ms) → gust, which decays
    let lx = null, ly = 0, lt = 0;
    addEventListener('pointermove', e => {
      const now = performance.now();
      if (lx !== null && now > lt) { const v = Math.hypot(e.clientX - lx, e.clientY - ly) / (now - lt); gust = Math.min(1, Math.max(gust, v / 3)); }
      lx = e.clientX; ly = e.clientY; lt = now;
    }, { passive: true });

    if (!RM) {
      let last = performance.now();
      const tick = now => {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        gust *= Math.exp(-dt * 1.1); wind = 1 + gust * 1.5;
        frame(now / 1000);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    setTimeout(() => cv.classList.add('on'), 1200);
  })();
  ;
  const modules = [

  ]
  modules.forEach((m) => m().catch((e) => console.error('[CaseStudyHeaderWrenCalder] ' + ((e && e.stack) || e))))

  return () => {
    alive = false
    timers.forEach((id) => { G.clearTimeout(id); G.clearInterval(id) })
    cleanups.forEach((f) => f())
    rootEl.querySelectorAll('canvas').forEach((c) => {
      try { (c.getContext('webgl2') || c.getContext('webgl'))?.getExtension('WEBGL_lose_context')?.loseContext() } catch (_) {}
    })
  }
}
