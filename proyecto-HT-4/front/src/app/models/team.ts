import { autoserializeAs } from 'dcerialize';
import { User } from './user';

export class Team{
   /**
   * ID
   */
  @autoserializeAs(() => Number) id?: number;
  /**
   * Team name
   */
  @autoserializeAs(() => String) name?: string;
  /**
   * Team members
   */
  @autoserializeAs(() => Array<User>) members?: Array<User>;
  /**
     * Team members
     */
  @autoserializeAs(() => String) manager?: string;
}
