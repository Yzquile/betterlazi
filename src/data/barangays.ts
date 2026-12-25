import boundaries from './lazi-boundaries.json';
import schools from './schools.json';

export type Barangay = (typeof boundaries.features)[number]['properties'] & {
  psgc: string;
  name: string;
  population: number;
};

export const barangays = boundaries.features.map(feature => {
  const barangay = feature.properties as Barangay;
  return {
    ...barangay,
    schools: schools.schools.filter(school => school.psgc === barangay.psgc),
  };
});

export type BarangayRecord = (typeof barangays)[number];

export const barangaySource = boundaries.source;
