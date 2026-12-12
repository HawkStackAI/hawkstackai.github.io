export const records = [
  {
    "schemaVersion": "0.1.0",
    "exceptions": [],
    "conflicts": [],
    "supersedes": null,
    "board": {
      "id": "bright-mls",
      "name": "Bright MLS",
      "state": null
    },
    "status": "confirmed",
    "effectiveDate": {
      "date": null,
      "certainty": "unknown"
    },
    "sources": [
      {
        "type": "board_staff_confirmation",
        "citation": "Bright MLS staff reply to RELTO research inquiry, November 2026: disclosure belongs in Public and Private Remarks; text on the image itself violates Appendix C, Section 3.A",
        "url": null,
        "retrieved": "2026-11-09"
      }
    ],
    "requirements": {
      "disclosureRequired": true,
      "placement": [
        "public_remarks",
        "private_remarks"
      ],
      "originalImageRequired": "unknown",
      "onImageText": "prohibited"
    },
    "confirmation": {
      "status": "confirmed",
      "by": "Bright MLS staff",
      "date": "2026-11-09",
      "method": "email"
    }
  },
  {
    "schemaVersion": "0.1.0",
    "exceptions": [],
    "conflicts": [],
    "supersedes": null,
    "board": {
      "id": "crmls",
      "name": "California Regional MLS (CRMLS)",
      "state": "CA"
    },
    "status": "confirmed",
    "effectiveDate": {
      "date": null,
      "certainty": "unknown"
    },
    "sources": [
      {
        "type": "primary_rulebook",
        "citation": "CRMLS Rules and Regulations, Rule 11.5.2 (digitally altered images)",
        "url": null,
        "retrieved": "2026-11-25"
      },
      {
        "type": "board_publication",
        "citation": "CRMLS MLS Citation Policy, effective July 10, 2026: Rule 11.5.2 violation carries a $250 fine after a warning notice and a two day correction window",
        "url": "https://go.crmls.org",
        "retrieved": "2026-11-25"
      }
    ],
    "requirements": {
      "disclosureRequired": true,
      "placement": [
        "adjacent_to_image"
      ],
      "originalImageRequired": true,
      "onImageText": "unknown"
    },
    "confirmation": {
      "status": "confirmed",
      "by": "CRMLS (email to RELTO research program)",
      "date": null,
      "method": "email"
    },
    "notes": "The February 2026 CRMLS FAQ stating no fine applies is superseded by the July 10, 2026 citation policy. See fixtures/crmls-superseded.json."
  },
  {
    "schemaVersion": "0.1.0",
    "exceptions": [],
    "conflicts": [],
    "supersedes": null,
    "board": {
      "id": "beaches-mls",
      "name": "BeachesMLS",
      "state": "FL"
    },
    "status": "confirmed",
    "effectiveDate": {
      "date": null,
      "certainty": "unknown"
    },
    "sources": [
      {
        "type": "primary_rulebook",
        "citation": "BeachesMLS Rule 3.2.2: disclosure within the first 180 characters of public remarks and in photo descriptions; Rule 3.2.2a prohibits text on the image",
        "url": null,
        "retrieved": "2026-11-20"
      }
    ],
    "requirements": {
      "disclosureRequired": true,
      "placement": [
        "public_remarks",
        "photo_description"
      ],
      "originalImageRequired": "unknown",
      "onImageText": "prohibited",
      "placementDetail": "Disclosure must appear within the first 180 characters of the public remarks, and within the photo descriptions (BeachesMLS Rule 3.2.2)."
    },
    "confirmation": {
      "status": "confirmed",
      "by": "BeachesMLS (rulebook; staff confirmation on file)",
      "date": null,
      "method": "rulebook"
    }
  },
  {
    "schemaVersion": "0.1.0",
    "exceptions": [],
    "conflicts": [],
    "supersedes": null,
    "board": {
      "id": "har",
      "name": "Houston Association of REALTORS (HAR)",
      "state": "TX"
    },
    "status": "confirmed",
    "effectiveDate": {
      "date": null,
      "certainty": "unknown"
    },
    "sources": [
      {
        "type": "primary_rulebook",
        "url": "https://content.harstatic.com/mls/pdf/MLSRules.pdf",
        "citation": "HRIS MLS Rules, June 8, 2026 revision, Rule 1.25.1, page 9",
        "retrieved": "2026-12-12"
      },
      {
        "type": "board_staff_confirmation",
        "citation": "HAR MLS staff confirmation to the RELTO research program, November 21, 2026: the unaltered original is NOT required next to a virtually staged image; disclosure font and watermark are acceptable",
        "url": null,
        "retrieved": "2026-11-21"
      }
    ],
    "requirements": {
      "disclosureRequired": true,
      "placement": [
        "photo_description"
      ],
      "originalImageRequired": false,
      "onImageText": "permitted",
      "placementDetail": "For furniture or wall decor, disclose staging in the photo description. A watermark is optional. Edits to real property characteristics have separate requirements."
    },
    "confirmation": {
      "status": "confirmed",
      "by": "HAR MLS staff",
      "date": "2026-11-21",
      "method": "email"
    }
  },
  {
    "schemaVersion": "0.1.0",
    "exceptions": [],
    "conflicts": [],
    "supersedes": null,
    "board": {
      "id": "canopy-mls",
      "name": "Canopy MLS",
      "state": "NC"
    },
    "status": "confirmed",
    "effectiveDate": {
      "date": null,
      "certainty": "unknown"
    },
    "sources": [
      {
        "type": "board_staff_confirmation",
        "citation": "Canopy MLS staff confirmation to RELTO research program: disclosure on the image itself; virtual tours require disclosure within the tour",
        "url": null,
        "retrieved": "2026-11-02"
      }
    ],
    "requirements": {
      "disclosureRequired": true,
      "placement": [
        "on_image"
      ],
      "originalImageRequired": "unknown",
      "onImageText": "permitted"
    },
    "confirmation": {
      "status": "confirmed",
      "by": "Canopy MLS staff",
      "date": null,
      "method": "email"
    },
    "notes": "Virtual tour disclosure within the tour is recorded in notes because placement values for tours are not yet modeled in schema 0.1.0."
  },
  {
    "schemaVersion": "0.1.0",
    "exceptions": [],
    "conflicts": [
      "Citation conflict: the published guide quotes Rule 1.2(b) while the staff confirmation register records Section 1.3(b). One of the two citations is wrong; unresolved at fixture time."
    ],
    "supersedes": null,
    "board": {
      "id": "sabor",
      "name": "San Antonio Board of REALTORS (SABOR)",
      "state": "TX"
    },
    "status": "conflicting",
    "effectiveDate": {
      "date": null,
      "certainty": "unknown"
    },
    "sources": [
      {
        "type": "primary_rulebook",
        "citation": "SABOR rule as quoted in RELTO's published board guide: Rule 1.2(b)",
        "url": null,
        "retrieved": "2026-11-21"
      },
      {
        "type": "board_staff_confirmation",
        "citation": "SABOR confirmation register entry: Section 1.3(b)",
        "url": null,
        "retrieved": "2026-11-02"
      }
    ],
    "requirements": {
      "disclosureRequired": true,
      "placement": [
        "unknown"
      ],
      "originalImageRequired": "unknown",
      "onImageText": "unknown"
    },
    "confirmation": {
      "status": "partially_confirmed",
      "by": "SABOR staff",
      "date": null,
      "method": "email"
    },
    "notes": "A real conflict from RELTO's own corpus, shipped deliberately: consumers must flag it, not resolve it silently."
  },
  {
    "schemaVersion": "0.1.0",
    "exceptions": [],
    "conflicts": [],
    "supersedes": null,
    "board": {
      "id": "example-unverified-mls",
      "name": "Example Unverified MLS (synthetic fixture)",
      "state": null
    },
    "status": "unknown",
    "effectiveDate": {
      "date": null,
      "certainty": "unknown"
    },
    "sources": [
      {
        "type": "secondary",
        "citation": "Synthetic fixture: no primary source has been retrieved for this board",
        "url": null,
        "retrieved": null
      }
    ],
    "requirements": {
      "disclosureRequired": "unknown",
      "placement": [
        "unknown"
      ],
      "originalImageRequired": "unknown",
      "onImageText": "unknown"
    },
    "confirmation": {
      "status": "unconfirmed",
      "by": null,
      "date": null,
      "method": null
    },
    "notes": "Synthetic. Ships so consumers can test the unknown path without touching a real board's record."
  },
  {
    "schemaVersion": "0.1.0",
    "exceptions": [],
    "conflicts": [],
    "supersedes": null,
    "board": {
      "id": "crmls",
      "name": "California Regional MLS (CRMLS)",
      "state": "CA"
    },
    "status": "superseded",
    "effectiveDate": {
      "date": "2026-02-01",
      "certainty": "unclear"
    },
    "sources": [
      {
        "type": "board_publication",
        "citation": "CRMLS FAQ, February 2026: no fine for digitally altered image rule violations",
        "url": null,
        "retrieved": "2026-11-25"
      }
    ],
    "requirements": {
      "disclosureRequired": true,
      "placement": [
        "adjacent_to_image"
      ],
      "originalImageRequired": true,
      "onImageText": "unknown"
    },
    "confirmation": {
      "status": "confirmed",
      "by": "CRMLS FAQ (February 2026)",
      "date": "2026-02-01",
      "method": "publication"
    },
    "notes": "Superseded by the CRMLS MLS Citation Policy effective July 10, 2026. See samples/crmls.json.",
    "supersededBy": "samples/crmls.json"
  }
]
