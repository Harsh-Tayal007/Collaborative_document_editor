'use client';

import { InboxNotification, InboxNotificationList } from '@liveblocks/react-ui';
import { ClientSideSuspense, useInboxNotifications } from '@liveblocks/react/suspense';
import { BellIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';

// Minimal type for Liveblocks inbox notification items.
// Extend this with real fields if you need to access them later.
type LiveInboxNotification = {
  id: string;
  // keep an index signature in case there are extra properties you don't want to type exactly
  [key: string]: any;
};

export const Inbox = () => {
  return (
    <ClientSideSuspense
      fallback={
        <>
          <Button disabled variant="ghost" className="relative" size="icon">
            <BellIcon className="size-5" />
          </Button>

          <Separator orientation="vertical" className="h-6" />
        </>
      }
    >
      <InboxMenu />
    </ClientSideSuspense>
  );
};

const InboxMenu = () => {
  const { inboxNotifications } = useInboxNotifications();

  // cast to a typed array so TS knows the item shape in map callbacks
  const notifications = inboxNotifications as LiveInboxNotification[];

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative" size="icon">
            <BellIcon className="size-5" />
            {notifications.length > 0 && (
              <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-sky-500 text-xs text-white">
                {notifications.length}
              </span>
            )}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-auto">
          {notifications.length > 0 ? (
            <InboxNotificationList>
              {notifications.map((inboxNotification: LiveInboxNotification) => (
                <InboxNotification key={inboxNotification.id} inboxNotification={inboxNotification as any} />
              ))}
            </InboxNotificationList>
          ) : (
            <div className="w-[400px] p-2 text-center text-sm text-muted-foreground">No notifications.</div>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <Separator orientation="vertical" className="h-6" />
    </>
  );
};
