import { Drawer } from '@base-ui/react/drawer';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { RiEqualizerLine } from 'react-icons/ri';
import { useMediaQuery } from 'usehooks-ts';

type Props = Readonly<{
  progress: ReactNode;
  questionCount: number;
  children: ReactNode;
}>;

// Stands in for the sidebar on screens without room for it. It stays at the
// bottom of the screen and opens the preferences in a sheet.
export default function PlanBar({ progress, questionCount, children }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const hasSidebar = useMediaQuery('(min-width: 80rem)');

  return (
    <Drawer.Root open={isOpen && !hasSidebar} onOpenChange={setIsOpen}>
      <div className="sticky bottom-3 z-10 order-last mt-auto flex items-center gap-4 rounded-2xl border-2 border-outline bg-page py-2.5 pr-3 pl-4 shadow-[3px_3px_0_var(--outline)] sm:gap-6 xl:hidden dark:border-line">
        <div className="min-w-0 grow">{progress}</div>
        <Drawer.Trigger className="button">
          <RiEqualizerLine className="text-base" aria-hidden="true" />
          Preferences
        </Drawer.Trigger>
      </div>
      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-10 bg-black opacity-[calc(0.4*(1-var(--drawer-swipe-progress)))] transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0 motion-reduce:transition-none" />
        <Drawer.Viewport className="fixed inset-0 z-10 flex items-end justify-center">
          <Drawer.Popup className="max-h-[85dvh] w-full max-w-4xl translate-y-(--drawer-swipe-movement-y) overflow-y-auto overscroll-contain rounded-t-3xl border-2 border-b-0 border-outline bg-page px-4 pt-3 pb-5 text-ink outline-none transition-transform duration-300 ease-out data-ending-style:translate-y-full data-starting-style:translate-y-full data-swiping:duration-0 data-swiping:select-none motion-reduce:transition-none sm:px-6 dark:border-line">
            <div
              className="mx-auto mb-4 h-1.5 w-11 rounded-full bg-track"
              aria-hidden="true"
            />
            <Drawer.Content>
              <div className="mb-2 flex items-center justify-between gap-4">
                <Drawer.Title className="text-xl font-bold tracking-[-0.04em]">
                  <span className="marker">Preferences</span>
                </Drawer.Title>
                <Drawer.Close className="button">
                  {questionCount === 0
                    ? 'Done'
                    : `Show ${questionCount} question${questionCount !== 1 ? 's' : ''}`}
                </Drawer.Close>
              </div>
              {children}
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
