/* ALDL sealed-unit calculator pricing.
   DEVELOPMENT PLACEHOLDERS ONLY — verify supplier costs and approve all rates before customer use.
   Review at least quarterly and whenever supplier pricing changes. */
const ALDL_PRICING = Object.freeze({
  materialRatePerM2: 80,       // provisional test rate; replace with supplier-based rate
  minimumGlassPrice: 45,       // provisional minimum
  glassMarkupPercent: 35,      // provisional markup
  deliveryAllowance: 0,        // absorbed into markup for now; update if needed
  beadLabour: 50,              // user's proposed starting rate, not yet finalised
  hackOutLabour: 150,          // user's proposed starting rate, not yet finalised
  helperAllowance: 75,         // placeholder only; confirm actual helper charge
  disposalAllowance: 25,       // placeholder only; disposal priced separately in final quote
  personalHandlingReviewKg: 35 // personal review trigger, not a universal safe lifting limit
});