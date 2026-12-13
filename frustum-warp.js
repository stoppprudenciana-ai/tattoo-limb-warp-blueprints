/**
 * Cylindrical Frustum Taper Compensation Formula for Forearm, Calf & Deltoid Tattoo Stencils
 * Computes proximal-to-distal flare percentage so straight daggers, portraits & mandalas don't pinch around tapered limbs.
 */
export function computeLimbFrustumFlare({ proximalCircCm, distalCircCm, lengthCm }) {
  const ratio = proximalCircCm / Math.max(8, distalCircCm);
  const recommendedFlarePct = Number(((ratio - 1) * 38).toFixed(1));
  return { proximalCircCm, distalCircCm, lengthCm, circumferenceRatio: Number(ratio.toFixed(2)), recommendedFlarePct };
}
