import React from 'react';

import { AlertBand } from '../AlertBand/AlertBand';

const LOOK = { inlineTitle: true, fontSize: 13, lineHeight: 18.85, paddingX: 10, paddingY: 8, radius: 6, accentWidth: 4 };

/** Showcase story: the compact AlertBand look, bold title inline with the reason, 8/10 padding and a 4 px start accent. */
export const AlertBandCompactShowcase = (): React.ReactElement => (
  <AlertBand look={LOOK} reason="showcase.alertBand.reason" testID="showcase-alert-band-compact" title="showcase.alertBand.title" wide />
);
