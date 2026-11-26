<script lang="ts">
  import type { PageData } from './$types';

  export let data: PageData;
</script>

<svelte:head>
  <title>{data.project.title} | Ashraf Aminu</title>
  <meta name="description" content={data.project.description} />
</svelte:head>

<article class="min-h-screen px-4 pb-24 pt-28 sm:px-6">
  <div class="mx-auto max-w-5xl">
    <a href="/projects" class="text-sm font-mono text-zinc-500 hover:text-accent-500">← All projects</a>

    <header class="mt-8 grid gap-8 border-b border-zinc-200 pb-12 dark:border-zinc-800 lg:grid-cols-[1fr_0.55fr]">
      <div>
        <p class="mb-3 font-mono text-xs uppercase tracking-widest" style="color:{data.project.accent}">
          {data.project.category} / case study
        </p>
        <h1 class="text-4xl font-black leading-tight sm:text-6xl">{data.project.title}</h1>
        <p class="mt-4 max-w-2xl text-xl font-semibold text-zinc-700 dark:text-zinc-200">{data.project.description}</p>
        <p class="mt-5 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">{data.study.approach}</p>
        <div class="mt-6 flex flex-wrap gap-3">
          {#if data.project.demo}
            <a href={data.project.demo} target="_blank" rel="noopener noreferrer" class="rounded-xl bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white">
              Visit live project
            </a>
          {/if}
          {#if data.project.repo}
            <a href={data.project.repo} target="_blank" rel="noopener noreferrer" class="rounded-xl border border-zinc-300 px-4 py-2.5 text-sm font-semibold dark:border-zinc-700">
              View source
            </a>
          {/if}
        </div>
      </div>
      <aside class="rounded-3xl border p-6" style="border-color:{data.project.accent}40; background:{data.project.accent}0d">
        <p class="text-xs font-mono uppercase tracking-widest text-zinc-500">Problem space</p>
        <p class="mt-4 text-lg leading-7 text-zinc-800 dark:text-zinc-200">{data.study.problem}</p>
        <p class="mt-5 text-xs font-mono uppercase tracking-widest text-zinc-500">Project year</p>
        <p class="mt-2 text-sm text-zinc-700 dark:text-zinc-300">{data.project.year}</p>
      </aside>
    </header>

    {#if data.project.id === 'tapetalai'}
      <section class="border-b border-zinc-200 py-10 dark:border-zinc-800">
        <h2 class="mb-5 text-xs font-mono uppercase tracking-widest text-zinc-500">Retrieval pipeline</h2>
        <div class="flex flex-wrap items-center gap-2">
          {#each ['Document ingestion', 'Text extraction', 'Chunking', 'Embedding generation', 'ChromaDB storage', 'Semantic retrieval', 'Groq LLM generation', 'Response'] as step, i}
            <span class="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200">{step}</span>
            {#if i < 7}<span class="text-zinc-400" aria-hidden="true">→</span>{/if}
          {/each}
        </div>
      </section>
    {/if}

    <section class="grid gap-8 border-b border-zinc-200 py-12 dark:border-zinc-800 lg:grid-cols-[0.7fr_1.3fr]">
      <h2 class="text-xs font-mono uppercase tracking-widest text-zinc-500">Product and engineering scope</h2>
      <ul class="space-y-4">
        {#each data.study.details as detail}
          <li class="flex gap-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
            <span class="mt-2 h-2 w-2 shrink-0 rounded-full" style="background:{data.project.accent}"></span>
            {detail}
          </li>
        {/each}
      </ul>
    </section>

    <section class="grid gap-8 border-b border-zinc-200 py-12 dark:border-zinc-800 lg:grid-cols-[0.7fr_1.3fr]">
      <h2 class="text-xs font-mono uppercase tracking-widest text-zinc-500">Implementation notes</h2>
      <p class="text-base leading-8 text-zinc-700 dark:text-zinc-300">{data.study.implementation}</p>
    </section>

    <section class="grid gap-8 py-12 lg:grid-cols-[0.7fr_1.3fr]">
      <h2 class="text-xs font-mono uppercase tracking-widest text-zinc-500">Technology</h2>
      <div class="flex flex-wrap gap-2">
        {#each data.project.tags as tech}
          <span class="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-mono text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">{tech}</span>
        {/each}
      </div>
    </section>
  </div>
</article>
