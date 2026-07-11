import type { Notification } from '../../../shared/types';

/**
 * Repository contract for notification persistence operations.
 */
export interface INotificationRepository {
  /** Lists notifications for a recipient. */
  listByRecipient(recipientId: string): Promise<Notification[]>;
  /** Marks a notification as read. */
  markAsRead(id: string): Promise<Notification>;
  /** Creates a new notification record. */
  create(input: Notification): Promise<Notification>;
}
