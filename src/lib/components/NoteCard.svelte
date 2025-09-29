<script lang="ts">
  let { id, title, body, createdAt }: { title: string, body: string, createdAt: Date } = $props()

  const formatted = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  }).format(createdAt)
</script>

<div class="bg-primary-400 p-4 shadow-lg rounded-lg">
  <h3 class="text-lg font-semibold text-surface-50">{title}</h3>
  <p class="my-2">{body}</p>
  <div class="flex justify-between">
    <span class="text-surface-950">{formatted}</span>
    <a href="/app/{id}" class="underline hover:text-black">More info</a>
  </div>
</div>
