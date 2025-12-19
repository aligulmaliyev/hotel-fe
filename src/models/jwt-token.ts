import type { UserRole } from "@/common/enums/UserRole";

export interface IJwtPayload {
  username: string;
  email: string;
  sub: number;
  roles: UserRole[];
  userType: string;
  hotelId: number;
  iat: number;
  exp: number;
}