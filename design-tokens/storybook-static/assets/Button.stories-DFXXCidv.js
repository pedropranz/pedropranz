import{R as e}from"./index-DCXu2c-y.js";import{B as t}from"./Button-DIwiADV8.js";const se={title:"Components/Button",component:t,parameters:{layout:"centered"},argTypes:{style:{control:"select",options:["Primary","Secondary","Tertiary","Success","Error"],description:"Visual style variant"},size:{control:"select",options:["small","medium","large"],description:"Size variant — small (4/8px padding), medium (12/16px), large (16px)"},label:{control:"text",description:"Button label text"},disabled:{control:"boolean",description:"Disabled state — bg #f4f4f5, text #9ea0a9"},fullWidth:{control:"boolean",description:"Stretch to fill container width"},leftIcon:{control:!1},rightIcon:{control:!1}}},s={args:{label:"Button Text",style:"Primary",size:"large",disabled:!1,fullWidth:!1}},l={name:"All Styles",render:()=>e.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:16,alignItems:"center",padding:24}},["Primary","Secondary","Tertiary","Success","Error"].map(r=>e.createElement(t,{key:r,style:r,size:"large",label:r})))},o={name:"All Sizes",render:()=>e.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:16,alignItems:"center",padding:24}},["small","medium","large"].map(r=>e.createElement(t,{key:r,style:"Primary",size:r,label:`Size: ${r}`})))},n={name:"States",render:()=>e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:24,padding:24}},["Primary","Secondary","Tertiary","Success","Error"].map(r=>e.createElement("div",{key:r,style:{display:"flex",gap:12,alignItems:"center"}},e.createElement("div",{style:{width:90,fontSize:12,color:"#63656e",fontFamily:"monospace"}},r),e.createElement(t,{style:r,size:"medium",label:"Default"}),e.createElement(t,{style:r,size:"medium",label:"Disabled",disabled:!0}))))},z=()=>e.createElement("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none"},e.createElement("path",{d:"M3 8h10M9 4l4 4-4 4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})),f=()=>e.createElement("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none"},e.createElement("path",{d:"M8 3v10M3 8h10",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})),i={name:"With Icons",render:()=>e.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:16,alignItems:"center",padding:24}},e.createElement(t,{style:"Primary",size:"large",label:"Left Icon",leftIcon:e.createElement(f,null)}),e.createElement(t,{style:"Primary",size:"large",label:"Right Icon",rightIcon:e.createElement(z,null)}),e.createElement(t,{style:"Secondary",size:"medium",label:"Both Icons",leftIcon:e.createElement(f,null),rightIcon:e.createElement(z,null)}),e.createElement(t,{style:"Tertiary",size:"medium",label:"Ghost",leftIcon:e.createElement(f,null)}))},c={name:"Full Matrix",parameters:{layout:"padded"},render:()=>{const r=["Primary","Secondary","Tertiary","Success","Error"],S=["small","medium","large"];return e.createElement("div",{style:{fontFamily:"'Inter', system-ui, sans-serif",padding:24}},e.createElement("table",{style:{borderCollapse:"collapse",width:"100%"}},e.createElement("thead",null,e.createElement("tr",null,e.createElement("th",{style:{textAlign:"left",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.07em",color:"#9ea0a9",paddingBottom:12,borderBottom:"1px solid #e4e5e8"}},"Style"),S.map(a=>e.createElement("th",{key:a,style:{textAlign:"left",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.07em",color:"#9ea0a9",paddingBottom:12,borderBottom:"1px solid #e4e5e8"}},a)))),e.createElement("tbody",null,r.map(a=>e.createElement("tr",{key:a,style:{borderBottom:"1px solid #f4f4f5"}},e.createElement("td",{style:{fontSize:12,fontFamily:"monospace",color:"#63656e",paddingTop:16,paddingBottom:16,paddingRight:16}},a),S.map(b=>e.createElement("td",{key:b,style:{paddingTop:16,paddingBottom:16,paddingRight:24}},e.createElement(t,{style:a,size:b,label:"Button Text"}))))))))}},d={args:{label:"Primary",style:"Primary",size:"large"}},m={args:{label:"Secondary",style:"Secondary",size:"large"}},p={args:{label:"Tertiary",style:"Tertiary",size:"large"}},y={args:{label:"Success",style:"Success",size:"large"}},g={args:{label:"Error",style:"Error",size:"large"}},u={args:{label:"Disabled",style:"Primary",size:"large",disabled:!0}};var h,x,E;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    label: 'Button Text',
    style: 'Primary',
    size: 'large',
    disabled: false,
    fullWidth: false
  }
}`,...(E=(x=s.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};var B,I,P;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'All Styles',
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 16,
    alignItems: 'center',
    padding: 24
  }}>
      {['Primary', 'Secondary', 'Tertiary', 'Success', 'Error'].map(s => <Button key={s} style={s} size="large" label={s} />)}
    </div>
}`,...(P=(I=l.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};var v,T,k;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 16,
    alignItems: 'center',
    padding: 24
  }}>
      {['small', 'medium', 'large'].map(sz => <Button key={sz} style="Primary" size={sz} label={\`Size: \${sz}\`} />)}
    </div>
}`,...(k=(T=o.parameters)==null?void 0:T.docs)==null?void 0:k.source}}};var W,w,A;n.parameters={...n.parameters,docs:{...(W=n.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'States',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
    padding: 24
  }}>
      {['Primary', 'Secondary', 'Tertiary', 'Success', 'Error'].map(s => <div key={s} style={{
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }}>
          <div style={{
        width: 90,
        fontSize: 12,
        color: '#63656e',
        fontFamily: 'monospace'
      }}>{s}</div>
          <Button style={s} size="medium" label="Default" />
          <Button style={s} size="medium" label="Disabled" disabled />
        </div>)}
    </div>
}`,...(A=(w=n.parameters)==null?void 0:w.docs)==null?void 0:A.source}}};var D,R,F;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'With Icons',
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 16,
    alignItems: 'center',
    padding: 24
  }}>
      <Button style="Primary" size="large" label="Left Icon" leftIcon={<Plus />} />
      <Button style="Primary" size="large" label="Right Icon" rightIcon={<ArrowRight />} />
      <Button style="Secondary" size="medium" label="Both Icons" leftIcon={<Plus />} rightIcon={<ArrowRight />} />
      <Button style="Tertiary" size="medium" label="Ghost" leftIcon={<Plus />} />
    </div>
}`,...(F=(R=i.parameters)==null?void 0:R.docs)==null?void 0:F.source}}};var M,_,C;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Full Matrix',
  parameters: {
    layout: 'padded'
  },
  render: () => {
    const styles_list = ['Primary', 'Secondary', 'Tertiary', 'Success', 'Error'];
    const sizes = ['small', 'medium', 'large'];
    return <div style={{
      fontFamily: "'Inter', system-ui, sans-serif",
      padding: 24
    }}>
        <table style={{
        borderCollapse: 'collapse',
        width: '100%'
      }}>
          <thead>
            <tr>
              <th style={{
              textAlign: 'left',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: '#9ea0a9',
              paddingBottom: 12,
              borderBottom: '1px solid #e4e5e8'
            }}>Style</th>
              {sizes.map(sz => <th key={sz} style={{
              textAlign: 'left',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: '#9ea0a9',
              paddingBottom: 12,
              borderBottom: '1px solid #e4e5e8'
            }}>{sz}</th>)}
            </tr>
          </thead>
          <tbody>
            {styles_list.map(s => <tr key={s} style={{
            borderBottom: '1px solid #f4f4f5'
          }}>
                <td style={{
              fontSize: 12,
              fontFamily: 'monospace',
              color: '#63656e',
              paddingTop: 16,
              paddingBottom: 16,
              paddingRight: 16
            }}>{s}</td>
                {sizes.map(sz => <td key={sz} style={{
              paddingTop: 16,
              paddingBottom: 16,
              paddingRight: 24
            }}>
                    <Button style={s} size={sz} label="Button Text" />
                  </td>)}
              </tr>)}
          </tbody>
        </table>
      </div>;
  }
}`,...(C=(_=c.parameters)==null?void 0:_.docs)==null?void 0:C.source}}};var L,G,$;d.parameters={...d.parameters,docs:{...(L=d.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    label: 'Primary',
    style: 'Primary',
    size: 'large'
  }
}`,...($=(G=d.parameters)==null?void 0:G.docs)==null?void 0:$.source}}};var j,O,V;m.parameters={...m.parameters,docs:{...(j=m.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    label: 'Secondary',
    style: 'Secondary',
    size: 'large'
  }
}`,...(V=(O=m.parameters)==null?void 0:O.docs)==null?void 0:V.source}}};var q,H,J;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    label: 'Tertiary',
    style: 'Tertiary',
    size: 'large'
  }
}`,...(J=(H=p.parameters)==null?void 0:H.docs)==null?void 0:J.source}}};var K,N,Q;y.parameters={...y.parameters,docs:{...(K=y.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    label: 'Success',
    style: 'Success',
    size: 'large'
  }
}`,...(Q=(N=y.parameters)==null?void 0:N.docs)==null?void 0:Q.source}}};var U,X,Y;g.parameters={...g.parameters,docs:{...(U=g.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    label: 'Error',
    style: 'Error',
    size: 'large'
  }
}`,...(Y=(X=g.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,ee,re;u.parameters={...u.parameters,docs:{...(Z=u.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    label: 'Disabled',
    style: 'Primary',
    size: 'large',
    disabled: true
  }
}`,...(re=(ee=u.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};const le=["Playground","AllStyles","AllSizes","States","WithIcons","FullMatrix","Primary","Secondary","Tertiary","Success","Error","Disabled"];export{o as AllSizes,l as AllStyles,u as Disabled,g as Error,c as FullMatrix,s as Playground,d as Primary,m as Secondary,n as States,y as Success,p as Tertiary,i as WithIcons,le as __namedExportsOrder,se as default};
