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
declare const CheckList: import("svelte").Component<Props, {}, "value">;
type CheckList = ReturnType<typeof CheckList>;
export default CheckList;
