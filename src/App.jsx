import React, { useState } from "react";
import Input from "./components/Input";
import CountryList from "./components/CountryList";
import "./App.css";

export default function App() {
  const countries = [
    "Argentina",
    "Australia",
    "Austria",
    "Bangladesh",
    "Belgium",
    "Brazil",
    "Canada",
    "China",
    "Czech Republic",
    "Denmark",
    "Egypt",
    "Finland",
    "France",
    "Germany",
    "Greece",
    "Hungary",
    "India",
    "Indonesia",
    "Ireland",
    "Israel",
    "Italy",
    "Japan",
    "Kenya",
    "Malaysia",
    "Mexico",
    "Morocco",
    "Netherlands",
    "New Zealand",
    "Nigeria",
    "Norway",
    "Pakistan",
    "Philippines",
    "Poland",
    "Portugal",
    "Russia",
    "Saudi Arabia",
    "Singapore",
    "South Africa",
    "South Korea",
    "Spain",
    "Sri Lanka",
    "Sweden",
    "Switzerland",
    "Thailand",
    "Turkey",
    "Ukraine",
    "United Arab Emirates",
    "United Kingdom",
    "United States",
    "Vietnam",
  ];

  const [searchedCountries, setsearchedCountries] = useState(countries);
  const [selectedCountry, setselectedCountry] = useState("");
  return (
    <div className="container">
      <h2>Select a country</h2>
      <div className="dropdown">
        <Input
          countries={countries}
          setsearchedCountries={setsearchedCountries}
          selectedCountry={selectedCountry}
        />
        {searchedCountries.length > 0 ? (
          <CountryList
            searchedCountries={searchedCountries}
            setselectedCountry={setselectedCountry}
            selectedCountry={selectedCountry}
          />
        ) : (
          <p>No match found</p>
        )}
      </div>
    </div>
  );
}
