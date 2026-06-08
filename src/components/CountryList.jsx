export default function ({
  searchedCountries,
  setselectedCountry,
  selectedCountry,
}) {
  return (
    <ul className="dropdown-list">
      {searchedCountries.map((country) => (
        <li
          key={country}
          onClick={() => setselectedCountry(country)}
          className={selectedCountry === country ? "selected" : ""}
        >
          {country}
        </li>
      ))}
    </ul>
  );
}
