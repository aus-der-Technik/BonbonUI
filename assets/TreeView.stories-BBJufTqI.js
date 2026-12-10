import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ct as t,Ft as n,Gt as r,Ht as i,Mn as a,On as o,Pt as s,Rt as c,Sn as l,Wt as u,cn as d,l as f,on as p,xn as m,xt as h,zt as g}from"./iframe-C3j0E0wO.js";import{i as _,n as v,r as y,t as b}from"./create-runtime-stories-BxvEeZzv.js";import{n as x,t as S}from"./TreeView-BBJjEVZv.js";import{f as C,u as w}from"./mock-desktop-DZRORnrh.js";import{n as T,t as E}from"./IconButton-Di3-43QK.js";function D(e,t){l(t,!0);let n=(e,t=o)=>{E(e,{icon:`plus`,size:`sm`,get label(){return`Add a group to ${t().label??``}`},onclick:()=>{p(_,x(r(_),t().id),!0),r(y).includes(t().id)||p(y,[...r(y),t().id],!0)}})},s=d(`window`),f=d(u([`src`,`lib`])),_=d(u([{id:`team`,label:`Team`,meta:`3`,children:[{id:`design`,label:`Design`,meta:`1`,children:[]},{id:`research`,label:`Research`,meta:`2`,children:[]}]},{id:`guests`,label:`Guests`,meta:`0`,children:[]}])),v=d(`design`),y=d(u([`team`])),b=0;function x(e,t){return e.map(e=>e.id===t?{...e,children:[...e.children??[],{id:`new-${++b}`,label:`New group ${b}`,meta:`0`,children:[]}]}:{...e,children:e.children&&x(e.children,t)})}var C=j(),T=g(C);k(T,{name:`TreeView`,asChild:!0,children:(e,t)=>{var n=A(),i=c(n);S(i,{get nodes(){return w},label:`Project files`,get value(){return r(s)},set value(e){p(s,e,!0)},get expanded(){return r(f)},set expanded(e){p(f,e,!0)}}),a(n),h(e,n)},$$slots:{default:!0},parameters:{docs:{description:{story:`A project tree. Up / Down move, Right opens or steps in, Left closes or steps out, Enter
    selects.

    Why not a solid coloured row for the selection? In a tree you scan icons and names; a solid
    slab of colour hides the file-type colours exactly where you are looking. The selected
    layer keeps them visible and matches the SourceList next to it.`}},__svelteCsf:{rawCode:`<div style="max-width:20rem">
  <TreeView nodes={fileTree} bind:value bind:expanded label="Project files" />
</div>`}}});var D=i(T,2);k(D,{name:`TreeView with row actions`,asChild:!0,children:(e,t)=>{var i=A(),o=c(i);S(o,{get nodes(){return r(_)},label:`Groups`,get trailing(){return n},get value(){return r(v)},set value(e){p(v,e,!0)},get expanded(){return r(y)},set expanded(e){p(y,e,!0)}}),a(i),h(e,i)},$$slots:{default:!0},parameters:{docs:{description:{story:`Actions at the end of a row (\`trailing\`): they show under the pointer, on the selected row
    and while the row has focus, and Tab reaches them only from the row that holds the tree's
    tab stop. A press there neither selects nor folds the row.`}},__svelteCsf:{rawCode:`<div style="max-width:20rem">
  <TreeView
    nodes={outline}
    bind:value={picked}
    bind:expanded={open}
    label="Groups"
    trailing={rowActions}
  />
</div>`}}}),h(e,C),m()}var O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{n(),s(),_(),x(),T(),C(),f(),v(),O={title:`Organisms/Desktop & OS/TreeView`,component:S,tags:[`autodocs`]},{Story:k}=y(O),A=t(`<div style="max-width:20rem"><!></div>`),j=t(`<!> <!>`,1),D.__docgen={data:[],name:`TreeView.stories.svelte`},M=b(D,O),N=[`TreeView`,`TreeViewWithRowActions`],P={...M.TreeView,tags:[`svelte-csf-v5`]},F={...M.TreeViewWithRowActions,tags:[`svelte-csf-v5`]}})))()}I();export{P as TreeView,F as TreeViewWithRowActions,N as __namedExportsOrder,O as default};