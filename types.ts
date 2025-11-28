
export interface NoticeData {
  photo: string | null;
  deathDate: string;
  name: string;
  age: string;
  nativeVillage: string;
  currentResidence: string;
  address: string;
  familyDetails: string;
  funeralDetails: string;
}

export const INITIAL_DATA: NoticeData = {
  photo: null,
  deathDate: '',
  name: '',
  age: '',
  nativeVillage: '',
  currentResidence: '',
  address: '',
  familyDetails: '',
  funeralDetails: ''
};
