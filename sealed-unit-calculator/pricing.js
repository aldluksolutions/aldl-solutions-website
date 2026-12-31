/* ALDL Solutions supplier-side calculator rates. Benchmarks / provisional fabrication rates, ex VAT. Confirm bespoke work with manufacturer. */
const ALDL_PRICING = Object.freeze({
 supplier:"UK published supplier benchmarks (high-side average where comparable)", checkedDate:"2026-12-31", vatRatePercent:20, minimumChargeableAreaM2:0.30,
 ratesExVatPerM2:{standard44:45.45,laminated64:134.91,laminated68:127.67,singleFloat4mm:25.53,singleFloat6mm:29.83,singleFloat8mm:46.875,satin4mm:30},
 upgradesExVatPerM2:{warmEdge:6.08,lowE:7.09,obscureStippolyte:22.97,satin:22.97,lowIron:16.54},
 fabricationExVat:{polishedEdgePerM:12,bevelledEdgePerM:28,drilledHoleEach:9,cutOutEach:28,radiusCornerEach:7,shapedProfileSurchargePercent:50},
 deliveryIncVatPerOrder:25,provisionalMarkupPercent:30,provisionalStraightforwardFitLabour:50,provisionalHackOutAddition:150,provisionalDisposalAllowance:15,handlingReviewPromptKg:30,glassDensityKgPerM2PerMm:2.5
});