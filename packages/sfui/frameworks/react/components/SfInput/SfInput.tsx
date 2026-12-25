'use client';
import { SfInputSize, useFocusVisible, type SfInputProps, polymorphicForwardRef, twMerge } from '@storefront-ui/react';

const defaultWrapperTag = 'span';

const sizeClasses = {
  [SfInputSize.sm]: ' h-[32px]',
  [SfInputSize.base]: 'h-[40px]',
  [SfInputSize.lg]: 'h-[48px]',
};

const SfInput = polymorphicForwardRef<typeof defaultWrapperTag, SfInputProps>(
  (
    {
      wrapperAs,
      size = SfInputSize.base,
      slotPrefix,
      slotSuffix,
      invalid,
      className,
      wrapperClassName,
      autoFocus,
      autofocus,
      ...attributes
    },
    ref,
  ) => {
    const WrapperTag = wrapperAs || defaultWrapperTag;
    const isAutoFocused = autoFocus ?? autofocus;
    const { isFocusVisible } = useFocusVisible({ isTextInput: true, autoFocus: isAutoFocused });

    return (
      <WrapperTag
        className={twMerge(
          'flex items-center gap-2 px-4 bg-white rounded-xl text-neutral-500 ring-inset hover:ring-primary-700 focus-within:caret-primary-700 active:caret-primary-700 active:ring-primary-700 active:ring-2 focus-within:ring-primary-700 focus-within:ring-2',
          {
            'ring-2 ring-negative-700': invalid,
            'ring-1 ring-neutral-300': !invalid,
            'focus-within:outline focus-within:outline-offset': isFocusVisible,
          },
          sizeClasses[size],
          wrapperClassName,
        )}
        data-testid="input"
      >
        {slotPrefix}
        <input
          className={twMerge(
            'min-w-[80px] w-full text-base outline-hidden appearance-none text-neutral-900 disabled:cursor-not-allowed disabled:bg-transparent read-only:bg-transparent',
            className,
          )}
          type="text"
          data-testid="input-field"
          size={1}
          ref={ref}
          autoFocus={isAutoFocused}
          {...attributes}
        />
        {slotSuffix}
      </WrapperTag>
    );
  },
);

export default SfInput;
