import { Time } from '@angular/common';
import { autoserializeAs } from 'dcerialize';

export class Workshift{
   /**
   * ID
   */
  @autoserializeAs(() => Number) id?: number;

  /**
   * DNI
   */
  @autoserializeAs(() => Number) user_id?: number;

  /**
   * User name
   */
  @autoserializeAs(() => String) name?: string;

  /**
   * User last name
   */
  @autoserializeAs(() => String, 'starting_hour') startingHour?: Time;

  /**
   * User date of birth
   */
  @autoserializeAs(() => Date, 'ending_hour') endingHour?: Time;
}