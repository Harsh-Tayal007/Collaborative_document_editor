'use client';

import { ClientSideSuspense, useOthers, useSelf } from '@liveblocks/react/suspense';
import { Separator } from '@/components/ui/separator';

const AVATAR_SIZE = 36;

type OtherUser = {
  connectionId?: string;
  info?: {
    avatar?: string | null;
    name?: string | null;
  };
};

export const Avatars = () => {
  return (
    <ClientSideSuspense fallback={null}>
      <AvatarStack />
    </ClientSideSuspense>
  );
};

const AvatarStack = () => {
  // cast to a concrete type so TS knows the shape
  const users = useOthers() as OtherUser[];
  const currentUser = useSelf();

  if (!users || users.length === 0) return null;

  return (
    <>
      <div className="flex items-center">
        {currentUser && (
          <div className="relative ml-2">
            <Avatar src={currentUser.info?.avatar ?? ''} name="You" />
          </div>
        )}

        <div className="flex">
          {users.map((u, i) => {
            const connectionId = u.connectionId ?? String(i); // fallback key
            const info = u.info ?? {};
            return <Avatar key={connectionId} src={info.avatar ?? ''} name={info.name ?? ''} />;
          })}
        </div>
      </div>

      <Separator orientation="vertical" className="h-6" />
    </>
  );
};

interface AvatarProps {
  src: string;
  name: string;
}

const Avatar = ({ src, name }: AvatarProps) => {
  // optional placeholder (simple colored circle) if src is empty
  const hasSrc = Boolean(src);
  return (
    <div
      className="group relative -ml-2 flex shrink-0 place-content-center rounded-full border-4 border-white bg-gray-400"
      style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
    >
      <div className="absolute top-full z-10 mt-2.5 whitespace-nowrap rounded-lg bg-black px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
        {name}
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      {hasSrc ? (
        <img alt={name} src={src} className="w-full h-full rounded-full" />
      ) : (
        // fallback: initials or empty circle
        <div className="flex w-full h-full items-center justify-center rounded-full bg-slate-600 text-xs text-white">
          {name ? name.charAt(0).toUpperCase() : ''}
        </div>
      )}
    </div>
  );
};
