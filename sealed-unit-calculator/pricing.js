/* ALDL Solutions sealed-unit calculator.
   Provisional supplier data checked 29 December 2026.
   Local Glass published prices are ex VAT; delivery £25 inc VAT.
   Do not treat these figures as a trade account or guaranteed quote. */
const ALDL_PRICING = Object.freeze({
  supplier: "Local Glass",
  checkedDate: "2026-12-29",
  vatRatePercent: 20,
  minimumChargeableAreaM2: 0.30,
  ratesExVatPerM2: {
    standard44: 45.45,
    laminated64: 134.91,
    laminated68: 127.67
  },
  upgradesExVatPerM2: {
    warmEdge: 6.08,
    lowE: 7.09,
    obscureStippolyte: 22.97,
    satin: 22.97,
    lowIron: 16.54
  },
  deliveryIncVatPerOrder: 25,
  /* ALDL working assumptions below are editable and NOT locked prices. */
  provisionalMarkupPercent: 25,
  provisionalStraightforwardFitLabour: 50,
  provisionalHackOutAddition: 150,
  provisionalDisposalAllowance: 15,
  handlingReviewPromptKg: 30,
  glassDensityKgPerM2PerMm: 2.5
});