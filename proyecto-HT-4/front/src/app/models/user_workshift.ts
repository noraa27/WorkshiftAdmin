import { Time } from '@angular/common';
import { autoserializeAs } from 'dcerialize';

export class UserWorkshift{
   /**
   * ID
   */
  @autoserializeAs(() => Number) wks_id?: number;

  /**
   * DNI
   */
  @autoserializeAs(() => Number) user_id?: number;

  /**
   * User name
   */
  @autoserializeAs(() => String) date?: Date;

}
