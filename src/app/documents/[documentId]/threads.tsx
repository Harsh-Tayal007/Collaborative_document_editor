import { AnchoredThreads, FloatingComposer, FloatingThreads } from '@liveblocks/react-tiptap';
import { ClientSideSuspense, useThreads } from '@liveblocks/react/suspense';

// Use `any` for editor prop to avoid third-party type mismatch that breaks the build.
// Runtime behaviour is unchanged.
export const Threads = ({ editor }: { editor: any | null }) => {
  return (
    <ClientSideSuspense fallback={null}>
      <ThreadsList editor={editor} />
    </ClientSideSuspense>
  );
};

const ThreadsList = ({ editor }: { editor: any | null }) => {
  const { threads } = useThreads({ query: { resolved: false } });

  return (
    <>
      <div className="anchored-threads">
        {/* cast to any so type mismatch between tiptap and liveblocks doesn't fail the build */}
        <AnchoredThreads editor={editor as any} threads={threads} />
      </div>

      <FloatingThreads editor={editor as any} threads={threads} className="floating-threads" />

      <FloatingComposer editor={editor as any} className="floating-composer" />
    </>
  );
};
