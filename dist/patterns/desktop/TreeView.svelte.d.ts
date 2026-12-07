import type { IconName } from '../atoms/icons';
export interface TreeNode {
    id: string;
    label: string;
    /** Default: a folder for nodes with children, a file otherwise. */
    icon?: IconName | undefined;
    /** Icon colour: a palette name or any CSS colour. */
    color?: string | undefined;
    /** Grey text on the right (a size, a count). */
    meta?: string | undefined;
    children?: TreeNode[] | undefined;
}
/**
   * TreeView — a folder tree (files, outlines, layers). ARIA tree with one tab stop:
   * Up / Down move, Right opens a folder or steps into it, Left closes it or steps out to the
   * parent, Home / End jump, Enter or Space selects. A click on the arrow folds, a click on
   * the row selects.
   *
   * `trailing(node)` puts actions at the end of a row ("Add a child", a menu): they show while
   * the pointer is on the row, on the selected row and while the row has focus. Only the row
   * that holds the tree's tab stop lets Tab into them, so the tree stays one stop per row.
   *
   *   <TreeView nodes={files} bind:value bind:expanded label="Project files" />
   */
import type { Snippet } from 'svelte';
interface Props {
    nodes: TreeNode[];
    /** The selected node id. */
    value?: string | undefined;
    /** Ids of the open folders. */
    expanded?: string[];
    onselect?: ((node: TreeNode) => void) | undefined;
    ontoggle?: ((node: TreeNode, open: boolean) => void) | undefined;
    /** Accessible name of the tree. */
    label: string;
    /** Actions at the end of a row, after `meta` (buttons, a menu). A click there neither
     *  selects nor folds the row. */
    trailing?: Snippet<[TreeNode]> | undefined;
}
declare const TreeView: import("svelte").Component<Props, {}, "value" | "expanded">;
type TreeView = ReturnType<typeof TreeView>;
export default TreeView;
