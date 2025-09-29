<script lang="ts">
	let { user } = $props();
</script>

<header class="h-16 flex gap-4 items-center px-16 justify-end bg-primary-500">
	{#if user}
		<span>
			{user.username}
		</span>

		<form method="POST" action="/?/logout">
			<button class="btn preset-filled-secondary-400-600">Sign out</button>
		</form>

  {:else}

    <form method="POST" action="/?/login" class="flex gap-2">
      <input name="username" type="text" placeholder="Your username" class="input bg-surface-900" />
      <input name="password" type="password" placeholder="Your password" class="input bg-surface-900" />
      <button class="btn preset-filled-secondary-300-700">Login</button>
    </form>
	{/if}
</header>
