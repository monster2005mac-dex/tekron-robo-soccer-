# Deploy `tekron-robo-soccer` to Vercel

1. Push this repository to its own GitHub repository.
2. In Vercel, click **Add New → Project** and import this repo.
3. Keep **Root Directory** as `/`.
4. Add Environment Variables from `.env.example` (never commit `.env`).
5. Click **Deploy**.
6. *(Optional)* Add custom domain `robosoccer.tekron.college.edu`.

## Hardware Endpoints
- Gate Entry RFID Scan: `POST https://robosoccer.tekron.college.edu/api/rfid/scan` (`x-device-key` required, role `rfid_gate`)
- Arena Sensor Telemetry: `POST https://robosoccer.tekron.college.edu/api/telemetry` (`x-device-key` required, role `telemetry`)
