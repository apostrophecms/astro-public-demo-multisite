export default {
  options: {
    // Named because a second provider is configured; every call that does
    // not ask for one lands here
    provider: 'anthropic',
    // The keys come from the variable names the hosting environments
    // already use, not the adapters' own defaults
    providers: {
      anthropic: {
        envKey: 'APOS_ANTHROPIC_API_KEY',
        // The high level runs on Sonnet with high thinking instead of the
        // adapter's Opus; low and medium keep the adapter's rows
        effort: {
          high: {
            model: 'claude-sonnet-5-5',
            reasoning: 'high'
          }
        }
      },
      // A second provider, so a stored transcript can be handed to a
      // dialect that did not produce it. Also the image route below
      openai: {
        envKey: 'OPENAI_API_KEY'
      }
    },
    // The image route: where generateImage lands when a call names no
    // provider
    image: {
      provider: 'openai',
      model: 'gpt-image-2',
      quality: 'low'
    }
  }
};
