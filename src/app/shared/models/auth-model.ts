import { minLength, required, schema } from '@angular/forms/signals';

export interface IAuth {
  status: boolean;
  result: JWT;
  message: string;
}

export interface JWT {
  accessToken: string;
  expiration: string;
}

export interface IAuthRequest {
  email: string;
  password: string;
}

export const initAuth: IAuthRequest = {
  email: 'juniper@ren.com',
  password: 'qwerty',
};

export const authSchema = schema<IAuthRequest>((root) => {
  (required(root.email, { message: 'E-mail is required' }),
    required(root.password, { message: 'Password is required' }),
    minLength(root.password, 6, { message: 'Minimum 6 character required' }));
});
