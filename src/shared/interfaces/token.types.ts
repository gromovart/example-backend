import { JwtPayload } from 'jsonwebtoken';

interface TokenPayloadUserData {
  id: string;
  email: string;
}

export interface TokenPyaload extends JwtPayload {
  data: TokenPayloadUserData;
}
