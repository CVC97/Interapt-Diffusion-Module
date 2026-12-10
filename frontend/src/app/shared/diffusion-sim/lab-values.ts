// The lab's numbers in one place. Lengths in mm, times in s, D in mm²/s (4·10⁻¹⁰ m²/s = 4·10⁻⁴ mm²/s).
//
// Only D_SCRIPT is from the script (Bemerkungen). Every value marked ASSUMED stands in for a lab fact that hasn't been
// collected yet (the plan's L1–L9, roadmaps/08-diffusion.md section 12, in the portal): replace it when it is known
// and check the embeds' screenshots again. Nothing else in the module may hard-code these numbers.

export const LAB = {
    /** the script's value, D ≈ 4·10⁻¹⁰ m²/s; the only one the module quotes */
    D_SCRIPT: 4e-4,

    /** ASSUMED (L2): inner height of the cuvette, its light path, and the fills: ¾ water, dye layered on top */
    cuvetteHeight: 40,
    cuvetteWidth: 10,
    waterDepth: 30,
    dyeDepth: 10,

    /** ASSUMED (L1): height of the light band (the slit's image) at the cuvette */
    bandWidth: 0.3,

    /** ASSUMED (L3): the height adjustment's reading resolution */
    readResolution: 0.05,

    /** ASSUMED (L5): a filter change and the new null, in lab time */
    filterChangeSeconds: 45,

    /** ASSUMED (L8): absorbance of the c₀ solution across the cuvette, and the photoresistor's exponent */
    absorbance: 2,
    gamma: 0.8,

    /** ASSUMED: width of the transition zone left by layering (enters as a time offset t₀ = δ²/(4D)) */
    layeringDelta: 0.1,

    /** ASSUMED: relative fluctuation of the lamp (the needle's jitter) */
    lampNoise: 0.002,
} as const;

/** the five grey filters, labelled by concentration c/c₀ (script) */
export const FILTERS = [1 / 2, 1 / 4, 1 / 8, 1 / 16, 1 / 32] as const;

/** '1/16' for 0.0625: how filters are labelled on the panel and in the table */
export function filterLabel(c: number): string {
    return `1/${Math.round(1 / c)}`;
}
