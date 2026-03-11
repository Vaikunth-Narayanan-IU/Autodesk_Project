# Design & Make: Autodesk x LA28 Strategy Dashboard

This project is an independent strategy prototype exploring how Autodesk could leverage its LA28 Olympic and Paralympic Games partnership to strengthen brand relevance and industry engagement across manufacturing segments including Mobility, Consumer Products, and Building Products & Fabrication.

## Overview

This dashboard presents a strategy-forward executive interface that simulates how Autodesk could translate LA28 visibility into segment-level brand impact, industry engagement, and measurable business outcomes. The experience combines narrative mapping, KPI tracking, and activation prioritization into a single boardroom-ready view.

## Features

- Executive hero and strategy framing section
- Segment opportunity overview for Mobility, Consumer Products, and Building Products & Fabrication
- LA28 narrative mapping from Olympic theme to industry need and Autodesk capability
- KPI scorecard with chart-based comparisons and sortable metrics
- Activation prioritization matrix (Ease of Execution vs Strategic Impact)
- Strategic recommendations linked to KPI impact
- Mini strategy brief section for executive summary readout

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Recharts
- Local typed mock data

## Local Development

```bash
npm install
npm run dev
```

Production run:

```bash
npm run build
PORT=3000 npm run start
```

## Deployment (Render)

1. Push this repository to GitHub.
2. In Render, create a new Web Service.
3. Connect the GitHub repository.
4. Use the following settings:

Build Command:

```bash
npm install && npm run build
```

Start Command:

```bash
npm run start
```

Environment:

- Node

This repository includes `render.yaml` for Render-compatible defaults.
