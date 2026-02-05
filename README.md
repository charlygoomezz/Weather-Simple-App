# Weather Explorer

Web app built with React + TypeScript + Vite to check current weather by city and country using the OpenWeather API.

<div align="center">
    <br />
    <br />
    <a href="https://meek-swan-c94ee9.netlify.app/">
    <img width="1271" height="626" alt="Captura de pantalla 2026-02-05 a las 22 07 34" src="https://github.com/user-attachments/assets/a45cd274-9c3b-40b2-91c4-c89163c1ac2a" />
    </a>

  </h1>
</div>


## Features

- Search by city and country
- Form validation and error handling
- Loading state with spinner
- Current, min, and max temperature display
- Type-safe data validation with Zod

## Built with

* [![React][React-badge]][React-url]
* [![TypeScript][TypeScript-badge]][TypeScript-url]
* [![Vite][Vite-badge]][Vite-url]
* [![Axios][Axios-badge]][Axios-url]
* [![Zod][Zod-badge]][Zod-url]

## Requirements

- Node.js 18+ (recommended)
- An OpenWeather API key

## Installation

```bash
npm install
```

## Environment Variables

Create a .env file at the project root with:

```bash
VITE_API_KEY=YOUR_OPENWEATHER_API_KEY
```

Create your API key at https://openweathermap.org/api

## Available Scripts

```bash
# development
npm run dev

# production build
npm run build

# preview build
npm run preview

# lint
npm run lint
```

## Project Structure

```text
src/
  components/
    Alert/
    Form/
    Spinner/
    WeatherDetail/
  hooks/
    useWeather.ts
  utils/
    index.ts
  types/
    index.ts
  App.tsx
  main.tsx
```

## How It Works

1. The form submits city and country.
2. The app calls OpenWeather Geocoding to get lat/lon.
3. It fetches current weather with lat/lon.
4. The response is validated with Zod and rendered.

## APIs Used

- Geocoding: https://api.openweathermap.org/geo/1.0/direct
- Weather: https://api.openweathermap.org/data/2.5/weather

## Notes

- Temperatures are converted from Kelvin to °C on the client.
- If the city is not found, an error message is shown.

<!-- MARKDOWN LINKS & IMAGES -->
[React-badge]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
[TypeScript-badge]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[Vite-badge]: https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white
[Vite-url]: https://vitejs.dev/
[Axios-badge]: https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white
[Axios-url]: https://axios-http.com/
[Zod-badge]: https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white
[Zod-url]: https://zod.dev/
