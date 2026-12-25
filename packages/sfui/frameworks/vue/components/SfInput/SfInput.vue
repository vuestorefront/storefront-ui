<script lang="ts">
const getSizeClasses = {
  [SfInputSize.sm]: ' h-[32px]',
  [SfInputSize.base]: 'h-[40px]',
  [SfInputSize.lg]: 'h-[48px]',
};
</script>

<script lang="ts" setup>
import type { PropType, ConcreteComponent } from 'vue';
import { computed, onMounted, ref, toRefs } from 'vue';
import { SfInputSize, twMerge, useFocusVisible, useTwMergeRoot } from '@storefront-ui/vue';

defineOptions({
  inheritAttrs: false,
});

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
  wrapperTag: {
    type: [String, Object] as PropType<string | ConcreteComponent>,
    default: 'span',
  },
  size: {
    type: String as PropType<`${SfInputSize}`>,
    default: SfInputSize.base,
  },
  invalid: {
    type: Boolean,
    default: false,
  },
  autofocus: {
    type: Boolean,
    default: false,
  },
  wrapperClass: {
    type: [String, Object],
    default: '',
  },
});
const { attrsWithoutClass } = useTwMergeRoot();
const emit = defineEmits<{
  (event: 'update:modelValue', value: string | number): void;
}>();
const { modelValue, invalid, autofocus } = toRefs(props);
const { isFocusVisible } = useFocusVisible({ isTextInput: true, autoFocus: autofocus.value });
const inputRef = ref<HTMLInputElement | null>(null);

onMounted(() => {
  if (autofocus.value) {
    inputRef.value?.focus();
  }
});

/*
Internal state has been implemented due to useFocusVisible and how it works. Main reason is that
it captures native HTMLElement.prototype.focus method. It makes value disappear under certain circumstances,
so it's important to keep it here, or to always pass modelValue to the component.
*/
const internalState = ref<string | number>();
const inputValue = computed({
  get: () => modelValue.value ?? internalState.value,
  set: (value) => {
    emit('update:modelValue', value);
    internalState.value = value;
  },
});
</script>

<template>
  <component
    :is="wrapperTag"
    :class="
      twMerge(
        'flex items-center gap-2 px-4 bg-white rounded-xl text-neutral-500 hover:ring-primary-700 focus-within:caret-primary-700 active:caret-primary-700 active:ring-primary-700 active:ring-2 focus-within:ring-primary-700 focus-within:ring-2 ring-inset',
        {
          'ring-2 ring-negative-700': invalid,
          'ring-1 ring-neutral-300': !invalid,
          'focus-within:outline focus-within:outline-offset': isFocusVisible,
        },
        getSizeClasses[size],
        wrapperClass,
      )
    "
    data-testid="input"
  >
    <slot name="prefix" />
    <input
      ref="inputRef"
      :class="
        twMerge(
          'min-w-[80px] w-full text-base outline-hidden appearance-none text-neutral-900 disabled:cursor-not-allowed disabled:bg-transparent read-only:bg-transparent',
          $attrs.class,
        )
      "
      :size="1"
      :autofocus="autofocus"
      data-testid="input-field"
      v-model="inputValue"
      v-bind="attrsWithoutClass"
    />
    <slot name="suffix" />
  </component>
</template>
