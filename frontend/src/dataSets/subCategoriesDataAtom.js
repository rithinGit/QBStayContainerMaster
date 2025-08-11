// store/subCategoriesAtom.js
//import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

//export const subCategoriesAtom = atom([]);
export const subCategoriesAtom = atomWithStorage('subcategoryList', []);