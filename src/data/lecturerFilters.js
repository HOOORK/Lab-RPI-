const initialFilters = { maxPrice: '', minExperience: '' };

function numericInput(value) {
  return typeof value === 'string' && /^\d+$/.test(value) && Number.isSafeInteger(Number(value))
    ? value
    : '';
}

export function readFilters(params) {
  return {
    maxPrice: numericInput(params.get('maxPrice')),
    minExperience: numericInput(params.get('minExperience')),
  };
}

export function filterReducer(state, action) {
  switch (action.type) {
    case 'price':
      return { ...state, maxPrice: numericInput(action.value) };
    case 'experience':
      return { ...state, minExperience: numericInput(action.value) };
    case 'reset':
      return initialFilters;
    default:
      return state;
  }
}

export function matchesFilters(lecturer, { maxPrice, minExperience }) {
  const individualTariff = lecturer.tariffs.find(tariff => tariff.startsWith('Индивидуальное занятие'));
  const amount = individualTariff?.match(/([\d\s]+)\s*₽/)?.[1];
  const price = amount ? Number(amount.replace(/\s/g, '')) : Infinity;
  const experience = Number.parseInt(lecturer.experience, 10);
  return (!maxPrice || price <= Number(maxPrice))
    && (!minExperience || experience >= Number(minExperience));
}
