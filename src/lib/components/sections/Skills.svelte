<script lang="ts">
  import { skillGroups } from '$lib/utils/data';

  const skillIcons: Record<string, string> = {
    TypeScript: 'typescript/typescript-original.svg',
    JavaScript: 'javascript/javascript-original.svg',
    Python: 'python/python-original.svg',
    'C#': 'csharp/csharp-original.svg',
    SQL: 'mysql/mysql-original.svg',
    HTML5: 'html5/html5-original.svg',
    CSS3: 'css3/css3-original.svg',
    React: 'react/react-original.svg',
    'Next.js': 'nextjs/nextjs-original.svg',
    'Vue 3': 'vuejs/vuejs-original.svg',
    SvelteKit: 'svelte/svelte-original.svg',
    Redux: 'redux/redux-original.svg',
    'Tailwind CSS': 'tailwindcss/tailwindcss-original.svg',
    'Node.js': 'nodejs/nodejs-original.svg',
    'Express.js': 'express/express-original.svg',
    Django: 'django/django-plain.svg',
    Flask: 'flask/flask-original.svg',
    PostgreSQL: 'postgresql/postgresql-original.svg',
    MongoDB: 'mongodb/mongodb-original.svg',
    MySQL: 'mysql/mysql-original.svg',
    'SQL Server': 'microsoftsqlserver/microsoftsqlserver-plain.svg',
    Firebase: 'firebase/firebase-plain.svg',
    Supabase: 'supabase/supabase-original.svg',
    'Google Cloud': 'googlecloud/googlecloud-original.svg',
    AWS: 'amazonwebservices/amazonwebservices-original-wordmark.svg',
    Git: 'git/git-original.svg',
    GitHub: 'github/github-original.svg'
  };

  const iconUrl = (skill: string) => {
    const file = skillIcons[skill];
    return file ? `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${file}` : undefined;
  };

  const initials = (skill: string) => skill.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase();
</script>

<section class="px-4 py-16 sm:px-6 sm:py-20">
  <div class="mx-auto max-w-5xl">
    <div class="mb-8 text-center sm:mb-10">
      <p class="mb-2 font-mono text-xs uppercase tracking-widest text-zinc-500 sm:mb-3">// skills</p>
      <h2 class="text-xl font-black text-zinc-900 dark:text-zinc-100 sm:text-2xl md:text-3xl lg:text-4xl">What I Build With</h2>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
      {#each skillGroups as group}
        <div class="rounded-[28px] border border-gray-300 bg-white p-3 dark:border-white/5 dark:bg-surface-800 sm:p-5">
          <h3 class="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gray-600 dark:text-zinc-400 sm:mb-4 sm:text-[11px]">
            {group.title}
          </h3>

          <div class="grid grid-cols-2 gap-2 sm:gap-3">
            {#each group.skills as skill}
              {@const src = iconUrl(skill)}
              <div class="flex items-center gap-2 rounded-2xl border border-gray-200 bg-gray-100 px-2.5 py-2 transition hover:bg-gray-200 dark:border-white/5 dark:bg-zinc-950/40 dark:hover:bg-white/5 sm:gap-2.5 sm:px-3 sm:py-2.5">
                <div class="relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-200 text-[9px] font-bold text-zinc-600 dark:bg-surface-900 dark:text-zinc-300 sm:rounded-xl">
                  <span>{initials(skill)}</span>
                  {#if src}
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      class="absolute h-4 w-4 bg-gray-200 object-contain dark:bg-surface-900"
                      onerror={(event) => event.currentTarget.remove()}
                    />
                  {/if}
                </div>
                <span class="truncate text-xs font-medium leading-tight text-zinc-800 dark:text-zinc-200">{skill}</span>
              </div>
            {/each}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
