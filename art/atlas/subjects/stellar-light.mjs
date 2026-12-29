// Celestial construction geometry. All points are authored on the same 360 × 240
// canvas as the artwork. Bake the curves here, never in an Android draw call.
export const tau = Math.PI*2
export const point = (cx,cy,rx,ry,angle,tilt=0) => {
    const x=rx*Math.cos(angle),y=ry*Math.sin(angle)
    return [cx+x*Math.cos(tilt)-y*Math.sin(tilt),cy+x*Math.sin(tilt)+y*Math.cos(tilt)]
}
export function arc(cx,cy,rx,ry,from,to,tilt=0) {
    const n=Math.ceil(Math.abs(to-from)/(Math.PI/2)), step=(to-from)/n
    const p=t=>point(cx,cy,rx,ry,t,tilt)
    const tangent=t=>point(0,0,rx,ry,t+Math.PI/2,tilt)
    const k=4/3*Math.tan(step/4)
    let path='M'+p(from)
    for (let i=0;i<n;i++) {
        const a=from+i*step,b=a+step
        const left=tangent(a),right=tangent(b)
        const cp1=p(a).map((v,j)=>v+left[j]*k)
        const cp2=p(b).map((v,j)=>v-right[j]*k)
        path+='C'+[...cp1,...cp2,...p(b)]
    }
    return path
}
export function star(x,y,r,h=r) {
    const w=r*.19,v=h*.19
    return 'M'+[x+r,y]+'Q'+[x+w,y+v,x,y+h]+'Q'+[x-w,y+v,x-r,y]+
        'Q'+[x-w,y-v,x,y-h]+'Q'+[x+w,y-v,x+r,y]+'Z'
}
export function shine(api,g,x,y,r,color,halo=color) {
    api.paint(g,api.oval(x,y,r*.79),'#20'+halo.slice(-6))
    api.paint(g,api.oval(x,y,r*.40),'#65'+halo.slice(-6))
    api.paint(g,star(x,y,r,r*1.23),color)
    api.paint(g,api.oval(x,y,r*.136),'#fffcf1')
}
// Use a deterministic stream for tiny grains and filaments in individual
// illustrations. One combined path per colour keeps vector draw calls small.
export function seeds(value) {
    return () => {
        value = Math.imul(value,1664525)+1013904223 | 0
        return (value>>>0)/4294967296
    }
}
// Distant grains are subpixel in the launcher. Match their projected area
// with a diamond or a hexagon and use one LINE verb per contour. This saves
// decoding four cubic segments per speck in both Android path parsers.
function grain(api,x,y,r) {
    if (r > .85) return api.oval(x,y,r)
    const q=v=>Math.round(v*100)/100
    if (r<.36) {
        const h=r*Math.sqrt(Math.PI/2)
        return 'M'+[q(x),q(y-h)]+'L'+[q(x+h),q(y),q(x),q(y+h),q(x-h),q(y)]+'Z'
    }
    const a=r*Math.sqrt(2*Math.PI/(3*Math.sqrt(3)))
    const xl=q(x-a*.5),xr=q(x+a*.5),top=q(y-a*.866),bottom=q(y+a*.866)
    return 'M'+[q(x-a),q(y)]+'L'+[xl,top,xr,top,q(x+a),q(y),xr,bottom,xl,bottom]+'Z'
}
export function field(api,g,seed,n,scatter,colors,desktop=false) {
    const rnd=seeds(seed),dots=colors.map(()=>'')
    for (let i=0;i<n;i++) {
        const [x,y,r]=scatter(rnd,i)
        dots[i%dots.length]+=grain(api,x,y,r)
    }
    dots.forEach((path,k)=>{if(path)(desktop?api.detail:api.paint)(g,path,colors[k])})
}
export function ripple(api,name,x,y,rx,ry,delay,color) {
    // An expanding partial reflection fades before its radius resets.
    const s=api.part(name,x,y,{delay,sx:[.12,.62,.94,1.1],sy:[.2,.72,1,1.35],a:[0,.9,.6,.14,0]})
    api.line(s,arc(x,y,rx,ry,-.12,2.82)+arc(x,y,rx,ry,3.55,5.55),color,.72)
    api.line(s,arc(x,y,rx*.76,ry*.62,.36,2.2),color,.4)
}
