# Experiment backend emulator for musical.ly iOS 6.1.3

This project emulates a small part of the musical.ly backend and is now configured for **iOS 6.1.3** clients.

## Current implemented endpoint
- `POST /rest/passport/v2/login`

## Notes
- The backend currently focuses on login only.
- Login can be disabled in `config.json`.
- The login handler now validates client platform/version and returns `426` for unsupported clients.

## Run
```bash
npm install
npm start
```
