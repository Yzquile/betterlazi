# Service and school source review, 12 December 2026

## School directory

The Lazi subset contains 22 entries from the supplied school lists exported
17 November 2026 in the BetterSiquijor repository. Only identity, level, sector
and reported locality fields were retained. Eleven school IDs were matched
against DepEd NIR's public Siquijor directory on 12 December 2026. Those entries
use the name published by DepEd. Other identities remain explicitly unconfirmed.

Reported localities are joined to the existing official 18-barangay list by name.
Cadoldolan and Dapdap are unresolved locality assignments and carry no PSGC code.
No exact school coordinates, personal contacts, staffing or enrollment totals
were imported. The map links to school searches instead of inferred pins.

Edit `src/data/schools.json` to update these records and their evidence.
The school page and search index use this single file.

## Facilities

The Lazi police station record retains the upstream review date of
18 November 2026 and its station-published Facebook source. Direct Facebook
verification was unavailable during import. Availability and dispatch hours
have not been tested. The directory and guide disclose that limitation.

The downloaded September 2026 PhilHealth hospital PDF matched the SHA-256
recorded by the reviewed upstream facility catalogue:
`9ef34056f893a5aa485619e71d8481f02da149ce61a1ca1d75686a2f4c81c0b4`.
The matching catalogue extraction preserves the same Lazi hospital contacts as
the earlier directory. This check establishes source-file identity, with field
extraction inherited from the source catalogue.

## National services and regional links

The DTI guide uses the live BNRS FAQ. The BIR guide uses BIR's published business
registration guide. The AICS guide uses the AICS section of DSWD's live FAQ.
The passport preparation guide uses DFA's accessible dated information board
and the current official appointment system. The linked 2025 DFA charter could
not be read directly, so its fees and edition-specific claims were excluded.

Port and provincial finance pages link to the regional guides and original
record catalogue. They publish no sailing timetable, financial totals or
municipal expenditures inferred from provincial accounts.

## Source locations

- [School records](https://github.com/BetterSiquijor/BetterSiquijor/blob/main/data/derived/schools.json)
- [DepEd NIR directory](https://depednir.net/sdo_schools.php?id=21)
- [Facility records](https://github.com/BetterSiquijor/BetterSiquijor/blob/main/data/records/facilities.json)
- [Hospital source PDF](https://www.philhealth.gov.ph/partners/providers/facilities/accredited/HOSP_093026.pdf)
- [Source data maintenance notes](https://github.com/BetterSiquijor/BetterSiquijor/blob/main/data/README.md)

The upstream repository carries a CC0 dedication. Source publications retain
their own terms. No OpenStreetMap coordinates or geometry were imported in this
integration. Existing map boundary attribution remains applicable.

## Facility map and hotline strip

The later facility-map update uses four OSM reference positions from the
upstream facility coordinate dataset reviewed 21 November 2026. Hospital,
police, fire and RHU points are provided as approximate locations. Direct OSM
API refresh returned HTTP 429 during import. The reusable subset, source URL
and ODbL notices are in `src/data/lazi-facility-locations.json`.

The emergency strip uses the supplied provincial directory's Lazi fire and
MDRRMO numbers, the existing police record and the PhilHealth hospital contact.
The undated hotline transcription and untested availability are disclosed on
the linked hotline guide. A dedicated ambulance number is awaiting confirmation.
