import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$t as t,Ct as n,Dt as r,Et as i,Ft as a,Gt as o,Ht as s,Mn as c,N as l,Ot as u,Pt as d,Rt as f,Sn as p,V as ee,Vt as m,Wt as h,_t as g,cn as _,ct as v,d as y,hn as b,jn as x,kt as S,l as C,nt as w,on as T,tt as te,xn as ne,xt as E,z as re,zt as D}from"./iframe-C3j0E0wO.js";import{i as O,n as k,r as A,t as j}from"./create-runtime-stories-BxvEeZzv.js";import{n as M,t as ie}from"./Spinner-Ce_yRGI2.js";import{n as N,t as P}from"./Button-CCnUiT_y.js";import{n as F,t as ae}from"./Input-DY7A9_Dy.js";import{n as oe,t as se}from"./Field-DNje2PQB.js";import{n as I,t as L}from"./Card-jauRb5P8.js";import{n as R,t as ce}from"./SearchField-Dk-tn66n.js";import{n as z,t as B}from"./SegmentedControl-CnTEZU23.js";import{n as V,t as le}from"./Checkbox-DgmCqvor.js";import{n as H,t as U}from"./Grid-aW9a0cJO.js";import{n as W,t as G}from"./Stack-CXEWXOZz.js";import{n as ue,t as K}from"./Composer-Duo6iJy7.js";import{n as q,t as de}from"./CopyButton-ekSWXY-N.js";import{n as fe,t as pe}from"./Tabs-mOA5_fAs.js";import{n as me,t as he}from"./StatusText-CnIqYsuD.js";import{l as ge,t as _e}from"./mock-CO6eygD8.js";import{n as ve,t as ye}from"./CheckboxGroup-BoJCvSAI.js";import{n as be,t as xe}from"./Disclosure-B9dLzMMS.js";import{n as Se,t as Ce}from"./Markdown-Bl_QvOUs.js";import{n as we,t as Te}from"./FileDropzone-4VckYuls.js";import{a as J,i as Ee,n as De,o as Oe,r as ke,t as Ae}from"./CodeInput-UbVg0eXQ.js";function Y(e,n){let r=i();p(n,!0);let a=y(n,`value`,31,()=>h([])),u=y(n,`required`,3,!1),d=y(n,`disabled`,3,!1),x=y(n,`loading`,3,!1),C=y(n,`loadingLabel`,3,`Loading…`),O=y(n,`emptyMessage`,3,`Nothing to choose from yet.`),k=y(n,`filterable`,3,`auto`),A=y(n,`filterPlaceholder`,3,`Filter…`),j=y(n,`noMatchMessage`,3,e=>`Nothing matches “${e}”.`),M=y(n,`maxHeight`,3,`20rem`),N=y(n,`clearLabel`,3,`Clear`),P=y(n,`countLabel`,3,(e,t)=>`${e} of ${t} selected`),F=_(``),ae=b(()=>k()===!0||k()===`auto`&&n.options.length>6),oe=b(()=>{let e=o(F).trim().toLowerCase();if(!e)return n.options;let t=t=>t.label.toLowerCase().includes(e)||(t.description??``).toLowerCase().includes(e),r=n.options.map(()=>!1);return n.options.forEach((e,i)=>{if(!t(e))return;r[i]=!0;let a=e.depth??0;for(let e=i-1;e>=0&&a>0;e--){let t=n.options[e]?.depth??0;t<a&&(r[e]=!0,a=t)}}),n.options.filter((e,t)=>r[t])}),se=b(()=>new Set(n.options.map(e=>e.value))),I=b(()=>n.options.filter(e=>a().includes(e.value)).length);function L(e){a([...a().filter(e=>!o(se).has(e)),...n.options.map(e=>e.value).filter(t=>e.includes(t))]),n.onchange?.(a())}function R(e,t){d()||L(t?[...a(),e]:a().filter(t=>t!==e))}var z=We();let B;var V=f(z),H=f(V),U=f(H,!0),W=s(U),G=e=>{var t=je();E(e,t)};v(W,e=>{u()&&e(G)}),c(H);var ue=s(H,2),K=e=>{var r=Ne(),i=D(r),a=m(i,!0),c=s(i,2),l=e=>{var n=Me(),r=m(n,!0);t(()=>g(r,N())),S(`click`,n,()=>L([])),E(e,n)};v(c,e=>{o(I)&&!d()&&e(l)}),t(e=>g(a,e),[()=>P()(o(I),n.options.length)]),E(e,r)};v(ue,e=>{!x()&&n.options.length&&e(K)}),c(V);var q=s(V,2),de=f(q),fe=e=>{var n=Pe(),r=f(n);ie(r,{size:16});var i=s(r,1,!0);c(n),t(()=>g(i,C())),E(e,n)},pe=e=>{var n=Fe(),r=m(n,!0);t(()=>g(r,O())),E(e,n)},me=e=>{var i=He(),u=D(i),p=e=>{var t=Ie(),r=f(t);{let e=b(()=>n.filterLabel??`Filter ${n.label.toLowerCase()}`);ce(r,{size:`sm`,get label(){return o(e)},get placeholder(){return A()},get disabled(){return d()},get value(){return o(F)},set value(e){T(F,e,!0)}})}c(t),E(e,t)};v(u,e=>{o(ae)&&e(p)});var h=s(u,2);let _;te(h,21,()=>o(oe),w,(e,n,i)=>{let u=b(()=>a().includes(o(n).value)),p=b(()=>o(n).depth??0),h=b(()=>d()||!!o(n).disabled);var _=Be();let y,x;var S=f(_),C=e=>{var t=Le();E(e,t)};v(S,e=>{o(p)>0&&e(C)});var w=s(S,2),T=f(w);{let e=b(()=>o(n).description?`${r}-${i}-desc`:void 0);le(T,{get label(){return o(n).label},get checked(){return o(u)},get disabled(){return o(h)},get"aria-describedby"(){return o(e)},oncheckedchange:e=>R(o(n).value,e)})}var te=s(T,2),ne=e=>{var a=Re(),s=m(a,!0);t(()=>{l(a,`id`,`${r}-${i}-desc`),g(s,o(n).description)}),E(e,a)};v(te,e=>{o(n).description&&e(ne)}),c(w);var D=s(w,2),O=e=>{var r=ze(),i=m(r,!0);t(()=>g(i,o(n).meta)),E(e,r)};v(D,e=>{o(n).meta&&e(O)}),c(_),t(()=>{y=ee(_,1,`row svelte-dohm6t`,null,y,{checked:o(u),off:o(h)}),x=re(_,``,x,{"--depth":o(p)})}),E(e,_)},e=>{var n=Ve(),r=m(n,!0);t(e=>g(r,e),[()=>j()(o(F).trim())]),E(e,n)}),c(h),t(()=>_=re(h,``,_,{"max-height":M()})),E(e,i)};v(de,e=>{x()?e(fe):n.options.length?e(me,-1):e(pe,1)}),c(q);var he=s(q,2),ge=e=>{var i=Ue(),a=m(i,!0);t(()=>{l(i,`id`,`${r}-error`),g(a,n.error)}),E(e,i)};v(he,e=>{n.error&&e(ge)}),c(z),t(()=>{B=ee(z,1,`check-list svelte-dohm6t`,null,B,{invalid:!!n.error}),l(z,`aria-labelledby`,`${r}-label`),l(z,`aria-describedby`,n.error?`${r}-error`:void 0),l(H,`id`,`${r}-label`),g(U,n.label)}),E(e,z),ne()}var je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We;function Ge(){return(Ge=e((()=>{a(),d(),C(),V(),M(),R(),je=n(`<span class="req svelte-dohm6t" aria-hidden="true">*</span>`),Me=n(`<button type="button" class="clear svelte-dohm6t"> </button>`),Ne=n(`<span class="count svelte-dohm6t" aria-live="polite"> </span> <!>`,1),Pe=n(`<div class="state svelte-dohm6t" aria-busy="true"><!> </div>`),Fe=n(`<div class="state svelte-dohm6t"> </div>`),Ie=n(`<div class="filter svelte-dohm6t"><!></div>`),Le=n(`<span class="guide svelte-dohm6t" aria-hidden="true"></span>`),Re=n(`<span class="desc svelte-dohm6t"> </span>`),ze=n(`<span class="meta svelte-dohm6t"> </span>`),Be=n(`<li><!> <span class="body svelte-dohm6t"><!> <!></span> <!></li>`),Ve=n(`<li class="state svelte-dohm6t"> </li>`),He=n(`<!> <ul class="list svelte-dohm6t"></ul>`,1),Ue=n(`<span class="error svelte-dohm6t" role="alert"> </span>`),We=n(`<div role="group"><div class="head svelte-dohm6t"><span class="label svelte-dohm6t"> <!></span> <!></div> <div class="well svelte-dohm6t"><!></div> <!></div>`),u([`click`]),Y.__docgen={data:[{name:`label`,visibility:`public`,description:`Heading of the list; also the group's accessible name.`,keywords:[{name:`required`,description:``}],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1},{name:`options`,visibility:`public`,keywords:[{name:`required`,description:``}],kind:`let`,type:{kind:`type`,type:`array`,text:`CheckListOption[]`},static:!1,readonly:!1},{name:`value`,visibility:`public`,description:"The chosen values (bindable), in option order. Values outside `options` are kept.",keywords:[],kind:`let`,type:{kind:`type`,type:`array`,text:`string[]`},static:!1,readonly:!1,defaultValue:`...`},{name:`required`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`type`,type:`boolean`,text:`boolean`},static:!1,readonly:!1,defaultValue:`false`},{name:`error`,visibility:`public`,description:`A validation message under the list, announced.`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1},{name:`disabled`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`type`,type:`boolean`,text:`boolean`},static:!1,readonly:!1,defaultValue:`false`},{name:`loading`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`type`,type:`boolean`,text:`boolean`},static:!1,readonly:!1,defaultValue:`false`},{name:`loadingLabel`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1,defaultValue:`"Loading…"`},{name:`emptyMessage`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1,defaultValue:`"Nothing to choose from yet."`},{name:`filterable`,visibility:`public`,description:`The filter: always, never, or once there are more than six options.`,keywords:[],kind:`let`,type:{kind:`union`,type:[{kind:`type`,type:`boolean`,text:`boolean`},{kind:`const`,type:`string`,value:`auto`,text:`"auto"`}],text:`boolean | "auto"`},static:!1,readonly:!1,defaultValue:`"auto"`},{name:`filterLabel`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1},{name:`filterPlaceholder`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1,defaultValue:`"Filter…"`},{name:`noMatchMessage`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`function`,text:`(query: string) => string`},static:!1,readonly:!1,defaultValue:`function`},{name:`maxHeight`,visibility:`public`,description:`Height the list scrolls at, so lists side by side line up.`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1,defaultValue:`"20rem"`},{name:`clearLabel`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`type`,type:`string`,text:`string`},static:!1,readonly:!1,defaultValue:`"Clear"`},{name:`countLabel`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`function`,text:`(selected: number, total: number) => string`},static:!1,readonly:!1,defaultValue:`function`},{name:`onchange`,visibility:`public`,keywords:[],kind:`let`,type:{kind:`function`,text:`(value: string[]) => void`},static:!1,readonly:!1}],name:`CheckList.svelte`}})))()}function Ke(e,t){p(t,!0);let n=_(``),i=_(``),a=_(h([`search_products`,`get_product`])),l=_(``),u=_(null),d=_(`v3`),ee=_(`en`),m=_(``),g=_(!1),y=_(!0),S=_(``),C=_(`Looks good to me.
Can we keep the second version of the chart?
And move the totals to the top.`);function w(){T(m,``),T(g,!0);let e=_e.split(/(?<=\s)/),t=0,n=setInterval(()=>{T(m,o(m)+e.slice(t,t+3).join(``)),t+=3,t>=e.length&&(clearInterval(n),T(g,!1))},40)}let te=_(h([`editor`])),re=_(h([`design`])),O=[{value:`admin`,label:`Admin`,description:`Everything, including people and settings`},{value:`editor`,label:`Editor`,description:`Edit data and dashboards`},{value:`viewer`,label:`Viewer`,description:`Read only`}],k=[{value:`product`,label:`Product`,meta:`24 members`},{value:`design`,label:`Design`,meta:`8 members`,depth:1},{value:`research`,label:`Research`,meta:`5 members`,depth:1},{value:`field`,label:`Field studies`,meta:`2 members`,depth:2},{value:`engineering`,label:`Engineering`,meta:`41 members`},{value:`platform`,label:`Platform`,meta:`12 members`,depth:1},{value:`mobile`,label:`Mobile`,meta:`9 members`,depth:1},{value:`sales`,label:`Sales`,meta:`17 members`},{value:`partners`,label:`Partners`,meta:`4 members`,depth:1}];var A=et(),j=D(A);Z(j,{name:`Composer`,asChild:!0,children:(e,t)=>{G(e,{gap:`sm`,children:(e,t)=>{var r=Q(),a=D(r);K(a,{label:`Question`,placeholder:`Ask about products, stores or orders…`,buttonLabel:`Ask`,icon:`send`,onsubmit:e=>T(i,e,!0),get value(){return o(n)},set value(e){T(n,e,!0)}});var c=s(a,2),l=e=>{he(e,{get message(){return`Sent: ${o(i)??``}`}})};v(c,e=>{o(i)&&e(l)}),E(e,r)},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`A prompt box: the field and its send button share one glass box that glows while focused.
    Enter sends, Shift+Enter breaks the line; it grows with the text.`}},__svelteCsf:{rawCode:`<Stack gap="sm">
  <Composer
    bind:value={question}
    label="Question"
    placeholder="Ask about products, stores or orders…"
    buttonLabel="Ask"
    icon="send"
    onsubmit={(v) => (asked = v)}
  />
  {#if asked}<StatusText message="Sent: {asked}" />{/if}
</Stack>`}}});var M=s(j,2);Z(M,{name:`Composer inline, Cmd+Enter`,asChild:!0,children:(e,t)=>{K(e,{label:`Query`,layout:`inline`,submitOn:`mod-enter`,minRows:1,minLength:3,buttonLabel:`Categorise`,onsubmit:()=>{}})},$$slots:{default:!0},parameters:{docs:{description:{story:`One line with the button beside it; Cmd/Ctrl+Enter sends, so Enter can break lines.`}},__svelteCsf:{rawCode:`<Composer
  label="Query"
  layout="inline"
  submitOn="mod-enter"
  minRows={1}
  minLength={3}
  buttonLabel="Categorise"
  onsubmit={() => {}}
/>`}}});var ie=s(M,2);Z(ie,{name:`Composer inline, a reply`,asChild:!0,children:(e,t)=>{G(e,{gap:`sm`,children:(e,t)=>{var n=Q(),r=D(n);K(r,{label:`Reply`,placeholder:`Say something about this…`,layout:`inline`,minRows:1,maxRows:6,hint:!1,icon:`send`,sendVariant:`soft`,onsubmit:()=>T(S,``),get value(){return o(S)},set value(e){T(S,e,!0)}});var i=s(r,2);K(i,{label:`Reply, several lines`,layout:`inline`,minRows:1,maxRows:6,hint:!1,icon:`send`,onsubmit:()=>T(C,``),get value(){return o(C)},set value(e){T(C,e,!0)}}),E(e,n)},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`A reply box: one line is one control — the field as tall as its button, its text centred on
    it; more lines grow the field upwards and the button stays beside the last one.`}},__svelteCsf:{rawCode:`<Stack gap="sm">
  <Composer
    bind:value={reply}
    label="Reply"
    placeholder="Say something about this…"
    layout="inline"
    minRows={1}
    maxRows={6}
    hint={false}
    icon="send"
    sendVariant="soft"
    onsubmit={() => (reply = '')}
  />
  <Composer
    bind:value={longReply}
    label="Reply, several lines"
    layout="inline"
    minRows={1}
    maxRows={6}
    hint={false}
    icon="send"
    onsubmit={() => (longReply = '')}
  />
</Stack>`}}});var N=s(ie,2);Z(N,{name:`Markdown streaming`,asChild:!0,children:(e,t)=>{L(e,{title:`Answer`,actions:e=>{P(e,{size:`sm`,icon:`play`,label:`Stream answer`,onclick:w})},children:(e,t)=>{Ce(e,{get source(){return o(m)},get streaming(){return o(g)},placeholder:`The answer appears here.`})},$$slots:{actions:!0,default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:"A streamed answer: keep passing the growing `source`; a caret blinks while `streaming`."}},__svelteCsf:{rawCode:`<Card title="Answer">
  {#snippet actions()}<Button
      size="sm"
      icon="play"
      label="Stream answer"
      onclick={stream}
    />{/snippet}
  <Markdown source={streamed} {streaming} placeholder="The answer appears here." />
</Card>`}}});var F=s(N,2);Z(F,{name:`Markdown sanitized`,asChild:!0,children:(e,t)=>{L(e,{children:(e,t)=>{Ce(e,{source:qe})},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`Markdown is sanitized: the image's handler is gone.`}},__svelteCsf:{rawCode:`<Card>
  <Markdown source={UNSAFE} />
</Card>`}}});var oe=s(F,2);Z(oe,{name:`JobStatus`,asChild:!0,children:(e,t)=>{L(e,{children:(e,t)=>{G(e,{gap:`lg`,children:(e,t)=>{var n=Ye(),r=D(n);J(r,{status:`queued`});var i=s(r,2);J(i,{status:`running`,step:`importing · 12 files`});var a=s(i,2);J(a,{status:`running`,step:`resizing images`,done:17,total:40});var o=s(a,2);J(o,{status:`done`,done:40,total:40,detail:`38 updated · 2 skipped`});var c=s(o,2);J(c,{status:`failed`,step:`timeout after 30 min`,done:22,total:40});var l=s(c,2);J(l,{status:`cached`}),E(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`Where a background job stands: queued, running (with steps and progress), done, failed.`}},__svelteCsf:{rawCode:`<Card>
  <Stack gap="lg">
    <JobStatus status="queued" />
    <JobStatus status="running" step="importing · 12 files" />
    <JobStatus status="running" step="resizing images" done={17} total={40} />
    <JobStatus status="done" done={40} total={40} detail="38 updated · 2 skipped" />
    <JobStatus status="failed" step="timeout after 30 min" done={22} total={40} />
    <JobStatus status="cached" />
  </Stack>
</Card>`}}});var I=s(oe,2);Z(I,{name:`CheckboxGroup`,asChild:!0,children:(e,t)=>{L(e,{children:(e,t)=>{xe(e,{title:`Tools`,icon:`settings`,get meta(){return`${o(a).length??``} enabled`},get open(){return o(y)},set open(e){T(y,e,!0)},actions:e=>{P(e,{size:`xs`,label:`Reset`,onclick:()=>T(a,[`search_products`],!0)})},children:(e,t)=>{ye(e,{label:`Allowed tools`,get options(){return Je},mono:!0,get value(){return o(a)},set value(e){T(a,e,!0)}})},$$slots:{actions:!0,default:!0}})},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`A checkbox grid inside a Disclosure, with a reset action in its heading.`}},__svelteCsf:{rawCode:`<Card>
  <Disclosure title="Tools" icon="settings" meta="{tools.length} enabled" bind:open={toolsOpen}>
    {#snippet actions()}<Button
        size="xs"
        label="Reset"
        onclick={() => (tools = ['search_products'])}
      />{/snippet}
    <CheckboxGroup label="Allowed tools" options={toolOptions} bind:value={tools} mono />
  </Disclosure>
</Card>`}}});var R=s(I,2);Z(R,{name:`CheckList`,asChild:!0,children:(e,t)=>{U(e,{columns:2,min:`16rem`,children:(e,t)=>{var n=Q(),r=D(n);Y(r,{label:`Roles`,required:!0,get options(){return O},get value(){return o(te)},set value(e){T(te,e,!0)}}),Y(s(r,2),{label:`Groups`,get options(){return k},maxHeight:`16rem`,get value(){return o(re)},set value(e){T(re,e,!0)}}),E(e,n)},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`Pick several of many: roles with their meaning (named by the label, described by the line
    under it) beside a tree of groups. Type "field" in the filter: Field studies keeps Product
    and Research above it.`}},__svelteCsf:{rawCode:`<Grid columns={2} min="16rem">
  <CheckList label="Roles" required options={roleOptions} bind:value={roles} />
  <CheckList label="Groups" options={groupOptions} bind:value={groups} maxHeight="16rem" />
</Grid>`}}});var ce=s(R,2);Z(ce,{name:`CheckList states`,asChild:!0,children:(e,t)=>{U(e,{columns:3,min:`12rem`,children:(e,t)=>{var n=Xe(),r=D(n);Y(r,{label:`Groups`,options:[],loading:!0,loadingLabel:`Loading groups…`});var i=s(r,2);Y(i,{label:`Groups`,options:[],emptyMessage:`No groups yet. Create one to sort people into it.`}),Y(s(i,2),{label:`Roles`,required:!0,get options(){return O},value:[],error:`Choose at least one role`}),E(e,n)},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`Loading, nothing to choose from, and a validation error.`}},__svelteCsf:{rawCode:`<Grid columns={3} min="12rem">
  <CheckList label="Groups" options={[]} loading loadingLabel="Loading groups…" />
  <CheckList
    label="Groups"
    options={[]}
    emptyMessage="No groups yet. Create one to sort people into it."
  />
  <CheckList
    label="Roles"
    required
    options={roleOptions}
    value={[]}
    error="Choose at least one role"
  />
</Grid>`}}});var z=s(ce,2);Z(z,{name:`CodeInput`,asChild:!0,children:(e,t)=>{G(e,{gap:`md`,children:(e,t)=>{var n=Ze(),r=D(n);Ae(r,{label:`Device code`,length:8,groupAfter:4,get value(){return o(l)},set value(e){T(l,e,!0)}});var i=s(r,2);{let e=b(()=>o(l)||`—`);he(i,{get message(){return`Value: ${o(e)??``}`}})}var a=s(i,2);Ae(a,{label:`One-time code`,numeric:!0,length:6});var c=s(a,2);Ae(c,{label:`Wrong code`,numeric:!0,length:6,value:`123456`,invalid:!0}),E(e,n)},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`Type, paste "ABCD1234" into any box, Backspace goes back. Filled boxes tint in the accent.`}},__svelteCsf:{rawCode:`<Stack gap="md">
  <CodeInput label="Device code" length={8} groupAfter={4} bind:value={code} />
  <StatusText message="Value: {code || '—'}" />
  <CodeInput label="One-time code" numeric length={6} />
  <CodeInput label="Wrong code" numeric length={6} value="123456" invalid />
</Stack>`}}});var V=s(z,2);Z(V,{name:`FileDropzone`,asChild:!0,children:(e,t)=>{G(e,{gap:`md`,children:(e,t)=>{var n=Q(),r=D(n);Te(r,{accept:`.pdf,.md,.txt,.docx,.html`,maxBytes:52428800,hint:`PDF, Markdown, text, Word or HTML · up to 50 MB`,get file(){return o(u)},set file(e){T(u,e,!0)}});var i=s(r,2);Te(i,{file:new File([`x`.repeat(2048)],`quarterly-report.pdf`),progress:.64}),E(e,n)},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`Drop a file or click to choose; drag one over to see the accent glow. Below: an upload in
    progress.`}},__svelteCsf:{rawCode:`<Stack gap="md">
  <FileDropzone
    bind:file
    accept=".pdf,.md,.txt,.docx,.html"
    maxBytes={50 * 1024 * 1024}
    hint="PDF, Markdown, text, Word or HTML · up to 50 MB"
  />
  <FileDropzone file={new File(['x'.repeat(2048)], 'quarterly-report.pdf')} progress={0.64} />
</Stack>`}}});var le=s(V,2);Z(le,{name:`VersionRail`,asChild:!0,children:(e,t)=>{{let t=b(()=>[`v1`,`v2`,`v3`,`v4`,`v5`,`v6`].map((e,t)=>({value:e,label:e,marked:t===5,title:`Version ${t+1}`})));ke(e,{get items(){return o(t)},get value(){return o(d)},set value(e){T(d,e,!0)}})}},$$slots:{default:!0},parameters:{docs:{description:{story:`Jump between versions; the current one is the tinted "selected" layer (a selection, not an
    action, so no solid fill), the latest carries a dot.`}},__svelteCsf:{rawCode:`<VersionRail
  bind:value={version}
  items={['v1', 'v2', 'v3', 'v4', 'v5', 'v6'].map((v, i) => ({
    value: v,
    label: v,
    marked: i === 5,
    title: \`Version \${i + 1}\`,
  }))}
/>`}}});var H=s(le,2);Z(H,{name:`Route tabs with action`,asChild:!0,children:(e,t)=>{L(e,{children:(e,t)=>{pe(e,{label:`Sections`,value:`active`,tabs:[{value:`active`,label:`Active`,href:`#active`,count:1284},{value:`downloads`,label:`Downloads`,href:`#downloads`},{value:`archive`,label:`Archive`,href:`#archive`}],actions:e=>{P(e,{size:`sm`,variant:`primary`,icon:`plus`,label:`New`})},$$slots:{actions:!0}})},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`Tabs as links (route navigation) with a "+ New" action at the end.`}},__svelteCsf:{rawCode:`<Card>
  <Tabs
    label="Sections"
    value="active"
    tabs={[
      { value: 'active', label: 'Active', href: '#active', count: 1284 },
      { value: 'downloads', label: 'Downloads', href: '#downloads' },
      { value: 'archive', label: 'Archive', href: '#archive' },
    ]}
  >
    {#snippet actions()}<Button size="sm" variant="primary" icon="plus" label="New" />{/snippet}
  </Tabs>
</Card>`}}});var W=s(H,2);Z(W,{name:`Small segmented & wrap`,asChild:!0,children:(e,t)=>{G(e,{gap:`md`,align:`start`,children:(e,t)=>{var n=Q(),r=D(n);B(r,{size:`sm`,label:`Language`,options:[{value:`de`,label:`DE`},{value:`en`,label:`EN`}],get value(){return o(ee)},set value(e){T(ee,e,!0)}});var i=s(r,2);{let e=b(()=>[`256Mi`,`512Mi`,`1Gi`,`2Gi`,`5Gi`,`10Gi`,`20Gi`,`50Gi`].map(e=>({value:e,label:e})));B(i,{wrap:!0,label:`Capacity`,value:`1Gi`,get options(){return o(e)}})}E(e,n)},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`A compact pill switch, and many options wrapping onto several lines.`}},__svelteCsf:{rawCode:`<Stack gap="md" align="start">
  <SegmentedControl
    size="sm"
    label="Language"
    options={[
      { value: 'de', label: 'DE' },
      { value: 'en', label: 'EN' },
    ]}
    bind:value={lang}
  />
  <SegmentedControl
    wrap
    label="Capacity"
    value="1Gi"
    options={['256Mi', '512Mi', '1Gi', '2Gi', '5Gi', '10Gi', '20Gi', '50Gi'].map((v) => ({
      value: v,
      label: v,
    }))}
  />
</Stack>`}}});var ue=s(W,2);Z(ue,{name:`Field hint with code, inline copy`,asChild:!0,children:(e,t)=>{G(e,{gap:`md`,children:(e,t)=>{var n=$e(),i=D(n);se(i,{label:`User prompt`,hint:e=>{x();var t=Qe(),n=s(D(t));n.textContent=`{{content}}`,x(),E(e,t)},children:(e,t)=>{let n=()=>t?.().id;ae(e,{get id(){return n()},value:`Summarise {{content}}`})},$$slots:{hint:!0,default:!0}});var a=s(i,2),o=s(f(a));de(o,{value:`urn:doc:example-4711`,children:(e,t)=>{x();var n=r(`urn:doc:example-4711`);E(e,n)},$$slots:{default:!0}}),c(a),E(e,n)},$$slots:{default:!0}})},$$slots:{default:!0},parameters:{docs:{description:{story:`A hint with inline code, and a value that copies itself when clicked.`}},__svelteCsf:{rawCode:`<Stack gap="md">
  <Field label="User prompt">
    {#snippet hint()}Use <code>{'{{content}}'}</code> where the page text goes.{/snippet}
    {#snippet children({ id })}<Input {id} value={'Summarise {{content}}'} />{/snippet}
  </Field>
  <span>
    Document id:
    <CopyButton value="urn:doc:example-4711">urn:doc:example-4711</CopyButton>
  </span>
</Stack>`}}}),E(e,A),ne()}var X,Z,qe,Je,Q,Ye,Xe,Ze,Qe,$e,et,$,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;function _t(){return(_t=e((()=>{a(),d(),O(),ve(),Ge(),H(),De(),ue(),q(),be(),oe(),we(),Oe(),Se(),z(),fe(),Ee(),N(),I(),F(),me(),W(),ge(),C(),k(),X={title:`Molecules/Tools, input & output`,component:K,tags:[`autodocs`],parameters:{layout:`padded`}},{Story:Z}=A(X),qe=`**Bold**, a [link](https://example.com) and an unsafe <img src=x onerror="alert(1)"> image — the handler is removed.

> Quotes take the accent.

| City | Stores |
| --- | --- |
| Riverside | 42 |
| Lakeside | 31 |`,Je=[{value:`search_products`,label:`search_products`,description:`Full-text product search`},{value:`get_product`,label:`get_product`,description:`One product by id`},{value:`geocode`,label:`geocode`,description:`Place name to coordinates`},{value:`nearby`,label:`nearby`,description:`Stores within a radius`},{value:`orders`,label:`orders`,description:`Order history lookups`},{value:`admin_only`,label:`admin_only`,description:`Not available here`,disabled:!0}],Q=n(`<!> <!>`,1),Ye=n(`<!> <!> <!> <!> <!> <!>`,1),Xe=n(`<!> <!> <!>`,1),Ze=n(`<!> <!> <!> <!>`,1),Qe=n(`Use <code></code> where the page text goes.`,1),$e=n(`<!> <span>Document id: <!></span>`,1),et=n(`<!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!>`,1),Ke.__docgen={data:[],name:`Tools.stories.svelte`},$=j(Ke,X),tt=[`Composer`,`ComposerInlineCmdEnter`,`ComposerInlineAReply`,`MarkdownStreaming`,`MarkdownSanitized`,`JobStatus`,`CheckboxGroup`,`CheckList`,`CheckListStates`,`CodeInput`,`FileDropzone`,`VersionRail`,`RouteTabsWithAction`,`SmallSegmentedWrap`,`FieldHintWithCodeInlineCopy`],nt={...$.Composer,tags:[`svelte-csf-v5`]},rt={...$.ComposerInlineCmdEnter,tags:[`svelte-csf-v5`]},it={...$.ComposerInlineAReply,tags:[`svelte-csf-v5`]},at={...$.MarkdownStreaming,tags:[`svelte-csf-v5`]},ot={...$.MarkdownSanitized,tags:[`svelte-csf-v5`]},st={...$.JobStatus,tags:[`svelte-csf-v5`]},ct={...$.CheckboxGroup,tags:[`svelte-csf-v5`]},lt={...$.CheckList,tags:[`svelte-csf-v5`]},ut={...$.CheckListStates,tags:[`svelte-csf-v5`]},dt={...$.CodeInput,tags:[`svelte-csf-v5`]},ft={...$.FileDropzone,tags:[`svelte-csf-v5`]},pt={...$.VersionRail,tags:[`svelte-csf-v5`]},mt={...$.RouteTabsWithAction,tags:[`svelte-csf-v5`]},ht={...$.SmallSegmentedWrap,tags:[`svelte-csf-v5`]},gt={...$.FieldHintWithCodeInlineCopy,tags:[`svelte-csf-v5`]}})))()}_t();export{lt as CheckList,ut as CheckListStates,ct as CheckboxGroup,dt as CodeInput,nt as Composer,it as ComposerInlineAReply,rt as ComposerInlineCmdEnter,gt as FieldHintWithCodeInlineCopy,ft as FileDropzone,st as JobStatus,ot as MarkdownSanitized,at as MarkdownStreaming,mt as RouteTabsWithAction,ht as SmallSegmentedWrap,pt as VersionRail,tt as __namedExportsOrder,X as default};