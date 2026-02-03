
export enum UserRole {
  CANDIDATE = 'CANDIDATE',
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN'
}

export interface Candidate {
  id: string;
  registrationNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
  whatsApp: string;
  bacSeries: string;
  major: 'Management' | 'Systèmes d\'Information';
  status: 'pending' | 'validated' | 'admitted' | 'rejected';
  isConfirmed: boolean; // Nouveau: l'étudiant a validé son dossier
  documents: {
    bac: boolean;
    cv: boolean;
    photo: boolean;
  };
  results?: {
    maths: number;
    french: number;
    logic: number;
    average: number;
  };
  room?: string;
}

export interface AppConfig {
  contestDate: string;
  availableMajors: string[];
  maxCapacity: number;
}
