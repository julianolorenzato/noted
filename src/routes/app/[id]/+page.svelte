<script lang="ts">
  const { data } = $props()
</script>

<div class="px-24 py-12">
  <a href="/app" class="underline hover:text-primary-500">Return</a>

  <h1 class="text-3xl mt-12 font-bold">{data.note.title}</h1>

  <p class="my-6">{data.note.body}</p>

  <span></span>
</div>
