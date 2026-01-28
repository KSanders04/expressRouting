import fetch from "node-fetch";
import {
  WeatherQueryInterface,
  WeatherDetailType,
  responseItemType,
} from "./custom.js";

const routeHello = (): string => "Hello World!";

const routeAPINames = async (): Promise<string> => {
  const url = "https://www.usemodernfullstack.dev/api/v1/users";
  const response = await fetch(url);
  const data: responseItemType[] =
    (await response.json()) as responseItemType[];

  return data
    .map((item) => `id: ${item.id}, name: ${item.name}`)
    .join("<br />");
};

const routeWeather = (query: WeatherQueryInterface): WeatherDetailType =>
  queryWeatherData(query);

const queryWeatherData = (query: WeatherQueryInterface): WeatherDetailType => {
  return {
    zipcode: query.zipcode,
    weather: "sunny",
    temp: 35,
  };
};

export { routeHello, routeAPINames, routeWeather };
