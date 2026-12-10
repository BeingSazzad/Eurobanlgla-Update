import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type SupportedLanguage = "en" | "bn" | "fr";
export type TripType = "return" | "oneway" | "multi";
/** The four request types of the hero quote card, as on eurobanglatravels.com. */
export type QuoteService = "flight" | "hajj" | "hotel" | "bus";

/** A further flight of a multi-city trip; the first one is from / to / departureDate. */
export interface QuoteLeg {
  from: string;
  to: string;
  date: string | null;
}

/** At most three flights on one multi-city request. */
export const MAX_FLIGHTS = 3;
export const MAX_ROOMS = 5;

export interface QuoteAssistantState {
  service: QuoteService;
  step: 1 | 2 | 3;
  from: string;
  to: string;
  tripType: TripType;
  /** Flight: departure (or first flight). Hotel: check-in. Bus: travel date. */
  departureDate: string | null;
  /** Flight: return. Hotel: check-out. */
  returnDate: string | null;
  adults: number;
  children: number;
  infants: number;
  extraLegs: QuoteLeg[];
  /** Hajj & Umrah: package slug, empty while the visitor is not sure yet. */
  hajjPlan: string;
  /** Hajj & Umrah: "YYYY-MM", empty for flexible. */
  travelMonth: string;
  hotelCity: string;
  rooms: number;
  busFrom: string;
  busTo: string;
}

export type QuoteTextField = "hajjPlan" | "travelMonth" | "hotelCity" | "busFrom" | "busTo";

export interface ContactFormState {
  fullName: string;
  phone: string;
  email: string;
  to: string;
  message: string;
  status: "idle" | "submitting" | "submitted";
  submittedRef: string | null;
}

export interface TravelState {
  language: SupportedLanguage;
  quoteAssistant: QuoteAssistantState;
  formalitiesStep: 1 | 2 | 3;
  contactForm: ContactFormState;
}

const initialState: TravelState = {
  language: "en",
  quoteAssistant: {
    service: "flight",
    step: 1,
    from: "Paris (CDG)",
    to: "",
    tripType: "return",
    departureDate: null,
    returnDate: null,
    adults: 1,
    children: 0,
    infants: 0,
    extraLegs: [],
    hajjPlan: "",
    travelMonth: "",
    hotelCity: "",
    rooms: 1,
    busFrom: "Paris",
    busTo: "",
  },
  formalitiesStep: 1,
  contactForm: {
    fullName: "",
    phone: "",
    email: "",
    to: "",
    message: "",
    status: "idle",
    submittedRef: null,
  },
};

type PassengerKey = "adults" | "children" | "infants";

/** Airline booking caps: one seat per form is at most 9 travellers, at least 1 adult, and one infant per adult lap. */
const MAX_PASSENGERS = 9;

export function passengerMax(
  counts: Record<PassengerKey, number>,
  type: PassengerKey
) {
  const seated = counts.adults + counts.children;
  if (type === "infants") return counts.adults;
  return MAX_PASSENGERS - seated + counts[type];
}

function applyPassengerDelta(
  counts: Record<PassengerKey, number>,
  type: PassengerKey,
  delta: number
) {
  const min = type === "adults" ? 1 : 0;
  const next = counts[type] + delta;
  counts[type] = Math.max(min, Math.min(passengerMax(counts, type), next));
  // Fewer adults than infants is not bookable: pull infants down with them.
  if (counts.infants > counts.adults) counts.infants = counts.adults;
}

