import{R as e,r as m}from"./index-DCXu2c-y.js";function b({label:t,showLabel:o=!0,required:r=!1,helperText:l,showHelper:a=!0,errorMessage:s,error:n=!1,maxLength:c,currentLength:d,showCounter:u=!1,children:p,htmlFor:h}){const x=a&&(l||n)||u;return e.createElement("div",{className:"form-field ds-form"},o&&t&&e.createElement("div",{className:"form-field__label-row"},e.createElement("label",{className:"form-field__label",htmlFor:h},t),r&&e.createElement("span",{className:"form-field__required","aria-hidden":"true"},"*")),p,x&&e.createElement("div",{className:"form-field__footer"},a&&(n?e.createElement("span",{className:"form-field__helper form-field__helper--error"},e.createElement("svg",{className:"form-field__helper-icon",width:"14",height:"14",viewBox:"0 0 14 14",fill:"none"},e.createElement("circle",{cx:"7",cy:"7",r:"6",stroke:"currentColor",strokeWidth:"1.4"}),e.createElement("path",{d:"M7 4v3.5",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round"}),e.createElement("circle",{cx:"7",cy:"10",r:"0.75",fill:"currentColor"})),s||"Error text"):l?e.createElement("span",{className:"form-field__helper"},l):null),u&&c!=null&&e.createElement("span",{className:"form-field__counter"},d??0,"/",c)))}b.__docgenInfo={description:`FormField — wrapper generated from Figma "Form" component set (node 3455:2402).

Variants
  label        — show/hide label (└ Label)
  required     — show required asterisk (   └ Required)
  helperText   — show/hide helper text below input (└ Helper Text)
  counterText  — show/hide character counter (└ Counter Text)
  error        — Error=True adds red border + error message (Error variant)`,methods:[],displayName:"FormField",props:{showLabel:{defaultValue:{value:"true",computed:!1},required:!1},required:{defaultValue:{value:"false",computed:!1},required:!1},showHelper:{defaultValue:{value:"true",computed:!1},required:!1},error:{defaultValue:{value:"false",computed:!1},required:!1},showCounter:{defaultValue:{value:"false",computed:!1},required:!1}}};function i({placeholder:t="Text",value:o,defaultValue:r,onChange:l,disabled:a=!1,error:s=!1,prefix:n,suffix:c,leftIcon:d,rightIcon:u,id:p,name:h,type:x="text",maxLength:L,autoFocus:g,...y}){const[fe,he]=m.useState(r??""),z=o!==void 0,N=z?o:fe;function be(V){z||he(V.target.value),l==null||l(V)}const xe=!a&&!s&&N.length>0,ge=a?"text-input--disabled":s?"text-input--error":xe?"text-input--filled":"";return e.createElement("div",{className:`text-input ds-form ${ge}`},d&&e.createElement("span",{className:"text-input__icon"},d),n&&e.createElement("span",{className:"text-input__affix"},n),e.createElement("input",{id:p,name:h,type:x,className:"text-input__field",placeholder:t,value:N,onChange:be,disabled:a,maxLength:L,autoFocus:g,"aria-invalid":s,...y}),c&&e.createElement("span",{className:"text-input__affix"},c),u&&e.createElement("span",{className:"text-input__icon"},u))}i.__docgenInfo={description:`TextInput — generated from Figma "Input__text" (node 1818:5252).

States (auto via CSS focus + controlled via \`state\` prop for Storybook demos)
  Default  — border #9ea0a9 1px
  Focus    — border #9ea0a9 2px  (CSS :focus-within)
  Active   — border #9e77ed 2px  (typing / has interaction)
  Filled   — border #b692f6 1px  (has value, not focused)
  Disabled — bg #f4f4f5, border #d4d5d9 1px
  Error    — border #ac3333 2px  (injected by FormField)

Extra slots (Figma boolean props)
  prefix / suffix   — text adorners
  leftIcon / rightIcon — SVG icon slots`,methods:[],displayName:"TextInput",props:{placeholder:{defaultValue:{value:"'Text'",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},error:{defaultValue:{value:"false",computed:!1},required:!1},type:{defaultValue:{value:"'text'",computed:!1},required:!1}}};const ye=()=>e.createElement("svg",{className:"cb-radio__check",width:"14",height:"14",viewBox:"0 0 14 14",fill:"none"},e.createElement("path",{d:"M2.5 7L5.5 10L11.5 4",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})),ke=()=>e.createElement("svg",{className:"cb-radio__check",width:"10",height:"10",viewBox:"0 0 10 10",fill:"none"},e.createElement("path",{d:"M1.5 5L4 7.5L8.5 2.5",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}));function f({type:t="Checkbox",size:o="large",checked:r=!1,disabled:l=!1,label:a="Radio/checkbox item",onChange:s,name:n,value:c}){const d=["cb-radio",`cb-radio--${t.toLowerCase()}`,`cb-radio--${o}`,r?"cb-radio--checked":"",l?"cb-radio--disabled":""].filter(Boolean).join(" ");function u(){l||s==null||s(!r)}return e.createElement("label",{className:d,onClick:u},e.createElement("input",{type:t==="Radio"?"radio":"checkbox",checked:r,disabled:l,name:n,value:c,onChange:()=>{},style:{position:"absolute",opacity:0,width:0,height:0,pointerEvents:"none"},"aria-hidden":"true"}),e.createElement("span",{className:"cb-radio__control","aria-hidden":"true"},r&&t==="Checkbox"&&(o==="small"?e.createElement(ke,null):e.createElement(ye,null)),r&&t==="Radio"&&e.createElement("span",{className:"cb-radio__dot"})),a&&e.createElement("span",{className:"cb-radio__label"},a))}f.__docgenInfo={description:"",methods:[],displayName:"CheckboxRadio",props:{type:{defaultValue:{value:"'Checkbox'",computed:!1},required:!1},size:{defaultValue:{value:"'large'",computed:!1},required:!1},checked:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},label:{defaultValue:{value:"'Radio/checkbox item'",computed:!1},required:!1}}};const ve=()=>e.createElement("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none"},e.createElement("path",{d:"M3 8h10",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})),Ee=()=>e.createElement("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none"},e.createElement("path",{d:"M8 3v10M3 8h10",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"}));function _({value:t,defaultValue:o=0,min:r,max:l,step:a=1,disabled:s=!1,onChange:n}){const[c,d]=m.useState(o),u=t!==void 0,p=u?t:c;function h(g){const y=r!=null&&g<r?r:l!=null&&g>l?l:g;u||d(y),n==null||n(y)}const x=r!=null&&p<=r,L=l!=null&&p>=l;return e.createElement("div",{className:`number-input ds-form${s?" number-input--disabled":""}`},e.createElement("button",{className:"number-input__btn",type:"button",onClick:()=>h(p-a),disabled:s||x,"aria-label":"Decrease"},e.createElement(ve,null)),e.createElement("span",{className:"number-input__value"},p),e.createElement("button",{className:"number-input__btn",type:"button",onClick:()=>h(p+a),disabled:s||L,"aria-label":"Increase"},e.createElement(Ee,null)))}_.__docgenInfo={description:"",methods:[],displayName:"NumberInput",props:{defaultValue:{defaultValue:{value:"0",computed:!1},required:!1},step:{defaultValue:{value:"1",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1}}};const ue=()=>e.createElement("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none"},e.createElement("circle",{cx:"7",cy:"7",r:"4.5",stroke:"currentColor",strokeWidth:"1.4"}),e.createElement("path",{d:"M10.5 10.5L13 13",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round"})),pe=()=>e.createElement("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none"},e.createElement("path",{d:"M1.5 8s2-4.5 6.5-4.5S14.5 8 14.5 8s-2 4.5-6.5 4.5S1.5 8 1.5 8Z",stroke:"currentColor",strokeWidth:"1.4"}),e.createElement("circle",{cx:"8",cy:"8",r:"2",stroke:"currentColor",strokeWidth:"1.4"})),me=()=>e.createElement("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none"},e.createElement("circle",{cx:"8",cy:"8",r:"2.5",stroke:"currentColor",strokeWidth:"1.4"}),e.createElement("path",{d:"M10.5 8c0 1.933.5 3 1.5 3s1.5-1.5 1.5-3a5.5 5.5 0 1 0-2 4.243",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round"})),Ie={title:"Components/Form",parameters:{layout:"padded"}},k={name:"FormField — Playground",argTypes:{label:{control:"text",description:"Label text (└ Label)"},showLabel:{control:"boolean",description:"Toggle label visibility"},required:{control:"boolean",description:"Show required asterisk (*) in red"},helperText:{control:"text",description:"Helper text below input (└ Helper Text)"},showHelper:{control:"boolean",description:"Toggle helper text visibility"},error:{control:"boolean",description:"Error=True — red border + error message"},errorMessage:{control:"text",description:"Error message text"},showCounter:{control:"boolean",description:"Show character counter (└ Counter Text)"},maxLength:{control:"number",description:"Max character count"},disabled:{control:"boolean",description:"Disabled state"},placeholder:{control:"text",description:"Input placeholder"}},args:{label:"Label",showLabel:!0,required:!0,helperText:"",showHelper:!0,error:!1,errorMessage:"Error text",showCounter:!1,maxLength:240,disabled:!1,placeholder:"Text"},render:t=>{const[o,r]=m.useState("");return e.createElement("div",{style:{maxWidth:360}},e.createElement(b,{label:t.label,showLabel:t.showLabel,required:t.required,helperText:t.helperText,showHelper:t.showHelper,error:t.error,errorMessage:t.errorMessage,showCounter:t.showCounter,maxLength:t.maxLength,currentLength:o.length},e.createElement(i,{placeholder:t.placeholder,value:o,onChange:l=>r(l.target.value),disabled:t.disabled,error:t.error,maxLength:t.showCounter?t.maxLength:void 0})))}},v={name:"TextInput — Playground",argTypes:{placeholder:{control:"text",description:"Placeholder text"},disabled:{control:"boolean",description:"State=Disabled — bg #f4f4f5, border #d4d5d9"},error:{control:"boolean",description:"Error state — border #ac3333 2px"},prefix:{control:"text",description:"Prefix text (Prefix boolean prop)"},suffix:{control:"text",description:"Suffix text (Suffix boolean prop)"},showLeftIcon:{control:"boolean",description:"Left Icon slot"},showRightIcon:{control:"boolean",description:"Right Icon slot"}},args:{placeholder:"Text",disabled:!1,error:!1,prefix:"",suffix:"",showLeftIcon:!1,showRightIcon:!1},render:t=>{const[o,r]=m.useState("");return e.createElement("div",{style:{maxWidth:360}},e.createElement(i,{placeholder:t.placeholder,value:o,onChange:l=>r(l.target.value),disabled:t.disabled,error:t.error,prefix:t.prefix||void 0,suffix:t.suffix||void 0,leftIcon:t.showLeftIcon?e.createElement(ue,null):void 0,rightIcon:t.showRightIcon?e.createElement(pe,null):void 0}))}},E={name:"TextInput — All States",render:()=>{const t=[{label:"Default",el:e.createElement(i,{placeholder:"Text"})},{label:"Focus",el:e.createElement(i,{placeholder:"Text",autoFocus:!0})},{label:"Filled",el:e.createElement(i,{defaultValue:"Hello world"})},{label:"Disabled",el:e.createElement(i,{placeholder:"Text",disabled:!0})},{label:"Error",el:e.createElement(i,{defaultValue:"bad@value",error:!0})}];return e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:24,maxWidth:400,fontFamily:"Inter, sans-serif"}},t.map(({label:o,el:r})=>e.createElement("div",{key:o,style:{display:"flex",alignItems:"center",gap:16}},e.createElement("span",{style:{width:68,fontSize:12,fontFamily:"monospace",color:"#63656e",flexShrink:0}},o),e.createElement("div",{style:{flex:1}},r))))}},C={name:"TextInput — Adorners",render:()=>e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:16,maxWidth:400,fontFamily:"Inter, sans-serif"}},e.createElement(i,{placeholder:"Search…",leftIcon:e.createElement(ue,null)}),e.createElement(i,{placeholder:"Password",rightIcon:e.createElement(pe,null)}),e.createElement(i,{placeholder:"Username",leftIcon:e.createElement(me,null)}),e.createElement(i,{placeholder:"Amount",prefix:"$"}),e.createElement(i,{placeholder:"Domain",suffix:".com"}),e.createElement(i,{placeholder:"Price",prefix:"USD",suffix:"per unit"}))},I={name:"CheckboxRadio — Playground",argTypes:{type:{control:"radio",options:["Checkbox","Radio"],description:"Type variant"},size:{control:"radio",options:["large","small"],description:"Size variant — large (24px) | small (18px)"},checked:{control:"boolean",description:"isActive=True/False — toggle checked state"},disabled:{control:"boolean",description:"State=Disabled — muted colors, not interactive"},label:{control:"text",description:"Label text"}},args:{type:"Checkbox",size:"large",checked:!1,disabled:!1,label:"Radio/checkbox item"},render:t=>{const[o,r]=m.useState(t.checked);return e.useEffect(()=>r(t.checked),[t.checked]),e.createElement(f,{type:t.type,size:t.size,checked:o,disabled:t.disabled,label:t.label,onChange:r})}},S={name:"CheckboxRadio — Full Matrix",render:()=>{const[t,o]=m.useState({}),r=a=>o(s=>({...s,[a]:!s[a]})),l=[{key:"cb-lg-on",type:"Checkbox",size:"large",label:"Checkbox large — checked",checked:!0},{key:"cb-lg-off",type:"Checkbox",size:"large",label:"Checkbox large — unchecked",checked:!1},{key:"cb-sm-on",type:"Checkbox",size:"small",label:"Checkbox small — checked",checked:!0},{key:"cb-sm-off",type:"Checkbox",size:"small",label:"Checkbox small — unchecked",checked:!1},{key:"rd-lg-on",type:"Radio",size:"large",label:"Radio large — checked",checked:!0},{key:"rd-lg-off",type:"Radio",size:"large",label:"Radio large — unchecked",checked:!1},{key:"cb-dis-on",type:"Checkbox",size:"large",label:"Checkbox disabled — checked",checked:!0,disabled:!0},{key:"cb-dis-off",type:"Checkbox",size:"large",label:"Checkbox disabled — unchecked",checked:!1,disabled:!0},{key:"rd-dis-on",type:"Radio",size:"large",label:"Radio disabled — checked",checked:!0,disabled:!0}];return e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:12}},l.map(a=>e.createElement(f,{key:a.key,type:a.type,size:a.size,label:a.label,checked:t[a.key]!==void 0?t[a.key]:a.checked,disabled:a.disabled,onChange:()=>r(a.key)})))}},w={name:"CheckboxRadio — Radio Group",render:()=>{const[t,o]=m.useState("option-b"),r=[{value:"option-a",label:"Option A — Default selection"},{value:"option-b",label:"Option B — Pre-selected"},{value:"option-c",label:"Option C — Available option"},{value:"option-d",label:"Option D — Disabled",disabled:!0}];return e.createElement("fieldset",{style:{border:"none",padding:0,margin:0,display:"flex",flexDirection:"column",gap:12}},e.createElement("legend",{style:{fontFamily:"Inter, sans-serif",fontWeight:600,fontSize:16,color:"#222326",marginBottom:8}},"Select an option"),r.map(l=>e.createElement(f,{key:l.value,type:"Radio",size:"large",name:"demo-group",value:l.value,label:l.label,checked:t===l.value,disabled:l.disabled,onChange:()=>o(l.value)})))}},F={name:"NumberInput — Playground",argTypes:{defaultValue:{control:{type:"number"},description:"Starting value"},min:{control:{type:"number"},description:"Minimum value (disables − at min)"},max:{control:{type:"number"},description:"Maximum value (disables + at max)"},step:{control:{type:"number"},description:"Increment / decrement step"},disabled:{control:"boolean",description:"State=Disabled — muted colors"}},args:{defaultValue:3,min:0,max:99,step:1,disabled:!1},render:t=>e.createElement(_,{defaultValue:t.defaultValue,min:t.min,max:t.max,step:t.step,disabled:t.disabled})},T={name:"NumberInput — States",render:()=>e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:24,fontFamily:"Inter, sans-serif"}},[{label:"Default",props:{defaultValue:3}},{label:"At minimum",props:{defaultValue:0,min:0}},{label:"At maximum",props:{defaultValue:10,max:10}},{label:"Disabled",props:{defaultValue:3,disabled:!0}},{label:"Step 5",props:{defaultValue:10,step:5,min:0,max:50}}].map(({label:t,props:o})=>e.createElement("div",{key:t,style:{display:"flex",alignItems:"center",gap:24}},e.createElement("span",{style:{width:100,fontSize:12,fontFamily:"monospace",color:"#63656e",flexShrink:0}},t),e.createElement(_,{...o}))))},R={name:"Full Form — Composed Example",render:()=>{const[t,o]=m.useState({firstName:"",lastName:"",email:"",quantity:1,agree:!1,newsletter:!1,plan:"pro"}),[r,l]=m.useState(!1),a=(n,c)=>o(d=>({...d,[n]:c})),s=r&&!t.email.includes("@");return e.createElement("div",{style:{maxWidth:400,fontFamily:"Inter, sans-serif"}},e.createElement("h2",{style:{margin:"0 0 24px",fontSize:20,fontWeight:700,color:"#222326"}},"Account Details"),e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:20}},e.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}},e.createElement(b,{label:"First name",required:!0,showHelper:!1},e.createElement(i,{placeholder:"Jane",value:t.firstName,onChange:n=>a("firstName",n.target.value)})),e.createElement(b,{label:"Last name",required:!0,showHelper:!1},e.createElement(i,{placeholder:"Smith",value:t.lastName,onChange:n=>a("lastName",n.target.value)}))),e.createElement(b,{label:"Email address",required:!0,error:s,errorMessage:"Please enter a valid email address",helperText:"We'll never share your email.",showHelper:!s},e.createElement(i,{type:"email",placeholder:"jane@example.com",value:t.email,onChange:n=>a("email",n.target.value),leftIcon:e.createElement(me,null),error:s})),e.createElement(b,{label:"Quantity",showHelper:!1},e.createElement(_,{value:t.quantity,min:1,max:99,onChange:n=>a("quantity",n)})),e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:10}},e.createElement("span",{style:{fontSize:16,fontWeight:600,color:"#222326"}},"Plan"),[{v:"starter",l:"Starter — Free"},{v:"pro",l:"Pro — $12/mo"},{v:"team",l:"Team — $49/mo"}].map(n=>e.createElement(f,{key:n.v,type:"Radio",size:"large",name:"plan",label:n.l,value:n.v,checked:t.plan===n.v,onChange:()=>a("plan",n.v)}))),e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:10}},e.createElement(f,{type:"Checkbox",size:"large",label:"I agree to the terms and conditions",checked:t.agree,onChange:n=>a("agree",n)}),e.createElement(f,{type:"Checkbox",size:"small",label:"Send me product updates and news",checked:t.newsletter,onChange:n=>a("newsletter",n)})),e.createElement("button",{style:{padding:"12px 16px",background:"#7f56d9",color:"#fff",border:"none",borderRadius:12,fontFamily:"inherit",fontWeight:700,fontSize:14,cursor:"pointer",letterSpacing:"0.025em"},onClick:()=>l(!0)},"Create account"),r&&t.email.includes("@")&&e.createElement("div",{style:{padding:"12px 16px",background:"#c9f3da",borderRadius:8,fontSize:14,color:"#194d2e",fontWeight:500}},"✓ Account created for ",t.email)))}};var D,q,P;k.parameters={...k.parameters,docs:{...(D=k.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'FormField — Playground',
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text (└ Label)'
    },
    showLabel: {
      control: 'boolean',
      description: 'Toggle label visibility'
    },
    required: {
      control: 'boolean',
      description: 'Show required asterisk (*) in red'
    },
    helperText: {
      control: 'text',
      description: 'Helper text below input (└ Helper Text)'
    },
    showHelper: {
      control: 'boolean',
      description: 'Toggle helper text visibility'
    },
    error: {
      control: 'boolean',
      description: 'Error=True — red border + error message'
    },
    errorMessage: {
      control: 'text',
      description: 'Error message text'
    },
    showCounter: {
      control: 'boolean',
      description: 'Show character counter (└ Counter Text)'
    },
    maxLength: {
      control: 'number',
      description: 'Max character count'
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state'
    },
    placeholder: {
      control: 'text',
      description: 'Input placeholder'
    }
  },
  args: {
    label: 'Label',
    showLabel: true,
    required: true,
    helperText: '',
    showHelper: true,
    error: false,
    errorMessage: 'Error text',
    showCounter: false,
    maxLength: 240,
    disabled: false,
    placeholder: 'Text'
  },
  render: args => {
    const [value, setValue] = useState('');
    return <div style={{
      maxWidth: 360
    }}>
        <FormField label={args.label} showLabel={args.showLabel} required={args.required} helperText={args.helperText} showHelper={args.showHelper} error={args.error} errorMessage={args.errorMessage} showCounter={args.showCounter} maxLength={args.maxLength} currentLength={value.length}>
          <TextInput placeholder={args.placeholder} value={value} onChange={e => setValue(e.target.value)} disabled={args.disabled} error={args.error} maxLength={args.showCounter ? args.maxLength : undefined} />
        </FormField>
      </div>;
  }
}`,...(P=(q=k.parameters)==null?void 0:q.docs)==null?void 0:P.source}}};var W,M,A;v.parameters={...v.parameters,docs:{...(W=v.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'TextInput — Playground',
  argTypes: {
    placeholder: {
      control: 'text',
      description: 'Placeholder text'
    },
    disabled: {
      control: 'boolean',
      description: 'State=Disabled — bg #f4f4f5, border #d4d5d9'
    },
    error: {
      control: 'boolean',
      description: 'Error state — border #ac3333 2px'
    },
    prefix: {
      control: 'text',
      description: 'Prefix text (Prefix boolean prop)'
    },
    suffix: {
      control: 'text',
      description: 'Suffix text (Suffix boolean prop)'
    },
    showLeftIcon: {
      control: 'boolean',
      description: 'Left Icon slot'
    },
    showRightIcon: {
      control: 'boolean',
      description: 'Right Icon slot'
    }
  },
  args: {
    placeholder: 'Text',
    disabled: false,
    error: false,
    prefix: '',
    suffix: '',
    showLeftIcon: false,
    showRightIcon: false
  },
  render: args => {
    const [value, setValue] = useState('');
    return <div style={{
      maxWidth: 360
    }}>
        <TextInput placeholder={args.placeholder} value={value} onChange={e => setValue(e.target.value)} disabled={args.disabled} error={args.error} prefix={args.prefix || undefined} suffix={args.suffix || undefined} leftIcon={args.showLeftIcon ? <SearchIcon /> : undefined} rightIcon={args.showRightIcon ? <EyeIcon /> : undefined} />
      </div>;
  }
}`,...(A=(M=v.parameters)==null?void 0:M.docs)==null?void 0:A.source}}};var H,B,$;E.parameters={...E.parameters,docs:{...(H=E.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'TextInput — All States',
  render: () => {
    const rows = [{
      label: 'Default',
      el: <TextInput placeholder="Text" />
    }, {
      label: 'Focus',
      el: <TextInput placeholder="Text" autoFocus />
    }, {
      label: 'Filled',
      el: <TextInput defaultValue="Hello world" />
    }, {
      label: 'Disabled',
      el: <TextInput placeholder="Text" disabled />
    }, {
      label: 'Error',
      el: <TextInput defaultValue="bad@value" error />
    }];
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      maxWidth: 400,
      fontFamily: 'Inter, sans-serif'
    }}>
        {rows.map(({
        label,
        el
      }) => <div key={label} style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16
      }}>
            <span style={{
          width: 68,
          fontSize: 12,
          fontFamily: 'monospace',
          color: '#63656e',
          flexShrink: 0
        }}>{label}</span>
            <div style={{
          flex: 1
        }}>{el}</div>
          </div>)}
      </div>;
  }
}`,...($=(B=E.parameters)==null?void 0:B.docs)==null?void 0:$.source}}};var O,j,G;C.parameters={...C.parameters,docs:{...(O=C.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'TextInput — Adorners',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    maxWidth: 400,
    fontFamily: 'Inter, sans-serif'
  }}>
      <TextInput placeholder="Search…" leftIcon={<SearchIcon />} />
      <TextInput placeholder="Password" rightIcon={<EyeIcon />} />
      <TextInput placeholder="Username" leftIcon={<AtIcon />} />
      <TextInput placeholder="Amount" prefix="$" />
      <TextInput placeholder="Domain" suffix=".com" />
      <TextInput placeholder="Price" prefix="USD" suffix="per unit" />
    </div>
}`,...(G=(j=C.parameters)==null?void 0:j.docs)==null?void 0:G.source}}};var U,J,Q;I.parameters={...I.parameters,docs:{...(U=I.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'CheckboxRadio — Playground',
  argTypes: {
    type: {
      control: 'radio',
      options: ['Checkbox', 'Radio'],
      description: 'Type variant'
    },
    size: {
      control: 'radio',
      options: ['large', 'small'],
      description: 'Size variant — large (24px) | small (18px)'
    },
    checked: {
      control: 'boolean',
      description: 'isActive=True/False — toggle checked state'
    },
    disabled: {
      control: 'boolean',
      description: 'State=Disabled — muted colors, not interactive'
    },
    label: {
      control: 'text',
      description: 'Label text'
    }
  },
  args: {
    type: 'Checkbox',
    size: 'large',
    checked: false,
    disabled: false,
    label: 'Radio/checkbox item'
  },
  render: args => {
    const [checked, setChecked] = useState(args.checked);
    // Sync when Controls change
    React.useEffect(() => setChecked(args.checked), [args.checked]);
    return <CheckboxRadio type={args.type} size={args.size} checked={checked} disabled={args.disabled} label={args.label} onChange={setChecked} />;
  }
}`,...(Q=(J=I.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var Z,K,X;S.parameters={...S.parameters,docs:{...(Z=S.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: 'CheckboxRadio — Full Matrix',
  render: () => {
    const [state, setState] = useState({});
    const toggle = key => setState(s => ({
      ...s,
      [key]: !s[key]
    }));
    const rows = [{
      key: 'cb-lg-on',
      type: 'Checkbox',
      size: 'large',
      label: 'Checkbox large — checked',
      checked: true
    }, {
      key: 'cb-lg-off',
      type: 'Checkbox',
      size: 'large',
      label: 'Checkbox large — unchecked',
      checked: false
    }, {
      key: 'cb-sm-on',
      type: 'Checkbox',
      size: 'small',
      label: 'Checkbox small — checked',
      checked: true
    }, {
      key: 'cb-sm-off',
      type: 'Checkbox',
      size: 'small',
      label: 'Checkbox small — unchecked',
      checked: false
    }, {
      key: 'rd-lg-on',
      type: 'Radio',
      size: 'large',
      label: 'Radio large — checked',
      checked: true
    }, {
      key: 'rd-lg-off',
      type: 'Radio',
      size: 'large',
      label: 'Radio large — unchecked',
      checked: false
    }, {
      key: 'cb-dis-on',
      type: 'Checkbox',
      size: 'large',
      label: 'Checkbox disabled — checked',
      checked: true,
      disabled: true
    }, {
      key: 'cb-dis-off',
      type: 'Checkbox',
      size: 'large',
      label: 'Checkbox disabled — unchecked',
      checked: false,
      disabled: true
    }, {
      key: 'rd-dis-on',
      type: 'Radio',
      size: 'large',
      label: 'Radio disabled — checked',
      checked: true,
      disabled: true
    }];
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }}>
        {rows.map(r => <CheckboxRadio key={r.key} type={r.type} size={r.size} label={r.label} checked={state[r.key] !== undefined ? state[r.key] : r.checked} disabled={r.disabled} onChange={() => toggle(r.key)} />)}
      </div>;
  }
}`,...(X=(K=S.parameters)==null?void 0:K.docs)==null?void 0:X.source}}};var Y,ee,te;w.parameters={...w.parameters,docs:{...(Y=w.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'CheckboxRadio — Radio Group',
  render: () => {
    const [selected, setSelected] = useState('option-b');
    const options = [{
      value: 'option-a',
      label: 'Option A — Default selection'
    }, {
      value: 'option-b',
      label: 'Option B — Pre-selected'
    }, {
      value: 'option-c',
      label: 'Option C — Available option'
    }, {
      value: 'option-d',
      label: 'Option D — Disabled',
      disabled: true
    }];
    return <fieldset style={{
      border: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }}>
        <legend style={{
        fontFamily: 'Inter, sans-serif',
        fontWeight: 600,
        fontSize: 16,
        color: '#222326',
        marginBottom: 8
      }}>
          Select an option
        </legend>
        {options.map(o => <CheckboxRadio key={o.value} type="Radio" size="large" name="demo-group" value={o.value} label={o.label} checked={selected === o.value} disabled={o.disabled} onChange={() => setSelected(o.value)} />)}
      </fieldset>;
  }
}`,...(te=(ee=w.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ae,le,re;F.parameters={...F.parameters,docs:{...(ae=F.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: 'NumberInput — Playground',
  argTypes: {
    defaultValue: {
      control: {
        type: 'number'
      },
      description: 'Starting value'
    },
    min: {
      control: {
        type: 'number'
      },
      description: 'Minimum value (disables − at min)'
    },
    max: {
      control: {
        type: 'number'
      },
      description: 'Maximum value (disables + at max)'
    },
    step: {
      control: {
        type: 'number'
      },
      description: 'Increment / decrement step'
    },
    disabled: {
      control: 'boolean',
      description: 'State=Disabled — muted colors'
    }
  },
  args: {
    defaultValue: 3,
    min: 0,
    max: 99,
    step: 1,
    disabled: false
  },
  render: args => <NumberInput defaultValue={args.defaultValue} min={args.min} max={args.max} step={args.step} disabled={args.disabled} />
}`,...(re=(le=F.parameters)==null?void 0:le.docs)==null?void 0:re.source}}};var ne,oe,se;T.parameters={...T.parameters,docs:{...(ne=T.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: 'NumberInput — States',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
    fontFamily: 'Inter, sans-serif'
  }}>
      {[{
      label: 'Default',
      props: {
        defaultValue: 3
      }
    }, {
      label: 'At minimum',
      props: {
        defaultValue: 0,
        min: 0
      }
    }, {
      label: 'At maximum',
      props: {
        defaultValue: 10,
        max: 10
      }
    }, {
      label: 'Disabled',
      props: {
        defaultValue: 3,
        disabled: true
      }
    }, {
      label: 'Step 5',
      props: {
        defaultValue: 10,
        step: 5,
        min: 0,
        max: 50
      }
    }].map(({
      label,
      props
    }) => <div key={label} style={{
      display: 'flex',
      alignItems: 'center',
      gap: 24
    }}>
          <span style={{
        width: 100,
        fontSize: 12,
        fontFamily: 'monospace',
        color: '#63656e',
        flexShrink: 0
      }}>{label}</span>
          <NumberInput {...props} />
        </div>)}
    </div>
}`,...(se=(oe=T.parameters)==null?void 0:oe.docs)==null?void 0:se.source}}};var ie,ce,de;R.parameters={...R.parameters,docs:{...(ie=R.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  name: 'Full Form — Composed Example',
  render: () => {
    const [form, setForm] = useState({
      firstName: '',
      lastName: '',
      email: '',
      quantity: 1,
      agree: false,
      newsletter: false,
      plan: 'pro'
    });
    const [submitted, setSubmitted] = useState(false);
    const set = (k, v) => setForm(f => ({
      ...f,
      [k]: v
    }));
    const emailError = submitted && !form.email.includes('@');
    return <div style={{
      maxWidth: 400,
      fontFamily: 'Inter, sans-serif'
    }}>
        <h2 style={{
        margin: '0 0 24px',
        fontSize: 20,
        fontWeight: 700,
        color: '#222326'
      }}>Account Details</h2>
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 20
      }}>

          <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12
        }}>
            <FormField label="First name" required showHelper={false}>
              <TextInput placeholder="Jane" value={form.firstName} onChange={e => set('firstName', e.target.value)} />
            </FormField>
            <FormField label="Last name" required showHelper={false}>
              <TextInput placeholder="Smith" value={form.lastName} onChange={e => set('lastName', e.target.value)} />
            </FormField>
          </div>

          <FormField label="Email address" required error={emailError} errorMessage="Please enter a valid email address" helperText="We'll never share your email." showHelper={!emailError}>
            <TextInput type="email" placeholder="jane@example.com" value={form.email} onChange={e => set('email', e.target.value)} leftIcon={<AtIcon />} error={emailError} />
          </FormField>

          <FormField label="Quantity" showHelper={false}>
            <NumberInput value={form.quantity} min={1} max={99} onChange={v => set('quantity', v)} />
          </FormField>

          <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10
        }}>
            <span style={{
            fontSize: 16,
            fontWeight: 600,
            color: '#222326'
          }}>Plan</span>
            {[{
            v: 'starter',
            l: 'Starter — Free'
          }, {
            v: 'pro',
            l: 'Pro — $12/mo'
          }, {
            v: 'team',
            l: 'Team — $49/mo'
          }].map(o => <CheckboxRadio key={o.v} type="Radio" size="large" name="plan" label={o.l} value={o.v} checked={form.plan === o.v} onChange={() => set('plan', o.v)} />)}
          </div>

          <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10
        }}>
            <CheckboxRadio type="Checkbox" size="large" label="I agree to the terms and conditions" checked={form.agree} onChange={v => set('agree', v)} />
            <CheckboxRadio type="Checkbox" size="small" label="Send me product updates and news" checked={form.newsletter} onChange={v => set('newsletter', v)} />
          </div>

          <button style={{
          padding: '12px 16px',
          background: '#7f56d9',
          color: '#fff',
          border: 'none',
          borderRadius: 12,
          fontFamily: 'inherit',
          fontWeight: 700,
          fontSize: 14,
          cursor: 'pointer',
          letterSpacing: '0.025em'
        }} onClick={() => setSubmitted(true)}>
            Create account
          </button>

          {submitted && form.email.includes('@') && <div style={{
          padding: '12px 16px',
          background: '#c9f3da',
          borderRadius: 8,
          fontSize: 14,
          color: '#194d2e',
          fontWeight: 500
        }}>
              ✓ Account created for {form.email}
            </div>}
        </div>
      </div>;
  }
}`,...(de=(ce=R.parameters)==null?void 0:ce.docs)==null?void 0:de.source}}};const Se=["FormFieldPlayground","TextInputPlayground","TextInputStates","TextInputAdorners","CheckboxRadioPlayground","CheckboxRadioMatrix","RadioGroup","NumberInputPlayground","NumberInputStates","FullFormExample"];export{S as CheckboxRadioMatrix,I as CheckboxRadioPlayground,k as FormFieldPlayground,R as FullFormExample,F as NumberInputPlayground,T as NumberInputStates,w as RadioGroup,C as TextInputAdorners,v as TextInputPlayground,E as TextInputStates,Se as __namedExportsOrder,Ie as default};
