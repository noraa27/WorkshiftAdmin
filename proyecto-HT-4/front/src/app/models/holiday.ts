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
  @autoserializeAs(() => Date, 'start_date') startDate?: Date;

  /**
  * Starting date
  */
  @autoserializeAs(() => Date, 'end_date') endDate?: Date;

}
