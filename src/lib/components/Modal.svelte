<script lang="ts">
  import { fade, scale } from 'svelte/transition';

  // estado controlável pelo pai (bind:open)
  let { open, closeOnEsc, closeOnBackdrop } = $props();

  let panel;

  // dá foco ao modal quando abre e devolve o foco ao fechar
  $effect(() => {
    if (open) {
      const prev = document.activeElement;
      queueMicrotask(() => panel?.focus());
      return () => prev?.focus();
    }
  });

  function onKeydown(e) {
    if (closeOnEsc && e.key === 'Escape') open = false;
  }

  function onBackdrop(e) {
    if (e.currentTarget === e.target && closeOnBackdrop) open = false;
  }
</script>


<button on:click={() => open = !open} class="btn preset-filled-tertiary-800-200">
  <slot name="buttonLabel" />
</button>

{#if open}
  <div
    class="fixed inset-0 z-50 grid place-items-center"
  >
    <div on:click={onBackdrop} class="absolute inset-0 bg-black/50" transition:fade />
    <div
      class="relative bg-white rounded-2xl shadow-xl w-[90vw] max-w-md p-6 outline-none"
      role="dialog"
      aria-modal="true"
      tabindex="0"
      bind:this={panel}
      on:keydown={onKeydown}
      transition:scale={{ duration: 150 }}
    >
      <div class="flex justify-between items-center pb-4">
      <slot name="title">
        <h2 class="text-lg font-semibold mb-2">Modal</h2>
      </slot>

      <button
        class="btn preset-filled-primary-700-300 rounded p-1 px-2"
        aria-label="Close"
        on:click={() => (open = false)}
      >
        ✕
      </button>

      </div>

      <slot />
    </div>
  </div>
{/if}
