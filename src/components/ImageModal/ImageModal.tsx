import { Dialog } from '@base-ui/react/dialog';
import type { TFunction } from 'i18next';
import {
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactElement,
  type RefObject,
} from 'react';
import { useTranslation } from 'react-i18next';
import * as styles from './ImageModal.css';

const SWIPE_THRESHOLD_PX: number = 50;
const CLOSE_SYMBOL: string = '✕';
const PREVIOUS_SYMBOL: string = '‹';
const NEXT_SYMBOL: string = '›';

type ImageModalProps = Readonly<{
  imageUrl: string;
  altText: string;
  onClose: () => void;
  /** Null on the first image. */
  onPrevious: (() => void) | null;
  /** Null on the last image. */
  onNext: (() => void) | null;
}>;

export function ImageModal({
  imageUrl,
  altText,
  onClose,
  onPrevious,
  onNext,
}: ImageModalProps): ReactElement {
  const { t }: { t: TFunction } = useTranslation();
  const swipeStartXRef: RefObject<number> = useRef(0);

  function handleKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft') {
      onPrevious?.();
    } else if (event.key === 'ArrowRight') {
      onNext?.();
    }
  }

  function endSwipe(event: PointerEvent): void {
    const movedX: number = event.clientX - swipeStartXRef.current;
    if (movedX <= -SWIPE_THRESHOLD_PX) {
      onNext?.();
    } else if (movedX >= SWIPE_THRESHOLD_PX) {
      onPrevious?.();
    }
  }

  /** A click anywhere but on a button closes the image. */
  function clickOnly(action: () => void): (event: MouseEvent) => void {
    return (event: MouseEvent): void => {
      event.stopPropagation();
      action();
    };
  }

  return (
    <Dialog.Root
      open
      onOpenChange={onClose}
    >
      <Dialog.Portal>
        <Dialog.Popup
          className={styles.overlay}
          aria-label={t('imageModal.ariaLabels.modal')}
          onClick={onClose}
          onKeyDown={handleKey}
          onPointerDown={(event: PointerEvent): void => {
            swipeStartXRef.current = event.clientX;
          }}
          onPointerUp={endSwipe}
        >
          <button
            type="button"
            className={styles.close}
            aria-label={t('imageModal.ariaLabels.close')}
            onClick={clickOnly(onClose)}
          >
            {CLOSE_SYMBOL}
          </button>
          {onPrevious === null ? null : (
            <button
              type="button"
              className={styles.previous}
              aria-label={t('imageModal.ariaLabels.previous')}
              onClick={clickOnly(onPrevious)}
            >
              {PREVIOUS_SYMBOL}
            </button>
          )}
          {onNext === null ? null : (
            <button
              type="button"
              className={styles.next}
              aria-label={t('imageModal.ariaLabels.next')}
              onClick={clickOnly(onNext)}
            >
              {NEXT_SYMBOL}
            </button>
          )}
          <img
            className={styles.image}
            src={imageUrl}
            alt={altText}
          />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
