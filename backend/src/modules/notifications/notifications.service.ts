import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  scheduleDeadlineReminder(userId: string, deadline: string) {
    this.logger.log(`Reminder queued for ${userId} before ${deadline}`);
    return { queued: true, deadline };
  }
}
