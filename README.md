# revive.ly (musical.ly emulator)

Deze repo bevat een **backend emulator** voor een oude musical.ly-achtige ervaring.

## Belangrijke noot
Een "exacte" 1-op-1 kopie van de originele musical.ly app is in praktijk niet haalbaar (gesloten broncode, private infrastructuur, juridische beperkingen).
Wat deze projectversie wél doet:

- Login endpoint emuleren.
- Basis feed endpoint emuleren.
- Profiel endpoint emuleren.
- iOS 6.1.3 client-detectie ondersteunen via headers/user-agent.

## Endpoints

- `GET /health`
- `POST /rest/passport/v2/login`
- `GET /rest/musical/v1/feed`
- `GET /rest/user/v1/profile/:userId`
- `POST /rest/musical/v1/upload` (placeholder: geeft `501`)

## Run

```bash
npm install
npm start
```

Server draait standaard op `http://localhost:8080`.

## iOS 6.1.3 mode trigger

De feed response zet `feedStyle` op `ios-6.1.3` als één van deze checks waar is:

- User-Agent bevat `iPhone OS 6`
- Header `x-mus-client-version` is `6.1.3`
