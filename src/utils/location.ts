import divisionsData from '../data/bd-divisions.json';
import districtsData from '../data/bd-districts.json';
import type { AddressFormData } from '../types/index.js';
import type { AddressValidationResult, Coordinates, LocationSearchResult } from '../types/search.js';
import { matchExactLocations } from './searchLocations.js';

export function validateAddress(data: AddressFormData): AddressValidationResult {
  const errors: AddressValidationResult['errors'] = {};
  let selected: LocationSearchResult | undefined;
  for (const type of ['division', 'district', 'upazila', 'union'] as const) {
    const value = String(data[type] ?? '');
    if (!value.trim()) continue;

    const matches = matchExactLocations(value, type);
    const parent = selected;
    const match = matches.find((area) => !parent ||
      (parent.type === 'division' && area.divisionId === parent.id) ||
      (parent.type === 'district' && area.districtId === parent.id) ||
      (parent.type === 'upazila' && area.upazilaId === parent.id),
    );

    if (match) selected = match;
    else if (matches.length === 0) errors[type] = `Unknown ${type}: ${value}`;
    else errors[type] = `${type} does not belong to the selected ${parent?.type}`;
  }

  const code = String(data.postCode ?? '');
  if (code.trim()) {
    const offices = matchExactLocations(code, 'postcode');
    const division = selected?.type === 'division' ? selected.id : selected?.divisionId;
    const district = selected?.type === 'district' ? selected.id : selected?.districtId;
    if (!/^[0-9]{4}$/.test(code)) {
      errors.postCode = 'Postcode must contain exactly 4 digits';
    } else if (offices.length === 0) {
      errors.postCode = `Unknown postcode: ${code}`;
    } else if (!offices.some((office) =>
      (!division || office.divisionId === division) && (!district || office.districtId === district),
    )) {
      errors.postCode = 'Postcode does not belong to the selected area';
    }
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export async function validateAddressAsync(data: AddressFormData): Promise<AddressValidationResult> {
  return validateAddress(data);
}

export function distanceBetween(a: Coordinates, b: Coordinates): number {
  const earthRadiusKm = 6371;
  const latitudeDelta = ((b.latitude - a.latitude) * Math.PI) / 180;
  const longitudeDelta = ((b.longitude - a.longitude) * Math.PI) / 180;
  const haversine = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos((a.latitude * Math.PI) / 180) * Math.cos((b.latitude * Math.PI) / 180) * Math.sin(longitudeDelta / 2) ** 2;
  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

export async function distanceBetweenAsync(a: Coordinates, b: Coordinates): Promise<number> {
  return distanceBetween(a, b);
}

export function findNearestLocation(coordinates: Coordinates, types: Array<'division' | 'district'> = ['division', 'district']): LocationSearchResult | undefined {
  const candidates: Array<LocationSearchResult & Coordinates> = types.flatMap((type) => {
    const source = type === 'division' ? divisionsData.divisions : districtsData.districts;
    return source.map((item) => ({
      id: item.id, type, name: item.name, bn_name: item.bn_name,
      latitude: Number(item.lat), longitude: Number(item.long), path: [item.name],
    }));
  }).filter((item) => Number.isFinite(item.latitude) && Number.isFinite(item.longitude));
  return candidates.sort((a, b) => distanceBetween(coordinates, a) - distanceBetween(coordinates, b))[0];
}

export async function findNearestLocationAsync(
  coordinates: Coordinates,
  types: Array<'division' | 'district'> = ['division', 'district'],
): Promise<LocationSearchResult | undefined> {
  return findNearestLocation(coordinates, types);
}
