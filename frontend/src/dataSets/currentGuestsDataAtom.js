import { atomWithStorage } from 'jotai/utils';

export const currentGuestsDataAtom = atomWithStorage('guestsSelected', {
    rooms: 0,
    adults: 0,
    children: 0,
    infants: 0,
    pets: 0,
});