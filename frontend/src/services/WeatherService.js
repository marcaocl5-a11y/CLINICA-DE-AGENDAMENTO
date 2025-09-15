import axios from "axios";

const API_KEY = "87d2c78f15d19e8eeb519c3c60806c3f"; // Substitua pela sua chave

export const getWeatherByCity = async (city) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar clima:", error);
    return null;
  }
};
