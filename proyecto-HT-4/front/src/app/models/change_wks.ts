import { autoserializeAs } from 'dcerialize';

export class ChangeWKSRequest{

  /**
   * ID
  */
  @autoserializeAs(() => Number) id?: number;

  /**
   * user ID requester
  */
  @autoserializeAs(() => Number) user_id_requester?: number;

  /**
   * Date
  */
  @autoserializeAs(() => String, 'date') date?: string;

  /**
   * Old workshift
  */
  @autoserializeAs(() => String, 'wks_old') wks_old?: string;

  /**
   * New workshift
  */
  @autoserializeAs(() => String, 'wks_new') wks_new?: string;

  /**
  * status
  */
   @autoserializeAs(() => String, 'status') status?: string;

}
