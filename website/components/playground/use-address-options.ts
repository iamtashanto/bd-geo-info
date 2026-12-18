'use client';

import { useEffect, useState } from 'react';
import { getDistricts, getDivisions, getUnions, getUpazilas } from 'bd-geo-info';

type Language = 'en' | 'bn';
type Option = { value: string; label: string };
type Loader = (parent: string, language: Language) => Promise<Option[]>;
const loadDivisions: Loader = (_parent, language) => getDivisions(language);

function useOptions(load: Loader, parent: string, language: Language) {
  const [result, setResult] = useState<{ parent: string; language: Language; options: Option[] }>();

  useEffect(() => {
    if (!parent) return;
    let active = true;
    load(parent, language).then((options) => {
      if (active) setResult({ parent, language, options });
    }, () => {
      if (active) setResult({ parent, language, options: [] });
    });
    return () => { active = false; };
  }, [load, parent, language]);

  const current = parent && result?.parent === parent && result.language === language ? result : undefined;
  return { options: current?.options ?? [], loading: Boolean(parent && !current) };
}

export function useAddressOptions(language: Language) {
  const [division, setDivision] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [union, setUnion] = useState('');
  const divisions = useOptions(loadDivisions, 'all', language);
  const districts = useOptions(getDistricts, division, language);
  const upazilas = useOptions(getUpazilas, district, language);
  const unions = useOptions(getUnions, upazila, language);

  function changeUpazila(value: string) {
    setUpazila(value);
    setUnion('');
  }
  function changeDistrict(value: string) {
    setDistrict(value);
    changeUpazila('');
  }
  function changeDivision(value: string) {
    setDivision(value);
    changeDistrict('');
  }

  return {
    division, district, upazila, union,
    setDivision: changeDivision, setDistrict: changeDistrict, setUpazila: changeUpazila, setUnion,
    divisions: divisions.options, districts: districts.options, upazilas: upazilas.options, unions: unions.options,
    loading: { divisions: divisions.loading, districts: districts.loading, upazilas: upazilas.loading, unions: unions.loading },
  };
}
