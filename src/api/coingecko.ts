import axios from "axios";

const BASE_URL = "https://api.coingecko.com/api/v3";

export const getMarketChart = (coin: string, days: number) => {
  return axios.get(`${BASE_URL}/coins/${coin}/market_chart`, {
    params: { vs_currency: "usd", days },
  });
};

export const getTopGainer = () => {
  return axios.get(`${BASE_URL}/coins/markets`, {
    params: { vs_currency: "usd", order: "price_change_percentage_24h_desc", per_page: 1, page: 1 },
  });
};

export const getTopLoser = () => {
  return axios.get(`${BASE_URL}/coins/markets`, {
    params: { vs_currency: "usd", order: "price_change_percentage_24h_asc", per_page: 1, page: 1 },
  });
};
