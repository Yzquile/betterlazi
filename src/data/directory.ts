import contacts from './publicContacts.json' with { type: 'json' };

export const offices = [
  {
    id: 'police-station',
    name: 'Lazi Municipal Police Station',
    barangay: 'Tigbawan',
    psgc: '1806103015',
    email: contacts.POLICE_EMAIL,
    phones: [contacts.POLICE_PHONE],
    keywords: 'police pnp public safety assistance station',
    guides: [
      {
        label: 'Police contact and source notes',
        path: '/services/disaster-preparedness/police-contact',
      },
    ],
    source:
      'Station-published Facebook contact, recorded by the source directory',
    sourceDate: 'Undated listing; source review 18 November 2026',
    url: 'https://www.facebook.com/lazipnp/',
    checked:
      'Upstream record reviewed 18 November 2026; imported 12 December 2026',
    note: 'Phone availability and dispatch hours have not been tested. For emergencies call 911.',
  },
  {
    id: 'municipal-hall',
    name: 'Municipal Hall · Office of the Mayor',
    barangay: 'Tigbawan',
    psgc: '1806103015',
    email: contacts.MAYOR_OFFICE_EMAIL,
    phones: [],
    keywords:
      'municipality executive secretary office municipal building contact',
    guides: [
      {
        label: 'Contact the municipal executive',
        path: '/government/departments/executive',
      },
      {
        label: 'Business permit renewal guidance',
        path: '/services/business/renew-permits-and-pay-local-business-taxes',
      },
    ],
    source: 'DILG officials directory',
    sourceDate: 'February 2026',
    url: 'https://docs.google.com/spreadsheets/d/1B2N5SjZEBP-29tUioFHaSk-6R_1YFGcYIkSPjuApxZw/edit',
    checked: '11 December 2026',
  },
  {
    id: 'rural-health-unit',
    name: 'Lazi Rural Health Unit and Lying-In Clinic',
    barangay: 'Tigbawan',
    psgc: '1806103015',
    email: contacts.RHU_EMAIL,
    phones: [contacts.RHU_PHONE],
    keywords:
      'rhu check-up checkup check ups maternal family planning immunization vaccine',
    guides: [
      {
        label: 'Check-ups and vaccine inquiries',
        path: '/services/health-services/get-free-check-ups-basic-medicines-and-vaccines',
      },
      {
        label: 'Maternal care inquiries',
        path: '/services/health-services/access-maternal-care-and-child-immunization',
      },
    ],
    source: 'PhilHealth clinic directory',
    sourceDate: '28 February 2026',
    url: 'https://www.philhealth.gov.ph/partners/providers/facilities/accredited/FP_022826.pdf#page=34',
    checked: '11 December 2026',
  },
  {
    id: 'community-hospital',
    name: 'Lazi Medicare Community Hospital',
    barangay: 'Nagerong',
    psgc: '1806103010',
    email: contacts.HOSPITAL_EMAIL,
    phones: [contacts.HOSPITAL_PHONE, contacts.HOSPITAL_SECOND_PHONE],
    keywords: 'health medical treatment admissions referrals',
    guides: [
      {
        label: 'Hospital and admission inquiries',
        path: '/services/health-services/go-to-the-local-hospital-for-treatment-or-confinement',
      },
    ],
    source: 'PhilHealth hospital directory',
    sourceDate: '30 September 2026',
    url: 'https://www.philhealth.gov.ph/partners/providers/facilities/accredited/HOSP_093026.pdf#page=52',
    checked:
      'Source file matched the reviewed September directory on 12 December 2026',
  },
  {
    id: 'technical-institute',
    name: 'Lazi Technical Institute',
    barangay: 'Tigbawan',
    psgc: '1806103015',
    email: contacts.LTI_EMAIL,
    phones: [contacts.LTI_PHONE],
    keywords:
      'tesda education scholarship technical vocational training course',
    guides: [
      {
        label: 'Training and scholarship inquiries',
        path: '/services/education/apply-for-local-scholarships',
      },
    ],
    source: 'TESDA institute directory',
    sourceDate: '',
    url: 'https://tesda.gov.ph/Directory/TTI',
    checked: '11 December 2026',
  },
];
