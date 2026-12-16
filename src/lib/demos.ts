import wedding from '@/mocks/wedding.json';
import xv from '@/mocks/xv.json';

/** The invitation payload the templates app renders (InvitationDto). */
export interface Invitation {
  metadata: { slug: string; eventType: string; language: string; design?: string };
  sections: unknown[];
  [key: string]: unknown;
}

export interface Demo {
  id: string;
  title: string;
  eventLabel: string;
  description: string;
  image: string;
  accent: string;
  /** Mock invitation; null while the event type has no design yet. */
  invitation: Invitation | null;
}

/**
 * Builds a demo payload from a seed. `eventType` and `design` must exist in
 * `templates/src/designs/registry.js`, or the templates app shows "not found".
 */
function demoInvitation(seed: Invitation, id: string, design: string): Invitation {
  return { ...seed, metadata: { ...seed.metadata, slug: `demo-${id}`, design } };
}

export const DEMOS: Demo[] = [
  {
    id: 'boda-clasica',
    title: 'Boda clásica',
    eventLabel: 'Boda',
    description: 'Elegante y atemporal: tipografía serif, tonos marfil y detalles dorados.',
    image:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=900&auto=format&fit=crop',
    accent: '#c9a96e',
    invitation: demoInvitation(wedding, 'boda-clasica', 'classic'),
  },
  {
    id: 'boda-rustica',
    title: 'Boda rústica',
    eventLabel: 'Boda',
    description: 'Madera, papel kraft y vegetación, con un sobre que se abre al entrar.',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=900&auto=format&fit=crop',
    accent: '#8a6a43',
    invitation: demoInvitation(wedding, 'boda-rustica', 'rustic'),
  },
  {
    id: 'xv-anos',
    title: 'XV años',
    eventLabel: 'XV años',
    description: 'Romántica y brillante, con corte de honor, vals y cuenta regresiva.',
    image:
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=900&auto=format&fit=crop',
    accent: '#d48fb0',
    invitation: demoInvitation(xv, 'xv-anos', 'classic'),
  },
  {
    id: 'graduacion',
    title: 'Graduación',
    eventLabel: 'Graduación',
    description: 'Celebra el cierre de una etapa con un diseño sobrio y moderno.',
    image:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=900&auto=format&fit=crop',
    accent: '#2f4a7a',
    invitation: null,
  },
  {
    id: 'cumpleanos',
    title: 'Cumpleaños',
    eventLabel: 'Cumpleaños',
    description: 'Colorido y festivo para cualquier edad.',
    image:
      'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=900&auto=format&fit=crop',
    accent: '#e07a5f',
    invitation: null,
  },
];

export function findDemo(id: string): Demo | undefined {
  return DEMOS.find((demo) => demo.id === id);
}

/** Message names of the templates preview. Must match `templates/src/core/usePreviewDraft.js`. */
export const PREVIEW_READY_MESSAGE = 'invitae:preview-ready';
export const PREVIEW_DRAFT_MESSAGE = 'invitae:preview-draft';

export const DEMO_GUEST_NAME = 'Familia Invitae';

/** The templates page for a demo. `preview_guest` turns on draft preview and carries no guest id, so RSVP stays off. */
export function demoFrameUrl(base: string, demo: Demo): string {
  const params = new URLSearchParams({ preview_guest: DEMO_GUEST_NAME });
  return `${base}/demo-${demo.id}?${params}`;
}
