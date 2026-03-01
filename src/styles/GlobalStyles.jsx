import React from 'react';

export const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:        #f1f5f9;
      --surface:   #ffffff;
      --surface2:  #f8fafc;
      --border:    #e2e8f0;
      --border2:   #cbd5e1;
      --navy:      #0f172a;
      --blue:      #2563eb;
      --blue-lt:   #dbeafe;
      --green:     #16a34a;
      --green-lt:  #dcfce7;
      --amber:     #d97706;
      --amber-lt:  #fef3c7;
      --red:       #dc2626;
      --red-lt:    #fee2e2;
      --slate:     #64748b;
      --slate-lt:  #94a3b8;
      --text:      #0f172a;
      --text2:     #475569;
      --sans:      'DM Sans', system-ui, sans-serif;
      --serif:     'DM Serif Display', Georgia, serif;
      --mono:      'DM Mono', 'Fira Mono', monospace;
      --radius:    10px;
      --radius-sm: 6px;
      --shadow:    0 1px 3px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04);
      --shadow-md: 0 4px 16px rgba(0,0,0,0.07), 0 1px 4px rgba(0,0,0,0.04);
      --shadow-lg: 0 10px 40px rgba(0,0,0,0.09), 0 2px 8px rgba(0,0,0,0.04);
    }

    body {
      background: var(--bg);
      color: var(--text);
      font-family: var(--sans);
      font-size: 15px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }

    ::-webkit-scrollbar { width: 5px; height: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 99px; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(14px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .page-enter { animation: fadeUp 0.4s ease both; }

    @keyframes slideIn {
      from { opacity: 0; transform: translateX(20px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    .alert-enter { animation: slideIn 0.3s ease both; }

    @keyframes pulseGreen {
      0%, 100% { opacity: 1; transform: scale(1); }
      50%       { opacity: 0.45; transform: scale(0.72); }
    }
    .live-dot { animation: pulseGreen 2s ease infinite; }

    @keyframes floatAnim {
      0%, 100% { transform: translateY(0); }
      50%       { transform: translateY(-7px); }
    }
    .float { animation: floatAnim 3.6s ease-in-out infinite; }

    @keyframes scanAnim {
      0%   { top: 0; opacity: 0.85; }
      100% { top: 100%; opacity: 0; }
    }

    /* Interactive elements */
    .field {
      width: 100%; padding: 0.6rem 0.9rem;
      background: var(--surface);
      border: 1.5px solid var(--border);
      border-radius: var(--radius-sm);
      color: var(--text);
      font-family: var(--sans); font-size: 0.9rem;
      outline: none;
      transition: border-color 0.16s, box-shadow 0.16s;
    }
    .field:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(37,99,235,0.14); }
    .field::placeholder { color: var(--slate-lt); }
    select.field { cursor: pointer; }

    .btn-primary {
      display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem;
      padding: 0.6rem 1.35rem;
      background: var(--blue); color: #fff;
      border: none; border-radius: var(--radius-sm);
      cursor: pointer;
      font-family: var(--sans); font-size: 0.875rem; font-weight: 600;
      letter-spacing: 0.01em;
      transition: background 0.16s, box-shadow 0.16s, transform 0.1s;
      box-shadow: 0 1px 3px rgba(37,99,235,0.22);
    }
    .btn-primary:hover  { background: #1d4ed8; box-shadow: 0 4px 12px rgba(37,99,235,0.28); transform: translateY(-1px); }
    .btn-primary:active { transform: translateY(0); }

    .btn-ghost {
      display: inline-flex; align-items: center; gap: 0.35rem;
      padding: 0.48rem 0.875rem;
      background: transparent; color: var(--text2);
      border: 1.5px solid var(--border); border-radius: var(--radius-sm);
      cursor: pointer;
      font-family: var(--sans); font-size: 0.8rem; font-weight: 500;
      transition: all 0.16s;
    }
    .btn-ghost:hover { border-color: var(--blue); color: var(--blue); background: var(--blue-lt); }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow);
    }

    .section-label {
      font-family: var(--mono);
      font-size: 0.68rem; font-weight: 500;
      letter-spacing: 0.09em; text-transform: uppercase;
      color: var(--slate);
    }

    .pill {
      display: inline-flex; align-items: center; gap: 0.32rem;
      padding: 0.22rem 0.7rem; border-radius: 99px;
      font-family: var(--sans); font-size: 0.73rem; font-weight: 600;
    }

    .prog-track { background: var(--bg); border-radius: 99px; height: 6px; overflow: hidden; }
    .prog-fill  { height: 100%; border-radius: 99px; background: var(--blue); transition: width 0.85s cubic-bezier(.4,0,.2,1); }

    .nav-link {
      display: flex; align-items: center; gap: 0.7rem;
      padding: 0.52rem 0.875rem; border-radius: var(--radius-sm);
      font-size: 0.875rem; font-weight: 500; color: var(--text2);
      cursor: pointer; transition: all 0.14s;
      border: none; background: none; width: 100%; text-align: left;
    }
    .nav-link:hover  { background: var(--bg); color: var(--text); }
    .nav-link.active { background: var(--blue-lt); color: var(--blue); font-weight: 600; }

    .divider { height: 1px; background: var(--border); margin: 0.5rem 0; }

    .recharts-tooltip-wrapper .recharts-default-tooltip {
      border-radius: 8px !important;
      font-family: var(--sans) !important;
    }
  `}</style>
);
