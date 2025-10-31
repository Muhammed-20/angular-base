import { User } from "@auth/domain/entities/user.entities";

export interface AuthResponse {
  user: User;
  accessToken: string;
}
