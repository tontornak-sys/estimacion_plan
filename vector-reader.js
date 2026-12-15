// Extract painted path segments from the PDF.js 4.x operator list.
export function extractVectors(list,O){
 let m=[1,0,0,1,0,0], stack=[], path=[], result=[], current=null,start=null;
 const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
 const pt=(x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];
 const line=p=>{if(current&&(current[0]!==p[0]||current[1]!==p[1]))path.push({type:'line',p:[current,p]});current=p};
 const close=()=>{if(start)line(start)};
 function command(op,a){switch(op){case O.moveTo:current=start=pt(...a);break;case O.lineTo:line(pt(...a));break;case O.rectangle:{let [x,y,w,h]=a;current=start=pt(x,y);line(pt(x+w,y));line(pt(x+w,y+h));line(pt(x,y+h));close();break;}case O.closePath:close();break;case O.curveTo:case O.curveTo2:case O.curveTo3:{if(!current)break;let end=pt(...a.slice(-2)),c1=op===O.curveTo2?current:pt(a[0],a[1]),c2=op===O.curveTo?pt(a[2],a[3]):op===O.curveTo2?pt(a[0],a[1]):end;path.push({type:'curve',p:[current,c1,c2,end]});current=end;break;}}}
 const sizes=new Map([[O.moveTo,2],[O.lineTo,2],[O.rectangle,4],[O.closePath,0],[O.curveTo,6],[O.curveTo2,4],[O.curveTo3,4]]);
 const paint=new Set([O.stroke,O.closeStroke,O.fill,O.eoFill,O.fillStroke,O.eoFillStroke,O.closeFillStroke,O.closeEOFillStroke]);
 const closing=new Set([O.closeStroke,O.closeFillStroke,O.closeEOFillStroke]);
 for(let i=0;i<list.fnArray.length;i++){let op=list.fnArray[i],a=list.argsArray[i]||[];
 if(op===O.save||op===O.paintFormXObjectBegin){stack.push(m.slice());if(op===O.paintFormXObjectBegin&&a[0]?.length===6)m=mul(m,a[0]);}
 else if(op===O.restore||op===O.paintFormXObjectEnd){m=stack.pop()||m;}
 else if(op===O.transform)m=mul(m,a);
 else if(op===O.constructPath){let j=0;for(const sub of a[0]||[]){let n=sizes.get(sub);if(n===undefined)break;command(sub,Array.from(a[1].slice(j,j+n)));j+=n;}}
 else if(sizes.has(op))command(op,a);
 else if(paint.has(op)||op===O.endPath){if(closing.has(op))close();if(paint.has(op))for(const segment of path)result.push(segment);path=[];current=start=null;}
 }return result;
}
