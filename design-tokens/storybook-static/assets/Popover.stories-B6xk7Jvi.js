import{r as c,R as e}from"./index-DCXu2c-y.js";import{B as f}from"./Button-DIwiADV8.js";const pe=()=>e.createElement("svg",{className:"popover__search-icon",width:"16",height:"16",viewBox:"0 0 16 16",fill:"none"},e.createElement("circle",{cx:"7",cy:"7",r:"4.5",stroke:"currentColor",strokeWidth:"1.4"}),e.createElement("path",{d:"M10.5 10.5L13 13",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round"})),le=()=>e.createElement("svg",{className:"popover__item-check",width:"14",height:"14",viewBox:"0 0 14 14",fill:"none"},e.createElement("path",{d:"M2.5 7L5.5 10L11.5 4",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})),me=()=>e.createElement("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none"},e.createElement("path",{d:"M4 4L12 12M12 4L4 12",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})),de=()=>e.createElement("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none"},e.createElement("path",{d:"M3 5L7 9L11 5",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"}));function p({trigger:o,placement:l="bottom-start",title:r,children:t,onClose:s,open:a,onOpenChange:n}){const[_,d]=c.useState(!1),I=a!==void 0,v=I?a:_,B=c.useRef(null);function ie(){I?n==null||n(!v):d(u=>!u)}function T(){I?n==null||n(!1):d(!1),s==null||s()}return c.useEffect(()=>{if(!v)return;function u(x){var D;(D=B.current)!=null&&D.contains(x.target)||T()}return document.addEventListener("mousedown",u),()=>document.removeEventListener("mousedown",u)},[v]),c.useEffect(()=>{if(!v)return;function u(x){x.key==="Escape"&&T()}return document.addEventListener("keydown",u),()=>document.removeEventListener("keydown",u)},[v]),e.createElement("span",{className:"popover-wrapper",ref:B},e.createElement("span",{onClick:ie,style:{cursor:"pointer"}},o),v&&e.createElement("div",{className:`popover popover--${l}`,role:"dialog","aria-modal":"false"},(r||s)&&e.createElement("div",{className:"popover__header"},r&&e.createElement("span",{className:"popover__title"},r),s&&e.createElement("button",{className:"popover__close",onClick:T,"aria-label":"Close"},e.createElement(me,null))),t))}function ae({value:o,onChange:l,placeholder:r="Search…"}){return e.createElement("div",{className:"popover__search"},e.createElement(pe,null),e.createElement("input",{className:"popover__search-input",type:"text",placeholder:r,value:o,onChange:t=>l==null?void 0:l(t.target.value)}))}function m({children:o}){return e.createElement("ul",{className:"popover__list",role:"listbox"},o)}function i({label:o,selected:l=!1,disabled:r=!1,icon:t=null,badge:s=null,showCheck:a=!0,onClick:n}){return e.createElement("li",{className:["popover__item",l?"popover__item--selected":"",r?"popover__item--disabled":""].filter(Boolean).join(" "),role:"option","aria-selected":l,onClick:r?void 0:n},e.createElement("span",{className:"popover__checkbox","aria-hidden":"true"},l&&e.createElement("svg",{width:"10",height:"10",viewBox:"0 0 10 10",fill:"none"},e.createElement("path",{d:"M1.5 5L4 7.5L8.5 2.5",stroke:"#fff",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}))),t&&e.createElement("span",{className:"popover__item-icon"},t),e.createElement("span",{style:{flex:1}},o),s!=null&&e.createElement("span",{className:"popover__item-badge"},s),a&&l&&!s&&e.createElement(le,null))}function se({label:o,color:l="#9ea0a9",selected:r=!1,onClick:t}){return e.createElement("li",{className:["popover__item",r?"popover__item--selected":""].filter(Boolean).join(" "),role:"option","aria-selected":r,onClick:t},e.createElement("span",{className:"popover__status-dot",style:{background:l}}),e.createElement("span",{style:{flex:1}},o),r&&e.createElement(le,null))}function C(){return e.createElement("div",{className:"popover__divider",role:"separator"})}function ne({children:o}){return e.createElement("div",{className:"popover__section-label"},o)}function N({children:o}){return e.createElement("div",{className:"popover__footer"},o)}function w({label:o,children:l,defaultOpen:r=!1}){const[t,s]=c.useState(r);return e.createElement(e.Fragment,null,e.createElement("li",{className:"popover__item",onClick:()=>s(a=>!a),style:{fontWeight:600,color:"#222326"}},e.createElement("span",{style:{flex:1}},o),e.createElement("span",{style:{transform:t?"rotate(180deg)":"none",transition:"transform 140ms",color:"#9ea0a9"}},e.createElement(de,null))),t&&l)}p.__docgenInfo={description:`Popover — floating panel anchored to a trigger element.

Generated from Figma "PopOver" component set (nodes 4612:2922–4612:3053).

Props
  trigger    — React element that opens the popover on click
  placement  — bottom-start | bottom-end | bottom | top-start | top-end | top
  title      — optional header text
  onClose    — optional close callback (shows × button)
  open       — controlled open state (uncontrolled if omitted)
  onOpenChange — controlled open handler`,methods:[],displayName:"Popover",props:{placement:{defaultValue:{value:"'bottom-start'",computed:!1},required:!1}}};ae.__docgenInfo={description:'Search input row — "PopOver / Search"',methods:[],displayName:"PopoverSearch",props:{placeholder:{defaultValue:{value:"'Search…'",computed:!1},required:!1}}};m.__docgenInfo={description:"Scrollable list container",methods:[],displayName:"PopoverList"};i.__docgenInfo={description:'Single row item — "PopOver / Row Item"',methods:[],displayName:"PopoverItem",props:{selected:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},icon:{defaultValue:{value:"null",computed:!1},required:!1},badge:{defaultValue:{value:"null",computed:!1},required:!1},showCheck:{defaultValue:{value:"true",computed:!1},required:!1}}};se.__docgenInfo={description:'Status row item — "PopOver / Row Status Item"',methods:[],displayName:"PopoverStatusItem",props:{color:{defaultValue:{value:"'#9ea0a9'",computed:!1},required:!1},selected:{defaultValue:{value:"false",computed:!1},required:!1}}};C.__docgenInfo={description:"Divider",methods:[],displayName:"PopoverDivider"};ne.__docgenInfo={description:"Section label",methods:[],displayName:"PopoverSectionLabel"};N.__docgenInfo={description:"Footer slot",methods:[],displayName:"PopoverFooter"};w.__docgenInfo={description:"Collapsible section",methods:[],displayName:"PopoverCollapsible",props:{defaultOpen:{defaultValue:{value:"false",computed:!1},required:!1}}};function ce({content:o,position:l="top",children:r}){return e.createElement("span",{className:"tooltip-wrapper"},r,e.createElement("span",{className:`tooltip tooltip--${l}`,role:"tooltip"},e.createElement("span",{className:"tooltip__arrow","aria-hidden":"true"}),e.createElement("span",{className:"tooltip__bubble"},o)))}ce.__docgenInfo={description:`Tooltip — generated from Figma component "Tooltip" (node 1818:7782).

Positions: top | bottom | left | right
Shows on hover / focus-within of the trigger child.`,methods:[],displayName:"Tooltip",props:{position:{defaultValue:{value:"'top'",computed:!1},required:!1}}};const Ee={title:"Components/Popover",parameters:{layout:"centered"}},g=({label:o="Open Popover"})=>e.createElement(f,{style:"Secondary",size:"medium",label:o}),h={name:"Tooltip — Positions",parameters:{layout:"padded"},render:()=>e.createElement("div",{style:{display:"flex",gap:48,alignItems:"center",justifyContent:"center",padding:64,flexWrap:"wrap"}},["top","bottom","left","right"].map(o=>e.createElement(ce,{key:o,position:o,content:"Tooltip content."},e.createElement(f,{style:"Primary",size:"medium",label:`Hover me — ${o}`}))))},ue=["001: Elevator Vestibule","002: Entry","003: Bar","004: Powder Room","005: Hallway/Laundry Closet","006: Kitchen","007: Living/Dining"],b={name:"Popover — Searchable List",render:()=>{const[o,l]=c.useState(""),[r,t]=c.useState(new Set(["002: Entry"])),s=ue.filter(n=>n.toLowerCase().includes(o.toLowerCase()));function a(n){t(_=>{const d=new Set(_);return d.has(n)?d.delete(n):d.add(n),d})}return e.createElement(p,{trigger:e.createElement(g,{label:"Select Rooms"}),placement:"bottom-start",title:"Rooms"},e.createElement(ae,{value:o,onChange:l,placeholder:"Search rooms…"}),e.createElement(m,null,s.map(n=>e.createElement(i,{key:n,label:n,selected:r.has(n),onClick:()=>a(n)})),s.length===0&&e.createElement("li",{style:{padding:"12px 16px",fontSize:14,color:"#9ea0a9",fontFamily:"Inter, sans-serif"}},"No results")))}},ve=["Rename","Duplicate","Move to…","Share","Download"],S={name:"Popover — Default List",render:()=>{const[o,l]=c.useState(null);return e.createElement(p,{trigger:e.createElement(g,{label:"Actions"}),placement:"bottom-start"},e.createElement(m,null,ve.map(r=>e.createElement(i,{key:r,label:r,selected:o===r,showCheck:!1,onClick:()=>l(r)})),e.createElement(C,null),e.createElement(i,{label:"Delete",showCheck:!1,onClick:()=>{},icon:e.createElement("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none"},e.createElement("path",{d:"M3 4h10M6 4V2.5h4V4M5 4l.5 9h5L11 4",stroke:"#ac3333",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"}))})))}},fe=[{label:"To Do",color:"#9ea0a9"},{label:"In Progress",color:"#778fed"},{label:"In Review",color:"#cd8b28"},{label:"Done",color:"#067503"},{label:"Blocked",color:"#ac3333"}],E={name:"Popover — Status List",render:()=>{const[o,l]=c.useState("In Progress");return e.createElement(p,{trigger:e.createElement(g,{label:`Status: ${o}`}),placement:"bottom-start",title:"Set Status"},e.createElement(m,null,fe.map(r=>e.createElement(se,{key:r.label,label:r.label,color:r.color,selected:o===r.label,onClick:()=>l(r.label)}))))}},P={name:"Popover — Collapsible List",render:()=>{const[o,l]=c.useState(new Set),r=t=>l(s=>{const a=new Set(s);return a.has(t)?a.delete(t):a.add(t),a});return e.createElement(p,{trigger:e.createElement(g,{label:"Filter by…"}),placement:"bottom-start",title:"Filters"},e.createElement(m,null,e.createElement(w,{label:"Assignee",defaultOpen:!0},["Alice","Bob","Carol","David"].map(t=>e.createElement(i,{key:t,label:t,selected:o.has(t),onClick:()=>r(t)}))),e.createElement(C,null),e.createElement(w,{label:"Priority"},["Urgent","High","Medium","Low"].map(t=>e.createElement(i,{key:t,label:t,selected:o.has(t),onClick:()=>r(t)}))),e.createElement(C,null),e.createElement(w,{label:"Due Date"},["Today","This week","This month","Overdue"].map(t=>e.createElement(i,{key:t,label:t,selected:o.has(t),onClick:()=>r(t)})))),e.createElement(N,null,e.createElement(f,{style:"Tertiary",size:"small",label:"Clear all",onClick:()=>l(new Set)}),e.createElement(f,{style:"Primary",size:"small",label:"Apply"})))}},ge={"Floor 1":["Lobby","Entry","Bar","Kitchen"],"Floor 2":["Master Bedroom","Bathroom","Office","Hallway"],"Floor 3":["Terrace","Storage","Utility"]},y={name:"Popover — Multiple Columns",render:()=>{const[o,l]=c.useState(new Set),r=t=>l(s=>{const a=new Set(s);return a.has(t)?a.delete(t):a.add(t),a});return e.createElement(p,{trigger:e.createElement(g,{label:"Select Spaces"}),placement:"bottom-start",title:"Spaces",onClose:()=>{}},e.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",minWidth:420}},Object.entries(ge).map(([t,s],a)=>e.createElement("div",{key:t,style:{borderRight:a<2?"1px solid #e4e5e8":"none"}},e.createElement(ne,null,t),e.createElement(m,null,s.map(n=>e.createElement(i,{key:n,label:n,selected:o.has(n),showCheck:!1,onClick:()=>r(n)})))))),e.createElement(N,null,e.createElement(f,{style:"Primary",size:"small",label:`Confirm (${o.size})`})))}},he=[{name:"Bug",count:12},{name:"Feature",count:4},{name:"Design",count:7},{name:"Backend",count:23},{name:"Frontend",count:9}],k={name:"Popover — With Badges",render:()=>{const[o,l]=c.useState(new Set),r=t=>l(s=>{const a=new Set(s);return a.has(t)?a.delete(t):a.add(t),a});return e.createElement(p,{trigger:e.createElement(g,{label:"Label"}),placement:"bottom-start",title:"Add Label"},e.createElement(m,null,he.map(({name:t,count:s})=>e.createElement(i,{key:t,label:t,badge:s,selected:o.has(t),onClick:()=>r(t)}))))}},L={name:"Popover — Placements",parameters:{layout:"padded"},render:()=>e.createElement("div",{style:{display:"flex",gap:16,flexWrap:"wrap",padding:80,justifyContent:"center",alignItems:"center"}},["bottom-start","bottom","bottom-end","top-start","top","top-end"].map(o=>e.createElement(p,{key:o,trigger:e.createElement(f,{style:"Secondary",size:"small",label:o}),placement:o},e.createElement(m,null,e.createElement(i,{label:"Option A",showCheck:!1}),e.createElement(i,{label:"Option B",showCheck:!1}),e.createElement(i,{label:"Option C",showCheck:!1})))))};var A,O,M;h.parameters={...h.parameters,docs:{...(A=h.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Tooltip — Positions',
  parameters: {
    layout: 'padded'
  },
  render: () => <div style={{
    display: 'flex',
    gap: 48,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 64,
    flexWrap: 'wrap'
  }}>
      {['top', 'bottom', 'left', 'right'].map(pos => <Tooltip key={pos} position={pos} content="Tooltip content.">
          <Button style="Primary" size="medium" label={\`Hover me — \${pos}\`} />
        </Tooltip>)}
    </div>
}`,...(M=(O=h.parameters)==null?void 0:O.docs)==null?void 0:M.source}}};var F,W,R;b.parameters={...b.parameters,docs:{...(F=b.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Popover — Searchable List',
  render: () => {
    const [query, setQuery] = useState('');
    const [selected, setSelected] = useState(new Set(['002: Entry']));
    const filtered = ROOMS.filter(r => r.toLowerCase().includes(query.toLowerCase()));
    function toggle(item) {
      setSelected(prev => {
        const next = new Set(prev);
        next.has(item) ? next.delete(item) : next.add(item);
        return next;
      });
    }
    return <Popover trigger={<Trigger label="Select Rooms" />} placement="bottom-start" title="Rooms">
        <PopoverSearch value={query} onChange={setQuery} placeholder="Search rooms…" />
        <PopoverList>
          {filtered.map(room => <PopoverItem key={room} label={room} selected={selected.has(room)} onClick={() => toggle(room)} />)}
          {filtered.length === 0 && <li style={{
          padding: '12px 16px',
          fontSize: 14,
          color: '#9ea0a9',
          fontFamily: 'Inter, sans-serif'
        }}>
              No results
            </li>}
        </PopoverList>
      </Popover>;
  }
}`,...(R=(W=b.parameters)==null?void 0:W.docs)==null?void 0:R.source}}};var V,q,z;S.parameters={...S.parameters,docs:{...(V=S.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Popover — Default List',
  render: () => {
    const [active, setActive] = useState(null);
    return <Popover trigger={<Trigger label="Actions" />} placement="bottom-start">
        <PopoverList>
          {ACTIONS.map(action => <PopoverItem key={action} label={action} selected={active === action} showCheck={false} onClick={() => setActive(action)} />)}
          <PopoverDivider />
          <PopoverItem label="Delete" showCheck={false} onClick={() => {}} icon={<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 4h10M6 4V2.5h4V4M5 4l.5 9h5L11 4" stroke="#ac3333" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>} />
        </PopoverList>
      </Popover>;
  }
}`,...(z=(q=S.parameters)==null?void 0:q.docs)==null?void 0:z.source}}};var j,$,H;E.parameters={...E.parameters,docs:{...(j=E.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Popover — Status List',
  render: () => {
    const [status, setStatus] = useState('In Progress');
    return <Popover trigger={<Trigger label={\`Status: \${status}\`} />} placement="bottom-start" title="Set Status">
        <PopoverList>
          {STATUSES.map(s => <PopoverStatusItem key={s.label} label={s.label} color={s.color} selected={status === s.label} onClick={() => setStatus(s.label)} />)}
        </PopoverList>
      </Popover>;
  }
}`,...(H=($=E.parameters)==null?void 0:$.docs)==null?void 0:H.source}}};var U,Q,K;P.parameters={...P.parameters,docs:{...(U=P.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Popover — Collapsible List',
  render: () => {
    const [selected, setSelected] = useState(new Set());
    const toggle = item => setSelected(prev => {
      const n = new Set(prev);
      n.has(item) ? n.delete(item) : n.add(item);
      return n;
    });
    return <Popover trigger={<Trigger label="Filter by…" />} placement="bottom-start" title="Filters">
        <PopoverList>
          <PopoverCollapsible label="Assignee" defaultOpen={true}>
            {['Alice', 'Bob', 'Carol', 'David'].map(name => <PopoverItem key={name} label={name} selected={selected.has(name)} onClick={() => toggle(name)} />)}
          </PopoverCollapsible>
          <PopoverDivider />
          <PopoverCollapsible label="Priority">
            {['Urgent', 'High', 'Medium', 'Low'].map(p => <PopoverItem key={p} label={p} selected={selected.has(p)} onClick={() => toggle(p)} />)}
          </PopoverCollapsible>
          <PopoverDivider />
          <PopoverCollapsible label="Due Date">
            {['Today', 'This week', 'This month', 'Overdue'].map(d => <PopoverItem key={d} label={d} selected={selected.has(d)} onClick={() => toggle(d)} />)}
          </PopoverCollapsible>
        </PopoverList>
        <PopoverFooter>
          <Button style="Tertiary" size="small" label="Clear all" onClick={() => setSelected(new Set())} />
          <Button style="Primary" size="small" label="Apply" />
        </PopoverFooter>
      </Popover>;
  }
}`,...(K=(Q=P.parameters)==null?void 0:Q.docs)==null?void 0:K.source}}};var G,J,X;y.parameters={...y.parameters,docs:{...(G=y.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Popover — Multiple Columns',
  render: () => {
    const [selected, setSelected] = useState(new Set());
    const toggle = item => setSelected(prev => {
      const n = new Set(prev);
      n.has(item) ? n.delete(item) : n.add(item);
      return n;
    });
    return <Popover trigger={<Trigger label="Select Spaces" />} placement="bottom-start" title="Spaces" onClose={() => {}}>
        <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        minWidth: 420
      }}>
          {Object.entries(COL_DATA).map(([floor, rooms], i) => <div key={floor} style={{
          borderRight: i < 2 ? '1px solid #e4e5e8' : 'none'
        }}>
              <PopoverSectionLabel>{floor}</PopoverSectionLabel>
              <PopoverList>
                {rooms.map(room => <PopoverItem key={room} label={room} selected={selected.has(room)} showCheck={false} onClick={() => toggle(room)} />)}
              </PopoverList>
            </div>)}
        </div>
        <PopoverFooter>
          <Button style="Primary" size="small" label={\`Confirm (\${selected.size})\`} />
        </PopoverFooter>
      </Popover>;
  }
}`,...(X=(J=y.parameters)==null?void 0:J.docs)==null?void 0:X.source}}};var Y,Z,ee;k.parameters={...k.parameters,docs:{...(Y=k.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'Popover — With Badges',
  render: () => {
    const [selected, setSelected] = useState(new Set());
    const toggle = item => setSelected(prev => {
      const n = new Set(prev);
      n.has(item) ? n.delete(item) : n.add(item);
      return n;
    });
    return <Popover trigger={<Trigger label="Label" />} placement="bottom-start" title="Add Label">
        <PopoverList>
          {LABELS.map(({
          name,
          count
        }) => <PopoverItem key={name} label={name} badge={count} selected={selected.has(name)} onClick={() => toggle(name)} />)}
        </PopoverList>
      </Popover>;
  }
}`,...(ee=(Z=k.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var te,oe,re;L.parameters={...L.parameters,docs:{...(te=L.parameters)==null?void 0:te.docs,source:{originalSource:`{
  name: 'Popover — Placements',
  parameters: {
    layout: 'padded'
  },
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
    padding: 80,
    justifyContent: 'center',
    alignItems: 'center'
  }}>
      {['bottom-start', 'bottom', 'bottom-end', 'top-start', 'top', 'top-end'].map(p => <Popover key={p} trigger={<Button style="Secondary" size="small" label={p} />} placement={p}>
          <PopoverList>
            <PopoverItem label="Option A" showCheck={false} />
            <PopoverItem label="Option B" showCheck={false} />
            <PopoverItem label="Option C" showCheck={false} />
          </PopoverList>
        </Popover>)}
    </div>
}`,...(re=(oe=L.parameters)==null?void 0:oe.docs)==null?void 0:re.source}}};const Pe=["TooltipPositions","SearchableList","DefaultList","StatusList","CollapsibleList","MultipleColumns","WithBadges","Placements"];export{P as CollapsibleList,S as DefaultList,y as MultipleColumns,L as Placements,b as SearchableList,E as StatusList,h as TooltipPositions,k as WithBadges,Pe as __namedExportsOrder,Ee as default};
