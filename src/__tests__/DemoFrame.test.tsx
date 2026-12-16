import { act, render, screen } from '@testing-library/react';
import DemoFrame from '@/components/DemoFrame';
import { findDemo, PREVIEW_DRAFT_MESSAGE, PREVIEW_READY_MESSAGE } from '@/lib/demos';

const INVITATION = 'http://templates.test';

beforeEach(() => {
  process.env.NEXT_PUBLIC_INVITATION_URL = INVITATION;
});

function dispatchMessage(source: MessageEventSource | null, type: string) {
  act(() => {
    window.dispatchEvent(new MessageEvent('message', { source, data: { type } }));
  });
}

it('loads the demo page and answers the ready message with the mock invitation', () => {
  const demo = findDemo('boda-rustica')!;
  render(<DemoFrame demoId={demo.id} />);

  const frame = screen.getByTitle(`Vista previa: ${demo.title}`) as HTMLIFrameElement;
  expect(frame.src).toBe(`${INVITATION}/demo-boda-rustica?preview_guest=Familia+Invitae`);

  const postMessage = jest.spyOn(frame.contentWindow!, 'postMessage').mockImplementation(() => {});
  dispatchMessage(frame.contentWindow, PREVIEW_READY_MESSAGE);

  expect(postMessage).toHaveBeenCalledWith(
    { type: PREVIEW_DRAFT_MESSAGE, invitation: demo.invitation },
    INVITATION,
  );
  expect((demo.invitation!.metadata as { design: string }).design).toBe('rustic');
});

it('ignores ready messages that do not come from the demo frame', () => {
  render(<DemoFrame demoId="boda-clasica" />);
  const frame = screen.getByTitle('Vista previa: Boda clásica') as HTMLIFrameElement;
  const postMessage = jest.spyOn(frame.contentWindow!, 'postMessage').mockImplementation(() => {});

  dispatchMessage(window, PREVIEW_READY_MESSAGE);

  expect(postMessage).not.toHaveBeenCalled();
});
