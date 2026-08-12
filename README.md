# Similia — AI Homoeopathic Case Prototype

![Similia — AI Homoeopathic Case System](public/og-hero.jpg)

Interactive, frontend-only prototype of an AI-powered homoeopathic **case taking, repertorization, and remedy analysis** desk. There is no backend. Everything is mock data so stakeholders can walk the ideal clinic flow on a laptop.

## Run on localhost

```bash
cd /Users/sanchitingale/Development/medical
npm install
npm run dev
```

Open **http://localhost:5173**

Share on the same Wi-Fi:

```bash
npm run dev -- --host
```

Then use the Network URL Vite prints (for example `http://192.168.x.x:5173`).

## How to demo

1. Landing page → **Open the sample case** (Priya Deshmukh, dry night cough).
2. Use the left sidebar like Figma frames. Every step is clickable.
3. Toggle **मराठी / English** in the header.
4. Walk **01 → 10**, or jump: recording, transcript, structuring, repertory library, cross-ref, rubric conversion, suggestions, repertorization, analysis, case sheet.
5. On the case sheet, **PDF** opens the browser print dialog (Save as PDF).

Hashes are shareable: `http://localhost:5173/#/repertorization`

## What is simulated

| Flow | What you can do |
| --- | --- |
| Case recording | Patient form, consent modal, live timer, optional camera preview |
| Speech to text | Streaming Marathi / English transcript, inline edit |
| Case structuring | Ten sections fill in, each editable |
| Repertory library | Toggle books, licence warning, fake upload |
| Primary + cross-ref | Synthesis × Kent (or any enabled pair) |
| Rubric conversion | Patient phrase → sample rubric path |
| Suggestions | Select, search, grade 1–4 |
| Repertorization | Chart + grade table, click a remedy |
| Remedy analysis | MM, keynotes, differentiation, related, follow-up |
| Case sheet | Edit Rx, print / PDF, HTML download |

## Licence note (important)

Synthesis, Kent, BBCR, Murphy and others may be copyrighted. This prototype uses **fictional sample rubric language** so you can show the product idea. A real product needs a vendor licence or an official digital database. Boericke excerpts are treated as a public-domain-style demo source only.

## Stack

Vite · React · TypeScript · Tailwind CSS v4 · Recharts · Lucide
