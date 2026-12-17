export class PromptModule {
  constructor(
    readonly id: string,
    readonly app: string,
    readonly tags: string[],
    private readonly spec: string,
  ) {}

  get title() { return `${this.app} Algorithm Prompt` }

  render(): string {
    const tag = `orrery_module id="${this.id}"`
    return `<${tag}>
Role: senior game systems engineer. Add the "${this.app}" mechanic to the project described above.

${this.spec}

Engineering contract:
1. Match the project's language and architecture. Use OOP, one class per responsibility, namespace "${this.id}".
2. Expose step(state, signals) -> Decision as a pure function with injected, seeded RNG.
3. Keep tunables in one typed config. Ship unit tests and a simulation harness.
4. Composing: if other orrery_module blocks exist, share one PlayerState and one EventBus. Resolve conflicts by safety, then fairness, then engagement, and list each conflict.
5. Fair play: disclose adaptation and odds, collect only consented data, no protected traits, no deception, safe defaults for minors.
Deliver: short design note, code, tests, tuning guide.
</orrery_module>`
  }

  static compose(items: PromptModule[]) { return items.map(i => i.render()).join('\n\n') }
}
