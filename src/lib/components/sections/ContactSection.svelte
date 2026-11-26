<script lang="ts">
  import { me } from '$lib/utils/data';

  const contacts = [
    {
      label: 'Email',
      value: me.email,
      href:  `mailto:${me.email}`,
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>`,
      color: '#10b981',
    },
    {
      label: 'GitHub',
      value: 'Tapetal',
      href:  me.github,
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>`,
      color: '#e4e4e7',
    },
    {
      label: 'LinkedIn',
      value: 'ashraf-aminu',
      href:  me.linkedin,
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
      </svg>`,
      color: '#0a66c2',
    },
    {
      label: 'WhatsApp',
      value: 'Message me',
      href:  `https://wa.me/${me.phone}?text=Hi%20Ashraf!%20I%20have%20a%20project%20to%20discuss.`,
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
      </svg>`,
      color: '#25d366',
    },
    {
      label: 'X / Twitter',
      value: '@ashraf_amyn_',
      href:  me.twitter,
      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>`,
      color: '#e4e4e7',
    },
  ];
</script>

<section class="py-14 sm:py-20 px-4 sm:px-6" id="contact">
  <div class="max-w-5xl mx-auto">

    <!-- Header -->
    <div class="mb-8 sm:mb-10">
      <p class="text-xs font-mono text-accent-500 uppercase tracking-widest mb-2">// get in touch</p>
      <h2 class="text-2xl sm:text-3xl md:text-4xl font-black text-zinc-900 dark:text-zinc-100">
        Let's Work Together
      </h2>
      <p class="text-zinc-500 dark:text-zinc-500 mt-2 sm:mt-3 max-w-md text-sm leading-relaxed">
        Have a project in mind or just want to chat? I'm always open to interesting conversations.
      </p>
    </div>

    <!-- Mobile: memoji row + stacked cards. Desktop: side-by-side -->
    <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">

      <!-- Memoji, horizontal on mobile and vertical on desktop -->
      <div class="flex items-center gap-4 lg:flex-col lg:items-center lg:gap-4 lg:w-44 flex-shrink-0">
        <div class="relative flex-shrink-0">
          <div class="w-20 h-20 sm:w-28 sm:h-28 rounded-3xl overflow-hidden
            border border-zinc-200 dark:border-white/10 shadow-xl
            bg-zinc-100 dark:bg-white/5">
            <img src="/memoji.png" alt="Ashraf Aminu" class="w-full h-full object-cover" />
          </div>
          <span class="absolute -bottom-1.5 -right-1.5 flex h-5 w-5 items-center justify-center
            rounded-full bg-accent-500 border-2 border-white dark:border-[#070b0f]">
            <span class="w-1.5 h-1.5 rounded-full bg-white animate-ping absolute"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-white relative"></span>
          </span>
        </div>
        <!-- Name: shows beside memoji on mobile, below on desktop -->
        <div class="lg:text-center">
          <p class="text-sm font-semibold text-zinc-900 dark:text-white">Ashraf Aminu</p>
          <p class="text-xs text-zinc-400 font-mono mt-0.5">Fullstack Engineer</p>
          <p class="text-xs text-accent-500 font-mono mt-1 flex items-center gap-1 lg:justify-center">
            <span class="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse inline-block"></span>
            Available
          </p>
        </div>
      </div>

      <!-- Contact cards, one column on mobile and two columns on larger screens -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
        {#each contacts as c}
          <a
            href={c.href}
            target={c.href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            class="group flex items-center gap-3 rounded-2xl border p-3.5 transition-all duration-200
              border-zinc-200 dark:border-zinc-800
              bg-white dark:bg-surface-800
              hover:border-zinc-300 dark:hover:border-zinc-600
              hover:shadow-md dark:hover:shadow-black/20
              active:scale-[0.98]"
          >
            <!-- Icon bubble -->
            <span
              class="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center"
              style="background:{c.color}18; color:{c.color}; border:1px solid {c.color}28"
            >
              {@html c.icon}
            </span>

            <div class="min-w-0 flex-1">
              <p class="text-[9px] font-mono uppercase tracking-widest text-zinc-400 dark:text-zinc-600 mb-0.5">
                {c.label}
              </p>
              <p class="text-xs font-semibold text-zinc-700 dark:text-zinc-300 truncate
                group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">
                {c.value}
              </p>
            </div>

            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round"
              class="flex-shrink-0 text-zinc-300 dark:text-zinc-700
                group-hover:text-zinc-500 dark:group-hover:text-zinc-400
                group-hover:translate-x-0.5 transition-all">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        {/each}
      </div>
    </div>

  </div>
</section>