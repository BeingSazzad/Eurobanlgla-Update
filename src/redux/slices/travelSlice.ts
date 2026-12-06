import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type SupportedLanguage = "en" | "fr" | "bn" | "hi" | "ta";
export type TripType = "return" | "oneway";
export type AubervilliersView = "storefront" | "window";
export type LegalDocKey =
  | "terms-of-sale"
  | "legal-notice"
  | "privacy-policy"
  | "terms-of-use";

export interface QuoteAssistantState {
  step: 1 | 2 | 3;
  from: string;
  to: string;
  tripType: TripType;
  departureDate: string | null;
  returnDate: string | null;
  adults: number;
  children: number;
  infants: number;
}

export interface ContactFormState {
  fullName: string;
  phone: string;
  email: string;
  from: string;
  to: string;
  tripType: TripType;
  departureDate: string | null;
  returnDate: string | null;
  calendarYear: number;
  calendarMonth: number; // 0-indexed (11 = December 2026)
  adults: number;
  children: number;
  infants: number;
  message: string;
  status: "idle" | "submitting" | "submitted";
  submittedRef: string | null;
}

export interface TravelState {
  language: SupportedLanguage;
  quoteAssistant: QuoteAssistantState;
  aubervilliersView: AubervilliersView;
  formalitiesStep: 1 | 2 | 3;
  activeDestinationSlug: string | null;
  activeLegalDoc: LegalDocKey | null;
  googleMapsConsent: {
    paris: boolean;
    aubervilliers: boolean;
  };
  contactForm: ContactFormState;
}

const initialState: TravelState = {
  language: "en",
  quoteAssistant: {
    step: 1,
    from: "Paris (CDG)",
    to: "",
    tripType: "return",
    departureDate: null,
    returnDate: null,
    adults: 1,
    children: 0,
    infants: 0,
  },
  aubervilliersView: "storefront",
  formalitiesStep: 1,
  activeDestinationSlug: null,
  activeLegalDoc: null,
  googleMapsConsent: {
    paris: false,
    aubervilliers: false,
  },
  contactForm: {
    fullName: "",
    phone: "",
    email: "",
    from: "Paris (CDG)",
    to: "",
    tripType: "return",
    departureDate: null,
    returnDate: null,
    calendarYear: 2026,
    calendarMonth: 11, // December 2026 & January 2027 default view matching Figma
    adults: 1,
    children: 0,
    infants: 0,
    message: "",
    status: "idle",
    submittedRef: null,
  },
};

type PassengerKey = "adults" | "children" | "infants";

/** Airline booking caps: one seat per form is at most 9 travellers, at least 1 adult, and one infant per adult lap. */
export const MAX_PASSENGERS = 9;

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
    setQuoteFrom(state, action: PayloadAction<string>) {
      state.quoteAssistant.from = action.payload;
    },
    setQuoteTo(state, action: PayloadAction<string>) {
      state.quoteAssistant.to = action.payload;
    },
    swapQuoteRoute(state) {
      if (!state.quoteAssistant.to) return;
      const prevFrom = state.quoteAssistant.from;
      state.quoteAssistant.from = state.quoteAssistant.to;
      state.quoteAssistant.to = prevFrom;
    },
    setQuoteTripType(state, action: PayloadAction<TripType>) {
      state.quoteAssistant.tripType = action.payload;
      if (action.payload === "oneway") {
        state.quoteAssistant.returnDate = null;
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
    setAubervilliersView(state, action: PayloadAction<AubervilliersView>) {
      state.aubervilliersView = action.payload;
    },
    setFormalitiesStep(state, action: PayloadAction<1 | 2 | 3>) {
      state.formalitiesStep = action.payload;
    },
    openDestinationModal(state, action: PayloadAction<string | null>) {
      state.activeDestinationSlug = action.payload;
    },
    openLegalModal(state, action: PayloadAction<LegalDocKey | null>) {
      state.activeLegalDoc = action.payload;
    },
    grantGoogleMapsConsent(
      state,
      action: PayloadAction<"paris" | "aubervilliers">
    ) {
      state.googleMapsConsent[action.payload] = true;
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
            | "from"
            | "to"
            | "tripType"
            | "departureDate"
            | "returnDate"
            | "message"
          >
        >
      >
    ) {
      Object.assign(state.contactForm, action.payload);
      if (action.payload.tripType === "oneway") {
        state.contactForm.returnDate = null;
      }
      if (state.contactForm.status === "submitted") {
        state.contactForm.status = "idle";
      }
    },
    swapContactRoute(state) {
      if (!state.contactForm.to) return;
      const prevFrom = state.contactForm.from;
      state.contactForm.from = state.contactForm.to;
      state.contactForm.to = prevFrom;
    },
    shiftCalendarMonth(state, action: PayloadAction<number>) {
      const date = new Date(
        state.contactForm.calendarYear,
        state.contactForm.calendarMonth + action.payload,
        1
      );
      state.contactForm.calendarYear = date.getFullYear();
      state.contactForm.calendarMonth = date.getMonth();
    },
    setCalendarView(
      state,
      action: PayloadAction<{ year: number; month: number }>
    ) {
      state.contactForm.calendarYear = action.payload.year;
      state.contactForm.calendarMonth = action.payload.month;
    },
    adjustContactPassenger(
      state,
      action: PayloadAction<{
        type: "adults" | "children" | "infants";
        delta: number;
      }>
    ) {
      applyPassengerDelta(state.contactForm, action.payload.type, action.payload.delta);
    },
    applyDestinationToContact(state, action: PayloadAction<string>) {
      state.contactForm.to = action.payload;
      state.quoteAssistant.to = action.payload;
      state.activeDestinationSlug = null;
    },
    syncHeroToContact(state) {
      const q = state.quoteAssistant;
      state.contactForm.from = q.from;
      if (q.to) state.contactForm.to = q.to;
      state.contactForm.tripType = q.tripType;
      state.contactForm.departureDate = q.departureDate;
      state.contactForm.returnDate = q.returnDate;
      state.contactForm.adults = q.adults;
      state.contactForm.children = q.children;
      state.contactForm.infants = q.infants;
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
  setQuoteFrom,
  setQuoteTo,
  swapQuoteRoute,
  setQuoteTripType,
  setQuoteDates,
  adjustQuotePassenger,
  setAubervilliersView,
  setFormalitiesStep,
  openDestinationModal,
  openLegalModal,
  grantGoogleMapsConsent,
  updateContactField,
  swapContactRoute,
  shiftCalendarMonth,
  setCalendarView,
  adjustContactPassenger,
  applyDestinationToContact,
  syncHeroToContact,
  submitContactStart,
  submitContactSuccess,
  resetContactSubmission,
} = travelSlice.actions;

export default travelSlice.reducer;
