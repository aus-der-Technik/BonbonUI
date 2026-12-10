<script lang="ts" module>
  export interface CheckListOption {
    value: string;
    label: string;
    /** A line under the label; the checkbox's description, not part of its name. */
    description?: string | undefined;
    /** A short fact at the end of the row, e.g. "3 members". */
    meta?: string | undefined;
    /** Nesting level in a tree (0 = top), in list order: a child follows its parent. */
    depth?: number | undefined;
    disabled?: boolean | undefined;
  }
</script>

<script lang="ts">
  /**
   * CheckList molecule — a titled, scrolling list to pick several of many: the roles of a user,
   * the groups they belong to, the scopes of a key. For a handful of options use CheckboxGroup
   * (an inline grid); for a picker in a button use MultiSelect.
   *
   * Options may form a tree (`depth`, children right after their parent): they are indented
   * along a guide line, and a filter keeps a match's parents in view, so a subgroup never
   * appears without the group that explains it. A filter shows once the list is long
   * (`filterable="auto"`); a chosen row sits on a soft accent fill; the head says how many are
   * chosen and offers Clear. `loading`, an empty list and a filter that finds nothing each say
   * so in the list itself, and `error` is announced under it.
   *
   * Each box is named by its label alone; the description is its description
   * (`aria-describedby`), so a screen reader says "Admin, checkbox" and then what it means.
   *
   *   <CheckList label="Groups" options={groups} bind:value={chosen} />
   */
  import Checkbox from '../atoms/Checkbox.svelte';
  import Spinner from '../atoms/Spinner.svelte';
  import SearchField from './SearchField.svelte';

  interface Props {
    /** Heading of the list; also the group's accessible name. */
    label: string;
    options: CheckListOption[];
    /** The chosen values (bindable), in option order. Values outside `options` are kept. */
    value?: string[];
    required?: boolean;
    /** A validation message under the list, announced. */
    error?: string | undefined;
    disabled?: boolean;
    loading?: boolean;
    loadingLabel?: string;
    emptyMessage?: string;
    /** The filter: always, never, or once there are more than six options. */
    filterable?: boolean | 'auto';
    filterLabel?: string;
    filterPlaceholder?: string;
    noMatchMessage?: (query: string) => string;
    /** Height the list scrolls at, so lists side by side line up. */
    maxHeight?: string;
    clearLabel?: string;
    countLabel?: (selected: number, total: number) => string;
    onchange?: ((value: string[]) => void) | undefined;
  }

  let {
    label,
    options,
    value = $bindable([]),
    required = false,
    error,
    disabled = false,
    loading = false,
    loadingLabel = 'Loading…',
    emptyMessage = 'Nothing to choose from yet.',
    filterable = 'auto',
    filterLabel,
    filterPlaceholder = 'Filter…',
    noMatchMessage = (query) => `Nothing matches “${query}”.`,
    maxHeight = '20rem',
    clearLabel = 'Clear',
    countLabel = (n, total) => `${n} of ${total} selected`,
    onchange,
  }: Props = $props();

  const id = $props.id();
  let query = $state('');

  const showFilter = $derived(filterable === true || (filterable === 'auto' && options.length > 6));

  // A match keeps its ancestors (the nearest shallower rows before it) in view.
  const visible = $derived.by(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return options;
    const matches = (o: CheckListOption) =>
      o.label.toLowerCase().includes(needle) ||
      (o.description ?? '').toLowerCase().includes(needle);
    const keep = options.map(() => false);
    options.forEach((option, i) => {
      if (!matches(option)) return;
      keep[i] = true;
      let depth = option.depth ?? 0;
      for (let j = i - 1; j >= 0 && depth > 0; j--) {
        const above = options[j]?.depth ?? 0;
        if (above < depth) {
          keep[j] = true;
          depth = above;
        }
      }
    });
    return options.filter((_, i) => keep[i]);
  });

  const own = $derived(new Set(options.map((o) => o.value)));
  const chosen = $derived(options.filter((o) => value.includes(o.value)).length);

  function set(next: string[]) {
    // Option order, whatever order the clicks came in; values from elsewhere stay.
    value = [
      ...value.filter((v) => !own.has(v)),
      ...options.map((o) => o.value).filter((v) => next.includes(v)),
    ];
    onchange?.(value);
  }

  function toggle(option: string, checked: boolean) {
    if (disabled) return;
    set(checked ? [...value, option] : value.filter((v) => v !== option));
  }
</script>

<div
  class="check-list"
  class:invalid={!!error}
  role="group"
  aria-labelledby="{id}-label"
  aria-describedby={error ? `${id}-error` : undefined}
