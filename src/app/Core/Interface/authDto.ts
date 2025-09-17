export interface AuthDto {
  userName: string;
  email: string;
  token: string;
  refreshToken: string;
  IsAuthenticated: boolean;
  lastLogin: Date;
  refreshTokenExpiration: Date;
}

