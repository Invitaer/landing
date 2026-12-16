'use client';

import { useEffect, useRef, useState } from 'react';
import {
  demoFrameUrl,
  findDemo,
  PREVIEW_DRAFT_MESSAGE,
  PREVIEW_READY_MESSAGE,
} from '@/lib/demos';
import { invitationUrl } from '@/lib/urls';

/**
 * Shows a design with mock data through the templates app's live preview: the
 * page announces it is ready and renders the draft it gets back instead of the
 * stored invitation, so demos need no event in the database.
 */
export default function DemoFrame({ demoId }: { demoId: string }) {
  const demo = findDemo(demoId);
  const frameRef = useRef<HTMLIFrameElement>(null);
  // Resolved after mount: the fallback depends on the current host, and
  // resolving it during render would differ between server and client.
  const [base, setBase] = useState<string | null>(null);

  useEffect(() => setBase(invitationUrl()), []);

  useEffect(() => {
    if (!base || !demo?.invitation) return undefined;
    const targetOrigin = new URL(base).origin;
    const onMessage = (event: MessageEvent) => {
      const frameWindow = frameRef.current?.contentWindow;
      if (!frameWindow || event.source !== frameWindow) return;
      if (event.data?.type !== PREVIEW_READY_MESSAGE) return;
      frameWindow.postMessage(
        { type: PREVIEW_DRAFT_MESSAGE, invitation: demo.invitation },
        targetOrigin,
      );
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [base, demo]);

  if (!demo?.invitation || !base) return null;

  return (
    <iframe
      ref={frameRef}
      title={`Vista previa: ${demo.title}`}
      src={demoFrameUrl(base, demo)}
      className="h-full w-full border-0"
    />
  );
}
