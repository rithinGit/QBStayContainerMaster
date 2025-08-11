// store/subCategoriesAtom.js
//import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

//export const currentUserSelectionFilterAtom = atom({});
export const currentUserSelectionFilterAtom = atomWithStorage('selectedFilter', []);