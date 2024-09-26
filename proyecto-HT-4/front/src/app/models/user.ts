import { autoserializeAs } from 'dcerialize';
import { Role } from './roles.type';

export interface User {
  user_name: string;
  role: Role;
}

export class User{
   /**
   * ID
   */
  @autoserializeAs(() => Number) id?: number;

  /**
   * DNI
   */
  @autoserializeAs(() => Number) dni?: number;

  /**
   * User name
   */
  @autoserializeAs(() => String) name?: string;

  /**
   * User last name
   */
  @autoserializeAs(() => String, 'lastName') lastName?: string;

  /**
   * User last name
   */
  @autoserializeAs(() => String, 'username') username?: string;

  /**
   * User date of birth
   */
  @autoserializeAs(() => Date, 'dateOfBirth') dateOfBirth?: Date;

  /**
   * User Email
   */
  @autoserializeAs(() => String, 'mail') mail?: string;

  /**
   * User phone
   */
  @autoserializeAs(() => Number) phone?: number;
}
