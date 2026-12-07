<script module lang="ts">
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import TreeView, { type TreeNode } from './TreeView.svelte';
  import IconButton from '../atoms/IconButton.svelte';
  import { fileTree } from '../../demo/mock-desktop';

  const { Story } = defineMeta({
    title: 'Organisms/Desktop & OS/TreeView',
    component: TreeView,
    tags: ['autodocs'],
  });
</script>

<script lang="ts">
  let value = $state('window');
  let expanded = $state(['src', 'lib']);

  // Row actions: a folder takes a new file, every row can be removed.
  let outline = $state<TreeNode[]>([
    {
      id: 'team',
      label: 'Team',
      meta: '3',
      children: [
        { id: 'design', label: 'Design', meta: '1', children: [] },
        { id: 'research', label: 'Research', meta: '2', children: [] },
      ],
    },
    { id: 'guests', label: 'Guests', meta: '0', children: [] },
  ]);
  let picked = $state('design');
  let open = $state(['team']);
  let added = 0;

  function addTo(list: TreeNode[], parentId: string): TreeNode[] {
    return list.map((node) =>
      node.id === parentId
        ? {
            ...node,
            children: [
              ...(node.children ?? []),
              { id: `new-${++added}`, label: `New group ${added}`, meta: '0', children: [] },
            ],
          }
        : { ...node, children: node.children && addTo(node.children, parentId) },
    );
  }
</script>

{#snippet rowActions(node: TreeNode)}
  <IconButton
    icon="plus"
    size="sm"
    label="Add a group to {node.label}"
    onclick={() => {
      outline = addTo(outline, node.id);
      if (!open.includes(node.id)) open = [...open, node.id];
    }}
  />
{/snippet}

<!-- A project tree. Up / Down move, Right opens or steps in, Left closes or steps out, Enter
     selects.

     Why not a solid coloured row for the selection? In a tree you scan icons and names; a solid
     slab of colour hides the file-type colours exactly where you are looking. The selected
     layer keeps them visible and matches the SourceList next to it. -->
<Story name="TreeView" asChild>
  <div style="max-width:20rem">
    <TreeView nodes={fileTree} bind:value bind:expanded label="Project files" />
  </div>
</Story>

<!-- Actions at the end of a row (`trailing`): they show under the pointer, on the selected row
     and while the row has focus, and Tab reaches them only from the row that holds the tree's
     tab stop. A press there neither selects nor folds the row. -->
<Story name="TreeView with row actions" asChild>
  <div style="max-width:20rem">
    <TreeView
      nodes={outline}
      bind:value={picked}
      bind:expanded={open}
      label="Groups"
      trailing={rowActions}
    />
  </div>
</Story>
