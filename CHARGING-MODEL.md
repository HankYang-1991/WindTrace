# EXC charging-current screening — v1.0

Boundary: each circuit exports half the wind farm active power from OSS to ONS. OSS terminal PF is fixed at 0.95, with positive reactive power exported to ONS. There are no shunt reactors. This is a constant-voltage distributed-capacitance approximation, not a nominal-pi or distributed-parameter load-flow solution.

Per-phase capacitance C' = 0.18 microfarad/km, frequency 60 Hz, conductor AC resistance R' = 0.03 ohm/km are fictional fixed demo inputs. Voltage is line-to-line RMS; length is per circuit. Verify all cable data after changing voltage or installation.

Per circuit, with SI units:

- Qoss = P tan(acos(0.95))
- Ic = omega C' L VLL / sqrt(3), charging-current magnitude per conductor
- Qc = omega C' L VLL^2, three-phase capacitive generation
- Q(x) = Qoss + x Qc for x from OSS (0) to ONS (1)
- I(x) = hypot(P, Q(x)) / (sqrt(3) VLL)
- Compare max(I(0), I(1)) against installed ampacity. The squared current is convex in x, so an endpoint is the maximum in this approximation.
- Per-circuit conductor loss = 3 R' L [Ip^2 + Iq^2 + Iq Ic + Ic^2/3], the analytic integral of I(x)^2. Double this for the two circuits. Do not apply the maximum current along the entire route.

For 280 MW/circuit, 220 kV, 65 km: Ic = 560.25 A, Qc = 213.48 MVAr/circuit, OSS current = 773.48 A, ONS current = 1087.55 A. Maximum utilisation at 800 A = 135.94%; total two-circuit conductor loss = 9.807 MW. This result depends on the specified OSS reactive-power boundary. A compensated or ONS-PF-controlled system will differ.

Series inductive reactive absorption, voltage differences, losses fed back into P/Q, temperature-dependent resistance, sheath/dielectric losses and shunt compensation are excluded. Thus this result must not be used as a final equipment rating or compliance check. In particular, zero OSS P/Q is not the same boundary condition as an open-circuit ONS terminal.

The numerical helper supports signed Q and alternate PF for regression checks; the current product UI intentionally retains the explicitly labelled 0.95 positive-export boundary. Historical results are not recalculated silently. New result snapshots carry calculationVersion = EXC-CHARGING-1. Old snapshots are labelled as excluding charging current.

References for underlying cable capacitance and line modelling concepts (the specific screening approximation and its boundaries are documented above):

- Southwire Power Cable Installation Guide, Electrical Characteristics: https://www.southwire.com/medias/Power-Cable-Installation-Guide-Southwire.pdf
- MathWorks, Choose Mathematical Models that Represent Cables or Lines: https://www.mathworks.com/help/simscape-electrical/ug/choose-cable-or-line-model.html

Validation: 39 automated tests pass, including independent numerical integration, zero capacitance/length, unity PF, opposite Q direction, invalid inputs, 220/275/300 kV, overload, actual Relate tracing and multilingual labels. Browser end-to-end verification of this new build is pending.

External OpenAI API review was canceled by the owner. Earlier attempts failed before reaching the API; no API model executed a review and no API-derived changes are claimed. The deterministic model and its tests do not require an API key or external model service.
