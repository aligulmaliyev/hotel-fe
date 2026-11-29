# QR Inn — Hotel Panel

The staff-facing web panel of **QR Inn**, a hotel management system built around QR codes. Hotel
admins, receptionists and waiters use it to run day-to-day operations: rooms and stays, guest
orders from the in-room menu, the menu itself, staff and reports.

Part of the QR Inn system:
[`hotel-backend`](https://github.com/aligulmaliyev/hotel-backend) (API) ·
**`hotel-fe`** (hotel panel) ·
[`menu-fe`](https://github.com/aligulmaliyev/menu-fe) (guest menu) ·
[`admin-fe`](https://github.com/aligulmaliyev/admin-fe) (platform admin).

![Sign-in screen](docs/login.png)

## Features

- **Dashboard** – overview of rooms, guests, orders and sales, with charts.
- **Rooms** – manage rooms and print each room's QR code, which opens the guest menu.
- **Stays and reservations** – check guests in and out, take reservations, see current guests,
  and add extras to a stay.
- **Orders** – follow orders placed from the guest menu and update their status.
- **Menu** – categories and products, with images.
- **Employees** – staff and waiters, with positions and shifts.
- **Customers** – guest records.
- **Settings** – hotel details and the Booking.com channel configuration.
- **Role-based access** – what each user sees depends on their role.

The interface is in Azerbaijani.

## Tech stack

- React 19, TypeScript, Vite
- Tailwind CSS 4 and [shadcn/ui](https://ui.shadcn.com/) components
- React Router 7, Zustand, React Hook Form + Zod, Axios
- Recharts, `qrcode`, `react-to-print`

## Getting started

Requirements: Node.js 20+, Yarn 1, and a running [`hotel-backend`](https://github.com/aligulmaliyev/hotel-backend)
(its `docker compose up` starts the API on port 8080).

```bash
cp .env.example .env
yarn install
yarn dev          # http://localhost:3001
```

| Variable | Description |
|----------|-------------|
| `VITE_BASE_URL` | Base URL of the API, e.g. `http://localhost:8080/v1/api` |
| `VITE_MENU_URL` | URL of the guest menu app; room QR codes point here |

### Production build

```bash
yarn build        # outputs dist/
docker build -t qr-inn-hotel-fe .   # serves dist/ with nginx on port 80
```

`VITE_*` variables are read at build time, so set them before `yarn build`.

## Scripts

| Command | Description |
|---------|-------------|
| `yarn dev` | Development server |
| `yarn build` | Type-check and build to `dist/` |
| `yarn lint` | ESLint |
| `yarn preview` | Serve the production build locally |

## License

[MIT](LICENSE)
