# swiggybot: project understanding

This document describes the repository at [`fbfcdb70e6ca`](https://github.com/ANTOJERRIN/swiggybot/tree/fbfcdb70e6ca2a2433de5dc668be95fdbfcd19e4). It is a source review inspired by the evidence-first approach in [REA](https://github.com/ANTOJERRIN/Reverse-engineer); the REA tool was not run. It describes the code inspected, not a live deployment or a complete audit.

## Problem and purpose

Offer a simple food recommendation browsing experience.

## Stack and responsibilities

- **Frontend:** React, TypeScript, Vite and Tailwind; recommendations are hard-coded in the app.
- **Backend:** No server implementation identified in the repository.
- **Data and database:** No database identified; name, choice and shortlist are React state for the current session.

## Main workflow

Enter a display name → choose pizza, burger, Chinese or Indian → browse sample restaurant cards → toggle a shortlist or start over.

## Limits and open questions

This is a sample frontend, not evidence of live Swiggy data, ordering, authentication or durable storage.

Further investigation should trace additional paths and run relevant checks before treating this overview as exhaustive or relying on deployment behavior.

## Evidence inspected

- [`src/App.tsx`](https://github.com/ANTOJERRIN/swiggybot/blob/fbfcdb70e6ca2a2433de5dc668be95fdbfcd19e4/src/App.tsx)
- [`package.json`](https://github.com/ANTOJERRIN/swiggybot/blob/fbfcdb70e6ca2a2433de5dc668be95fdbfcd19e4/package.json)
- [`README.md`](https://github.com/ANTOJERRIN/swiggybot/blob/fbfcdb70e6ca2a2433de5dc668be95fdbfcd19e4/README.md)
