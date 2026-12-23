/* What each service asks for. Used by the catalogue, the order form, the preview and the status page.
   "draft" services have a document body; "work" services show a summary of the request. */
window.LAWSEAL_FORMS = {
  cheque: {
    need: "The returned cheque, the bank's return slip and the other person's address.",
    who: "Anyone whose cheque a bank sent back unpaid.",
    warn: "The law limits how long you have to send this notice after the bank returns the cheque. Do not wait. The lawyer confirms your last date.",
    after: ["Print two copies and sign both.", "Send one by registered post to the address in the document.", "Keep the post receipt with your copy."],
    fix: ["Please check the address", "The address on your form has no house or road number, so the notice may not reach the other person. Add them if you have them."],
    fields: [
      { id: "to", label: "Who wrote the cheque", required: true },
      { id: "address", label: "Their address", area: true, required: true },
      { id: "amount", label: "Cheque amount in BDT", numeric: true, required: true },
      { id: "number", label: "Cheque number", required: true },
      { id: "bank", label: "Bank and branch", required: true },
      { id: "returned", label: "Date the bank returned it", type: "date", required: true }
    ],
    body: (a, me) => [
      `To: ${a.to}, ${a.address}`,
      `From: ${me}`,
      `You issued cheque number ${a.number} drawn on ${a.bank} for BDT ${a.amount}. The bank returned it unpaid on ${a.returned}.`,
      "You are called upon to pay the full amount within the period allowed by law from the date you receive this notice. If you do not, the sender may take the legal steps open to them."
    ]
  },
  affidavit: {
    need: "Your national ID and the exact statement you need to swear.",
    who: "People correcting a name, replacing a lost paper or completing a pension form.",
    after: ["Print it on the stamp paper the lawyer names. Do not sign it yet.", "Take your national ID and sign in front of a notary or magistrate.", "Give the attested original to the office that asked for it and keep a copy."],
    fix: ["Please check the names", "Names must match your national ID letter for letter. Confirm the spelling you gave."],
    fields: [
      { id: "purpose", label: "What the affidavit is for", required: true },
      { id: "father", label: "Father's or mother's name", required: true },
      { id: "address", label: "Your address", area: true, required: true },
      { id: "statement", label: "The facts you want to state", area: true, required: true }
    ],
    body: (a, me) => [`I, ${me}, child of ${a.father}, of ${a.address}, solemnly state for the purpose of ${a.purpose}:`, a.statement, "The facts above are true to the best of my knowledge and belief."]
  },
  poa: {
    need: "ID of both people and a clear description of the matter.",
    who: "People who cannot attend in person, for example while living abroad.",
    after: ["Do not sign until you are in front of a notary or the officer the lawyer names.", "Ask the lawyer whether this one must also be registered or attested abroad.", "Give the original to the person acting for you and keep a copy."],
    fix: ["Please say exactly what they may do", "The powers on your form are too wide to draft safely. Name the property, account or task."],
    fields: [
      { id: "attorney", label: "Person who will act for you", required: true },
      { id: "address", label: "Their address", area: true, required: true },
      { id: "matter", label: "What they may do for you", area: true, required: true },
      { id: "until", label: "Valid until", type: "date", required: false }
    ],
    body: (a, me) => [`I, ${me}, appoint ${a.attorney} of ${a.address} to act for me in the following matter only:`, a.matter, a.until ? `This authority ends on ${a.until}.` : "This authority continues until I withdraw it in writing."]
  },
  notice: {
    need: "The other person's address, what happened and what you want done.",
    who: "People owed money or facing a broken promise.",
    after: ["Print two copies and sign both.", "Send one by registered post to the address in the document.", "Keep the post receipt with your copy."],
    fix: ["Please check the address", "The address on your form has no house or road number, so the notice may not reach the other person. Add them if you have them."],
    fields: [
      { id: "to", label: "Who the notice is for", required: true },
      { id: "address", label: "Their address", area: true, required: true },
      { id: "facts", label: "What happened, with dates", area: true, required: true },
      { id: "demand", label: "What you want them to do", area: true, required: true }
    ],
    body: (a, me) => [`To: ${a.to}, ${a.address}`, `From: ${me}`, a.facts, `You are called upon to do the following: ${a.demand}`, "If you do not respond, the sender may take the legal steps open to them."]
  },
  agreement: {
    need: "Names of everyone involved and the main terms you have discussed.",
    who: "Partners, service providers and buyers who want terms in writing.",
    after: ["Read it with the other party before anyone signs.", "Every party signs each page. Ask the lawyer about stamp paper and witnesses.", "Each party keeps a signed original."],
    fix: ["Please add the missing terms", "The agreement needs the payment dates and how either side can end it."],
    fields: [
      { id: "kind", label: "Kind of agreement", required: true },
      { id: "other", label: "The other party", required: true },
      { id: "terms", label: "Main terms you have agreed", area: true, required: true }
    ],
    body: (a, me) => [`This ${a.kind} is made between ${me} and ${a.other}.`, "The parties agree to the following terms:", a.terms, "Further clauses are added by the reviewing lawyer."]
  },
  "tax-return": {
    need: "e-TIN, national ID, salary certificate, bank statements, certificates for tax already deducted and proof of any investment.",
    who: "Salaried people, freelancers and business owners who have to file.",
    fields: [
      { id: "income", label: "Your income", options: true, required: true, hint: "Rent, bank interest or dividends besides salary means “Salary and other income”. If your papers show another type, we ask you before the fee changes, and you can cancel for a full refund." },
      { id: "tin", label: "e-TIN number", numeric: true, required: true, hint: "No TIN yet? <a href=\"order.html?doc=etin\">Get your e-TIN first</a>." },
      { id: "year", label: "Income year", choices: ["July 2025 to June 2026", "July 2024 to June 2025", "An earlier year"], required: true },
      { id: "papers", label: "Salary certificate, bank statement and other papers", type: "file", required: false },
      { id: "note", label: "Anything we should know", area: true, required: false }
    ]
  },
  etin: {
    need: "National ID and a mobile number registered in your name.",
    who: "First-time taxpayers, new employees and new business owners.",
    fields: [
      { id: "nid", label: "National ID number", numeric: true, required: true },
      { id: "reason", label: "What you need the TIN for", required: true },
      { id: "papers", label: "Photo of your national ID", type: "file", required: false }
    ]
  },
  "tax-notice": {
    need: "The notice, your last return and the receipt that came with it.",
    who: "Anyone who received a letter from the tax office.",
    fields: [
      { id: "tier", label: "What the notice asks", options: true, required: true, hint: "If your papers show a different one, we ask before the fee changes." },
      { id: "date", label: "Date on the notice", type: "date", required: true },
      { id: "asks", label: "What the notice seems to ask", area: true, required: true },
      { id: "papers", label: "Photo of the notice", type: "file", required: false }
    ]
  },
  "trade-licence": {
    need: "National ID, photograph, rent agreement or holding tax receipt for the premises.",
    who: "Shop, office and home-business owners.",
    fields: [
      { id: "tier", label: "Which licence you need", options: true, required: true, hint: "If your papers show a different one, we ask before the fee changes." },
      { id: "business", label: "Business name", required: true },
      { id: "kind", label: "What the business does", required: true },
      { id: "address", label: "Business address", area: true, required: true },
      { id: "papers", label: "Papers for the premises", type: "file", required: false }
    ]
  },
  company: {
    need: "Proposed names, ID of every director, share split and office address.",
    who: "Founders who want a private limited company.",
    fields: [
      { id: "tier", label: "Kind of company", options: true, required: true, hint: "If your papers show a different one, we ask before the fee changes." },
      { id: "business", label: "Proposed company name", required: true },
      { id: "directors", label: "Number of directors", numeric: true, required: true },
      { id: "kind", label: "What the company will do", area: true, required: true },
      { id: "papers", label: "Director ID papers", type: "file", required: false }
    ]
  },
  vat: {
    need: "Trade licence, e-TIN, bank account details and the business address.",
    who: "Businesses that have to charge or report VAT.",
    fields: [
      { id: "tier", label: "Your yearly turnover and work", options: true, required: true, hint: "If your papers show a different one, we ask before the fee changes." },
      { id: "business", label: "Business name", required: true },
      { id: "licence", label: "Trade licence number", required: true },
      { id: "papers", label: "Trade licence and e-TIN copies", type: "file", required: false }
    ]
  },
  trademark: {
    need: "The name or logo, what you sell under it and the owner's ID.",
    who: "Businesses protecting a brand name or logo.",
    fields: [
      { id: "mark", label: "Name or logo text", required: true },
      { id: "goods", label: "What you sell under it", area: true, required: true },
      { id: "papers", label: "Logo file", type: "file", required: false }
    ]
  },
  "deed-check": {
    need: "The deed, earlier deeds if you have them, record papers and the seller's name.",
    who: "Anyone about to pay for a flat or land.",
    fields: [
      { id: "tier", label: "What you are buying", options: true, required: true, hint: "If your papers show a different one, we ask before the fee changes." },
      { id: "location", label: "Where the property is", area: true, required: true },
      { id: "seller", label: "Seller's name", required: true },
      { id: "papers", label: "Deed and record papers", type: "file", required: false }
    ]
  },
  mutation: {
    need: "Your deed, earlier record papers, land tax receipt and national ID.",
    who: "New owners and heirs whose name is not yet on the record.",
    fields: [
      { id: "location", label: "Where the land or flat is", area: true, required: true },
      { id: "how", label: "How you got it: bought, inherited or gifted", required: true },
      { id: "papers", label: "Deed and receipts", type: "file", required: false }
    ]
  },
  succession: {
    need: "Death certificate, ID of all heirs and details of the money or shares left.",
    who: "Heirs asked by a bank or company for a court certificate.",
    fields: [
      { id: "deceased", label: "Name of the person who died", required: true },
      { id: "heirs", label: "Heirs and their relation", area: true, required: true },
      { id: "asset", label: "What you need to claim", required: true },
      { id: "amount", label: "Total amount to claim, in BDT, if you know it", numeric: true, required: false, hint: "The court fee is worked out from this. You can leave it empty." },
      { id: "papers", label: "Death certificate", type: "file", required: false }
    ]
  },
  inheritance: {
    need: "Who died, which relatives are living and the religion whose rules apply.",
    who: "Families who want the shares written down before dividing anything.",
    fields: [
      { id: "deceased", label: "Name of the person who died", required: true },
      { id: "heirs", label: "Living relatives and their relation", area: true, required: true }
    ]
  }
};

/* Used when a preview or delivered file is opened without a filled form */
window.LAWSEAL_EXAMPLE = {
  name: "Rafiq Hasan", phone: "", to: "Karim Traders", address: "Section 10, Mirpur, Dhaka", amount: "85,000", number: "0042917", bank: "Mirpur branch", returned: "6 December",
  purpose: "a name correction", father: "Abdur Rahman", statement: "My name is spelled differently on two records.", attorney: "Nadia Hasan", matter: "Collect documents on my behalf.",
  facts: "Payment agreed for design work has not been made.", demand: "Pay the amount owed.", kind: "service agreement", other: "Karim Traders", terms: "Fee, delivery date and payment dates as discussed.",
  income: "other", tin: "000000000000", year: "July 2025 to June 2026", note: "I also receive rent from one flat.", nid: "0000000000", reason: "A new job", date: "1 December", asks: "Proof of an investment claimed in the last return.",
  business: "Hasan Supplies", licence: "TRAD-00000", directors: "2", mark: "Hasan Supplies", goods: "Packaging material", location: "Mirpur, Dhaka", seller: "To be confirmed", how: "Bought", deceased: "Abdur Rahman", heirs: "Spouse, one son, one daughter", asset: "A bank deposit"
};
