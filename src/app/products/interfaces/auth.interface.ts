import { User } from '../../admin-dashboard/auth/interfaces/user.interface';

export interface Auth {
  user: User;
  token: string;
}
