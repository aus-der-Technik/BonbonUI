import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ct as t,Ft as n,Gt as r,Ht as i,Pt as a,Sn as o,Wt as s,cn as c,hn as ee,l,on as u,xn as te,xt as d,zt as f}from"./iframe-DE1DPVBt.js";import{i as p,n as m,r as h,t as g}from"./create-runtime-stories-CVj44Sxm.js";import{n as _,t as v}from"./Button-xxkD0xnB.js";import{n as y,t as ne}from"./Field-CU_wvOk9.js";import{n as b,t as re}from"./SearchField-BJ6XMqcI.js";import{n as x,t as ie}from"./SegmentedControl-CF176P1-.js";import{n as S,t as ae}from"./Checkbox-D9n5cNyy.js";import{n as C,t as w}from"./TitlePill-C73ICYsk.js";import{n as T,t as E}from"./Row-D4p_BHb8.js";import{n as D,t as O}from"./ConfirmButton-B85_DGfM.js";import{n as k,t as oe}from"./GlassPill-BYG-ELyP.js";import{n as A,t as j}from"./UserMenu-CLeJfvw3.js";import{n as se,t as ce}from"./FilterBar-IWpjB6Mz.js";import{n as le,t as ue}from"./Pager-NJMgX2Ea.js";import{n as de,t as fe}from"./MultiSelect-DiKOLUmD.js";import{n as pe,t as M}from"./RefreshButton-Dileo3GY.js";import{n as me,t as N}from"./SignInCard-DlKP1yiA.js";function P(e,t){o(t,!0);let n=c(25),a=c(30),l=c(s([]));var p=H(),m=f(p);I(m,{name:`TitlePill`,parameters:{docs:{description:{story:"The liquid glass pill that opens an app's header: a glowing accent bar, the app's name and,\n    after a dash, what it does. Give it `href` to make it the way home."}},__svelteCsf:{rawCode:`<TitlePill {...args} />`}}});var h=i(m,2);I(h,{name:`TitlePill with logo`,asChild:!0,children:(e,t)=>{w(e,{title:`Studio`,subtitle:`plan, write and publish`,href:`#`,logo:e=>{v(e,{variant:`primary`,shape:`pill`,size:`sm`,icon:`sparkles`,iconOnly:!0,label:`Studio`})},$$slots:{logo:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:"`logo` replaces the accent bar with your own mark."}},__svelteCsf:{rawCode:`<TitlePill title="Studio" subtitle="plan, write and publish" href="#">
  {#snippet logo()}<Button
      variant="primary"
      shape="pill"
      size="sm"
      icon="sparkles"
      iconOnly
      label="Studio"
    />{/snippet}
</TitlePill>`}}});var g=i(h,2);I(g,{name:`Header row`,parameters:{docs:{story:{height:`16rem`},description:{story:`A whole header row: title pill, a glass toolbar that takes the free room, the refresh pill and
    the account chip. No wrapper styles — Row lines them up, the growing GlassPill pushes the
    rest right.`}},__svelteCsf:{rawCode:`<Row gap="md" wrap={false}>
  <TitlePill title="Orders" href="#" />
  <GlassPill as="search" label="Find orders" grow gap="sm">
    <SearchField label="Search orders" placeholder="Order no., customer…" shape="pill" />
  </GlassPill>
  <RefreshButton />
  <UserMenu email="jane.doe@example.com" name="Jane Doe" onsignout={() => {}} />
</Row>`}},asChild:!0,children:(e,t)=>{E(e,{gap:`md`,wrap:!1,children:(e,t)=>{var n=z(),r=f(n);w(r,{title:`Orders`,href:`#`});var a=i(r,2);oe(a,{as:`search`,label:`Find orders`,grow:!0,gap:`sm`,children:(e,t)=>{re(e,{label:`Search orders`,placeholder:`Order no., customer…`,shape:`pill`})},$$slots:{default:!0}});var o=i(a,2);M(o,{});var s=i(o,2);j(s,{email:`jane.doe@example.com`,name:`Jane Doe`,onsignout:()=>{}}),d(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}});var _=i(g,2);I(_,{name:`UserMenu with photo and entries`,parameters:{docs:{story:{height:`18rem`},description:{story:`The account chip with the person's photo and their own entries above Sign out.`}},__svelteCsf:{rawCode:`<Row gap="md" justify="end">
  <UserMenu
    email="jane.doe@example.com"
    name="Jane Doe"
    src={photo}
    items={[
      { label: 'Profile', icon: 'user', onselect: () => {} },
      { label: 'Access token', icon: 'key', onselect: () => {} },
    ]}
    onsignout={() => {}}
  />
</Row>`}},asChild:!0,children:(e,t)=>{E(e,{gap:`md`,justify:`end`,children:(e,t)=>{j(e,{email:`jane.doe@example.com`,name:`Jane Doe`,get src(){return R},items:[{label:`Profile`,icon:`user`,onselect:()=>{}},{label:`Access token`,icon:`key`,onselect:()=>{}}],onsignout:()=>{}})},$$slots:{default:!0}})},$$slots:{default:!0}});var y=i(_,2);I(y,{name:`RefreshButton`,asChild:!0,children:(e,t)=>{E(e,{gap:`sm`,children:(e,t)=>{var n=B(),r=f(n);M(r,{});var a=i(r,2);M(a,{loading:!0});var o=i(a,2);M(o,{live:!0}),d(e,n)},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`Idle, refreshing, and live (a connection pushes updates, so it turns green and pulses).`}},__svelteCsf:{rawCode:`<Row gap="sm">
  <RefreshButton />
  <RefreshButton loading />
  <RefreshButton live />
</Row>`}}});var b=i(y,2);I(b,{name:`RefreshButton in a panel`,asChild:!0,children:(e,t)=>{E(e,{gap:`sm`,children:(e,t)=>{var n=B(),r=f(n);M(r,{variant:`secondary`,size:`sm`});var a=i(r,2);M(a,{variant:`ghost`,size:`sm`});var o=i(a,2);M(o,{variant:`secondary`,size:`md`,loading:!0}),d(e,n)},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`Inside a panel the accent pill would compete with the page's main action: a secondary or
    ghost RefreshButton in a smaller size belongs to the panel it refreshes.`}},__svelteCsf:{rawCode:`<Row gap="sm">
  <RefreshButton variant="secondary" size="sm" />
  <RefreshButton variant="ghost" size="sm" />
  <RefreshButton variant="secondary" size="md" loading />
</Row>`}}});var x=i(b,2);I(x,{name:`ConfirmButton`,asChild:!0,children:(e,t)=>{E(e,{children:(e,t)=>{var n=V(),r=f(n);O(r,{icon:`trash`,onconfirm:()=>new Promise(e=>setTimeout(e,800))});var a=i(r,2);O(a,{shape:`pill`,label:`Remove member`,confirmLabel:`Remove for good`,busyLabel:`Removing…`,onconfirm:()=>new Promise(e=>setTimeout(e,800))}),d(e,n)},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`Two-step delete: quiet and neutral at rest (a list of rows with red "Delete"s reads loud), the
    first click arms it into a solid danger button next to "Cancel", with one
    gummy wobble so the "are you sure?" is felt. Escape disarms. Deleting never throws
    sprinkles — removing things is not a party. This one resolves after 800 ms.`}},__svelteCsf:{rawCode:`<Row>
  <ConfirmButton
    icon="trash"
    onconfirm={() => new Promise((resolve) => setTimeout(resolve, 800))}
  />
  <ConfirmButton
    shape="pill"
    label="Remove member"
    confirmLabel="Remove for good"
    busyLabel="Removing…"
    onconfirm={() => new Promise((resolve) => setTimeout(resolve, 800))}
  />
</Row>`}}});var S=i(x,2);I(S,{name:`ConfirmButton done`,asChild:!0,children:(e,t)=>{O(e,{icon:`trash`,doneLabel:`Deleted`,onconfirm:()=>new Promise(e=>setTimeout(e,600))})},$$slots:{default:!0},parameters:{docs:{description:{story:`With \`doneLabel\` the button itself says "Deleted" with a check for two seconds after the
    promise resolves — the confirmation shows where you clicked, and screen readers hear it
    politely. Then it returns to rest.`}},__svelteCsf:{rawCode:`<ConfirmButton
  icon="trash"
  doneLabel="Deleted"
  onconfirm={() => new Promise((resolve) => setTimeout(resolve, 600))}
/>`}}});var C=i(S,2);I(C,{name:`ConfirmButton failing`,asChild:!0,children:(e,t)=>{O(e,{onconfirm:()=>Promise.reject(Error(`403 Forbidden`))})},$$slots:{default:!0},parameters:{docs:{description:{story:`A rejected promise shows its message beside the buttons.`}},__svelteCsf:{rawCode:`<ConfirmButton onconfirm={() => Promise.reject(new Error('403 Forbidden'))} />`}}});var T=i(C,2);I(T,{name:`Pager`,asChild:!0,children:(e,t)=>{ue(e,{get offset(){return r(n)},limit:25,total:1234,onpage:e=>u(n,e,!0)})},$$slots:{default:!0},parameters:{docs:{description:{story:`Offset paging with a tabular "26–50 of 1,234".`}},__svelteCsf:{rawCode:`<Pager {offset} limit={25} total={1234} onpage={(next) => (offset = next)} />`}}});var D=i(T,2);I(D,{name:`FilterBar`,parameters:{docs:{story:{height:`18rem`},description:{story:"A dashboard's filters in one glass card: controls align on their bottom edge, `actions` sit\n    at the far end."}},__svelteCsf:{rawCode:`<FilterBar>
  <Field label="Time range" group>
    {#snippet children({ labelId })}
      <SegmentedControl
        labelledby={labelId}
        options={[
          { value: 7, label: '7 days' },
          { value: 30, label: '30 days' },
          { value: 90, label: '90 days' },
        ]}
        bind:value={days}
      />
    {/snippet}
  </Field>
  <MultiSelect
    label="Status"
    allLabel="Any status"
    unit="statuses"
    groups={[{ options: statuses }]}
    value={status}
    onchange={(v) => (status = v)}
  />
  <Checkbox label="With notes only" />
  {#snippet actions()}
    <Button
      variant="ghost"
      label="Reset"
      onclick={() => {
        days = 30;
        status = [];
      }}
    />
  {/snippet}
</FilterBar>`}},asChild:!0,children:(e,t)=>{ce(e,{actions:e=>{v(e,{variant:`ghost`,label:`Reset`,onclick:()=>{u(a,30),u(l,[],!0)}})},children:(e,t)=>{var n=B(),o=f(n);ne(o,{label:`Time range`,group:!0,children:(e,t)=>{let n=()=>t?.().labelId;ie(e,{get labelledby(){return n()},options:[{value:7,label:`7 days`},{value:30,label:`30 days`},{value:90,label:`90 days`}],get value(){return r(a)},set value(e){u(a,e,!0)}})},$$slots:{default:!0}});var s=i(o,2);{let e=ee(()=>[{options:L}]);fe(s,{label:`Status`,allLabel:`Any status`,unit:`statuses`,get groups(){return r(e)},get value(){return r(l)},onchange:e=>u(l,e,!0)})}var c=i(s,2);ae(c,{label:`With notes only`}),d(e,n)},$$slots:{actions:!0,default:!0}})},$$slots:{default:!0}});var k=i(D,2);I(k,{name:`SignInCard`,asChild:!0,children:(e,t)=>{N(e,{title:`Sign in to edit the catalogue`,text:`Every change is recorded under your name, so the editor needs to know who you are.`,onsignin:()=>{}})},$$slots:{default:!0},parameters:{docs:{description:{story:`Shown in place of content until the user signs in.`}},__svelteCsf:{rawCode:`<SignInCard
  title="Sign in to edit the catalogue"
  text="Every change is recorded under your name, so the editor needs to know who you are."
  onsignin={() => {}}
/>`}}});var A=i(k,2);I(A,{name:`SignInCard centred with error`,asChild:!0,children:(e,t)=>{N(e,{align:`center`,title:`Welcome back`,text:`Use your work account to continue.`,error:`Your session expired. Please sign in again.`,onsignin:()=>{}})},$$slots:{default:!0},parameters:{docs:{description:{story:`Centred, with an error: the card shakes once.`}},__svelteCsf:{rawCode:`<SignInCard
  align="center"
  title="Welcome back"
  text="Use your work account to continue."
  error="Your session expired. Please sign in again."
  onsignin={() => {}}
/>`}}}),d(e,p),te()}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,he,ge,_e,ve,ye;function $(){return($=e((()=>{n(),a(),p(),D(),y(),se(),k(),de(),le(),pe(),b(),x(),me(),C(),A(),_(),S(),T(),l(),m(),F={title:`Molecules/Header & actions`,component:w,tags:[`autodocs`],args:{title:`Inventory`,subtitle:`stock across all stores`}},{Story:I}=h(F),L=[`Open`,`Packed`,`Shipped`,`Returned`].map(e=>({value:e.toLowerCase(),label:e})),R=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Crect%20width%3D%2248%22%20height%3D%2248%22%20fill%3D%22%23c9d6e8%22%2F%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2219%22%20r%3D%229%22%20fill%3D%22%237d8fa8%22%2F%3E%3Cellipse%20cx%3D%2224%22%20cy%3D%2244%22%20rx%3D%2216%22%20ry%3D%2212%22%20fill%3D%22%237d8fa8%22%2F%3E%3C%2Fsvg%3E`,z=t(`<!> <!> <!> <!>`,1),B=t(`<!> <!> <!>`,1),V=t(`<!> <!>`,1),H=t(`<!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!>`,1),P.__docgen={data:[],name:`Actions.stories.svelte`},U=g(P,F),W=[`TitlePill`,`TitlePillWithLogo`,`HeaderRow`,`UserMenuWithPhotoAndEntries`,`RefreshButton`,`RefreshButtonInAPanel`,`ConfirmButton`,`ConfirmButtonDone`,`ConfirmButtonFailing`,`Pager`,`FilterBar`,`SignInCard`,`SignInCardCentredWithError`],G={...U.TitlePill,tags:[`svelte-csf-v5`]},K={...U.TitlePillWithLogo,tags:[`svelte-csf-v5`]},q={...U.HeaderRow,tags:[`svelte-csf-v5`]},J={...U.UserMenuWithPhotoAndEntries,tags:[`svelte-csf-v5`]},Y={...U.RefreshButton,tags:[`svelte-csf-v5`]},X={...U.RefreshButtonInAPanel,tags:[`svelte-csf-v5`]},Z={...U.ConfirmButton,tags:[`svelte-csf-v5`]},Q={...U.ConfirmButtonDone,tags:[`svelte-csf-v5`]},he={...U.ConfirmButtonFailing,tags:[`svelte-csf-v5`]},ge={...U.Pager,tags:[`svelte-csf-v5`]},_e={...U.FilterBar,tags:[`svelte-csf-v5`]},ve={...U.SignInCard,tags:[`svelte-csf-v5`]},ye={...U.SignInCardCentredWithError,tags:[`svelte-csf-v5`]}})))()}$();export{Z as ConfirmButton,Q as ConfirmButtonDone,he as ConfirmButtonFailing,_e as FilterBar,q as HeaderRow,ge as Pager,Y as RefreshButton,X as RefreshButtonInAPanel,ve as SignInCard,ye as SignInCardCentredWithError,G as TitlePill,K as TitlePillWithLogo,J as UserMenuWithPhotoAndEntries,W as __namedExportsOrder,F as default};