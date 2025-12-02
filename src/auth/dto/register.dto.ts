import { Role } from 'src/enums/role.enum';
export class RegisterDto {
  email: string;
  password: string;
  name?: string;
  role?: Role;
}
