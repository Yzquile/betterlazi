import contacts from './publicContacts.json';

export const hotlines = [
  { label: 'Police', numbers: [contacts.POLICE_PHONE] },
  { label: 'Fire station', numbers: [contacts.FIRE_PHONE] },
  { label: 'MDRRMO rescue', numbers: [contacts.RESCUE_PHONE] },
  {
    label: 'Medicare hospital',
    numbers: [contacts.HOSPITAL_PHONE, contacts.HOSPITAL_SECOND_PHONE],
  },
].map(contact => ({
  ...contact,
  numbers: contact.numbers.filter(Boolean).map(number => ({
    number,
    href: 'tel:+63' + number.replace(/\D/g, '').slice(1),
  })),
}));
