import districtsData from '../../src/data/bd-districts.json';
import divisionsData from '../../src/data/bd-divisions.json';
import postalData from '../../src/data/bd-postcodes.json';

export type PostalOffice = (typeof postalData.postcodes)[number];

const districtSpellings: Record<string, string> = {
  Barisal: 'Barishal',
  Bogra: 'Bogura',
  Chittagong: 'Chattogram',
  Comilla: 'Cumilla',
  Jessore: 'Jashore',
};

export const postalDistricts = districtsData.districts.map((district) => {
  const displayName = districtSpellings[district.name] ?? district.name;
  const slug = displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return { ...district, displayName, slug };
}).sort((a, b) => a.displayName.localeCompare(b.displayName, 'en'));

export const postalDivisions = divisionsData.divisions;
export const postalOffices = [...postalData.postcodes].sort((a, b) => a.postCode.localeCompare(b.postCode));
