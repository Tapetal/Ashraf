<script lang="ts">
  import { me }           from '$lib/utils/data';
  import Hero             from '$lib/components/sections/Hero.svelte';
  import FeaturedProjects from '$lib/components/sections/FeaturedProjects.svelte';
  import Skills           from '$lib/components/sections/Skills.svelte';
  import Timeline         from '$lib/components/sections/Timeline.svelte';
  import ContactSection   from '$lib/components/sections/ContactSection.svelte';
  import PenaltyGame      from '$lib/components/sections/PenaltyGame.svelte';
  import { education, achievements } from '$lib/utils/data';
</script>

<svelte:head>
  <title>{me.name} | Full Stack Developer & Technology Project Manager</title>
  <meta name="description" content="Ashraf Aminu is a Full Stack Developer and Technology Project Manager based in Abuja, Nigeria, building scalable web applications, AI-powered products, fintech solutions, and real-time systems." />
  <meta property="og:title" content="Ashraf Aminu | Full Stack Developer" />
  <meta property="og:description" content="Full Stack Developer and Technology Project Manager delivering scalable software products." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://ashraf-aminu.vercel.app/" />
</svelte:head>

<Hero />
<FeaturedProjects />
<Skills />
<Timeline />

<section class="py-16 sm:py-20 px-4 sm:px-6">
  <div class="max-w-5xl mx-auto grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
    <div>
      <p class="text-xs font-mono text-accent-500 uppercase tracking-widest mb-3">// selected achievements</p>
      <h2 class="text-2xl sm:text-3xl font-black mb-6">Impact Highlights</h2>
      <div class="grid gap-3 sm:grid-cols-2">
        {#each achievements as achievement}
          <div class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-surface-800 p-5 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {achievement}
          </div>
        {/each}
      </div>
    </div>
    <div>
      <p class="text-xs font-mono text-accent-500 uppercase tracking-widest mb-3">// education</p>
      <h2 class="text-2xl sm:text-3xl font-black mb-6">Education</h2>
      <div class="space-y-3">
        {#each education as item}
          <article class="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-surface-800 p-5">
            <h3 class="font-bold text-zinc-900 dark:text-zinc-100">{item.degree}</h3>
            <p class="mt-1 text-sm text-zinc-500">{item.institution}</p>
            <p class="mt-2 text-xs font-mono text-accent-500">{item.period}</p>
          </article>
        {/each}
      </div>
    </div>
  </div>
</section>

<PenaltyGame />
<ContactSection />