const travelSlice = createSlice({
  name: "travel",
  initialState,
  reducers: {
    setLanguage(state, action: PayloadAction<SupportedLanguage>) {
      state.language = action.payload;
    },
    setQuoteStep(state, action: PayloadAction<1 | 2 | 3>) {
      state.quoteAssistant.step = action.payload;
    },
    /** Switching the request type starts at its first step; what was typed in each type is kept. */
    setQuoteService(state, action: PayloadAction<QuoteService>) {
      if (state.quoteAssistant.service === action.payload) return;
      state.quoteAssistant.service = action.payload;
      state.quoteAssistant.step = 1;
    },
    setQuoteText(state, action: PayloadAction<{ field: QuoteTextField; value: string }>) {
      state.quoteAssistant[action.payload.field] = action.payload.value;
    },
    adjustQuoteRooms(state, action: PayloadAction<number>) {
      const next = state.quoteAssistant.rooms + action.payload;
      state.quoteAssistant.rooms = Math.max(1, Math.min(MAX_ROOMS, next));
    },
    /** Adds a flight to a multi-city trip, starting where the last one lands. */
    addQuoteLeg(state) {
      const q = state.quoteAssistant;
      if (q.extraLegs.length >= MAX_FLIGHTS - 1) return;
      const last = q.extraLegs.length ? q.extraLegs[q.extraLegs.length - 1].to : q.to;
      q.extraLegs.push({ from: last, to: "", date: null });
    },
    removeQuoteLeg(state, action: PayloadAction<number>) {
      state.quoteAssistant.extraLegs.splice(action.payload, 1);
    },
    updateQuoteLeg(state, action: PayloadAction<{ index: number } & Partial<QuoteLeg>>) {
      const { index, ...changes } = action.payload;
      const legs = state.quoteAssistant.extraLegs;
      const leg = legs[index];
      if (!leg) return;
      Object.assign(leg, changes);
      // The flight after this one leaves from where this one lands, unless its start is already chosen
      if (changes.to && legs[index + 1] && !legs[index + 1].from) legs[index + 1].from = changes.to;
    },
    setQuoteFrom(state, action: PayloadAction<string>) {
      state.quoteAssistant.from = action.payload;
    },
    setQuoteTo(state, action: PayloadAction<string>) {
      state.quoteAssistant.to = action.payload;
      // Multi-city: the next flight leaves from here, unless the visitor already chose its start
      const next = state.quoteAssistant.extraLegs[0];
      if (next && !next.from) next.from = action.payload;
    },
    swapQuoteRoute(state) {
      if (!state.quoteAssistant.to) return;
      const prevFrom = state.quoteAssistant.from;
      state.quoteAssistant.from = state.quoteAssistant.to;
      state.quoteAssistant.to = prevFrom;
    },
    setQuoteTripType(state, action: PayloadAction<TripType>) {
      const q = state.quoteAssistant;
      q.tripType = action.payload;
      if (action.payload !== "return") {
        q.returnDate = null;
      }
      // Multi-city opens with a second flight ready, from the first destination
      if (action.payload === "multi" && q.extraLegs.length === 0) {
        q.extraLegs.push({ from: q.to, to: "", date: null });
      }
    },
    setQuoteDates(
      state,
      action: PayloadAction<{
        departureDate?: string | null;
        returnDate?: string | null;
      }>
    ) {
      if (action.payload.departureDate !== undefined) {
        state.quoteAssistant.departureDate = action.payload.departureDate;
      }
      if (action.payload.returnDate !== undefined) {
        state.quoteAssistant.returnDate = action.payload.returnDate;
      }
      // A return before the departure is never valid: drop it so the user picks again.
      const { departureDate, returnDate } = state.quoteAssistant;
      if (departureDate && returnDate && returnDate < departureDate) {
        state.quoteAssistant.returnDate = null;
      }
    },
    adjustQuotePassenger(
      state,
      action: PayloadAction<{
        type: "adults" | "children" | "infants";
        delta: number;
      }>
    ) {
      applyPassengerDelta(
        state.quoteAssistant,
        action.payload.type,
        action.payload.delta
      );
    },
    setFormalitiesStep(state, action: PayloadAction<1 | 2 | 3>) {
      state.formalitiesStep = action.payload;
    },
    updateContactField(
      state,
      action: PayloadAction<
        Partial<
          Pick<
            ContactFormState,
            | "fullName"
            | "phone"
            | "email"
            | "to"
            | "message"
          >
        >
      >
    ) {
      Object.assign(state.contactForm, action.payload);
      if (state.contactForm.status === "submitted") {
        state.contactForm.status = "idle";
      }
    },
    submitContactStart(state) {
      state.contactForm.status = "submitting";
    },
    submitContactSuccess(state, action: PayloadAction<string>) {
      state.contactForm.status = "submitted";
      state.contactForm.submittedRef = action.payload;
    },
    resetContactSubmission(state) {
      state.contactForm.status = "idle";
      state.contactForm.submittedRef = null;
    },
  },
});

export const {
  setLanguage,
  setQuoteStep,
  setQuoteService,
  setQuoteText,
  adjustQuoteRooms,
  addQuoteLeg,
  removeQuoteLeg,
  updateQuoteLeg,
  setQuoteFrom,
  setQuoteTo,
  swapQuoteRoute,
  setQuoteTripType,
  setQuoteDates,
  adjustQuotePassenger,
  setFormalitiesStep,
  updateContactField,
  submitContactStart,
  submitContactSuccess,
  resetContactSubmission,
} = travelSlice.actions;

export default travelSlice.reducer;
