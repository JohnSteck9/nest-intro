export interface CreateProfileDto {
  name: string;
  email: string;
  age: number;
  location: string;
}

export interface UpdateProfileDto {
  name?: string;
  email?: string;
  age?: number;
  location?: string;
}
