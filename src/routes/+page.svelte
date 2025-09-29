<script lang="ts">
	import type { ActionData } from "./$types";

  let { form }: { form: ActionData} = $props();
</script>

<div class="flex px-24">
	<div class="grow mt-16">
		<h1 class="text-6xl font-bold">Welcome to Noted!</h1>
		<h2 class="text-primary-contrast-500">The right place to track your notes</h2>
	</div>

	<div class="basis-4/12">
    <h2 class="text-3xl text-center my-16 font-bold">Join Now!</h2>
		<form method="POST" action="/?/register" class="flex flex-col gap-4 border bg-primary-500 rounded-lg p-4">
			<label class="label">
				<span class="label-text">Your Username</span>
				<input type="text" name="username" class="input bg-surface-950" placeholder="johndoe@acme.com" />
			</label>
			<label class="label">
				<span class="label-text">Your Password</span>
				<input name="password" type="password" class="input bg-surface-950" />
			</label>
			<label class="label">
				<span class="label-text">Confirm your password</span>
				<input name="password_confirmation" type="password" class="input bg-surface-950" />
			</label>

      <button type="submit" class="btn preset-tonal-secondary">Register</button>

      {#if form}
      <p class="p-2 rounded-md text-red-600 border border-red-600 bg-red-200">{form?.message}</p>
      {/if}
		</form>
	</div>
</div>
