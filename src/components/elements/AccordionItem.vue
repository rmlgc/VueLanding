<script setup lang="ts">
import { ref, computed } from 'vue';

const props = withDefaults(defineProps<{
  title?: string;
  defaultOpen?: boolean;
  id?: string;
  prefix?: string;
}>(), {
  title: '',
  defaultOpen: false,
  id: '',
  prefix: '$: '
});

const autoId = computed(() => props.id || `acc-${Math.random().toString(36).substring(2, 9)}`);
const headerId = computed(() => `header-${autoId.value}`);
const panelId = computed(() => `panel-${autoId.value}`);

const isOpen = ref(props.defaultOpen);

const toggle = () => {
  isOpen.value = !isOpen.value;
};

defineExpose({
  isOpen,
  toggle
});
</script>

<template>
  <div class="accordion" :class="{ 'is-open': isOpen }">
    <button
      :id="headerId"
      type="button"
      class="accordion-header"
      :class="{ 'open': isOpen }"
      :aria-expanded="isOpen"
      :aria-controls="panelId"
      @click="toggle"
    >
      <span class="accordion-title">
        <slot name="title">
          <span v-if="prefix" class="accordion-prefix" aria-hidden="true">{{ prefix }}</span>
          {{ title }}
        </slot>
      </span>
      <span class="accordion-icon" aria-hidden="true">
        {{ isOpen ? '▲' : '▼' }}
      </span>
    </button>
    <div
      :id="panelId"
      role="region"
      :aria-labelledby="headerId"
      class="accordion-panel"
      :class="{ 'is-expanded': isOpen }"
    >
      <div class="accordion-content">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.accordion {
  border: 1px solid var(--text-color-opacity);
  margin-bottom: 0.5rem;
  background: transparent;

  &-header {
    width: 100%;
    display: flex;
    background: var(--text-color);
    color: var(--background-color);
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 0.5rem 1rem;
    padding-left: 20px;
    padding-right: 20px;
    cursor: pointer;
    border: none;
    font-family: inherit;
    font-size: 0.95rem;
    font-weight: 600;
    text-align: left;
    transition: all 0.2s ease-in-out;

    &:hover,
    &:focus-visible {
      background-color: var(--link-background-color);
      color: var(--background-color);
      outline: none;
    }
  }

  &-prefix {
    opacity: 0.8;
    margin-right: 0.25rem;
    font-family: monospace;
  }

  &-icon {
    font-size: 0.75rem;
    transition: transform 0.2s ease;
  }

  &-panel {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.35s ease-in-out;

    &.is-expanded {
      grid-template-rows: 1fr;
    }
  }

  &-content {
    overflow: hidden;
    padding: 0 1rem;
    transition: padding 0.35s ease;

    .is-expanded & {
      padding: 0.75rem 1rem;
    }

    p {
      margin: 0;
      color: var(--text-color);
    }
  }
}
</style>
