<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from '@/i18n'

const { t } = useI18n()
const open = ref(false)

const toggleWip = () => {
  open.value = !open.value
}
</script>

<template>
  <section class="wrap-center wrap-wip" @click="toggleWip">
    <span class="material-symbols-outlined wip-icon" aria-hidden="true">touch_app</span>
    <h1 class="text--interact text-center" :class="{ 'open': open }">
      <span :class="{ 'inline-block': open }">
        <span class="text--wip text-increase">W</span>
        <span class="text--wip text-reduces">ork&nbsp;</span>
      </span>
      <span :class="{ 'inline-block': open }">
        <span class="text--wip text-increase">I</span>
        <span class="text--wip text-reduces">n&nbsp;</span>
      </span>
      <span :class="{ 'inline-block': open }">
        <span class="text--wip text-increase">P</span>
        <span class="text--wip text-reduces">rogress</span>
      </span>
    </h1>
    <span class="material-symbols-outlined wip-icon" aria-hidden="true">touch_app</span>

    <!-- This block now sits at the end of the page; the hint takes curious visitors back to the top -->
    <a href="#" class="scroll-down-hint" :aria-label="t('wip.scrollHint')" @click.stop>
      <span class="scroll-text">{{ t('wip.scrollHint') }}</span>
      <span class="material-symbols-outlined scroll-arrow" aria-hidden="true">keyboard_double_arrow_up</span>
    </a>
  </section>
</template>

<style scoped lang="scss">
$deep: 10;
$textColor: var(--text-color-opacity);
$textBorderColor: var(--link-color);
$deepOpen: 3;
$textColorOpen: var(--link-background-color-opacity);
$textBorderColorOpen: var(--text-color);

@function makelongshadow($deep, $color, $borderColor) {
  $val: 0px 0px 3px $borderColor;

  @for $i from 1 through ($deep - 1) {
    $val: #{$val}, #{$i}px #{$i}px #{$color};
  }

  $val: #{$val}, #{$deep}px #{$deep}px 3px $borderColor;
  @return $val;
}

@mixin longshadow($deep, $color, $border) {
  text-shadow: makelongshadow($deep, $color, $border);
}

.wrap-wip {
  min-height: 86vh;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  width: 100%;
  user-select: none;
}

.wip-icon {
  font-size: 2rem;
  color: var(--link-color);
  opacity: 0.85;
  margin: 0 1rem;
}

.text {
  &--wip {
    @include longshadow($deep, $textColor, $textBorderColor);
    shape-rendering: optimizeSpeed;
    color-rendering: optimizeSpeed;
    text-rendering: geometricPrecision;

    .open & {
      @include longshadow($deepOpen, $textColorOpen, $textBorderColorOpen);
    }
  }

  &-increase {
    font-size: 7.5rem;
    transition: font-size 1s cubic-bezier(.68, -0.55, .27, 1.55),
      text-shadow 1.5s cubic-bezier(.68, -0.55, .27, 1.55);
    font-weight: 900;
    line-height: 1;
    animation: firstAnimationIncrease 3s cubic-bezier(.68, -0.55, .27, 1.55);

    .text--interact:hover &,
    .text--interact.open &,
    &.text--interact:hover {
      font-size: 4.7rem;
    }
  }

  &-reduces {
    font-size: 0;
    transition: font-size 1s cubic-bezier(.68, -0.55, .27, 1.55),
      text-shadow 1.5s cubic-bezier(.68, -0.55, .27, 1.55);
    font-weight: 900;
    line-height: 1;
    animation: firstAnimationReduces 2.5s cubic-bezier(.68, -0.55, .27, 1.55);

    .text--interact:hover &,
    &.text--interact:hover {
      @media (hover: hover) {
        & {
          font-size: 3.2rem;
        }
      }
    }

    .text--interact.open & {
      font-size: 3.2rem;
    }
  }
}

.inline-block {
  display: inline-block;
}

@keyframes firstAnimationIncrease {
  0% {
    font-size: 4.7rem;
  }
  40% {
    font-size: 6rem;
  }
  80% {
    font-size: 7rem;
  }
  100% {
    font-size: 7.5rem;
  }
}

@keyframes firstAnimationReduces {
  0% {
    font-size: 3.5rem;
  }
  40% {
    font-size: 3rem;
  }
  80% {
    font-size: 1rem;
  }
  100% {
    font-size: 0rem;
  }
}

@media (max-width: 680px) {
  .text-increase {
    font-size: 4.8rem;

    .text--interact:hover &,
    .text--interact.open &,
    &.text--interact:hover {
      font-size: 2.8rem;
    }
  }

  .text-reduces {
    .text--interact:hover &,
    &.text--interact:hover {
      @media (hover: hover) {
        font-size: 1.8rem;
      }
    }

    .text--interact.open & {
      font-size: 1.8rem;
    }
  }

  @keyframes firstAnimationIncrease {
    0% {
      font-size: 2.8rem;
    }
    40% {
      font-size: 3.8rem;
    }
    80% {
      font-size: 4.4rem;
    }
    100% {
      font-size: 4.8rem;
    }
  }

  @keyframes firstAnimationReduces {
    0% {
      font-size: 2rem;
    }
    40% {
      font-size: 1.6rem;
    }
    80% {
      font-size: 0.6rem;
    }
    100% {
      font-size: 0rem;
    }
  }
}

.scroll-down-hint {
  position: absolute;
  bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  color: var(--text-color-muted);
  text-decoration: none;
  font-size: 0.85rem;
  background: transparent;
  padding: 0.5rem;
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: var(--link-color);
    background: transparent;
    transform: translateY(3px);
  }

  .scroll-arrow {
    font-size: 1.5rem;
    animation: bounce 2s infinite;
  }
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(6px);
  }
  60% {
    transform: translateY(3px);
  }
}
</style>