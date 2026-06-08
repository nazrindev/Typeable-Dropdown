import { useState, useEffect } from "react";

export default function Input({
  countries,
  setsearchedCountries,
  selectedCountry,
}) {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    setInputValue(selectedCountry);
  }, [selectedCountry]);

  const searchCountry = (e) => {
    const value = e.target.value;
    setInputValue(value);
    setsearchedCountries(
      countries.filter((country) =>
        country.toLowerCase().startsWith(value.toLowerCase()),
      ),
    );
  };

  return (
    <input
      type="text"
      onChange={searchCountry}
      value={inputValue}
      placeholder="Search for a country"
    />
  );
}
