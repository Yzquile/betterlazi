import contacts from './publicContacts.json' with { type: 'json' };

export interface DirectoryGuide {
  label: string;
  path: string;
}

export interface DirectoryOffice {
  id: string;
  name: string;
  shortName?: string;
  description?: string;
  icon?: string;
  isMunicipalOffice?: boolean;
  barangay: string;
  psgc: string;
  email?: string;
  phones: string[];
  keywords: string;
  guides: DirectoryGuide[];
  source?: string;
  sourceDate?: string;
  url?: string;
  checked?: string;
  note?: string;
}

const existingOffices: DirectoryOffice[] = [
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

export const municipalOffices: DirectoryOffice[] = [
  {
    id: 'municipal-mayor-office',
    name: 'Office of the Municipal Mayor',
    shortName: 'OMM',
    description:
      'Executive supervision, policy direction, and citizen assistance for the Municipality of Lazi.',
    icon: 'ChartNoAxesCombined',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords: 'mayor executive administration civic affairs municipal hall',
    guides: [
      {
        label: 'Business permits and local government services',
        path: '/services/business/renew-permits-and-pay-local-business-taxes',
      },
    ],
  },
  {
    id: 'municipal-planning-development-office',
    name: 'Municipal Planning and Development Office',
    shortName: 'MPDC',
    description:
      'Land-use planning, zoning coordination, development plans, and municipal statistics.',
    icon: 'ChartNoAxesCombined',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords: 'mpdc planning development zoning land use municipal statistics',
    guides: [
      {
        label: 'Land-use planning and zoning',
        path: '/services/housing-land-use',
      },
    ],
  },
  {
    id: 'municipal-engineering-office',
    name: 'Municipal Engineering Office',
    shortName: 'MEO',
    description:
      'Local infrastructure, roads, public works, and municipal engineering concerns.',
    icon: 'Construction',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords:
      'meo engineering roads infrastructure public works building permits',
    guides: [
      {
        label: 'Infrastructure and public works',
        path: '/services/infrastructure-public-works',
      },
    ],
  },
  {
    id: 'municipal-budget-office',
    name: 'Municipal Budget Office',
    shortName: 'MBO',
    description:
      'Municipal budget preparation, appropriations, and fiscal planning support.',
    icon: 'PhilippinePeso',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords: 'mbo municipal budget appropriations fiscal planning',
    guides: [{ label: 'Government records', path: '/government' }],
  },
  {
    id: 'office-vice-mayor-sb-secretariat',
    name: 'Office of the Vice Mayor and SB Secretariat',
    shortName: 'OVM / SB',
    description:
      'Supports the Vice Mayor and Sangguniang Bayan with legislative records and public documents.',
    icon: 'FileText',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords: 'ovm vice mayor sanggunian bayan secretariat legislative records',
    guides: [
      {
        label: 'Sangguniang Bayan members',
        path: '/government/departments/legislative',
      },
    ],
  },
  {
    id: 'dilg-lazi',
    name: 'Department of the Interior and Local Government',
    shortName: 'DILG',
    description:
      'Local government supervision, governance coordination, and municipal administration support.',
    icon: 'Landmark',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords: 'dilg interior local government governance administration',
    guides: [
      { label: 'Government departments', path: '/government/departments' },
    ],
  },
  {
    id: 'municipal-social-welfare-development-office',
    name: 'Municipal Social Welfare and Development Office',
    shortName: 'MSWD',
    description:
      'Social protection, family assistance, senior citizen, PWD, and welfare programs.',
    icon: 'HeartHandshake',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords: 'mswd social welfare pwd senior citizen assistance',
    guides: [
      { label: 'Social welfare services', path: '/services/social-welfare' },
    ],
  },
  {
    id: 'municipal-accounting-office',
    name: 'Municipal Accounting Office',
    shortName: 'Accounting Office',
    description:
      'Municipal books, vouchers, financial reporting, and accounting services.',
    icon: 'Calculator',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords: 'accounting financial reporting audit municipal books vouchers',
    guides: [{ label: 'Government records', path: '/government' }],
  },
  {
    id: 'municipal-treasurers-office',
    name: "Municipal Treasurer's Office",
    shortName: 'Treasurer',
    description:
      'Tax collection, community tax certificates, business taxes, and municipal receipts.',
    icon: 'PhilippinePeso',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords: 'treasurer taxes cedula business tax municipal payments',
    guides: [
      {
        label: 'Business permits and local taxes',
        path: '/services/business/renew-permits-and-pay-local-business-taxes',
      },
    ],
  },
  {
    id: 'municipal-assessors-office',
    name: "Municipal Assessor's Office",
    shortName: 'Assessor',
    description:
      'Property assessment, tax declarations, land records, and ownership references.',
    icon: 'House',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords: 'assessor property tax declaration land records valuation',
    guides: [
      { label: 'Housing and land use', path: '/services/housing-land-use' },
    ],
  },
  {
    id: 'human-resource-civil-registry-office',
    name: 'Human Resource Management Office (Civil Registry)',
    shortName: 'HRMO / Civil Registry',
    description:
      'Personnel administration and civil registry coordination for municipal records.',
    icon: 'ContactRound',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords:
      'hrmo human resources civil registry birth marriage death records',
    guides: [{ label: 'Civil documents', path: '/services/civil-documents' }],
  },
  {
    id: 'land-tax-extension',
    name: "Land Tax Extension, Treasurer's Office",
    shortName: 'Land Tax',
    description:
      'Treasurer’s Office extension for land tax and real property payment concerns.',
    icon: 'PhilippinePeso',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords: 'land tax real property treasurer extension payment',
    guides: [
      { label: 'Housing and land use', path: '/services/housing-land-use' },
    ],
  },
  {
    id: 'osca-lazi',
    name: 'Office for Senior Citizens Affairs',
    shortName: 'OSCA',
    description:
      'Senior citizen identification, benefits, assistance, and program coordination.',
    icon: 'HeartHandshake',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords: 'osca senior citizen benefits assistance id',
    guides: [
      { label: 'Social welfare services', path: '/services/social-welfare' },
    ],
  },
  {
    id: 'bfp-lazi',
    name: 'Bureau of Fire Protection',
    shortName: 'BFP',
    description:
      'Fire prevention, emergency response, and public safety services.',
    icon: 'Flame',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords: 'bfp fire protection emergency safety hotline',
    guides: [
      {
        label: 'Disaster preparedness and hotlines',
        path: '/services/disaster-preparedness',
      },
    ],
  },
  {
    id: 'pnp-lazi',
    name: 'Lazi Municipal Police Station',
    shortName: 'PNP',
    description: 'Police assistance, public safety, and emergency response.',
    icon: 'ShieldAlert',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    email: contacts.POLICE_EMAIL,
    phones: [contacts.POLICE_PHONE],
    keywords: 'pnp police public safety emergency assistance',
    guides: [
      {
        label: 'Police contact and source notes',
        path: '/services/disaster-preparedness/police-contact',
      },
    ],
  },
  {
    id: 'coast-guard-lazi',
    name: 'Philippine Coast Guard',
    shortName: 'Coast Guard',
    description:
      'Maritime safety, rescue coordination, and coastal emergencies.',
    icon: 'Ship',
    isMunicipalOffice: true,
    barangay: 'Lazi',
    psgc: '1806103000',
    phones: [],
    keywords: 'coast guard maritime rescue emergency port safety',
    guides: [
      {
        label: 'Disaster preparedness and hotlines',
        path: '/services/disaster-preparedness',
      },
    ],
  },
  {
    id: 'ldrrmo-lazi',
    name: 'Local Disaster Risk Reduction and Management Office',
    shortName: 'LDRRMO',
    description:
      'Local disaster preparedness, hazard information, emergency response, and risk reduction.',
    icon: 'TriangleAlert',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [contacts.RESCUE_PHONE],
    keywords: 'ldrrmo disaster risk reduction emergency hazard rescue',
    guides: [
      {
        label: 'Disaster preparedness',
        path: '/services/disaster-preparedness',
      },
    ],
  },
  {
    id: 'department-of-agriculture-lazi',
    name: 'Department of Agriculture',
    shortName: 'Agriculture',
    description:
      'Agricultural extension, farmer support, fisheries, and local food production programs.',
    icon: 'Wheat',
    isMunicipalOffice: true,
    barangay: 'Lazi',
    psgc: '1806103000',
    phones: [],
    keywords: 'agriculture farmers fisheries irrigation crops livelihood',
    guides: [
      {
        label: 'Agriculture and fisheries services',
        path: '/services/agriculture-fisheries',
      },
    ],
  },
  {
    id: 'rural-health-unit',
    name: 'Lazi Rural Health Unit and Lying-In Clinic',
    shortName: 'RHU',
    description:
      'Primary healthcare, maternal care, immunization, and public health programs.',
    icon: 'HeartPulse',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    email: contacts.RHU_EMAIL,
    phones: [contacts.RHU_PHONE],
    keywords: 'rhu health clinic maternal care immunization vaccines',
    guides: [
      {
        label: 'Health services',
        path: '/services/health-services',
      },
    ],
  },
  {
    id: 'comelec-lazi',
    name: 'Commission on Elections',
    shortName: 'COMELEC',
    description:
      'Voter registration, election information, and local election administration.',
    icon: 'Vote',
    isMunicipalOffice: true,
    barangay: 'Tigbawan',
    psgc: '1806103015',
    phones: [],
    keywords: 'comelec elections voter registration local election',
    guides: [{ label: 'Government information', path: '/government' }],
  },
];

export const offices: DirectoryOffice[] = [
  ...existingOffices,
  ...municipalOffices.filter(
    municipalOffice =>
      !existingOffices.some(office => office.id === municipalOffice.id)
  ),
];