>
  <div class="head">
    <span class="label" id="{id}-label"
      >{label}{#if required}<span class="req" aria-hidden="true"> *</span>{/if}</span
    >
    {#if !loading && options.length}
      <span class="count" aria-live="polite">{countLabel(chosen, options.length)}</span>
      {#if chosen && !disabled}
        <!-- aria-disabled is not needed: the button goes once nothing is chosen. -->
        <button type="button" class="clear" onclick={() => set([])}>{clearLabel}</button>
      {/if}
    {/if}
  </div>

  <div class="well">
    {#if loading}
      <div class="state" aria-busy="true"><Spinner size={16} />{loadingLabel}</div>
    {:else if !options.length}
      <div class="state">{emptyMessage}</div>
    {:else}
      {#if showFilter}
        <div class="filter">
          <SearchField
            size="sm"
            label={filterLabel ?? `Filter ${label.toLowerCase()}`}
            placeholder={filterPlaceholder}
            bind:value={query}
            {disabled}
          />
        </div>
      {/if}
      <ul class="list" style:max-height={maxHeight}>
        <!-- Keyed by position: a list fed from user data may repeat a value, and a duplicate
             key would stop the update half-way. -->
        {#each visible as option, index (index)}
          {@const checked = value.includes(option.value)}
          {@const depth = option.depth ?? 0}
          {@const off = disabled || !!option.disabled}
          <li class="row" class:checked class:off style:--depth={depth}>
            {#if depth > 0}<span class="guide" aria-hidden="true"></span>{/if}
            <span class="body">
              <Checkbox
                label={option.label}
                {checked}
                disabled={off}
                aria-describedby={option.description ? `${id}-${index}-desc` : undefined}
                oncheckedchange={(next) => toggle(option.value, next)}
              />
              {#if option.description}
                <span class="desc" id="{id}-{index}-desc">{option.description}</span>
              {/if}
            </span>
            {#if option.meta}<span class="meta">{option.meta}</span>{/if}
          </li>
        {:else}
          <li class="state">{noMatchMessage(query.trim())}</li>
        {/each}
      </ul>
    {/if}
  </div>

  {#if error}<span class="error" id="{id}-error" role="alert">{error}</span>{/if}
</div>

<style>
  .check-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    min-width: 0;
  }
  .head {
    display: flex;
    align-items: center;
    gap: var(--space-2) var(--space-3);
    min-height: var(--control-sm);
  }
  .label {
    font-size: var(--fs-sm);
    font-weight: var(--fw-semibold);
    color: var(--text-2);
  }
  .req {
    color: var(--danger);
  }
  .count {
    margin-left: auto;
    font-size: var(--fs-xs);
    color: var(--text-3);
    font-variant-numeric: tabular-nums;
  }
  .clear {
    border: 0;
    background: none;
    padding: 0.1rem var(--space-2);
    border-radius: var(--radius-pill);
    font: inherit;
    font-size: var(--fs-xs);
    font-weight: var(--fw-semibold);
    color: var(--accent-ink);
    cursor: pointer;
    transition: background-color var(--motion-quick) var(--ease-out);
  }
  .clear:hover {
    background: var(--accent-faint);
  }
  .clear:focus-visible {
    outline: var(--focus-ring);
    outline-offset: 2px;
  }
  /* A well like a field's, so the list reads as one control (and never as a panel on a panel). */
  .well {
    border: 1px solid var(--input-border);
    border-radius: var(--radius-md);
    background: var(--input-bg);
    overflow: clip;
  }
  .invalid .well {
    border-color: var(--danger);
  }
  .filter {
    padding: var(--space-2);
    border-bottom: 1px solid var(--border-strong);
  }
  .list {
    list-style: none;
    margin: 0;
    padding: var(--space-1);
    overflow-y: auto;
  }
  .row {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-2) var(--space-2) var(--space-2)
      calc(var(--space-2) + var(--depth, 0) * var(--space-5));
    border-radius: var(--radius-sm);
    transition: background-color var(--motion-quick) var(--ease-out);
  }
  .row:hover {
    background: var(--fill-hover);
  }
  .row.checked {
    background: var(--accent-soft);
  }
  .row.off {
    opacity: var(--disabled-opacity);
  }
  /* The tree's guide line, at the parent's indent. */
  .guide {
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc(var(--space-2) + (var(--depth) - 1) * var(--space-5) + 0.5rem);
    border-left: 1px solid var(--border-strong);
  }
  .body {
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
    min-width: 0;
  }
  .desc {
    padding-left: 1.75rem;
    font-size: var(--fs-xs);
    color: var(--text-3);
  }
  .meta {
    flex-shrink: 0;
    font-size: var(--fs-xs);
    color: var(--text-3);
    font-variant-numeric: tabular-nums;
  }
  .state {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-4);
    font-size: var(--fs-sm);
    color: var(--text-3);
  }
  .error {
    font-size: var(--fs-xs);
    color: var(--danger);
  }
  @media (prefers-reduced-motion: reduce) {
    .row,
    .clear {
      transition: none;
    }
  }
</style>
