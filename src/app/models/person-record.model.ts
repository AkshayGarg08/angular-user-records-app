export interface PersonRecord {
    id: string;
    name: string;
    language: string;
    bio: string;
    version: number;

    [key: string]: string | number;
  }