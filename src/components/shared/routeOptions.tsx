import React from "react";
import { COUNTRIES, DEPARTURE_AIRPORTS, DESTINATIONS } from "@/Mockdata";
import CountryFlag from "@/components/ui/CountryFlag";
import FlagSprite from "@/components/ui/FlagSprite";

export const AIRPORT_SELECT_OPTIONS = DEPARTURE_AIRPORTS.map((airport) => ({
  value: airport,
  label: airport,
}));

export const DESTINATION_SELECT_OPTIONS = COUNTRIES.map((country) => ({
  value: country.name,
  label: (
    <span className="inline-flex items-center gap-2">
      <FlagSprite flagIndex={country.flagIndex} size="sm" />
      <span>{country.name}</span>
    </span>
  ),
}));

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
