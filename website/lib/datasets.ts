import snapshot from '../../audit/snapshot.json';

export { snapshot };

export const auditUrl = 'https://github.com/iamtashanto/bd-geo-info/blob/main/audit/2026-12-18.md';
export const datasetFiles = [
  { file: 'bd-divisions.json', title: 'Divisions', description: 'Bilingual names, IDs, and representative coordinates.', count: snapshot.counts.divisions },
  { file: 'bd-districts.json', title: 'Districts', description: 'Names, division IDs, and representative coordinates.', count: snapshot.counts.districts },
  { file: 'bd-upazilas.json', title: 'Subdistricts', description: 'Official upazilas and additional thana lookup entries, grouped by district ID.', count: snapshot.counts.subdistrict_records },
  { file: 'unions.json', title: 'Unions', description: 'Union names and IDs, grouped by upazila ID.', count: snapshot.counts.unions },
  { file: 'bd-postcodes.json', title: 'Postcodes', description: 'Four-digit codes with representative post offices and administrative associations.', count: snapshot.counts.postal_codes },
  { file: 'bd-places.json', title: 'Named places', description: 'Points for villages, towns, markets, and landmarks, grouped by parent area.', count: snapshot.counts.places },
] as const;
