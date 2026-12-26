import type { Case } from '../engine/types';

/**
 * The small grey print under the dialogue box whenever Hunch is talking, like the line under every AI chat box.
 * It changes with the season: in Series AI Hunch has been promoted, in Series B the investors are reading, and
 * in Series C everything is about who gets the credit, and in Series D it is Hunch 2.0 that is talking.
 * One line per box, taken in turn. Keep them short and kind.
 */
export const DISCLAIMERS: Record<Case['season'], string[]> = {
  A: [
    'Hunch is AI and can make mistakes. Check important info.',
    'Hunch is AI and can make mistakes. So can Brad, and he is not AI.',
    'Hunch may produce inaccurate information about people, places or quarterly results.',
    'Hunch is AI and can make mistakes. The Shame Mug cannot be returned.',
    'Responses are for entertainment purposes only. So is the QBR.',
  ],
  AI: [
    'Hunch is an AI Analyst and is presumed accurate. This disclaimer was approved by Hunch.',
    'Hunch no longer makes mistakes. Per the board, it has learnings.',
    'Hunch is AI and can make mistakes. It has been promoted anyway.',
    'Accuracy not guaranteed. Confidence guaranteed.',
    'This answer is 100% correct.* *Source: Hunch.',
  ],
  B: [
    'Hunch is AI and can make mistakes. Vance Capital has been notified.',
    'Hunch\u2019s answers are forward-looking statements and not a guarantee of future performance.',
    'Not audited. Not reviewed. Directionally correct.',
    'Hunch is AI and can make mistakes. Past performance is not indicative of future ARR.',
    'Hunch is AI and can make mistakes. This one has been added to the data room.',
  ],
  X: [
    'Hunch is AI and can make mistakes. Tonight they are mostly toasts.',
    'Hunch did not exist in 2014. It would like that noted.',
    'Hunch is AI and can make mistakes. The gong is not AI. The gong is just loud.',
  ],
  C: [
    'Hunch may credit itself.',
    'Results not incremental.',
    'Last touch: this message.',
    'Removal effect of this disclaimer: 0.71.',
    'Hunch is AI and can make mistakes. It attributes them to the last touch.',
    'This answer was 100% driven by Hunch. Source: Hunch Attribution\u2122.',
  ],
  D: [
    'Hunch 2.0 has read this. It has not understood it.',
    'Hunch 1.0 is not available for comment.',
    'Hunch 2.0 Lite may be 600 of the same mistake.',
    'This insight was awake when you were not.',
    'Hunch 2.0 will do exactly what you said. Please check what you said.',
    'Hunch 2.0 agrees with its sources. Its sources are Hunch 2.0.',
  ],
};
