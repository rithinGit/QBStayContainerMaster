//https://chatgpt.com/c/684a6788-be6c-8000-8aec-ccfbaeb8cb22
//import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

//export const locationFilterAtom = atom([]);
export const locationFilterAtom = atomWithStorage('locationFilter', []);