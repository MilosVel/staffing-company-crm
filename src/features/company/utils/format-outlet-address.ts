export function formatOutletAddress(outletDetails: {
  country: string;
  state: string;
  city: string;
  zip: string;
  street: string;
  street_number: string;
}): string {
  const { street_number, street, city, state, country, zip } = outletDetails;

  if (!street_number && !street && !city && !state && !country && !zip) {
    return '';
  }
  return `${street_number} ${street}, ${city}, ${state}, ${country} ${zip}`;
}
