import{R as e}from"./index-DCXu2c-y.js";const d=[{name:"0x",px:0,value:"0px",usage:"spacing--1x",cssVar:"--ds-spacing-0x"},{name:"1x",px:4,value:"4px",usage:"spacing--1x",cssVar:"--ds-spacing-1x"},{name:"2x",px:8,value:"8px",usage:"spacing--2x",cssVar:"--ds-spacing-2x"},{name:"3x",px:12,value:"12px",usage:"spacing--3x",cssVar:"--ds-spacing-3x"},{name:"4x",px:16,value:"16px",usage:"spacing--4x",cssVar:"--ds-spacing-4x"},{name:"5x",px:20,value:"20px",usage:"spacing--5x",cssVar:"--ds-spacing-5x"},{name:"6x",px:24,value:"24px",usage:"spacing--6x",cssVar:"--ds-spacing-6x"},{name:"7x",px:28,value:"28px",usage:"spacing--7x",cssVar:"--ds-spacing-7x"},{name:"8x",px:32,value:"32px",usage:"spacing--8x",cssVar:"--ds-spacing-8x"},{name:"9x",px:36,value:"36px",usage:"spacing--9x",cssVar:"--ds-spacing-9x"},{name:"10x",px:40,value:"40px",usage:"spacing--10x",cssVar:"--ds-spacing-10x"},{name:"11x",px:44,value:"44px",usage:"spacing--11x",cssVar:"--ds-spacing-11x"},{name:"12x",px:48,value:"48px",usage:"spacing--12x",cssVar:"--ds-spacing-12x"}],a={page:{fontFamily:"'Inter', system-ui, sans-serif",color:"#222326",padding:32,maxWidth:720},h1:{fontSize:22,fontWeight:700,marginBottom:4,marginTop:0},desc:{fontSize:13,color:"#63656e",marginBottom:32,marginTop:4},table:{width:"100%",borderCollapse:"collapse"},th:{fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.07em",color:"#9ea0a9",textAlign:"left",paddingBottom:10,borderBottom:"1px solid #e4e5e8"},tr:{borderBottom:"1px solid #f4f4f5"},td:{padding:"12px 0",verticalAlign:"middle"},label:{fontSize:13,fontWeight:700,fontFamily:"monospace",color:"#222326",width:48,display:"inline-block"},px:{fontSize:13,fontFamily:"monospace",color:"#63656e",width:48,display:"inline-block"},cssvar:{fontSize:11,fontFamily:"monospace",color:"#9ea0a9"},usage:{fontSize:11,fontFamily:"monospace",color:"#6941c6"}};function g({name:s,px:n,value:p,usage:r,cssVar:o}){return e.createElement("tr",{style:a.tr},e.createElement("td",{style:{...a.td,width:56}},e.createElement("span",{style:a.label},s)),e.createElement("td",{style:{...a.td,width:56}},e.createElement("span",{style:a.px},p)),e.createElement("td",{style:{...a.td}},e.createElement("div",{style:{height:20,width:n===0?2:n,background:n===0?"#e4e5e8":"#9e77ed",borderRadius:3,minWidth:2}})),e.createElement("td",{style:{...a.td,paddingLeft:24}},e.createElement("div",{style:a.cssvar},o),e.createElement("div",{style:a.usage},r)))}const x={title:"Design Tokens/Spacing",parameters:{layout:"padded"}},t=()=>e.createElement("div",{style:a.page},e.createElement("div",{style:a.h1},"Spacing Scale"),e.createElement("div",{style:a.desc},"4px base grid. All spacing values are multiples of the vertical rhythm unit (4px). Use these tokens for padding, margin, gap, and layout spacing."),e.createElement("table",{style:a.table},e.createElement("thead",null,e.createElement("tr",null,e.createElement("th",{style:a.th},"Token"),e.createElement("th",{style:a.th},"Value"),e.createElement("th",{style:a.th},"Visual"),e.createElement("th",{style:{...a.th,paddingLeft:24}},"Variable / Usage"))),e.createElement("tbody",null,d.map(s=>e.createElement(g,{key:s.name,...s})))));t.__docgenInfo={description:"",methods:[],displayName:"SpacingScale"};var l,i,c;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`() => <div style={styles.page}>
    <div style={styles.h1}>Spacing Scale</div>
    <div style={styles.desc}>
      4px base grid. All spacing values are multiples of the vertical rhythm unit (4px).
      Use these tokens for padding, margin, gap, and layout spacing.
    </div>
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>Token</th>
          <th style={styles.th}>Value</th>
          <th style={styles.th}>Visual</th>
          <th style={{
          ...styles.th,
          paddingLeft: 24
        }}>Variable / Usage</th>
        </tr>
      </thead>
      <tbody>
        {SPACING.map(s => <SpacingRow key={s.name} {...s} />)}
      </tbody>
    </table>
  </div>`,...(c=(i=t.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};const u=["SpacingScale"];export{t as SpacingScale,u as __namedExportsOrder,x as default};
