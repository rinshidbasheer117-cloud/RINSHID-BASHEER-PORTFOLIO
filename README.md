# Rinshid Basheer — Creative Portfolio

A dark, motion-led portfolio for selected cycling software, focus tools, and visual work. The site presents project details, interactive previews, a filterable visual archive, and a contact form that prepares an email draft for the visitor to review and send.

## Featured projects

The portfolio adds the five projects selected from the owner's repository list:

- **ARC Bike Studio 2.0** — cycling telemetry and ride analysis across route, power-zone, climb, heatmap, and comparison views. The project README also describes an AI-coach and training-plan flow.
- **ARC Bike Studio.AI** — a separate ARC ride-analysis interface with route and climb views, power zones, coaching and planning, library comparison, and sharing. Some advanced features depend on optional server configuration.
- **Bike-Fit Lab — Ride Analysis Tracker** — a cycling analysis prototype whose parser supports FIT, GPX, TCX, CSV, and JSON files, with power, climb, heatmap, and AI-coach views.
- **FocusBeat — Focus & Task App** — a Phase 1 productivity concept with prioritized tasks and steps, focus and break timers, progress, and browser-generated audio loops.
- **CycleWorks — Bike Operations** — the active interface of the selected `remix-of-sales-attribution-dashboard` repository, with bicycle records moving through service, inspection, listing, available, and sold stages, alongside team commissions and sales history.

The public source repositories for Focus Flow and CycleWorks are linked from their project details. The portfolio also retains the original VeloPulse telemetry concept, CycleLedger inventory concept, and visual-art diptych.

## Founder plan

ARC INDUSTRIES is Rinshid Basheer's planned startup company and is still in the planning stage. The supplied logo appears in the site's About page.

## Project image notes

The ARC galleries use actual UI captures from their project repositories. Those captures show example ride data, not live personal ride activity. The other new project previews are clearly labeled **UI mockups** because no app screenshot was present in the inspected repository files.

### ARC Bike Studio 2.0

![ARC Bike Studio 2.0 overview — example ride data](public/assets/projects/arc-bike-studio-2.0-overview.png)

![ARC Bike Studio 2.0 power zones — example ride data](public/assets/projects/arc-bike-studio-2.0-power-zones.png)

### ARC Bike Studio.AI

![ARC Bike Studio.AI overview — static capture with example ride data](public/assets/projects/arc-bike-studio-ai-overview.png)

![ARC Bike Studio.AI power zones — example ride data](public/assets/projects/arc-bike-studio-ai-power-zones.png)

## Tech stack

- React 19 and TypeScript
- Vite 8
- Tailwind CSS 4
- Motion for React
- Lucide icons

## Run locally

```bash
npm install
npm run dev
```

The development server starts on port `3000`.

## Validate

```bash
npm run lint
npm run build
```

## License

This project is released under the MIT License. See [`LICENSE`](LICENSE).
