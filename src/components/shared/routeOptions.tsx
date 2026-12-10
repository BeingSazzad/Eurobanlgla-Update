import { DEPARTURE_AIRPORTS, DESTINATIONS, FLIGHT_GROUPS } from "@/data/site";
import CountryFlag from "@/components/ui/CountryFlag";

export const AIRPORT_SELECT_OPTIONS = DEPARTURE_AIRPORTS.map((airport) => ({
  value: airport,
  label: airport,
}));

/** Flight destinations for the hero quote form: the same countries as its two cards. */
export const FLIGHT_SELECT_OPTIONS = FLIGHT_GROUPS.flatMap((group) => group.countries).map((country) => ({
  value: country.name,
  label: (
    <span className="inline-flex items-center gap-2">
      <CountryFlag flag={country.flag} flagIndex={country.flagIndex} size="sm" />
      <span>{country.name}</span>
    </span>
  ),
}));

/** Multi-city flights can start anywhere on the route: the French airports, then the destination countries. */
export const PLACE_SELECT_OPTIONS = [
  { label: "France", options: AIRPORT_SELECT_OPTIONS },
  { label: "Destinations", options: FLIGHT_SELECT_OPTIONS },
];

/** Destinations for the quote form: the countries we send travellers to. */
export const TRAVEL_DESTINATION_OPTIONS = DESTINATIONS.map((country) => ({
  value: country.name,
  label: (
    <span className="inline-flex items-center gap-2">
      <CountryFlag flag={country.flag} size="sm" />
      <span>{country.name}</span>
    </span>
  ),
}));
