import { autoserializeAs, autoserializeAsArray, deserializeAs, serializeAs } from 'dcerialize';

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
  @autoserializeAs(() => String, 'last_name') lastName?: string;

  /**
   * User date of birth
   */
  @autoserializeAs(() => Date, 'date_of_birth') dateOfBirth?: Date;

  /**
   * User Email
   */
  @autoserializeAs(() => String, 'mail') mail?: string;

  /**
   * User phone
   */
  @autoserializeAs(() => Number) phone?: number;
}