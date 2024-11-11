import { autoserializeAs } from 'dcerialize';

export class HolidayRequest{

  /**
   * ID
  */
  @autoserializeAs(() => Number) id?: number;

  /**
   * user ID requester
  */
  @autoserializeAs(() => Number) user_id?: number;

  /**
   * start date
  */
  @autoserializeAs(() => String, 'start_date') start_time?: string;

  /**
   * end date
  */
  @autoserializeAs(() => String, 'end_date') end_time?: string;

  /**
  * status
  */
   @autoserializeAs(() => String, 'hr_status') hr_status?: string;

 /**
   * user name
  */
  @autoserializeAs(() => String) user_name?: string;

}
