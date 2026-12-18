import npmPackage from '../../package.json';
import { snapshot } from './datasets';

export const packageInfo = {
  name: 'bd-geo-info',
  version: npmPackage.version,
  description:
    'Bangladesh geo address library — division, district, upazila (thana), union, village, postal code and place lookup with Bangla/English names.',
  license: 'MIT',
  author: 'TA Shanto',
  authorEmail: 'iamtashanto@gmail.com',
  authorUrl: 'https://tashanto.com',
  github: 'https://github.com/iamtashanto/bd-geo-info',
  issues: 'https://github.com/iamtashanto/bd-geo-info/issues',
  npm: 'https://www.npmjs.com/package/bd-geo-info',
  homepage: 'https://bdgeoinfo.tashanto.com/',
  stats: {
    divisions: snapshot.counts.divisions,
    districts: snapshot.counts.districts,
    upazilas: snapshot.counts.subdistrict_records,
    unions: snapshot.counts.unions,
    postcodes: snapshot.counts.postal_codes,
    places: snapshot.counts.places,
  },
};

