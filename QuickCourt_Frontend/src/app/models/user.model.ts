export enum Role {
  User = 'USER',
  FacilityOwner = 'FACILITY_OWNER',
  Admin = 'ADMIN'
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  role: Role;
  avatar?: string;
}