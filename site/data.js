/* Illustrative content for the Lawseal concept. Fictional people, illustrative amounts. */
window.LAWSEAL = {
  bands: [
    { id: "b1", name: "Band 1", price: 800,  label: "BDT 800 for 30 minutes" },
    { id: "b2", name: "Band 2", price: 1500, label: "BDT 1,500 for 30 minutes" },
    { id: "b3", name: "Band 3", price: 3000, label: "BDT 3,000 for 30 minutes" }
  ],
  areas: [
    { id: "tax", name: "Income tax and VAT", example: "Returns, e-TIN, tax notices" },
    { id: "family", name: "Family", example: "Inheritance, divorce, custody" },
    { id: "land", name: "Land and property", example: "Land papers, mutation, ownership disputes" },
    { id: "contract", name: "Contract and business", example: "Agreements, unpaid money, notices" },
    { id: "criminal", name: "Criminal", example: "Cases, bail, complaints" },
    { id: "employment", name: "Employment and labour", example: "Dues, termination, contracts" }
  ],
  /* kind says which register was checked: bar council, income tax practitioner or ICAB */
  lawyers: [
    { id: "l1", kind: "advocate", name: "Adv. Tahsin Marzan", initials: "TM", photo: "images/gen/l1-tahsin.jpg", areas: ["land", "contract"], years: 12, languages: ["Bangla", "English"], band: "b2", checked: true, enrolment: "BC-48213", chamber: "Dhaka Judge Court area", next: "Tomorrow, 11:00" },
    { id: "l9", kind: "itp", name: "Tanvir Alam, ITP", initials: "TA", photo: "images/gen/l9-tanvir.jpg", areas: ["tax"], years: 9, languages: ["Bangla", "English"], band: "b1", checked: true, enrolment: "ITP-30977", chamber: "Mirpur", next: "Today, 17:30" },
    { id: "l2", kind: "advocate", name: "Adv. Farhana Imtiaz", initials: "FI", photo: "images/gen/l2-farhana.jpg", areas: ["family"], years: 8, languages: ["Bangla"], band: "b1", checked: true, enrolment: "BC-51684", chamber: "Dhaka Judge Court area", next: "Today, 17:30" },
    { id: "l10", kind: "ca", name: "Samira Haque, FCA", initials: "SM", photo: "images/gen/l10-samira.jpg", areas: ["tax", "contract"], years: 11, languages: ["Bangla", "English"], band: "b3", checked: true, enrolment: "ICAB-24416", chamber: "Gulshan", next: "Tomorrow, 10:00" },
    { id: "l3", kind: "advocate", name: "Adv. Rakib Anwar", initials: "RA", photo: "images/gen/l3-rakib.jpg", areas: ["employment", "contract"], years: 5, languages: ["Bangla", "English"], band: "b1", checked: true, enrolment: "BC-39208", chamber: "Motijheel", next: "Tomorrow, 10:00" },
    { id: "l4", kind: "advocate", name: "Adv. Sabrina Hoque", initials: "SH", photo: "images/gen/l4-sabrina.jpg", areas: ["land"], years: 15, languages: ["Bangla", "English"], band: "b3", checked: true, enrolment: "BC-44571", chamber: "Gulshan", next: "In 2 days, 15:00" },
    { id: "l5", kind: "advocate", name: "Adv. Mahin Chowdhury", initials: "MC", photo: "images/gen/l5-mahin.jpg", areas: ["criminal"], years: 10, languages: ["Bangla"], band: "b2", checked: true, enrolment: "BC-52096", chamber: "Dhaka Judge Court area", next: "Tomorrow, 12:30" },
    { id: "l6", kind: "advocate", name: "Adv. Nusrat Kabir", initials: "NK", photo: "images/gen/l6-nusrat.jpg", areas: ["family", "land"], years: 7, languages: ["Bangla", "English"], band: "b2", checked: true, enrolment: "BC-47830", chamber: "Dhanmondi", next: "Today, 19:00" },
    { id: "l7", kind: "advocate", name: "Adv. Imran Sayeed", initials: "IS", photo: "images/gen/l7-imran.jpg", areas: ["contract"], years: 3, languages: ["Bangla", "English"], band: "b1", checked: false, enrolment: null, chamber: "Uttara", next: "Tomorrow, 16:00" },
    { id: "l8", kind: "advocate", name: "Adv. Shirin Akhtar", initials: "SA", photo: "images/gen/l8-shirin.jpg", areas: ["employment", "family"], years: 18, languages: ["Bangla", "English"], band: "b3", checked: true, enrolment: "BC-41362", chamber: "Banani", next: "In 3 days, 11:30" }
  ],
  kinds: {
    advocate: { checked: "Bar enrolment checked", register: "bar council enrolment number", record: "the council's public record" },
    itp: { checked: "ITP registration checked", register: "income tax practitioner registration", record: "the register of practitioners" },
    ca: { checked: "ICAB membership checked", register: "ICAB membership number", record: "the institute's member list" }
  },
  groups: [
    { id: "tax", name: "Tax", intro: "For salaried people, freelancers and small businesses who need a return, a TIN or a reply." },
    { id: "business", name: "Business", intro: "For people starting or running a shop, firm or company." },
    { id: "property", name: "Property", intro: "For buyers and owners of land and flats." },
    { id: "family", name: "Family", intro: "For families dealing with what a relative left behind." },
    { id: "documents", name: "Documents", intro: "Common legal papers, prepared from a template a lawyer has reviewed." }
  ],
  /* type "draft": you read a draft before paying. type "work": an expert does the job and you approve before it is filed.
     The first five keep their order because order numbers are made from the position. */
  /* pricing: "fixed" never changes after payment; "tiered" depends on a fact the client picks; "review" starts with a paid review and a written quote.
     gov: government costs, checked on 14 December 2026 against the sources listed in pricing-gaps-plan.md. */
  services: [
    { id: "cheque", group: "documents", type: "draft", pricing: "fixed", name: "Cheque dishonour notice", price: 1500, days: 2, by: "A lawyer", purpose: "A formal notice to the person whose cheque a bank returned unpaid." },
    { id: "affidavit", group: "documents", type: "draft", pricing: "fixed", name: "Affidavit", price: 700, days: 1, by: "A lawyer", gov: "Stamp duty BDT 300 and a notary charge, usually about BDT 500", purpose: "A sworn statement, for example for a name change or a pension form." },
    { id: "poa", group: "documents", type: "draft", pricing: "fixed", name: "Power of attorney", price: 2500, days: 3, by: "A lawyer", gov: "Stamp duty BDT 800 for one transaction or BDT 1,500 for a general power, and about BDT 600 to register it", purpose: "Lets another person act for you in a stated matter." },
    { id: "notice", group: "documents", type: "draft", pricing: "fixed", name: "Legal notice", price: 1800, days: 2, by: "A lawyer", purpose: "A formal written demand, for example for unpaid dues or a broken promise." },
    { id: "agreement", group: "documents", type: "draft", pricing: "fixed", name: "Any other agreement", price: 3000, days: 3, by: "A lawyer", purpose: "Partnership, service, sale or another agreement, drafted and reviewed by a lawyer." },
    { id: "tax-return", group: "tax", type: "work", pricing: "tiered", tierBy: "your kind of income", name: "Income tax return", price: 2000, days: 4, by: "A tax practitioner or chartered accountant", gov: "Any tax you owe, shown to you before you approve the return", purpose: "Your return prepared from your papers, approved by you, then submitted. You get the acknowledgement receipt.",
      options: [
        { id: "salary", name: "Salary only", price: 2000 },
        { id: "other", name: "Salary and other income", price: 3500 },
        { id: "business", name: "Business or profession", price: 6000 }
      ] },
    { id: "etin", group: "tax", type: "work", pricing: "fixed", name: "e-TIN registration", price: 500, days: 1, by: "A tax practitioner", purpose: "A taxpayer identification number, for a job, a bank loan or a trade licence." },
    { id: "tax-notice", group: "tax", type: "work", pricing: "tiered", tierBy: "what the notice asks", name: "Reply to a tax notice", price: 4000, days: 5, by: "A tax practitioner or chartered accountant", purpose: "We read the notice, tell you what it asks and prepare the written reply.",
      options: [
        { id: "papers", name: "It asks for papers or a missing return", price: 4000, days: 5 },
        { id: "figures", name: "It questions figures in a filed return", price: 7000, days: 7 },
        { id: "demand", name: "It demands extra tax or a penalty", price: 10000, days: 10 }
      ] },
    { id: "trade-licence", group: "business", type: "work", pricing: "tiered", tierBy: "whether it is new or a renewal, and what the business does", name: "Trade licence", price: 3000, days: 5, by: "A lawyer", gov: "City corporation licence fee set by business type (BDT 500 for a small shop, more for larger trades), signboard tax at BDT 80 per square foot, 15% VAT on the licence fee and BDT 3,000 income tax in Dhaka", purpose: "A new licence or a renewal for a shop, office or home business.",
      options: [
        { id: "renewal", name: "Renewal of an existing licence", price: 3000, days: 5 },
        { id: "new", name: "New licence: shop, office or home business", price: 5000, days: 10 },
        { id: "clearance", name: "New licence that needs a fire, environment or drug licence (factory, pharmacy, some industries)", price: 9000, days: 15 }
      ] },
    { id: "company", group: "business", type: "work", pricing: "tiered", tierBy: "the kind of company and who owns it", name: "Company registration", price: 22000, days: 20, by: "A lawyer or chartered accountant", gov: "RJSC fees and stamp duty, about BDT 16,000 for authorised capital up to BDT 10 lakh and more above it", purpose: "Name clearance, papers and filing with RJSC for a private limited company.",
      options: [
        { id: "opc", name: "One person company", price: 22000, days: 20 },
        { id: "small", name: "Private limited, up to 5 shareholders, all Bangladeshi", price: 25000, days: 20 },
        { id: "large", name: "6 or more shareholders, or a company as a shareholder", price: 32000, days: 25 },
        { id: "foreign", name: "Any foreign shareholder: review, then a written quote", price: 1000, days: 2, review: true }
      ] },
    { id: "vat", group: "business", type: "work", pricing: "tiered", tierBy: "your yearly turnover and what you do", name: "VAT registration", price: 3500, days: 5, by: "A tax practitioner or chartered accountant", govNone: "The NBR does not charge for VAT registration", purpose: "Registration for a business that has to charge or report VAT.",
      options: [
        { id: "turnover", name: "Turnover tax enlistment: BDT 30 lakh to 50 lakh a year", price: 3500, days: 5 },
        { id: "trading", name: "VAT registration: trading or services above BDT 50 lakh", price: 5000, days: 7 },
        { id: "maker", name: "VAT registration: manufacturer or importer", price: 8000, days: 10 }
      ] },
    { id: "trademark", group: "business", type: "work", pricing: "review", name: "Trademark application", price: 12000, days: 7, by: "A lawyer", gov: "Government fees of BDT 28,000 per class over the whole process (filing 5,000, journal 3,000, certificate 20,000)", purpose: "A search and filing for your brand name or logo. The office takes much longer to decide." },
    { id: "deed-check", group: "property", type: "work", pricing: "tiered", tierBy: "what you are buying and how many deeds are in its history", name: "Deed check before you buy", price: 5000, days: 5, by: "A lawyer", gov: "Certified record copies at BDT 100 each, and a mouza map at BDT 630 if needed", purpose: "A lawyer reads the deed and records of a flat or land and writes what is missing or risky.",
      options: [
        { id: "flat", name: "Flat in a registered building: one deed and the developer's papers", price: 5000, days: 5 },
        { id: "land", name: "Land with up to 3 deeds in its history", price: 8000, days: 7 },
        { id: "long", name: "Land with more than 3 deeds, or an inherited share", price: 12000, days: 10 }
      ] },
    { id: "mutation", group: "property", type: "work", pricing: "review", name: "Mutation (namjari)", price: 8000, days: 5, by: "A lawyer", gov: "Land office fees of BDT 1,170 (court fee 20, notice 50, record fee 1,100)", purpose: "The application to put your name on the land record. The land office sets how long approval takes." },
    { id: "succession", group: "family", type: "work", pricing: "review", name: "Succession certificate", price: 10000, days: 7, by: "A lawyer", gov: "A court fee on the money claimed (none up to BDT 20,000, 1% up to BDT 1 lakh, 2% above it), usually paid from the money left", purpose: "The court application heirs need to claim money or shares a relative left. The court sets the hearing dates." },
    { id: "inheritance", group: "family", type: "work", pricing: "fixed", name: "Inheritance shares statement", price: 3000, days: 3, by: "A lawyer", purpose: "A written statement of who receives what share, from your family's details." }
  ],
  /* Rules that apply to every tiered or quoted service */
  pricingRules: { reviewFee: 1000, quoteHours: 48, quoteDays: 14, absorb: 10 },
  slots: ["Today, 17:30", "Today, 19:00", "Tomorrow, 10:00", "Tomorrow, 11:00", "Tomorrow, 16:00", "In 2 days, 15:00"],
  copy: {
    notAdvice: "Lawseal does not itself give legal or tax advice. A listed professional gives advice in your consultation.",
    verified: "A seal means we compared one number with its register: bar council enrolment for advocates, registration for income tax practitioners, membership for chartered accountants. Nothing else is checked.",
    bands: "Each listed person chooses one of three published fee bands. You see the band and the total before you book.",
    secrets: "We never ask for your password or OTP, for your tax account or any other.",
    review: "Every document is prepared from a lawyer-reviewed template and checked by a lawyer before delivery."
  }
};
window.LAWSEAL.format = {
  bdt: n => "BDT " + n.toLocaleString("en-US"),
  band: id => window.LAWSEAL.bands.find(b => b.id === id),
  area: id => window.LAWSEAL.areas.find(a => a.id === id)
};
