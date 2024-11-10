import { autoserializeAs } from 'dcerialize';

export class Holiday{
   /**
   * ID
   */
  @autoserializeAs(() => Number) id?: number;

  /**
   * DNI
   */
  @autoserializeAs(() => Number) user_id?: number;

  /**
  * Starting date
  */
  @autoserializeAs(() => Date, 'start_date') start_date?: Date;

  /**
  * Starting date
  */
  @autoserializeAs(() => Date, 'end_date') end_date?: Date;

}
