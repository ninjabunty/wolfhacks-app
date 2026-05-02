import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400&family=Barlow+Condensed:wght@300;400;500;600;700;800;900&family=Share+Tech+Mono&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body, #root { background: #000; font-family: 'Barlow', sans-serif; color: #fff; min-height: 100vh; }

  .app { max-width: 420px; margin: 0 auto; min-height: 100vh; background: #000; }

  .hdr {
    padding: 14px 18px 12px;
    display: flex; align-items: center; justify-content: space-between;
    border-bottom: 1px solid #181818;
    background: #000; position: sticky; top: 0; z-index: 50;
  }
  .hdr-left { display: flex; align-items: center; gap: 10px; }
  .live-pill {
    display: flex; align-items: center; gap: 5px;
    border: 1px solid #1e1e1e; padding: 3px 8px;
  }
  .live-dot {
    width: 5px; height: 5px; border-radius: 50%;
    background: #00e5a0; animation: blink 2s ease-in-out infinite;
  }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.25} }
  .live-text {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 9px; font-weight: 700; letter-spacing: 2.5px;
    text-transform: uppercase; color: #00e5a0;
  }
  .brand {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 19px; font-weight: 800;
    letter-spacing: 4px; text-transform: uppercase; color: #fff;
  }
  .hdr-right { display: flex; align-items: center; gap: 10px; }
  .hdr-time {
    font-family: 'Share Tech Mono', monospace;
    font-size: 12px; color: #444; letter-spacing: 1px;
  }
  .hdr-patient {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 9px; font-weight: 600; letter-spacing: 2px;
    text-transform: uppercase; color: #2a2a2a;
  }

  .content { padding: 18px 16px 88px; }

  .eyebrow {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 10px; font-weight: 600; letter-spacing: 3px;
    text-transform: uppercase; color: #444; margin-bottom: 4px;
  }
  .pg-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 38px; font-weight: 800;
    letter-spacing: 2px; text-transform: uppercase;
    line-height: 1; color: #fff; margin-bottom: 16px;
  }
  .sect-label {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 10px; font-weight: 600; letter-spacing: 3px;
    text-transform: uppercase; color: #333;
    margin: 14px 0 8px; border-top: 1px solid #111; padding-top: 12px;
  }

  .card { background: #0c0c0c; border: 1px solid #1c1c1c; padding: 14px 16px; margin-bottom: 8px; }
  .card-lbl {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 10px; font-weight: 600; letter-spacing: 2.5px;
    text-transform: uppercase; color: #444; margin-bottom: 10px;
  }

  .alert-bar {
    border-left: 2px solid #e03030; background: rgba(224,48,48,0.04);
    padding: 11px 14px; margin-bottom: 10px;
  }
  .alert-bar.amber { border-left-color: #e8a020; background: rgba(232,160,32,0.04); }
  .alert-bar.blue { border-left-color: #4477ff; background: rgba(68,119,255,0.04); }
  .alert-top {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 10px; font-weight: 700; letter-spacing: 2.5px;
    text-transform: uppercase; color: #e03030; margin-bottom: 3px;
  }
  .alert-bar.amber .alert-top { color: #e8a020; }
  .alert-bar.blue .alert-top { color: #4477ff; }
  .alert-body { font-size: 13px; color: #555; }

  .ecg-block { border: 1px solid #1c1c1c; padding: 14px 16px; margin-bottom: 10px; }
  .ecg-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
  .ecg-lbl { font-family: 'Barlow Condensed', sans-serif; font-size: 10px; font-weight: 600; letter-spacing: 2.5px; text-transform: uppercase; color: #444; }
  .ecg-bpm { font-family: 'Share Tech Mono', monospace; font-size: 14px; color: #e03030; }

  .vg { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: #111; border: 1px solid #111; margin-bottom: 10px; }
  .vc { background: #000; padding: 14px 13px; }
  .vc-key { font-family: 'Barlow Condensed', sans-serif; font-size: 9px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #444; margin-bottom: 8px; }
  .vc-val { font-family: 'Share Tech Mono', monospace; font-size: 26px; line-height: 1; margin-bottom: 4px; }
  .vc-unit { font-size: 11px; color: #555; margin-left: 2px; font-family: 'Barlow', sans-serif; }
  .vc-line { height: 1px; width: 20px; margin: 8px 0 6px; }
  .sp { font-family: 'Barlow Condensed', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; padding: 2px 6px; display: inline-block; }
  .sp-ok { color: #00e5a0; border: 1px solid rgba(0,229,160,0.2); }
  .sp-warn { color: #e8a020; border: 1px solid rgba(232,160,32,0.2); }
  .sp-alert { color: #e03030; border: 1px solid rgba(224,48,48,0.2); }

  .score-block { border: 1px solid #1c1c1c; padding: 18px 16px; display: flex; align-items: center; gap: 18px; margin-bottom: 10px; }
  .score-copy-head { font-family: 'Barlow Condensed', sans-serif; font-size: 22px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 4px; }
  .score-copy-sub { font-size: 12px; color: #555; line-height: 1.5; }

  .bar-row { display: flex; align-items: center; gap: 10px; margin-bottom: 7px; }
  .bar-k { font-family: 'Barlow Condensed', sans-serif; font-size: 10px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #444; width: 52px; }
  .bar-t { flex: 1; height: 2px; background: #1a1a1a; overflow: hidden; }
  .bar-f { height: 100%; }
  .bar-v { font-family: 'Share Tech Mono', monospace; font-size: 11px; color: #444; width: 34px; text-align: right; }

  .risk-block { border: 1px solid #1c1c1c; padding: 18px 16px; margin-bottom: 10px; }
  .risk-num { font-family: 'Share Tech Mono', monospace; font-size: 52px; font-weight: 400; line-height: 1; }
  .risk-label { font-family: 'Barlow Condensed', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; margin-top: 4px; margin-bottom: 12px; }
  .risk-track { width: 100%; height: 3px; background: #1a1a1a; margin-bottom: 14px; overflow: hidden; }
  .risk-fill { height: 100%; background: linear-gradient(90deg, #00e5a0 0%, #e8a020 50%, #e03030 100%); }
  .risk-marker { width: 2px; height: 10px; background: #fff; position: absolute; top: -4px; transform: translateX(-50%); }
  .risk-track-wrap { position: relative; }
  .factor-row { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 10px; }
  .ftag { font-family: 'Barlow Condensed', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; padding: 2px 7px; border: 1px solid; }
  .ftag-red { color: #e03030; border-color: rgba(224,48,48,0.25); }
  .ftag-amber { color: #e8a020; border-color: rgba(232,160,32,0.25); }
  .ftag-green { color: #00e5a0; border-color: rgba(0,229,160,0.25); }
  .ftag-blue { color: #4477ff; border-color: rgba(68,119,255,0.25); }

  .med-row { display: flex; align-items: center; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #0e0e0e; }
  .med-row:last-child { border-bottom: none; }
  .med-name { font-size: 13px; font-weight: 600; margin-bottom: 2px; }
  .med-meta { font-family: 'Barlow Condensed', sans-serif; font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: #444; }

  .meal-block { border: 1px solid #1c1c1c; margin-bottom: 8px; }
  .meal-head { padding: 12px 14px 10px; border-bottom: 1px solid #111; display: flex; justify-content: space-between; align-items: flex-start; }
  .meal-flag { font-family: 'Barlow Condensed', sans-serif; font-size: 10px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #444; margin-bottom: 3px; }
  .meal-name { font-size: 14px; font-weight: 600; }
  .meal-kcal { font-family: 'Share Tech Mono', monospace; font-size: 14px; color: #444; padding-top: 14px; }
  .meal-body { padding: 12px 14px; }
  .tag-row { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 9px; }
  .tag { font-family: 'Barlow Condensed', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; padding: 2px 7px; border: 1px solid #222; color: #444; }
  .tag-green { color: #00e5a0; border-color: rgba(0,229,160,0.2); }
  .tag-amber { color: #e8a020; border-color: rgba(232,160,32,0.2); }
  .tag-red { color: #e03030; border-color: rgba(224,48,48,0.2); }

  .add-form { border: 1px solid #1c1c1c; padding: 16px; margin-bottom: 10px; }
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px; }
  .form-full { margin-bottom: 8px; }
  .field-lbl { font-family: 'Barlow Condensed', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #333; margin-bottom: 5px; }
  .field-inp {
    width: 100%; background: #000; border: 1px solid #222; color: #fff;
    font-family: 'Barlow', sans-serif; font-size: 13px; padding: 8px 10px;
    outline: none; transition: border-color 0.15s;
  }
  .field-inp:focus { border-color: #fff; }
  .field-select {
    width: 100%; background: #000; border: 1px solid #222; color: #fff;
    font-family: 'Barlow', sans-serif; font-size: 13px; padding: 8px 10px;
    outline: none; appearance: none;
  }
  .form-btns { display: flex; gap: 8px; justify-content: flex-end; margin-top: 10px; }

  .ex-block { border: 1px solid #1c1c1c; padding: 14px; display: flex; gap: 12px; align-items: flex-start; margin-bottom: 7px; cursor: pointer; transition: border-color 0.15s; }
  .ex-block:hover { border-color: #2a2a2a; }
  .ex-block.done { border-color: rgba(0,229,160,0.2); background: rgba(0,229,160,0.02); }
  .ex-num { font-family: 'Share Tech Mono', monospace; font-size: 12px; color: #2a2a2a; width: 22px; flex-shrink: 0; padding-top: 3px; }
  .ex-num.done { color: #00e5a0; }
  .ex-name { font-family: 'Barlow', sans-serif; font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 3px; }
  .ex-name.done { color: #333; text-decoration: line-through; }
  .ex-meta { font-family: 'Barlow Condensed', sans-serif; font-size: 11px; letter-spacing: 1px; color: #555; text-transform: uppercase; margin-bottom: 7px; }
  .ex-note { font-size: 11px; color: #333; margin-top: 5px; font-style: italic; }
  .lvl { font-family: 'Barlow Condensed', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; padding: 2px 7px; }
  .l-g { color: #00e5a0; border: 1px solid rgba(0,229,160,0.2); }
  .l-m { color: #e8a020; border: 1px solid rgba(232,160,32,0.2); }
  .l-h { color: #e03030; border: 1px solid rgba(224,48,48,0.2); }

  .steps-block { border: 1px solid #1c1c1c; padding: 18px 16px; display: flex; align-items: center; gap: 16px; margin-bottom: 10px; }
  .steps-big { font-family: 'Share Tech Mono', monospace; font-size: 40px; line-height: 1; }
  .steps-goal { font-family: 'Barlow Condensed', sans-serif; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #333; margin-top: 4px; }
  .stat-mini-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; margin-bottom: 10px; }
  .stat-mini { border: 1px solid #1c1c1c; padding: 12px 10px; text-align: center; }
  .sm-val { font-family: 'Share Tech Mono', monospace; font-size: 18px; line-height: 1; margin-bottom: 3px; }
  .sm-key { font-family: 'Barlow Condensed', sans-serif; font-size: 9px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #444; }
  .streak-row { border: 1px solid #1c1c1c; padding: 12px 16px; display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
  .streak-n { font-family: 'Share Tech Mono', monospace; font-size: 30px; color: #e8a020; line-height: 1; }
  .streak-lbl { font-family: 'Barlow Condensed', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 2.5px; text-transform: uppercase; color: #e8a020; }
  .streak-sub { font-family: 'Barlow', sans-serif; font-size: 12px; color: #444; margin-top: 2px; }

  .speech-block { border: 1px solid #1c1c1c; padding: 22px 18px; margin-bottom: 10px; text-align: center; }
  .say-lbl { font-family: 'Barlow Condensed', sans-serif; font-size: 10px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase; color: #333; margin-bottom: 14px; }
  .speech-prompt { font-family: 'Barlow', sans-serif; font-size: 18px; font-weight: 300; font-style: italic; line-height: 1.5; color: #bbb; margin-bottom: 20px; padding: 0 8px; }
  .mic-btn-wrap { width: 68px; height: 68px; border-radius: 50%; border: 1px solid #2a2a2a; background: transparent; cursor: pointer; display: flex; align-items: center; justify-content: center; margin: 0 auto 10px; transition: border-color 0.2s; outline: none; }
  .mic-btn-wrap:hover { border-color: #fff; }
  .mic-btn-wrap.rec { border-color: #e03030; animation: micPulse 0.9s ease-in-out infinite; }
  @keyframes micPulse { 0%,100%{box-shadow:0 0 0 0 rgba(224,48,48,0.3)} 50%{box-shadow:0 0 0 10px rgba(224,48,48,0)} }
  .mic-icon { display: flex; flex-direction: column; align-items: center; gap: 0; }
  .mic-body { width: 12px; height: 18px; border: 1.5px solid currentColor; border-radius: 6px; }
  .mic-stand { width: 16px; height: 8px; border: 1.5px solid currentColor; border-top: none; border-radius: 0 0 8px 8px; margin-top: -1px; }
  .mic-base { width: 1.5px; height: 4px; background: currentColor; }
  .mic-status { font-family: 'Barlow Condensed', sans-serif; font-size: 10px; letter-spacing: 2.5px; text-transform: uppercase; color: #444; margin-bottom: 14px; }

  .diff-row { display: flex; gap: 6px; justify-content: center; margin-top: 12px; }
  .diff-btn { font-family: 'Barlow Condensed', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; padding: 5px 14px; border: 1px solid #222; background: transparent; color: #444; cursor: pointer; transition: all 0.15s; }
  .diff-btn.active-g { border-color: rgba(0,229,160,0.3); color: #00e5a0; }
  .diff-btn.active-a { border-color: rgba(232,160,32,0.3); color: #e8a020; }
  .diff-btn.active-r { border-color: rgba(224,48,48,0.3); color: #e03030; }

  .nav-btns { display: flex; gap: 8px; justify-content: center; }
  .nbtn { font-family: 'Barlow Condensed', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 2.5px; text-transform: uppercase; padding: 8px 18px; border: 1px solid #222; background: transparent; color: #555; cursor: pointer; transition: all 0.15s; }
  .nbtn-lit { border-color: #fff; color: #fff; }
  .nbtn-lit:hover { background: #fff; color: #000; }

  .word-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 5px; margin-top: 10px; }
  .word-cell { border: 1px solid #1a1a1a; padding: 10px 6px; text-align: center; font-family: 'Barlow Condensed', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #444; cursor: pointer; transition: all 0.15s; }
  .word-cell:hover { border-color: #fff; color: #fff; }

  .task-row { display: flex; align-items: center; gap: 12px; padding: 11px 0; border-bottom: 1px solid #0e0e0e; cursor: pointer; }
  .task-row:last-child { border-bottom: none; }
  .task-box { width: 16px; height: 16px; border: 1px solid #2a2a2a; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
  .task-box.dn { border-color: #00e5a0; background: rgba(0,229,160,0.08); }
  .chk { width: 9px; height: 5px; border-left: 1.5px solid #00e5a0; border-bottom: 1.5px solid #00e5a0; transform: rotate(-45deg) translateY(-2px); }
  .task-lbl { font-size: 13px; color: #bbb; }
  .task-lbl.dn { color: #2e2e2e; text-decoration: line-through; }

  .mood-row { display: grid; grid-template-columns: repeat(5,1fr); gap: 5px; margin-bottom: 10px; }
  .mood-cell { border: 1px solid #1a1a1a; padding: 10px 3px 8px; text-align: center; cursor: pointer; transition: border-color 0.15s; }
  .mood-cell:hover { border-color: #333; }
  .mood-cell.sel { border-color: #fff; }
  .mood-bar { width: 100%; height: 2px; margin-bottom: 7px; }
  .mood-word { font-family: 'Barlow Condensed', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #333; }
  .mood-cell.sel .mood-word { color: #fff; }

  .t-row { border: 1px solid #1c1c1c; padding: 14px; display: flex; align-items: center; gap: 12px; margin-bottom: 7px; }
  .t-init { width: 44px; height: 44px; border: 1px solid #222; display: flex; align-items: center; justify-content: center; font-family: 'Barlow Condensed', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 1px; color: #555; flex-shrink: 0; }
  .t-name { font-family: 'Barlow', sans-serif; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 2px; }
  .t-spec { font-size: 12px; color: #555; margin-bottom: 5px; }
  .t-av { font-family: 'Barlow Condensed', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; }
  .t-av.now { color: #00e5a0; }
  .t-av.soon { color: #e8a020; }

  .cta { font-family: 'Barlow Condensed', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; padding: 8px 12px; border: 1px solid #fff; background: transparent; color: #fff; cursor: pointer; transition: all 0.15s; white-space: nowrap; }
  .cta:hover { background: #fff; color: #000; }
  .cta.dim { border-color: #222; color: #444; }
  .cta.dim:hover { border-color: #444; color: #888; background: transparent; }

  .res-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }
  .res-cell { border: 1px solid #1c1c1c; padding: 13px 12px; cursor: pointer; transition: border-color 0.15s; }
  .res-cell:hover { border-color: #333; }
  .res-name { font-family: 'Barlow Condensed', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #444; }
  .res-cell:hover .res-name { color: #fff; }

  .fast-block { border: 1px solid rgba(224,48,48,0.2); padding: 14px 16px; margin-bottom: 10px; background: rgba(224,48,48,0.02); }
  .fast-title { font-family: 'Barlow Condensed', sans-serif; font-size: 12px; font-weight: 800; letter-spacing: 4px; text-transform: uppercase; color: #e03030; margin-bottom: 10px; }
  .fast-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 6px; }
  .fast-cell { text-align: center; padding: 8px 4px; border: 1px solid #1a1a1a; }
  .fast-letter { font-family: 'Share Tech Mono', monospace; font-size: 22px; color: #e03030; line-height: 1; margin-bottom: 4px; }
  .fast-word { font-family: 'Barlow Condensed', sans-serif; font-size: 8px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #444; }

  /* CHAT */
  .chat-window { border: 1px solid #1c1c1c; display: flex; flex-direction: column; height: 360px; margin-bottom: 10px; }
  .chat-header { border-bottom: 1px solid #1a1a1a; padding: 10px 14px; display: flex; align-items: center; justify-content: space-between; }
  .chat-ai-name { font-family: 'Barlow Condensed', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 2.5px; text-transform: uppercase; color: #fff; }
  .chat-ai-sub { font-family: 'Barlow Condensed', sans-serif; font-size: 9px; letter-spacing: 1.5px; text-transform: uppercase; color: #333; margin-top: 1px; }
  .chat-msgs { flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 10px; scrollbar-width: thin; scrollbar-color: #1a1a1a transparent; }
  .chat-msgs::-webkit-scrollbar { width: 3px; }
  .chat-msgs::-webkit-scrollbar-track { background: transparent; }
  .chat-msgs::-webkit-scrollbar-thumb { background: #1a1a1a; }
  .msg { max-width: 86%; }
  .msg-ai { align-self: flex-start; }
  .msg-user { align-self: flex-end; }
  .msg-name { font-family: 'Barlow Condensed', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #4477ff; margin-bottom: 4px; }
  .msg-bubble { font-size: 13px; line-height: 1.55; padding: 10px 12px; border: 1px solid #1c1c1c; background: #0a0a0a; color: #aaa; }
  .msg-user .msg-bubble { background: #000; border-color: #222; color: #fff; }
  .msg-typing { display: flex; gap: 4px; align-items: center; padding: 12px; }
  .dot { width: 4px; height: 4px; border-radius: 50%; background: #333; animation: tdot 1.2s infinite; }
  .dot:nth-child(2) { animation-delay: 0.2s; }
  .dot:nth-child(3) { animation-delay: 0.4s; }
  @keyframes tdot { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-5px)} }
  .chat-input-row { border-top: 1px solid #1a1a1a; display: flex; }
  .chat-inp { flex: 1; background: transparent; border: none; color: #fff; font-family: 'Barlow', sans-serif; font-size: 13px; padding: 12px 14px; outline: none; }
  .chat-inp::placeholder { color: #2a2a2a; }
  .chat-send { font-family: 'Barlow Condensed', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; padding: 0 16px; border: none; border-left: 1px solid #1a1a1a; background: transparent; color: #444; cursor: pointer; transition: all 0.15s; }
  .chat-send:hover { color: #fff; background: #0c0c0c; }
  .chat-send.loading { color: #333; pointer-events: none; }

  .quick-btns { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 10px; }
  .qbtn { font-family: 'Barlow Condensed', sans-serif; font-size: 10px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; padding: 6px 12px; border: 1px solid #1c1c1c; background: transparent; color: #444; cursor: pointer; transition: all 0.15s; }
  .qbtn:hover { border-color: #333; color: #aaa; }

  .bnav { position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 420px; background: #000; border-top: 1px solid #161616; display: flex; z-index: 100; }
  .ni { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 9px 4px 11px; cursor: pointer; border-top: 2px solid transparent; transition: border-color 0.15s; }
  .ni.on { border-top-color: #fff; }
  .ni-ico { font-size: 18px; line-height: 1; }
  .ni-lbl { font-family: 'Barlow Condensed', sans-serif; font-size: 9px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #2a2a2a; }
  .ni.on .ni-lbl { color: #fff; }
`;

function ECGLine() {
  const ref = useRef(null);
  const off = useRef(0);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const W = canvas.offsetWidth || 360;
    canvas.width = W; canvas.height = 60;
    const ctx = canvas.getContext("2d");
    const pts = [0,0,0,2,-1,0,22,-34,28,0,0,0,0,3,2,0,0,0,0,0];
    const seg = 13;
    const draw = () => {
      ctx.clearRect(0,0,W,60);
      ctx.strokeStyle = "#e03030"; ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let x = 0; x < W; x++) {
        const pos = (x + off.current) % (pts.length * seg);
        const idx = Math.floor(pos / seg);
        const fr = (pos % seg) / seg;
        const y = 30 - (pts[idx%pts.length] + (pts[(idx+1)%pts.length] - pts[idx%pts.length]) * fr);
        x===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
      }
      ctx.stroke();
      off.current = (off.current + 1.5) % (pts.length * seg);
    };
    const id = setInterval(draw, 16);
    return () => clearInterval(id);
  }, []);
  return <canvas ref={ref} style={{ width:"100%", height:60, display:"block" }} />;
}

function HomePage() {
  const [v, setV] = useState({ hr:74, spo2:97, sbp:148, dbp:94, temp:98.4, glucose:106, stress:52 });
  useEffect(() => {
    const id = setInterval(() => setV(p => ({
      hr: Math.max(58,Math.min(100, p.hr+Math.round((Math.random()-.5)*4))),
      spo2: Math.max(94,Math.min(100, p.spo2+Math.round((Math.random()-.5)*1))),
      sbp: Math.max(120,Math.min(162, p.sbp+Math.round((Math.random()-.5)*3))),
      dbp: Math.max(78,Math.min(100, p.dbp+Math.round((Math.random()-.5)*2))),
      temp: parseFloat((Math.max(97.2,Math.min(99.5, p.temp+(Math.random()-.5)*.2))).toFixed(1)),
      glucose: Math.max(90,Math.min(130, p.glucose+Math.round((Math.random()-.5)*4))),
      stress: Math.max(30,Math.min(75, p.stress+Math.round((Math.random()-.5)*5))),
    })), 2500);
    return () => clearInterval(id);
  }, []);

  const bpElevated = v.sbp > 140 || v.dbp > 90;

  return (
    <div>
      <div className="eyebrow">Recovery Day 47</div>
      <div className="pg-title">Vitals</div>

      {bpElevated && (
        <div className="alert-bar">
          <div className="alert-top">Blood Pressure Elevated</div>
          <div className="alert-body">{v.sbp}/{v.dbp} mmHg — High BP is the #1 risk factor for recurrent stroke. Rest and contact your care team.</div>
        </div>
      )}

      <div className="alert-bar amber">
        <div className="alert-top">Medication Due</div>
        <div className="alert-body">Atorvastatin 40mg due at 9:00 PM tonight</div>
      </div>

      <div className="ecg-block">
        <div className="ecg-top">
          <div className="ecg-lbl">Cardiac Rhythm — Live</div>
          <div className="ecg-bpm">{v.hr} BPM</div>
        </div>
        <ECGLine />
      </div>

      <div className="vg">
        {[
          { key:"Blood Pressure", val:`${v.sbp}/${v.dbp}`, unit:"mmHg", color: bpElevated?"#e03030":"#8899ff", status:bpElevated?"ELEVATED":"NORMAL", sc:bpElevated?"sp-alert":"sp-ok" },
          { key:"Heart Rate", val:v.hr, unit:"bpm", color:"#e03030", status:v.hr>90?"ELEVATED":"NORMAL", sc:v.hr>90?"sp-warn":"sp-ok" },
          { key:"SpO₂", val:v.spo2, unit:"%", color:"#ffffff", status:v.spo2<96?"LOW":"NORMAL", sc:v.spo2<96?"sp-alert":"sp-ok" },
          { key:"Temperature", val:v.temp, unit:"°F", color:"#e8a020", status:"NORMAL", sc:"sp-ok" },
          { key:"Blood Glucose", val:v.glucose, unit:"mg/dL", color:"#00e5a0", status:v.glucose>120?"MONITOR":"NORMAL", sc:v.glucose>120?"sp-warn":"sp-ok" },
          { key:"Stress Index", val:v.stress, unit:"/100", color:"#aaa", status:v.stress>60?"ELEVATED":"MODERATE", sc:v.stress>60?"sp-warn":"sp-ok" },
        ].map((item,i) => (
          <div className="vc" key={i}>
            <div className="vc-key">{item.key}</div>
            <div className="vc-val" style={{color:item.color}}>{item.val}<span className="vc-unit">{item.unit}</span></div>
            <div className="vc-line" style={{background:item.color}} />
            <div className={`sp ${item.sc}`}>{item.status}</div>
          </div>
        ))}
      </div>

      <div className="risk-block">
        <div className="card-lbl">Recurrent Stroke Risk Score</div>
        <div style={{display:"flex",alignItems:"flex-end",gap:12,marginBottom:12}}>
          <div className="risk-num" style={{color:"#e8a020"}}>34</div>
          <div>
            <div className="risk-label" style={{color:"#e8a020"}}>Moderate Risk</div>
            <div style={{fontFamily:"'Barlow',sans-serif",fontSize:12,color:"#555"}}>Based on vitals, history & lifestyle</div>
          </div>
        </div>
        <div className="risk-track-wrap" style={{position:"relative",marginBottom:10}}>
          <div className="risk-track"><div className="risk-fill" style={{width:"100%"}} /></div>
          <div className="risk-marker" style={{position:"absolute",top:"-3px",left:"34%"}} />
        </div>
        <div style={{display:"flex",justifyContent:"space-between",fontFamily:"'Barlow Condensed',sans-serif",fontSize:9,letterSpacing:"1.5px",textTransform:"uppercase",color:"#333",marginBottom:12}}>
          <span>Low</span><span>Moderate</span><span>High</span>
        </div>
        <div className="card-lbl" style={{marginBottom:6}}>Active Risk Factors</div>
        <div className="factor-row">
          <span className="ftag ftag-red">Atrial Fibrillation Hx</span>
          <span className="ftag ftag-red">Elevated BP</span>
          <span className="ftag ftag-amber">Age 58</span>
          <span className="ftag ftag-amber">High Cholesterol</span>
          <span className="ftag ftag-green">Non-Smoker</span>
          <span className="ftag ftag-green">Diabetes Managed</span>
          <span className="ftag ftag-blue">Anticoagulant Active</span>
        </div>
      </div>

      <div className="fast-block">
        <div className="fast-title">F.A.S.T. — Know the Signs</div>
        <div className="fast-grid">
          {[["F","Face\nDroop"],["A","Arm\nWeakness"],["S","Speech\nDifficulty"],["T","Time\nCall 911"]].map(([l,w]) => (
            <div className="fast-cell" key={l}>
              <div className="fast-letter">{l}</div>
              <div className="fast-word" style={{whiteSpace:"pre-line",lineHeight:1.4}}>{w}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="score-block">
        <svg width="76" height="76" viewBox="0 0 76 76">
          <circle cx="38" cy="38" r="32" fill="none" stroke="#1a1a1a" strokeWidth="5"/>
          <circle cx="38" cy="38" r="32" fill="none" stroke="#fff" strokeWidth="5"
            strokeDasharray={`${2*Math.PI*32*0.71} ${2*Math.PI*32}`}
            strokeLinecap="butt" transform="rotate(-90 38 38)"/>
          <text x="38" y="43" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="700" fontFamily="Share Tech Mono">71</text>
        </svg>
        <div>
          <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:10,fontWeight:700,letterSpacing:"2.5px",textTransform:"uppercase",color:"#444",marginBottom:5}}>Recovery Score</div>
          <div className="score-copy-head">On Track</div>
          <div className="score-copy-sub">Steady progress. BP management needed to advance.</div>
        </div>
      </div>

      <div className="sect-label">Medications Today</div>
      <div className="card">
        {[
          {name:"Clopidogrel 75mg",meta:"Antiplatelet · 8:00 AM",status:"TAKEN",sc:"sp-ok"},
          {name:"Lisinopril 10mg",meta:"ACE Inhibitor (BP) · 8:00 AM",status:"TAKEN",sc:"sp-ok"},
          {name:"Atorvastatin 40mg",meta:"Statin · 9:00 PM",status:"DUE",sc:"sp-warn"},
        ].map((m,i) => (
          <div className="med-row" key={i}>
            <div>
              <div className="med-name">{m.name}</div>
              <div className="med-meta">{m.meta}</div>
            </div>
            <div className={`sp ${m.sc}`}>{m.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DietPage() {
  const [meals, setMeals] = useState([
    {type:"Breakfast",time:"07:30",cal:380,name:"Oatmeal with Blueberries & Walnuts",carbs:65,protein:14,fat:12,rating:"green",tags:["Omega-3","Antioxidants","Low Sodium"]},
    {type:"Lunch",time:"12:30",cal:520,name:"Grilled Salmon, Quinoa & Steamed Greens",carbs:45,protein:38,fat:18,rating:"green",tags:["Omega-3","Vitamin D","Potassium"]},
    {type:"Snack",time:"15:30",cal:180,name:"Greek Yogurt with Flaxseeds & Berries",carbs:22,protein:15,fat:5,rating:"green",tags:["Probiotics","Calcium","Vitamin C"]},
  ]);

  const [form, setForm] = useState({name:"",type:"Breakfast",time:"",cal:"",sodium:"",rating:"green"});
  const [adding, setAdding] = useState(false);

  const totalCal = meals.reduce((s,m) => s+Number(m.cal),0);

  const addMeal = () => {
    if (!form.name) return;
    setMeals(ms => [...ms, { ...form, cal:Number(form.cal)||0, carbs:0, protein:0, fat:0, tags:[] }]);
    setForm({name:"",type:"Breakfast",time:"",cal:"",sodium:"",rating:"green"});
    setAdding(false);
  };

  const ratingTag = r => r==="green" ? "tag-green" : r==="amber" ? "tag-amber" : "tag-red";
  const ratingLabel = r => r==="green" ? "Stroke-Friendly" : r==="amber" ? "Check Sodium" : "High Risk — Avoid";

  return (
    <div>
      <div className="eyebrow">Stroke-Recovery Optimized</div>
      <div className="pg-title">Diet Plan</div>

      <div className="alert-bar blue">
        <div className="alert-top">DASH Protocol Active</div>
        <div className="alert-body">Target: sodium &lt;1,500mg/day · Saturated fat &lt;6% · Mediterranean-style foods reduce recurrence risk</div>
      </div>

      <div className="card">
        <div className="card-lbl">Daily Macros — {totalCal} / 1,800 kcal</div>
        {[
          {k:"Calories",v:totalCal,max:1800,c:"#ffffff"},
          {k:"Sodium",v:640,max:1500,c:"#00e5a0"},
          {k:"Protein",v:67,max:130,c:"#8899ff"},
          {k:"Omega-3",v:2.1,max:3,c:"#e8a020"},
        ].map(m => (
          <div className="bar-row" key={m.k}>
            <div className="bar-k">{m.k}</div>
            <div className="bar-t"><div className="bar-f" style={{width:`${Math.min((m.v/m.max)*100,100)}%`,background:m.c}} /></div>
            <div className="bar-v">{m.k==="Sodium"?`${m.v}mg`:m.k==="Omega-3"?`${m.v}g`:`${m.v}${m.k==="Calories"?"":" g"}`}</div>
          </div>
        ))}
      </div>

      <div className="sect-label">Today's Meals</div>

      {meals.map((m,i) => (
        <div className="meal-block" key={i}>
          <div className="meal-head">
            <div>
              <div className="meal-flag">{m.type}{m.time ? ` — ${m.time}` : ""}</div>
              <div className="meal-name">{m.name}</div>
            </div>
            <div className="meal-kcal">{m.cal}</div>
          </div>
          <div className="meal-body">
            {m.carbs>0 && [
              {k:"Carbs",v:m.carbs,max:80,c:"#e8a020"},
              {k:"Protein",v:m.protein,max:50,c:"#fff"},
              {k:"Fat",v:m.fat,max:25,c:"#8899ff"},
            ].map(r => (
              <div className="bar-row" key={r.k}>
                <div className="bar-k">{r.k}</div>
                <div className="bar-t"><div className="bar-f" style={{width:`${(r.v/r.max)*100}%`,background:r.c}} /></div>
                <div className="bar-v">{r.v}g</div>
              </div>
            ))}
            <div className="tag-row">
              <span className={`tag ${ratingTag(m.rating)}`}>{ratingLabel(m.rating)}</span>
              {m.tags.map(t => <span className="tag" key={t}>{t}</span>)}
              {m.sodium && <span className="tag">Na: {m.sodium}mg</span>}
            </div>
          </div>
        </div>
      ))}

      <div className="sect-label">Add New Entry</div>
      {!adding ? (
        <button className="nbtn nbtn-lit" style={{width:"100%",padding:"12px"}} onClick={() => setAdding(true)}>
          + Add Meal Entry
        </button>
      ) : (
        <div className="add-form">
          <div className="form-full">
            <div className="field-lbl">Food Name</div>
            <input className="field-inp" placeholder="e.g. Avocado Toast" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
          </div>
          <div className="form-grid">
            <div>
              <div className="field-lbl">Meal Type</div>
              <select className="field-select" value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))}>
                {["Breakfast","Lunch","Dinner","Snack"].map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <div className="field-lbl">Time</div>
              <input className="field-inp" type="time" value={form.time} onChange={e=>setForm(f=>({...f,time:e.target.value}))} />
            </div>
          </div>
          <div className="form-grid">
            <div>
              <div className="field-lbl">Calories</div>
              <input className="field-inp" type="number" placeholder="e.g. 350" value={form.cal} onChange={e=>setForm(f=>({...f,cal:e.target.value}))} />
            </div>
            <div>
              <div className="field-lbl">Sodium (mg)</div>
              <input className="field-inp" type="number" placeholder="e.g. 280" value={form.sodium} onChange={e=>setForm(f=>({...f,sodium:e.target.value}))} />
            </div>
          </div>
          <div className="form-full">
            <div className="field-lbl">Stroke Safety Rating</div>
            <select className="field-select" value={form.rating} onChange={e=>setForm(f=>({...f,rating:e.target.value}))}>
              <option value="green">Stroke-Friendly</option>
              <option value="amber">Check Sodium</option>
              <option value="red">High Risk — Avoid</option>
            </select>
          </div>
          <div className="form-btns">
            <button className="nbtn" onClick={() => setAdding(false)}>Cancel</button>
            <button className="nbtn nbtn-lit" onClick={addMeal}>Add Entry</button>
          </div>
        </div>
      )}

      <div className="alert-bar blue" style={{marginTop:10}}>
        <div className="alert-top">Foods to Avoid</div>
        <div className="alert-body">High-sodium processed foods · Trans fats · Excessive alcohol · Red meat overload · Canned soups &amp; fast food</div>
      </div>
    </div>
  );
}

function ActivityPage() {
  const [steps, setSteps] = useState(2841);
  const [done, setDone] = useState({});

  useEffect(() => {
    const id = setInterval(() => setSteps(s => Math.min(s+Math.floor(Math.random()*6),4000)), 3500);
    return () => clearInterval(id);
  }, []);

  const exercises = [
    {id:1,name:"Seated Marching",meta:"2 Sets · 10 Reps · 30s Rest",lv:"Gentle",lc:"l-g",note:"Activates lower limb motor pathways post-stroke"},
    {id:2,name:"Hand Grip Squeeze (Left)",meta:"3 Sets · 15 Reps",lv:"Gentle",lc:"l-g",note:"Targets affected hemisphere motor recovery"},
    {id:3,name:"Assisted Standing Balance",meta:"3 Reps · 30s Hold",lv:"Moderate",lc:"l-m",note:"Reduces fall risk — critical post-stroke"},
    {id:4,name:"Arm Pendulum Swings",meta:"2 × 12 Reps Each Arm",lv:"Gentle",lc:"l-g",note:"Prevents shoulder subluxation from weakness"},
    {id:5,name:"Supervised Walking",meta:"12 Min · Slow Pace",lv:"Moderate",lc:"l-m",note:"Reduces recurrence risk by up to 27%"},
    {id:6,name:"Finger Coordination Drill",meta:"4 Sets · 2 Min Each",lv:"Moderate",lc:"l-m",note:"Rebuilds fine motor neural pathways"},
  ];

  const doneCount = Object.values(done).filter(Boolean).length;
  const pct = Math.min(steps/4000,1);
  const R=42; const circ=2*Math.PI*R;

  return (
    <div>
      <div className="eyebrow">Personalized Rehab Plan</div>
      <div className="pg-title">Activity</div>

      <div className="alert-bar blue">
        <div className="alert-top">Safety Notice</div>
        <div className="alert-body">Stop immediately if you experience dizziness, chest pain, sudden headache, or one-sided weakness. These may signal a TIA or recurrent stroke.</div>
      </div>

      <div className="steps-block">
        <div>
          <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:10,fontWeight:700,letterSpacing:"2.5px",textTransform:"uppercase",color:"#444",marginBottom:4}}>Steps Today</div>
          <div className="steps-big">{steps.toLocaleString()}</div>
          <div className="steps-goal">Goal: 4,000</div>
        </div>
        <div style={{flex:1}} />
        <svg width="96" height="96" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r={R} fill="none" stroke="#1a1a1a" strokeWidth="5"/>
          <circle cx="48" cy="48" r={R} fill="none" stroke="#fff" strokeWidth="5"
            strokeDasharray={`${circ*pct} ${circ}`}
            strokeLinecap="butt" transform="rotate(-90 48 48)"
            style={{transition:"stroke-dasharray 0.8s ease"}}/>
          <text x="48" y="53" textAnchor="middle" fill="#fff" fontSize="13" fontFamily="Share Tech Mono">{Math.round(pct*100)}%</text>
        </svg>
      </div>

      <div className="stat-mini-grid">
        {[{k:"Completed",v:`${doneCount}/${exercises.length}`,c:"#00e5a0"},{k:"Active Time",v:"34m",c:"#e8a020"},{k:"Streak",v:"12d",c:"#8899ff"}].map(s => (
          <div className="stat-mini" key={s.k}>
            <div className="sm-val" style={{color:s.c}}>{s.v}</div>
            <div className="sm-key">{s.k}</div>
          </div>
        ))}
      </div>

      <div className="streak-row">
        <div className="streak-n">12</div>
        <div>
          <div className="streak-lbl">Day Streak</div>
          <div className="streak-sub">Consistent effort accelerates neurological recovery</div>
        </div>
      </div>

      <div className="sect-label">Today's Exercises — Tap to Complete</div>
      {exercises.map((ex) => (
        <div
          className={`ex-block${done[ex.id] ? " done" : ""}`}
          key={ex.id}
          onClick={() => setDone(d => ({...d,[ex.id]:!d[ex.id]}))}
        >
          <div className={`ex-num${done[ex.id] ? " done" : ""}`}>{done[ex.id] ? "✓" : `0${ex.id}`}</div>
          <div style={{flex:1}}>
            <div className={`ex-name${done[ex.id] ? " done" : ""}`}>{ex.name}</div>
            <div className="ex-meta">{ex.meta}</div>
            <div className={`lvl ${ex.lc}`}>{ex.lv}</div>
            <div className="ex-note">{ex.note}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SpeechPage() {
  const [rec, setRec] = useState(false);
  const [diff, setDiff] = useState("easy");
  const [idx, setIdx] = useState(0);
  const [tasks, setTasks] = useState([
    {id:1,text:"Brush teeth independently",done:true},
    {id:2,text:"Button shirt without assistance",done:true},
    {id:3,text:"Pour and drink a glass of water",done:false},
    {id:4,text:"Write your name on paper",done:false},
    {id:5,text:"Use phone to call a family member",done:false},
    {id:6,text:"Open a jar or bottle cap",done:false},
    {id:7,text:"Read a short paragraph aloud",done:false},
    {id:8,text:"Name 10 objects in the room",done:false},
  ]);

  const phrases = {
    easy:["I would like a glass of water.","Good morning, how are you?","My name is James Chen.","Please help me with this.","Count slowly from one to ten."],
    medium:["I need to take my medication at eight o'clock.","The physical therapist is coming this afternoon.","My blood pressure has been elevated recently.","I would like to speak with the doctor today."],
    hard:["The neurologist explained that rehabilitation requires consistent daily practice.","I am recovering from an ischemic stroke and following a DASH diet protocol.","Cardiovascular exercise reduces the risk of a secondary cerebrovascular event."],
  };
  const pList = phrases[diff];
  const toggle = id => setTasks(ts => ts.map(t => t.id===id ? {...t,done:!t.done} : t));
  const done = tasks.filter(t=>t.done).length;

  return (
    <div>
      <div className="eyebrow">Language & Rehabilitation</div>
      <div className="pg-title">Speech & Skills</div>

      <div className="alert-bar blue">
        <div className="alert-top">Aphasia Rehab Active</div>
        <div className="alert-body">Daily practice rebuilds neural pathways damaged by stroke. Even 15–20 min/day produces measurable improvement over months.</div>
      </div>

      <div className="speech-block">
        <div className="say-lbl">Repeat Aloud</div>
        <div className="speech-prompt">"{pList[idx % pList.length]}"</div>
        <button
          className={`mic-btn-wrap${rec ? " rec" : ""}`}
          style={{color: rec?"#e03030":"#555"}}
          onPointerDown={() => setRec(true)}
          onPointerUp={() => setRec(false)}
        >
          <div className="mic-icon">
            <div className="mic-body" style={{borderColor:"currentColor"}} />
            <div className="mic-stand" style={{borderColor:"currentColor"}} />
            <div className="mic-base" />
          </div>
        </button>
        <div className="mic-status">{rec ? "Recording..." : "Hold to Speak"}</div>
        <div className="nav-btns">
          <button className="nbtn" onClick={() => setIdx(i => (i-1+pList.length)%pList.length)}>Prev</button>
          <button className="nbtn nbtn-lit" onClick={() => setIdx(i => (i+1)%pList.length)}>Next</button>
        </div>
        <div className="diff-row">
          {["easy","medium","hard"].map(d => (
            <button
              key={d}
              className={`diff-btn${diff===d ? (d==="easy"?" active-g":d==="medium"?" active-a":" active-r") : ""}`}
              onClick={() => { setDiff(d); setIdx(0); }}
            >{d}</button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-lbl">Word Building Drill</div>
        <div className="word-grid">
          {["Water","Help","Yes / No","Thank You","Doctor","Please","Phone","Name","Pain","Call 911"].map(w => (
            <div className="word-cell" key={w}>{w}</div>
          ))}
        </div>
      </div>

      <div className="sect-label">Daily Tasks — {done} / {tasks.length}</div>
      <div className="card">
        <div className="bar-t" style={{height:2,marginBottom:12}}>
          <div className="bar-f" style={{width:`${(done/tasks.length)*100}%`,background:"#00e5a0"}} />
        </div>
        {tasks.map(t => (
          <div className="task-row" key={t.id} onClick={() => toggle(t.id)}>
            <div className={`task-box${t.done ? " dn" : ""}`}>{t.done && <div className="chk" />}</div>
            <div className={`task-lbl${t.done ? " dn" : ""}`}>{t.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MentalPage() {
  const [mood, setMood] = useState(null);
  const labels = ["Struggling","Low","Okay","Good","Great"];
  const colors = ["#e03030","#e8a020","#888","#00e5a0","#ffffff"];

  const therapists = [
    {name:"Dr. Maya Patel",init:"MP",spec:"Post-Stroke Trauma & Anxiety",avail:"Available Now",ac:"now"},
    {name:"Dr. James Okafor",init:"JO",spec:"Neurological Rehabilitation",avail:"Available Now",ac:"now"},
    {name:"Dr. Lisa Chen",init:"LC",spec:"Caregiver Support & Family",avail:"In 20 Minutes",ac:"soon"},
    {name:"Dr. Rafael Gomez",init:"RG",spec:"Cognitive Behavioral Therapy",avail:"In 1 Hour",ac:"soon"},
  ];

  const moodMessages = [
    "A therapist is available now. Post-stroke depression is a medical condition — please reach out.",
    "Feeling low is common post-stroke. Consider speaking with a therapist today.",
    "That's a normal part of recovery. Keep going with your daily plan.",
    "Good to hear. Continue your routine and track what's working.",
    "Excellent. Log what contributed to feeling great today.",
  ];

  return (
    <div>
      <div className="eyebrow">Emotional Wellness</div>
      <div className="pg-title">Mental Health</div>

      <div className="alert-bar amber">
        <div className="alert-top">Check-In Due</div>
        <div className="alert-body">Post-stroke depression affects up to 33% of survivors. Your last mood check-in was 3 days ago.</div>
      </div>

      <div className="card">
        <div className="card-lbl">How Are You Feeling Today?</div>
        <div className="mood-row">
          {labels.map((lbl,i) => (
            <div key={i} className={`mood-cell${mood===i ? " sel" : ""}`} onClick={() => setMood(i)}>
              <div className="mood-bar" style={{background: mood===i ? colors[i] : "#1a1a1a"}} />
              <div className="mood-word">{lbl}</div>
            </div>
          ))}
        </div>
        {mood !== null && (
          <div style={{fontFamily:"'Barlow',sans-serif",fontSize:12,color:"#555",paddingTop:2}}>
            Logged: <span style={{color:colors[mood],fontWeight:700}}>{labels[mood]}</span>
            {" — "}{moodMessages[mood]}
          </div>
        )}
      </div>

      <div className="sect-label">Virtual Therapists</div>
      {therapists.map((t,i) => (
        <div className="t-row" key={i}>
          <div className="t-init">{t.init}</div>
          <div style={{flex:1}}>
            <div className="t-name">{t.name}</div>
            <div className="t-spec">{t.spec}</div>
            <div className={`t-av ${t.ac}`}>{t.avail}</div>
          </div>
          <button className={`cta${t.ac==="now" ? "" : " dim"}`}>{t.ac==="now" ? "Call" : "Book"}</button>
        </div>
      ))}

      <div className="sect-label">Daily Exercises</div>
      <div className="card">
        <div className="card-lbl">5-Minute Breathing Protocol</div>
        <div style={{fontFamily:"'Barlow',sans-serif",fontSize:13,color:"#555",lineHeight:1.6,marginBottom:10}}>
          Inhale 4 counts · Hold 4 · Exhale 6. Activates the parasympathetic response and directly lowers blood pressure — a key stroke risk factor.
        </div>
        <button className="nbtn nbtn-lit" style={{padding:"8px 20px"}}>Begin Session</button>
      </div>

      <div className="sect-label">Resources</div>
      <div className="res-grid">
        {["Guided Meditation","Mood Journal","Breathing Exercises","Crisis Helpline","Stroke Support Group","Family Resources"].map(r => (
          <div className="res-cell" key={r}><div className="res-name">{r}</div></div>
        ))}
      </div>
    </div>
  );
}

const SYSTEM_PROMPT = `You are NeuroSync AI, a compassionate and knowledgeable AI caretaker for a stroke recovery patient named James Chen, Day 47 post-ischemic stroke. You have full context of his profile:

Patient: James Chen, 58 years old, Day 47 post-ischemic stroke (left hemisphere, mild right-side weakness, mild aphasia improving).
Vitals context: Blood pressure currently elevated ~148/94 mmHg. Heart rate stable ~74 bpm. SpO2 97%. Blood glucose 106 mg/dL.
Medications: Clopidogrel 75mg (antiplatelet), Lisinopril 10mg (BP), Atorvastatin 40mg (statin, due tonight).
Risk factors: Prior atrial fibrillation, elevated BP, age 58, high cholesterol. Non-smoker, diabetes managed. On anticoagulant.
Recurrent stroke risk score: 34/100 (Moderate). Largest modifiable risks: blood pressure and medication adherence.
Recovery: Physical therapy ongoing, aphasia improving. 12-day activity streak. DASH diet active.

Your role: Answer questions about his stroke recovery, medications, symptoms, diet, exercises, mental health, and when to call emergency services. Be warm but precise. Keep responses concise (3-5 sentences). Always recommend calling 911 for any FAST symptoms (Face drooping, Arm weakness, Speech difficulty, Time). Never diagnose or replace his medical team. If he seems distressed or mentions chest pain, severe headache, or sudden weakness — immediately advise calling 911.`;

function AIChatPage() {
  const [messages, setMessages] = useState([
    {role:"assistant",content:"Hello James. I'm your NeuroSync AI caretaker. I can answer questions about your stroke recovery, medications, warning signs, diet, or exercises. I also see your BP is elevated at 148/94 mmHg today — would you like tips on managing that, or shall I flag your care team?"},
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({behavior:"smooth"});
  }, [messages, loading]);

  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput("");
    const newMessages = [...messages, {role:"user",content:msg}];
    setMessages(newMessages);
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:1000,
          system: SYSTEM_PROMPT,
          messages: newMessages.map(m => ({role:m.role,content:m.content})),
        }),
      });
      const data = await res.json();
      const reply = data.content?.map(b=>b.text||"").join("") || "I'm having trouble responding right now. For urgent symptoms, call 911.";
      setMessages(ms => [...ms, {role:"assistant",content:reply}]);
    } catch {
      setMessages(ms => [...ms, {role:"assistant",content:"Connection error. For any urgent stroke symptoms — face drooping, arm weakness, speech difficulty — call 911 immediately."}]);
    }
    setLoading(false);
  };

  const quickQs = [
    "Is my blood pressure dangerous?",
    "Signs of a recurring stroke?",
    "What foods should I avoid?",
    "How long does recovery take?",
    "I feel dizzy right now",
    "When should I call 911?",
  ];

  return (
    <div>
      <div className="eyebrow">Stroke Recovery AI</div>
      <div className="pg-title">AI Caretaker</div>

      <div className="alert-bar blue">
        <div className="alert-top">Powered by Claude</div>
        <div className="alert-body">Trained on stroke recovery protocols. Not a substitute for your medical team. For emergencies — call 911 immediately.</div>
      </div>

      <div className="chat-window">
        <div className="chat-header">
          <div>
            <div className="chat-ai-name">NeuroSync AI</div>
            <div className="chat-ai-sub">Stroke Recovery Caretaker</div>
          </div>
          <div className="live-pill"><div className="live-dot"/><div className="live-text">Online</div></div>
        </div>
        <div className="chat-msgs">
          {messages.map((m,i) => (
            <div key={i} className={`msg msg-${m.role === "assistant" ? "ai" : "user"}`}>
              {m.role==="assistant" && <div className="msg-name">NeuroSync AI</div>}
              <div className="msg-bubble">{m.content}</div>
            </div>
          ))}
          {loading && (
            <div className="msg msg-ai">
              <div className="msg-name">NeuroSync AI</div>
              <div className="msg-bubble msg-typing">
                <div className="dot"/><div className="dot"/><div className="dot"/>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <div className="chat-input-row">
          <input
            className="chat-inp"
            placeholder="Ask about your recovery..."
            value={input}
            onChange={e=>setInput(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&send()}
          />
          <button className={`chat-send${loading?" loading":""}`} onClick={() => send()}>{loading?"...":"Send"}</button>
        </div>
      </div>

      <div className="sect-label">Quick Questions</div>
      <div className="quick-btns">
        {quickQs.map(q => (
          <button key={q} className="qbtn" onClick={() => send(q)}>{q}</button>
        ))}
      </div>
    </div>
  );
}

const NAV = [
  {id:"home",icon:"⬡",label:"Vitals"},
  {id:"diet",icon:"◈",label:"Diet"},
  {id:"activity",icon:"◎",label:"Activity"},
  {id:"speech",icon:"◉",label:"Speech"},
  {id:"mental",icon:"◐",label:"Mental"},
  {id:"ai",icon:"◆",label:"AI Care"},
];

export default function App() {
  const [page, setPage] = useState("home");
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setTime(d.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"}));
    };
    tick();
    const id = setInterval(tick,1000);
    return () => clearInterval(id);
  }, []);

  const pages = { home:<HomePage/>, diet:<DietPage/>, activity:<ActivityPage/>, speech:<SpeechPage/>, mental:<MentalPage/>, ai:<AIChatPage/> };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <header className="hdr">
          <div className="hdr-left">
            <div className="live-pill"><div className="live-dot"/><div className="live-text">Live</div></div>
            <div style={{width:1,height:12,background:"#1a1a1a"}} />
            <div className="brand">NeuroPulse</div>
          </div>
          <div className="hdr-right">
            <div className="hdr-patient">James Chen · Day 47</div>
            <div className="hdr-time">{time}</div>
          </div>
        </header>

        <div className="content">{pages[page]}</div>

        <nav className="bnav">
          {NAV.map(n => (
            <div key={n.id} className={`ni${page===n.id ? " on" : ""}`} onClick={() => setPage(n.id)}>
              <div className="ni-ico">{n.icon}</div>
              <div className="ni-lbl">{n.label}</div>
            </div>
          ))}
        </nav>
      </div>
    </>
  );
}
