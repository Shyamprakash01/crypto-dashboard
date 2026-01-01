Crypto Dashboard – CoinGecko API

# Crypto Dashboard

## **Project Overview**

This project is an **interactive cryptocurrency dashboard** built using **React + TypeScript + Tailwind CSS**, integrating **real-time data from the CoinGecko API**.

It contains two main panels:

1. **Cryptocurrency Detailed Analysis Panel** – displays historical price and trading volume over selectable timeframes (7, 14, 30 days).
2. **Top Gainers and Losers Panel** – displays the top performing and worst performing cryptocurrencies over the last 24 hours.

The dashboard is fully **responsive**, clean, and interactive.

**Live on Localhost:** [http://localhost:5173/](http://localhost:5173/)

---

## **Technologies & Libraries Used**

- **React.js** + **TypeScript** – front-end framework
- **Tailwind CSS** – styling and responsive design
- **Recharts** – data visualization (line and bar charts)
- **Axios** – API requests to CoinGecko
- **CoinGecko API** – cryptocurrency market data

---

## **Folder Structure**

crypto-dashboard/
│
├── src/
│ ├── api/
│ │ └── coingecko.ts
│ ├── components/
│ │ ├── CryptoSelector.tsx
│ │ ├── PriceChart.tsx
│ │ ├── VolumeChart.tsx
│ │ └── GainerLoserCard.tsx
│ ├── pages/
│ │ └── Dashboard.tsx
│ ├── App.tsx
│ ├── main.tsx
│ └── index.css
│
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── package.json
└── README.md

Features
Cryptocurrency Detailed Analysis Panel

Select cryptocurrency from a dropdown (Bitcoin, Ethereum, Solana, etc.)

Select time range:

7 Days

14 Days

30 Days

Displays:

Historical Price Chart

Trading Volume Chart

Interactive tooltips on hover

Graceful handling of empty or loading states

Top Gainers & Losers Panel

Shows:

Top Gainer (24h)

Top Loser (24h)

Displays:

Coin name & symbol

Current price

24h percentage change

Color-coded UI (green for gainers, red for losers)

Handles API failures safely without crashing

🛠 Tech Stack
Category Technology
Frontend React.js + TypeScript
Styling Tailwind CSS
Charts Recharts
API Client Axios
Build Tool Vite
API CoinGecko Public API
🔗 API Endpoints Used (CoinGecko)
Market Chart (Price & Volume)
GET /coins/{id}/market_chart

How to Run the Application Locally Prerequisites

Node.js (v16 or higher)

npm (comes with Node.js)

Modern browser (Google Chrome recommended)

Steps

Clone the repository

git clone https://github.com/Shyamprakash01/crypto-dashboard.git


Navigate to the project directory

cd crypto-dashboard


Install project dependencies

npm install


Start the development server

npm run dev


Open the application in your browser

http://localhost:5173/


Author

Shyamprakash A
Frontend Developer – React / TypeScript / React Native
