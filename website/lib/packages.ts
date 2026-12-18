import npmPackage from '../../package.json';

const owner = 'https://github.com/iamtashanto';

export const packages = [
  {
    id: 'javascript', name: 'JavaScript & TypeScript', package: 'bd-geo-info', registry: 'npm',
    version: npmPackage.version, install: 'npm install bd-geo-info',
    url: 'https://www.npmjs.com/package/bd-geo-info', source: `${owner}/bd-geo-info`,
    description: 'Node.js and browser lookups, with optional React address forms and location selectors.',
    example: "import { findLocation } from 'bd-geo-info';\n\nconst district = findLocation('ঢাকা', ['district']);",
  },
  {
    id: 'dart', name: 'Dart', package: 'bd_geo_info', registry: 'pub.dev',
    version: '1.0.2', install: 'dart pub add bd_geo_info',
    url: 'https://pub.dev/packages/bd_geo_info', source: `${owner}/bd-geo-info-flutter/tree/main/packages/bd_geo_info`,
    description: 'Typed, offline geography and address validation for Dart VM, web, and Flutter.',
    example: "import 'package:bd_geo_info/bd_geo_info.dart';\n\nfinal district = findLocation('ঢাকা', types: {LocationType.district});",
  },
  {
    id: 'flutter', name: 'Flutter', package: 'bd_geo_info_flutter', registry: 'pub.dev',
    version: '1.0.1', install: 'flutter pub add bd_geo_info_flutter',
    url: 'https://pub.dev/packages/bd_geo_info_flutter', source: `${owner}/bd-geo-info-flutter/tree/main/packages/bd_geo_info_flutter`,
    description: 'Material address forms, cascading selectors, postcode picker, and Bangla autocomplete.',
    example: "import 'package:bd_geo_info_flutter/bd_geo_info_flutter.dart';\n\nAddressForm(\n  language: GeoLanguage.bn,\n  onSubmitted: (address) => print(formatAddress(address)),\n);",
  },
  {
    id: 'php', name: 'PHP & Laravel', package: 'iamtashanto/bd-geo-info-laravel', registry: 'Packagist',
    version: '1.0.2', install: 'composer require iamtashanto/bd-geo-info-laravel',
    url: 'https://packagist.org/packages/iamtashanto/bd-geo-info-laravel', source: `${owner}/bd-geo-info-laravel`,
    description: 'Standalone PHP lookups or Laravel integration with a facade and Blade components.',
    example: "<?php\nuse TAShanto\\BdGeoInfo\\GeoInfo;\n\n$district = (new GeoInfo())->findLocation('ঢাকা', types: ['district']);",
  },
  {
    id: 'python', name: 'Python', package: 'iamtashanto-bd-geo-info', registry: 'PyPI',
    version: '1.0.3', install: 'python -m pip install iamtashanto-bd-geo-info',
    url: 'https://pypi.org/project/iamtashanto-bd-geo-info/', source: `${owner}/bd-geo-info-python`,
    description: 'Standard-library-only lookups for Python services, scripts, and data analysis.',
    example: 'from bd_geo_info import find_location\n\ndistrict = find_location("ঢাকা", types={"district"})',
  },
  {
    id: 'go', name: 'Go', package: 'github.com/iamtashanto/bd-geo-info-go', registry: 'pkg.go.dev',
    version: '1.0.2', install: 'go get github.com/iamtashanto/bd-geo-info-go@v1.0.2',
    url: 'https://pkg.go.dev/github.com/iamtashanto/bd-geo-info-go', source: `${owner}/bd-geo-info-go`,
    description: 'Embedded data and typed lookups for Go services, jobs, and command-line tools.',
    example: 'import geo "github.com/iamtashanto/bd-geo-info-go"\n\ndistrict := geo.FindLocation("ঢাকা", geo.DistrictType)',
  },
] as const;
