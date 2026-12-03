import { useCallback, useEffect, useState } from "react";

interface Country {
  id: number;
  name: string;
  iso2: string;
}

interface State {
  name: string;
  iso2: string;
}

interface City {
  id: number;
  name: string;
  displayName: string;
  country_code: string;
  state_code: string;
  latitude: number;
  longitude: number;
}

interface RawCity {
  id: number;
  name: string;
  country_code: string;
  state_code: string;
  latitude: string;
  longitude: string;
}

const stateModules = import.meta.glob<{ default: State[] }>(
  "/node_modules/@countrystatecity/countries/dist/data/*/states.json",
);

const cityModules = import.meta.glob<{ default: RawCity[] }>(
  "/node_modules/@countrystatecity/countries/dist/data/*/*/cities.json",
);

export function useLocationData() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [loadingCountries, setLoadingCountries] = useState(true);
  const [loadingCities, setLoadingCities] = useState(false);

  useEffect(() => {
    const loadCountries = async () => {
      setLoadingCountries(true);

      try {
        const { default: data } =
          await import("@countrystatecity/countries/data/countries.json");

        const sorted = [...data].sort((a: Country, b: Country) =>
          a.name.localeCompare(b.name),
        );
        setCountries(sorted);
      } catch (error) {
        console.error("Error cargando paises", error);
      } finally {
        setLoadingCountries(false);
      }
    };
    loadCountries();
  }, []);

  const handleCountryChange = useCallback(async (countryCode: string) => {
    setSelectedCountry(countryCode);
    setCities([]);
    setSelectedCity(null);

    if (!countryCode) return;

    setLoadingCities(true);

    try {
      const stateModuleKey = Object.keys(stateModules).find((path) =>
        path.endsWith(`-${countryCode}/states.json`),
      );

      if (!stateModuleKey) {
        setCities([]);
        return;
      }

      const countryDir = stateModuleKey.split("/").at(-2);
      const { default: states } = await stateModules[stateModuleKey]();
      const stateNames = new Map(
        states.map((state) => [state.iso2, state.name]),
      );

      const cityModuleKeys = Object.keys(cityModules).filter(
        (path) => countryDir && path.includes(`/${countryDir}/`),
      );

      const cityGroups = await Promise.all(
        cityModuleKeys.map(async (path) => {
          const { default: stateCities } = await cityModules[path]();
          return stateCities;
        }),
      );

      const cities = cityGroups.flat().map((city) => {
        const stateName = stateNames.get(city.state_code);

        return {
          ...city,
          displayName: stateName ? `${city.name}, ${stateName}` : city.name,
          latitude: Number(city.latitude),
          longitude: Number(city.longitude),
        };
      });

      const sorted = [...cities].sort((a: City, b: City) =>
        a.name.localeCompare(b.name),
      );
      setCities(sorted);
    } catch (error) {
      console.error(`Error cargando ciudades para ${countryCode}:`, error);
    } finally {
      setLoadingCities(false);
    }
  }, []);

  const selectCityByName = useCallback(
    (cityName: string) => {
      const city = cities.find((c) => c.name === cityName);
      if (city) {
        setSelectedCity(city);
        return city;
      }
      return null;
    },
    [cities],
  );

  return {
    countries,
    cities,
    selectedCountry,
    selectedCity,
    loadingCountries,
    loadingCities,
    handleCountryChange,
    selectCityByName,
    setSelectedCountry,
  };
}
