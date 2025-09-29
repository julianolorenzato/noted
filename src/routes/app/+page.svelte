<script lang="ts">
  import Modal from '$lib/components/Modal.svelte'
  import NoteCard from '$lib/components/NoteCard.svelte'

  import type { ActionData, PageProps } from './$types'
  let show = $state(false)

  let { form, data }: { form: ActionData } & PageProps = $props()

  function toggleModal() {
    show = !show
  }

  console.log({ data })
</script>

<div class="px-24 py-12"> 
  <Modal bind:open={show} closeOnBackdrop={true} closeOnEsc={true}>
    <svelte:fragment slot="title">
      <h2 class="text-surface-900 text-xl font-bold">New Note Form</h2>
    </svelte:fragment>

    <svelte:fragment slot="buttonLabel">
      <span class="text-xl">Create new Note!</span>
    </svelte:fragment>

    <form method="POST" action="?/create" class="bg-surface-950 p-4 rounded-lg">
      <label class="label">
        <span class="label-text">Title</span>
        <input name="title" class="input" />
      </label>

      <label class="label">
        <span class="label-text">Body</span>
        <textarea name="body" class="input" />
      </label>

      <button type="submit" class="btn preset-filled-primary-700-300">Create</button>

      {#if form?.message}
        <p>{form.message}</p>
      {/if}
    </form>
  </Modal>

  <div class="my-12 grid grid-cols-4 gap-4">
    {#each data.notes as note}
      <NoteCard id={note.id} title={note.title} body={note.body} createdAt={note.createdAt} />
    {/each}
  </div>

  <div class="flex items-center justify-between">

  <span>{data.total} notes total.</span>
  <div class="flex gap-2">
    <a href={`/app?page=${data.page - 1}`}>
     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-left" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"/>
</svg> 
    </a>

    <span>Page: {data.page}</span>

    <a href={`/app?page=${data.page + 1}`}>
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-right" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>
</svg>
    </a>
  </div>
  </div>
</div>
