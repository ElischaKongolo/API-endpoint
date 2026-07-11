# API-endpoint

Minimal backend (two JSON endpoints).

## Run

```bash
npm start
```

Server: http://localhost:3000

## Endpoints

- `GET /api/hello`
  - returns `{ message, time }`

- `POST /api/echo`
  - body: JSON
  - returns the same JSON you send

## Test

```bash
# hello
powershell -Command "(Invoke-WebRequest http://localhost:3000/api/hello).Content"

# echo
powershell -Command "(Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/echo -ContentType 'application/json' -Body '{\"a\":1}').ToString()"
```

