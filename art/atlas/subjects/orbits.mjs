// 星轨。只将轨迹的关键点写入资源，屏幕上无需解轨道方程。
import {arc,field,point,seeds,shine,star,tau} from './stellar-light.mjs'

const ease=t=>t*t*(3-2*t)
const gate=(a,b,t)=>ease(Math.max(0,Math.min(1,(t-a)/(b-a))))
function orbit(api,name,cx,cy,rx,ry,tilt,angle,options={}) {
    const at=t=>point(cx,cy,rx,ry,angle(t),tilt)
    const [x,y]=at(0)
    const joint=api.part(name,x,y,{
        x:t=>at(t)[0]-x,y:t=>at(t)[1]-y,...options
    })
    return [joint,x,y]
}
function shell(api,g,x,y,r,colors,shineEdge=true){
    api.paint(g,api.oval(x,y,r),[x-r*.68,y-r*.68,x+r*.56,y+r*.49,...colors])
    if (shineEdge) {
        api.line(g,arc(x,y,r,r,3.06,5.11),'#b8fff4ec',Math.max(.48,r*.056))
        api.paint(g,api.oval(x-r*.33,y-r*.42,r*.37,r*.28),'#24fdfbff')
    }
}
function spinningDust(api,g,seed,x,y,rx,ry,tilt,n) {
    field(api,g,seed,n,rnd=>point(x,y,rx*(.94+rnd()*.12),ry*(.93+rnd()*.13),rnd()*tau,tilt).concat(.18+rnd()*.44),
        ['#72c9f1ff','#99fad6a6','#aafbf7fd'])
}
export default {
    strings(api) {
        const {describe,part,patch,skin,line,oval,paint}=api
        describe('一白一褐两颗卫星绕过蓝冰行星。白卫星掠过冰环，褐色卫星没入行星背后，极光沿云带向东卷去。','掠过冰环','穿行昼面','从暗面重现',[.22,.44,.79])
        const x=273.3,y=110.5,r=62.4,tilt=-.44
        patch(oval(325.1,57.6,6.15),[325,51,325,62,'#0f2c4b','#0d223a','#0b263d'],7,-1)
        patch(oval(197.9,160,5.81),[197,154,201,165,'#0e2347','#1a3a5f','#4d6785','#162951'],-13,5.4)
        line(null,'M191 163 L204 159 M192 165 L204 161','#779ac4ed',.7)
        const stream=part('clouds',269,104,{x:[0,-2,2,4,0],r:[0,2.5,6.3,4,0],a:[0,.62,.76,.46,0]})
        skin(stream,'M212 108 Q221 55 269 50 Q298 46 317 75 C290 70 262 85 248 94 Q224 96 212 123Z',[241,51,264,99,'#a9e6fc','#fafcff','#198fdd','#0b427c'])
        const wind=part('aurora',259,99,{x:[-4,3,6,10,14],y:[0,-4,-6,-4,-4],a:[0,.33,.84,.66,0]})
        paint(wind,'M219 105 Q223 86 250 87 Q281 66 305 78 Q282 73 263 92 Q229 92 219 105Z',[222,87,305,87,'#0092feff','#7aaffafd','#f186f9ff','#2c8de3fa'])
        line(wind,'M221 111 Q233 92 246 96 Q272 75 292 80 M239 117 C244 110 266 118 273 107 Q277 95 311 92','#9c9cf8ff',.76)
        const belt=part('ring',x,y,{r:[0,1.1,1.7,.7,0],sy:[1,.96,.94,.95,1],axis:-25.2,a:[0,.74,.94,.4,0]})
        for(let i=0;i<4;i++){
            line(belt,arc(x,y,139+i*3,13.5+i*1.8,.16,2.86,tilt),i%2?'#b3bde9ff':'#9ae4e7ff',i===1 ? .93 : .45)
        }
        for(let i=0;i<2;i++){
            const start=i?-.496:2.412, span=i?79:120, height=i?54:19.15
            const angle=t=>start-(i ? 2 : 1)*tau*ease(t)
            const depth=t=>.95+.14*Math.sin(angle(t))
            const visibility=t=>{
                const a=angle(t), [u,v]=point(x,y,span,height,a,tilt)
                const blocked=Math.sin(a)<0 ? gate(r-3,r+4,Math.hypot(u-x,v-y)) : 1
                return blocked*Math.max(gate(185,201,u),gate(137,150,v))
            }
            const [moon,u,v]=orbit(api,'moon'+i,x,y,span,height,tilt,angle,{a:visibility,sx:depth,sy:depth})
            if(i) shell(api,moon,u,v,6.2,['#ffe9d1','#b98676','#452d32','#162237'])
            else shell(api,moon,u,v,5.6,['#e3fcff','#badafa','#6798c8','#12395f'])
            field(api,moon,i+270,10,rnd=>[u+rnd()*6-3,v+rnd()*6-3,.23+rnd()*.68],['#4a614049','#1cfffff1'])
        }
        const pulse=part('pole',262,52,{sx:[.97,1.01,.98,1.01,.99],a:[0,.8,.21,.95,0]})
        line(pulse,arc(x,y,r,r,3.75,4.99),'#77f0ffff',1.1)
        shine(api,pulse,262,49.3,5.4,'#e2fff9','#87e6ff')
    },

    stflare(api) {
        const {describe,part,skin,paint,oval,line}=api
        describe('日面上方的磁环先绷紧，再拱起。等离子体沿弧线喷出，又顺着另一根磁力线落回太阳。','积聚能量','弧顶喷发','沿磁场回落',[.24,.47,.74])
        const sun='#fff399',red='#f17518'
        const surface=part('convection',298,145,{r:[0,-4,-8,-12],a:[0,.24,.32,.19,0]})
        skin(surface,'M258 167 C240 130 278 91 309 100 Q357 132 331 179 Q303 207 258 167Z',[255,113,333,171,'#52fff974','#aeed4512','#9d7d190d','#38fb9022'])
        const loop=part('coronalLoop',285,66,{r:[0,-3,2,5,0],axis:26,sy:[1,.74,1.24,1.09,1],sx:[1,.8,1.12,.95,1],a:[0,.65,.96,.47,0]})
        skin(loop,'M285 68 Q260 5 195 32 Q238 0 270 21 Q287 37 292 55Z',[212,25,278,49,'#48ff4907','#c7fc6908','#ff9a0c','#fff281'])
        for (let i=0;i<5;i++){
            const top=3+i*4.7,x=178+i*7.6
            line(loop,'M288 65 C'+[284-3*i,top+1,218,top-16,x,43+i*1.4],i%2?'#91ffac1d':'#83ff6e16',i===2?1.65:.64)
        }
        const jet=part('spicules',282,62,{sx:[.55,.86,1.11,1.07,.86],sy:[.3,.97,1.07,.63,.4],a:[0,.73,.87,.5,0],r:[0,-7,2,8,0]})
        paint(jet,'M281 69 C269 31 224 30 207 69 C219 33 245 29 262 42 Q279 51 281 69Z',[207,57,283,57,'#2cff570e','#58ffae24','#dbfd8a09'])
        line(jet,'M282 68 C268 29 222 29 207 69','#b3ff8816',.7)
        const start=part('sunspot',287,61,{sx:[1,.62,1.71,.73,1],sy:[1,.64,1.42,.78,1],a:[0,.34,.9,.42,0]})
        shine(api,start,287,62,10,sun,red)
        for(let i=0;i<4;i++){
            // Different launch temperatures give the four knots different return times.
            const n=part('plasma'+i,283,66,{delay:.085*i,
                x:[0,-16,-52,-70,-74,-58,-46],y:[0,-32,-43,-28,10,35,45],
                r:[0,-44,-82,-116,-154,-231,-252],a:[0,.97,.86,.73,.92,.7,0]})
            paint(n,oval(283,66,3.3,6.1),'#67f4880b')
            paint(n,oval(283,66,1.4,3.7),'#ecffcf3b')
            field(api,n,118+i,13,rnd=>[278+rnd()*9,65+rnd()*16,.22+rnd()*.55],['#ffab17','#fff6b3'])
        }
        const fall=part('rain',244,106,{r:[0,5,-6,0],sy:[1,.75,1.14,.88,1],delay:.36,a:[0,1,.65,0]})
        skin(fall,'M169 95 C174 68 225 73 249 104 L242 112 Q214 80 169 95Z',[170,90,244,92,'#70e14301','#fb7d0b','#ffe842'])
        line(fall,'M171 97 Q216 69 244 109 M209 95 Q225 88 242 110','#eeb85d',.66)
        const corona=part('edge',233,135,{axis:-53,sy:[1,.75,1,1.34,1],a:[0,.82,.43,.94,0]})
        line(corona,'M205 206 C222 120 282 46 343 16','#87ffeb63',1.66)
        shine(api,corona,244,108,8.1,'#fff393',red)
    },

    stsingularity(api) {
        const {describe,part,skin,paint,line,oval}=api
        describe('吸积盘里的亮结加速掠过黑洞前方，消失在暗面。弯曲的光又在上方绕出一道金弧。','落向星环','横越视界','弯光成弧',[.22,.49,.72])
        const x=256.45,y=115.2,tilt=-.224
        const ivory='#fff2c0'
        // The two visible arcs of gas stream in opposite screen directions
        // as they pass behind the silhouette. Keep the foreground band
        // independent so it always occludes the edge of the dark centre.
        function filament(r,thickness,a,b) {
            // Taper the two ends back to the same arc. A hard radial edge
            // would give the moving plasma the appearance of a solid ring.
            const t=(a+b)*.5, mid=s=>point(x,y,r+s,r+s,t)
            const tangent=(q,dr,k)=>point(x,y,(r+dr)/Math.cos(k),(r+dr)/Math.cos(k),q)
            const side=(lo,hi,s)=> {
                const h=(hi-lo)/4,d=s*thickness*.5
                const p1=tangent(lo+h,d,h),p2=tangent(hi-h,d,h)
                return 'Q'+[...p1,...mid(d)]+'Q'+[...p2,...point(x,y,r,r,hi)]
            }
            return 'M'+point(x,y,r,r,a)+side(a,b,1)+side(b,a,-1)+'Z'
        }
        for (const [i,a,b] of [[0,-2.77,-.49],[1,.08,2.47]]) {
            const glow=part('flow'+i,x,y,{r:[0,5,-10,-14,-7,0],
                sx:[1,1.04,1.11,1.09,1.03,1],sy:[1,1.03,1.08,1.1,1.02,1],
                a:[0,.68,.84,.85,.58,0]})
            const ribbon=filament(38.8,14.8,a,b)
            skin(glow,ribbon,[x-43,y-23,x+42,y+18,'#001c0b0d','#873b1108','#b13a130e','#00160504'])
            const flare=part('crescent'+i,x,y,{r:[-21,7,23,36],delay:i*.13,
                a:[0,.41,.92,.7,0]},glow)
            for(let j=0;j<3;j++){
                const r=40.6+j*2.65
                paint(flare,filament(r,2.7-j*.51,a-.34+j*.17,b-.42-j*.12),j===0?'#bdfeb55a':'#7dee6120')
                paint(flare,filament(r+.82,.65,a+.3,b-.78),'#a0fff7ba')
            }
        }
        const core=part('shadow',x,y,{sx:[1,1.015,1.076,1.052,.986,1],sy:[1,.96,1.042,1.09,.997,1],
            a:[0,.62,.9,.94,.58,0]})
        paint(core,oval(x,y,35.15,34.99),'#040204','#bfffda8a',.65)
        line(core,arc(x,y,35.72,35.72,-2.99,-.6),'#fffae9',1.05)
        line(core,arc(x,y,35.65,35.65,.4,2.71),'#ffeabb',1.41)
        const rim=part('photonRing',x,y,{sx:[1,1.035,.98,1.023,1],sy:[1,.97,1.05,.97,1],r:[0,5,12,22,34],a:[0,.32,.91,.43,0]})
        paint(rim,filament(39.8,4,-3.4,-.54),[224,81,263,99,'#39c04c11','#78f6a341','#97fff9ce','#27cf8c35'])
        for(let i=0;i<4;i++){
            const n=part('halo'+i,x,y,{r:[-42,12,54+i*19,73+i*24],delay:i*.084,a:[0,.58,1,.38,0]})
            const radius=36.9+i*1.32
            line(n,arc(x,y,radius,radius,-3.26,-1.45-i*.21),i%2?'#98fbac47':'#c5ffe5a6',1.05)
            line(n,arc(x,y,radius+.4,radius+.54,.48,1.63),'#90ffcc81',.48)
            const [u,v]=point(x,y,radius,radius,-1.44)
            paint(n,oval(u,v,1.48,1.06),'#fffbd8')
        }
        const disc=part('orbit',x,y,{r:[0,.66,-1.21,-.7,0],a:[0,.95,1,.96,0]})
        skin(disc,'M185 126.9 Q246 117 304 98 L332 95 Q283 115 196 134Z',
            [195,132,332,96,'#37d74714','#ffad37','#ffffcd','#ffd66e'])
        line(disc,'M198 128.6 Q256 117.3 319 100.8',[199,128,318,100,'#28f4740a','#fafff5db','#ffd06d','#33f2660b'],1.92)
        for(let j=0;j<3;j++){
            const g=[187,129,346,96,'#00f1a136','#fff086','#fffcce','#69f4b461']
            line(disc,arc(x,y,116,2+j*1.75,.12,2.43,tilt),g,1.5-j*.43)
        }
        // The near side is visible. A second, curved image on the far side
        // follows the same phase, becoming bright just after the first disappears.
        for (let i=0;i<3;i++){
            const a=t=>Math.PI*(1.10+i*.24)-ease(t)*tau*(1.14+.26*i)
            const [dot,u,v]=orbit(api,'hotspot'+i,x,y,79-i*8,3.5,tilt,a,{
                a:t=>gate(-.05,.26,Math.sin(a(t)))*Math.sin(Math.PI*t),r:[0,-6,4,0]
            })
            paint(dot,oval(u,v,7-i,2.3),'#59ff8913')
            line(dot,'M'+[u-17,v+3.8]+'L'+[u+3,v-.5],[u-17,v+3,u,v,'#22df640c',ivory],1.14)
            shine(api,dot,u,v,6.1-i*.87,ivory,'#ffc036')
            const echo=part('echo'+i,x,y,{r:[12,65,137,181],delay:.16+.08*i,
                sx:[1,1.05,1.16,1.26],sy:[1,1.05,1.16,1.26],a:[0,.44,.76,.43,0]})
            line(echo,arc(x,y,38+i,38+i,1.84,2.95),'#68fed09c',.91)
        }
    },

    stbinary(api) {
        const {describe,part,patch,skin,paint,line,detail,oval}=api
        describe('蓝白巨星和红色伴星绕共同的质心运行。小星贴近时拖起一束物质，蓝星的火纹随之翻转。','伴星升起','双星换位','光桥合拢',[.26,.51,.77])
        const cx=270.6,cy=98.3
        const angle=t=>1.002+ease(t)*tau
        const blue=[218,51,289,127,'#e1eaff','#9daeff','#5670d1','#5a4b98','#ab7190']
        const red=[289,131,313,164,'#ffbd62','#f05329','#c11e20','#66122c']
        // Rebuild the gaseous envelope as a continuous figure eight. Its
        // position follows the barycentre, never the old stellar outlines.
        patch('M202 92 Q207 39 249 32 C291 22 312 50 320 86 Q330 106 306 125 C299 129 333 118 328 151 C324 182 274 192 248 171 Q233 156 264 140 Q206 143 202 92Z',
            [236,32,264,172,'#6e66a9','#564780','#514377','#4e3766','#5a366b','#683954'])
        const haze=seeds(3112)
        const colors=['#275764ae','#277485e0','#1af6a5fd','#305b459c','#1fbfd3ff']
        for(let j=0;j<11;j++){
            const x=267+(haze()-.5)*70,y=59+haze()*59
            paint(null,oval(x,y,26+haze()*22,16+haze()*13),colors[j%5])
        }
        for(let j=0;j<11;j++){
            const s=j*.89
            const path='M'+[199+s,72+j]+'C'+[221,4+s,303,13+s,319,66+s]+
                'C'+[336,143+j,229,120+j,239+s,157]+'C'+[247,179+j,325,185+j,335,142+j]
            line(null,path,[207,45,310,171,'#266db4ff','#2e809fff','#2dffb1ee','#34cb6794'],1+j%3)
        }
        field(api,null,350,78,rnd=>[211+108*rnd(),52+rnd()*121,.13+.38*rnd()],['#98ffe7dc','#85dfc8ff','#956693dd'])
        const tying=part('gaseousArc',cx,cy,{r:[0,8,-12,-4,0]})
        line(tying,'M217 43 C297 -21 373 92 283 123 C207 153 280 197 331 150','#50f5bcff',1.14)
        line(tying,'M216 47 C309 -12 366 96 281 126 C219 146 267 195 339 147','#318bddf7',2.9)
        const nebula=part('gas',cx,cy,{r:[0,17,39,77,94],a:[0,.5,.69,.5,0]})
        spinningDust(api,nebula,719,cx,cy,81,62,.68,67)
        for(let i=0;i<3;i++)line(nebula,arc(cx,cy,73+i*3,62+i*3,1.2,5.07,.45),'#72c194fa',.58)
        // The outer radius is four times the inner one. Construct both paths
        // from the same phase to keep the barycentre stationary.
        const [giant,x,y]=orbit(api,'giant',cx,cy,14.8,14.5,0,t=>angle(t)+Math.PI,{r:[0,-14,-43,-91,-125,-139]})
        skin(giant,oval(x,y,46.7),blue,'#c8dfff',1.23)
        detail(giant,oval(x-12,y-10,30),'#25f6f8ff')
        for(let i=0;i<5;i++){
            const a=i*1.26
            const [u,v]=point(x,y,19+i,17+i,a)
            detail(giant,arc(u,v,9+i*2,8,a,a+3.55,a),null,'#bcd9fcff',1.3)
            detail(giant,arc(x,y,39-i*2,36-i*2,a,a+.91),null,'#92ecf4fb',1.2)
        }
        line(giant,arc(x,y,46.3,46.3,2.57,4.35),'#c9dbe6ff',1.43)
        const plasma=part('transfer',cx,cy,{r:t=>ease(t)*360,a:[0,.74,.67,.94,.82,0]})
        paint(plasma,'M280 128 Q312 129 302 147 C311 132 292 131 282 131 Q273 132 266 128Z',[271,126,307,144,'#75acf5ff','#f4d4ff','#febc97'])
        line(plasma,'M254 131 C286 128 332 130 312 156 M286 131 Q309 131 312 143','#b6ffbba0',.7)
        const [dwarf,u,v]=orbit(api,'dwarf',cx,cy,59.2,58.4,0,angle,{r:[0,54,127,167,212],sx:[1,.99,.96,1.03,1],sy:[1,.99,.96,1.03,1]})
        skin(dwarf,oval(u,v,20.58),red,'#ff9879',.85)
        line(dwarf,arc(u,v,21,21,3.15,5.15),'#b0fc6160',1.04)
        detail(dwarf,arc(u,v,15,12,3.75,7.4),null,'#9cfc9d53',1.3)
        field(api,dwarf,331,28,rnd=>[u+rnd()*23-11,v+rnd()*24-12,.25+rnd()*.66],['#a4ff9760','#82ffbf84'],true)
        const flare=part('flare',u+4,v-8,{x:[0,3,-4,0],a:[0,.84,.1,1,.44,0]},dwarf)
        shine(api,flare,u+4,v-8,4.6,'#fffeb9','#f58022')
    },

    starms(api) {
        const {describe,part,skin,paint,detail,oval,line}=api
        describe('星系的核球转得快，外缘转得慢。蓝色星团沿旋臂向外舒展，尘带在核球前交错。','点亮核球','旋臂错开','蓝星舒展',[.18,.46,.72])
        const cx=267.8,cy=99,tilt=-.57
        const stars=['#f1c9d5ff','#e8acbeff','#ecffccbc','#e9ffecce']
        // Rotate in the galaxy's plane. A pair of inverse foreshortening transforms
        // keeps its observed inclination fixed while the arm pattern winds up.
        function disk(name,rate,ratio,opacity) {
            const projection=part(name+'Inclination',cx,cy,{axis:tilt*180/Math.PI,sy:ratio,a:opacity})
            const turn=part(name+'Spin',cx,cy,{r:[0,.14*rate,.48*rate,.83*rate,rate]},projection)
            return part(name+'Map',cx,cy,{axis:tilt*180/Math.PI,sy:1/ratio},turn)
        }
        const plane=disk('arms',-81,.68,[0,.54,.96,.89,.5,0])
        const perimeter=arc(cx,cy,87,59.16,0,tau,tilt)+'Z'
        skin(plane,perimeter,[223,66,306,125,'#21091324','#d9373557','#f0493a54','#3a201a33'])
        function winding(r,a,noise=0) {
            const angle=a+.082*(r-18)+noise
            return point(cx,cy,r,r*.68,angle,tilt)
        }
        for(let j=0;j<3;j++){
            const phase=j*tau/3+.15
            let arm='',edge=''
            for(let r=9;r<=85;r+=2.4){
                arm+=(r===9?'M':'L')+winding(r,phase)
                edge+=(r===9?'M':'L')+winding(r,phase,.093)
            }
            const pigment=[236,131,307,79,'#63d2d5fd','#498085c3','#6cffcead','#40a68ccf','#168ab6f0']
            detail(plane,arm,null,pigment,7.2)
            detail(plane,edge,null,pigment,3.6)
            field(api,plane,671+j,73,rnd=>{const r=22+rnd()*64;return [...winding(r,phase,.38*(rnd()-.5)),.54+rnd()*1.14]},['#41b9cdff','#35ebc0f2','#31ffcf9a'],true)
            line(plane,edge,'#6a9487bc',.81)
            field(api,plane,222+j,49,rnd=>{const r=22+rnd()*63;return [...winding(r,phase,.22*(rnd()-.5)),.15+rnd()*.53]},stars)
        }
        const core=disk('nucleus',-169,.86,[0,.75,1,.98,.6,0])
        skin(core,arc(cx,cy,29,24.94,0,tau,tilt)+'Z',[251,80,278,121,'#127573ab','#58de937f','#dbe4bfa7','#58c86a5d','#157d5774'])
        detail(core,arc(cx,cy,17,16,1.82,6.49,-.34),null,'#75e6bda1',1.5)
        for (let j=0;j<3;j++) {
            const [k,x,y]=orbit(api,'cluster'+j,cx,cy,48+j*13,(48+j*13)*.68,tilt,t=>j*2.05-ease(t)*(2.4-j*.45),{a:[0,.75,.45,1,0]})
            field(api,k,760+j,20,rnd=>[x+rnd()*11-5,y+rnd()*8-4,rnd()*.8+.13],stars)
            shine(api,k,x,y,2.9,'#d1deff','#608eea')
        }
        const heart=part('glow',cx,cy,{a:[0,.8,.34,.97,.5,0],sx:[1,1.25,.88,1.06,1]})
        paint(heart,oval(cx,cy,12,9),'#69ffd2ae')
        paint(heart,oval(cx,cy,5,4),'#f6ffe7c7')
        shine(api,heart,cx,cy,6.9,'#ffeed1')
    },

    stwings(api) {
        const {describe,part,skin,paint,oval,line}=api
        describe('中心白矮星喷出的两叶气壳向外舒展，朱红色外沿先翻卷，翡翠色的内层随后追上。','星核吐息','双叶张开','气壳回卷',[.2,.52,.76])
        const x=275.8,y=107.4
        const lobes=[
            ['M277 106 C266 46 301 24 340 5 L351 20 C342 61 316 91 277 106Z','M276 108 Q261 60 298 29 L334 10 C302 52 323 62 276 108Z',
            [[333,12],[319,22],[309,23],[292,39],[281,58],[278,87]]],
            ['M275 109 C287 163 245 179 212 209 L185 185 Q189 139 275 109Z','M275 108 Q286 170 204 196 L223 153Z',
            [[200,194],[218,201],[231,189],[248,183],[271,165],[275,122]]]
        ]
        for (const [i,[coat,inner,points]] of lobes.entries()){
            const top=i===0
            const colors=top?[305,32,334,58,'#00f57758','#82fb9848','#0fc85b37']:[225,144,256,185,'#22885245','#68fc8850','#2db4573b']
            const shell=part('gas'+i,x,y,{axis:-53,r:[0,-2.1,1.25,2.7,0],sx:[.93,.87,1.03,1.08,1],sy:[1,.64,1.2,1.19,.93],
                delay:i*.04,a:[0,.74,.91,.72,0]})
            skin(shell,coat,colors)
            const innerLayer=part('oxygen'+i,x,y,{axis:-53,sx:[1.02,.86,1.05,.94,1.01],sy:[1,.81,.66,1.06,.86],
                delay:.13+i*.06,a:[0,.6,.83,.79,0]},shell)
            skin(innerLayer,inner,[x,y,...points[0],'#95ffe7b8','#606ffaff','#2831a3ab','#138affe5'])
            let edge='M'+points[0],fringe=edge
            const jitter=seeds(39+i)
            for(let k=1;k<points.length;k++){
                const [a,b]=points[k-1],[u,v]=points[k]
                for(let j=1;j<=9;j++){
                    const m=a+(u-a)*j/9,n=b+(v-b)*j/9
                    edge+='L'+[m+(jitter()-.5)*2.7,n+(jitter()-.5)*2.8]
                    fringe+='L'+[m+(jitter()-.5)*6.5,n+(jitter()-.5)*8.4]
                }
            }
            line(shell,edge,'#bdfec183',.9)
            line(shell,fringe,'#83ff9377',.66)
            line(innerLayer,edge,'#a7abe4d5',.61)
            for (let j=0;j<2;j++) {
                const fil=part('filament'+i+j,x,y,{delay:.1*j,r:[0,j?8:-5,j?-2:6,0],sx:[.45,.71,1.02,1.18],axis:-53,a:[0,.79,.59,0]},shell)
                line(fil,top?'M276 106 C291 84 337 32 321 22 Q296 17 279 89':'M275 110 Q222 128 204 156 Q190 209 233 184',
                    j?'#88ffcfa1':'#9695e3e7',.68)
                field(api,fil,61+i+j*7,21,rnd=>{const [a,b]=points[(rnd()*5)|0];return [a+13*rnd()-6,b+12*rnd()-5,.19+rnd()*.54]},['#ffd3a2','#a3f6ed'])
            }
        }
        const sun=part('dwarf',x,y,{r:[0,15,26,60,80],sx:[.58,1,.7,1.45,.56],a:[0,.78,.5,1,0]})
        paint(sun,oval(x,y,10,10),'#42fcb794')
        shine(api,sun,x,y,6.5,'#fff4eb','#ff8958')
    },

    stbasalt(api) {
        const {describe,part,skin,patch,paint,line,detail,oval}=api
        describe('一块带环形坑的陨石沿蓝色地平线翻滚。三块碎岩从暗处先后经过，朝阳的一面镀上金边。','迎向日出','坑壁翻转','碎岩飞过',[.24,.49,.76])
        const space=[348,58,305,155,'#592e22','#361e1a','#22171b','#16141b','#0b0f19']
        const outline='M190 133 L208 118 L231 106 L238 90 L264 84 L285 78 L308 69 L328 71 L344 85 L347 97 L343 108 L346 126 L336 149 L315 179 Q292 198 277 192 L260 188 L239 181 L216 174 L206 161 L198 155Z'
        patch('M187 132 L226 100 L235 86 L259 81 L309 67 L331 69 L346 82 L349 96 L345 108 L348 127 L338 151 L317 181 Q293 201 274 194 L252 188 L211 174 L192 153Z',space)
        patch('M300 70 L331 67 L350 82 L350 140 L337 150 L315 181 L313 153Z',[327,63,325,158,'#422218','#341917','#271819','#15121b','#0e121e'])
        field(api,null,38,84,rnd=>[197+rnd()*138,71+rnd()*120,.1+rnd()*.33],['#546778a4','#62cedbff','#66f58854'])
        const chunks=[[279,63,11.6],[300,49,5.1],[313,37,3.2]]
        for(const [x,y,r] of chunks)patch(oval(x,y,r+1.63),[260,63,318,41,'#1e1f2a','#2b1f22','#442826'],5,-18)
        for (let i=0;i<3;i++){
            const [x,y,r]=chunks[i]
            const shard=part('chunk'+i,x,y,{x:[0,10-i,19-i*2,6,0],y:[0,-10,-15,-3,0],r:[0,-26,-50,-28,0],delay:i*.046})
            skin(shard,oval(x,y,r*.94,r*.77),[x-2,y+3,x+4,y-4,'#161619','#3a3540','#b37342'],'#997054',.39)
            line(shard,arc(x,y,r*.84,r*.82,-1.76,-.53),'#ffc88c',.84)
        }
        const trail=part('trail',253,64,{x:[0,7,14],y:[0,-5,-6],a:[0,.86,.5,0]})
        field(api,trail,49,54,rnd=>{const u=rnd()*81;return [237+u,79-u*.47+10*rnd(),.15+.51*rnd()]},['#f7c583','#ad7849','#ffbb85'])
        const body=part('tumble',274,133,{r:[0,-3.5,-8.7,-10.2,-4.5,2.1,0],x:[0,-2,-5,-7,-3,0],y:[0,3,4,3,-3,0],sx:[1,.99,.94,.985,1]})
        skin(body,outline,[284,75,306,167,'#e9a554','#b17c5d','#64524d','#25252c','#111421','#07142b'],'#957a62',.54)
        detail(body,'M190 133 L239 90 L232 113 L257 94 L304 78 L311 98 L276 110 L260 133 L223 142 L213 169 L204 160Z','#39363b')
        detail(body,'M191 134 L232 106 L215 139 L209 156 L228 125 L247 116 L232 150 L248 145 L279 146 L293 136 L333 126 L344 130 L316 177 L289 193 L220 174 L201 158Z','#111620')
        detail(body,'M246 90 L267 84 L301 78 L280 97 L268 92 L250 115 L232 109Z M321 75 L335 84 L346 99 L336 103 L324 87 L305 81Z','#cb8750')
        detail(body,'M222 161 L255 144 L272 142 L286 173 L333 148 L309 176 L290 189 L265 181 L262 164 L249 161Z','#202533')
        for (const [x,y,r] of [[303,109,18.3],[288,83,4],[307,79,6.3],[324,78,4],[269,110,4.45],[240,111,4.61],[245,137,13.6],[326,134,9]]){
            const ring=arc(x,y,r,r*.79,0,tau,-.59)+'Z'
            detail(body,ring,[x-2,y-r,x+3,y+r,'#130f15','#302934','#816859'],'#957d6c',.6)
            detail(body,arc(x,y,r+1,r*.85,.25,2.53,-.59),null,y<130?'#f2bb7e':'#31659f',r*.091)
        }
        line(body,'M191 134 L200 155 L208 160 L217 171 L238 179 L249 179 L260 186','#7244b2ff',1.5)
        field(api,body,177,61,rnd=>[239+rnd()*92,89+rnd()*55,.14+rnd()*1.05],['#55433e','#bf9963','#231c1c'],true)
        const sunrise=part('sunward',318,73,{r:[1,3,0],a:[0,.73,1,.31,0]},body)
        paint(sunrise,'M292 76 Q337 52 346 97 L327 77Z','#60ffbb5b')
        line(sunrise,'M283 79 L309 69 L328 71 L343 84 L345 96','#ffb64e',1.7)
        shine(api,sunrise,327,71,4.9,'#ffde94')
        for(let i=0;i<2;i++){
            const dust=part('gravel'+i,210,170,{x:[-21,15,45,79],y:[-31,-8,7,9],a:[0,1,.72,0],delay:.25*i})
            field(api,dust,19+i,13,rnd=>[185+rnd()*26,174+rnd()*26,.29+rnd()*.98],['#a15f4a','#ba8456','#357b98'])
        }
    },

    stpulsar(api) {
        const {describe,part,skin,paint,detail,line,oval}=api
        describe('中子星自转，两束紫光绕磁轴扫过山脊。磁力线一层层收紧又舒展，亮脉冲从两极奔向深空。','磁场收紧','双束扫过','脉冲离开',[.22,.51,.74])
        const x=268.4,y=105
        const blue='#5eefff',white='#edfdff'
        const precess=part('precession',x,y,{r:[0,-7,-12,-3,7,12,5,0],sy:[1,.85,.97,1,.85,1],axis:124})
        for(let i=0;i<3;i++){
            const dipole=part('dipole'+i,x,y,{a:[0,.43,.94,.62,.36,.78,0],axis:34,delay:i*.08,
                sx:[1,1.16-i*.117,.57,1.13,.89,1],sy:[1,1.14,.72,1]},precess)
            let bundle=''
            for (let k=0;k<3;k++){
                const r=36+13*i+k*4
                for (const sign of [-1,1]){
                    // Dipole field lines in their meridian plane, r proportional to sin² θ.
                    for(let j=0;j<=30;j++){
                        const u=.14+(Math.PI-.28)*j/30
                        const d=r*Math.sin(u)**2
                        const [a,b]=point(0,0,d,d,u,.592+Math.PI/2)
                        bundle+=(j?'L':'M')+[x+sign*a,y+sign*b]
                    }
                }
            }
            line(dipole,bundle,i===1?'#9f6cdeff':'#8545d9ff',.45)
        }
        // Offset the axis just above the core. The two polar fronts travel outwards.
        for(let i=0;i<2;i++){
            const sign=i?-1:1
            const angle=-.99+Math.PI*i
            const p=(d,s=0)=>[x+sign*(.55*d+.836*s),y+sign*(-.836*d+.55*s)]
            const beam=part('beam'+i,x,y,{a:[0,.38,.94,.45,1,.32,0],axis:124,sy:[1,.56,1.15,.72,1]},precess)
            const shade=[x,y,...p(132),'#bdfbffff','#b27866ff','#633638ff','#007274ff']
            paint(beam,'M'+p(8)+'L'+p(142,-13)+'L'+p(143,12)+'Z',shade)
            line(beam,'M'+p(8)+'L'+p(154),[x,y,...p(150),'#f0fdff','#eebbbcff','#00b774ff'],2.33)
            for(let j=0;j<2;j++){
                const wave=part('front'+i+j,x,y,{delay:.23*j+.064*i,x:[0,sign*22,sign*59],y:[0,-sign*33.44,-sign*89.68],a:[0,.95,.77,0]},precess)
                const [u,v]=p(20)
                line(wave,arc(u,v,4.5+j*2,2.25,Math.PI,tau,angle+Math.PI/2),white,.76)
                shine(api,wave,u,v,4,'#f3f7ff','#3bacfa')
            }
        }
        const equator=part('equator',267,114,{sy:[1,.44,1.16,.76,1],r:[0,3,-3,0],a:[0,.84,.78,.97,0]})
        for(let i=0;i<4;i++)line(equator,arc(267,113,52+4*i,8+1.58*i,0,tau,.09),i%2?'#7bf7afcd':'#8eaecdfb',.67)
        spinningDust(api,equator,912,267,114,59,9,.09,46)
        const core=part('core',x,y,{r:t=>ease(t)*570})
        skin(core,oval(x,y,16.92),[258,92,274,121,'#defdf9','#8e80db','#7991ea','#ecfcff'],white,1)
        detail(core,arc(x,y,11,12,.9,5.15),null,'#acc6f9ff',1.29)
        field(api,core,583,24,rnd=>[x+rnd()*20-10,y+rnd()*20-10,.17+rnd()*1.04],['#c4dcffff','#aeedd4ff'],true)
        const pulse=part('polarLight',x,y,{a:[0,.97,.38,.94,.44,1,0],sx:[.77,1.04,.89,1.2,1]},precess)
        shine(api,pulse,276,92,6.8,white,blue)
        shine(api,pulse,259,120,6.5,white,blue)
    },

    stcyclone(api) {
        const {describe,part,patch,skin,paint,line,detail,oval}=api
        describe('卫星从大红斑上方掠过，圆影沿云带滑行。风眼向内急转，外围的乳白色云涡慢半拍跟进。','卫星过境','风眼收紧','云涡跟进',[.22,.47,.81])
        patch(oval(320.5,54,6.43)+oval(333,64.3,7.48,6.24),[314,48,334,72,'#927058','#bfb5a4','#987664','#b88c5a'],-27,6)
        const x=280,y=111,tilt=-.205
        function swirl(label,u,v,rx,ry,spin,fill) {
            const scope=part(label+'Ellipse',u,v,{axis:tilt*180/Math.PI,sy:ry/rx,a:[0,.64,.94,.77,.35,0]})
            const turn=part(label+'Turn',u,v,{r:[0,spin*.12,spin*.54,spin*.9,spin]},scope)
            const g=part(label+'Spot',u,v,{axis:tilt*180/Math.PI,sy:rx/ry},turn)
            skin(g,arc(u,v,rx,ry,0,tau,tilt)+'Z',fill)
            for (let j=0;j<3;j++){
                let band=''
                for (let k=0;k<39;k++) {
                    const t=(k+3)/42
                    band+=(k?'L':'M')+point(u,v,rx*t,ry*t,j*2.09+t*3.9,tilt)
                }
                detail(g,band,null,'#76fbd09a',Math.min(3,rx*.081))
                line(g,band,'#68ffc995',Math.min(.88,rx*.083))
            }
        }
        swirl('rim',x,y,51,27,-96,[270,86,287,139,'#69973719','#d1e76735','#b7da5727','#82973721'])
        swirl('eye',277,113,27,14,-235,[265,90,280,126,'#b0e35621','#ef813b','#d94014','#dd973211'])
        swirl('whiteOval',229,157,15,8,171,[220,147,236,163,'#84ce8b48','#ebe3c192','#a59b5937'])
        const belt=part('winds',292,63,{x:[-14,-8,9,15],y:[5,2,-1,-6],a:[0,.65,.8,.42,0]})
        skin(belt,'M231 81 Q267 51 304 50 L343 36 Q309 51 292 63 Q251 72 231 81Z',[261,47,271,73,'#71d2bd9f','#ddd9c9bb','#89e8dbbe','#00ae814a'])
        line(belt,'M238 85 Q248 74 287 65 Q313 58 343 45','#acecdfc9',.8)
        // The far half of the orbit is hidden by the planet. The penumbra
        // disappears first when crossing the limb and reforms at the opposite edge.
        const transit={x:[[0,0],[.23,-46],[.48,-118],[.57,-132],[.65,49],[.79,24],[1,0]],
            y:[[0,0],[.23,-2],[.48,-9],[.57,-13],[.65,2],[1,0]]}
        const umbra=part('shadow',333,65,{...transit,sy:[1,.86,.51,.7,1],
            a:[[0,1],[.32,.96],[.435,0],[.71,0],[.81,.75],[1,1]]})
        paint(umbra,oval(333,65,7.3,5.8),'#66512d18')
        paint(umbra,oval(333,65,6.4,5.4),'#a539231b')
        const satellite=part('transit',320.2,54,{...transit,a:[[0,1],[.47,1],[.55,0],[.65,0],[.72,1],[1,1]],r:[0,-35,-75,-40,0]})
        skin(satellite,oval(320.2,54,5.97),[315,51,325,56,'#eee1ca','#c1986a','#5b3c2f','#281824'],'#6b4931',.4)
        field(api,satellite,562,13,rnd=>[317+rnd()*6,50+rnd()*8,.2+rnd()*.57],['#57584533','#67502e20'],true)
    },

    sttide(api) {
        const {describe,part,skin,detail,paint,line,oval}=api
        describe('站在月海看地球入夜。昏线越过大陆，两团风暴朝相反方向旋转，海岸的灯火从北向南亮起。','云层旋转','夕照东移','海岸灯起',[.2,.48,.74])
        const globe=part('globe',270,103,{r:[0,3,7.5,8,5,0],a:[0,.55,.88,.9,.72,0]})
        const ocean=[209,91,335,116,'#71c9f6ff','#6a2e7bb0','#6c19527e','#8304244a','#94132546']
        skin(globe,oval(270,103.3,64.35),ocean)
        detail(globe,'M220 88 Q236 53 258 54 L253 68 L243 75 L238 88 L245 94 L239 96Z M253 102 L266 102 Q285 114 272 126 L267 145 Q262 134 260 121 L250 112Z','#71517559')
        for(let j=0;j<2;j++){
            const [x,y,r]=j?[246.6,139.8,16]:[271.5,64.6,13.3]
            const storm=part('storm'+j,x,y,{r:[0,j?43:-56,j?114:-125,j?173:-220]},globe)
            skin(storm,oval(x,y,r),[x-r,y,x+r,y+3,'#10317799','#9cbddced','#8ffefce6','#26487889'])
            for(let k=0;k<3;k++){
                let band=''
                for(let n=0;n<=16;n++){
                    const f=n/16
                    band+=(n?'L':'M')+point(x,y,r*f,r*f*.81,k*2.09+(j?-1:1)*f*3.3)
                }
                line(storm,band,'#bafdf6e1',.86)
                detail(storm,band,null,'#58fffff8',2.5)
            }
        }
        const front=part('cirrus',257,106,{x:[-7,0,9,13],y:[1,-2,-4,-1],a:[0,.62,.89,0]})
        skin(front,'M217 100 C233 111 252 110 266 100 L304 97 C291 96 282 113 258 108 Q236 123 217 100Z',[213,117,291,109,'#46fef0df','#9dddf4ff','#41f3fdff'])
        const edge=part('twilight',270,103.3,{r:[-27,-8,6,19,29,38],a:[0,.55,.71,.92,.76,0]})
        paint(edge,arc(270,103.3,64.5,64.5,-1.27,1.92)+'Q302 119 289.11 41.7Z',[274,94,311,113,'#04081227','#c9081128','#96041023'])
        line(edge,'M289.11 41.7 Q302 119 248 163.9','#2dffbd89',.83)
        for(let i=0;i<4;i++){
            const [u,v]=[[307,80],[295,87],[316,104],[315,129]][i]
            const lights=part('coast'+i,u,v,{delay:.2+.087*i,a:[0,.4,.98,.81,.95,0],sx:[.3,.8,1,.95,1]})
            field(api,lights,157+i,34,rnd=>{const a=rnd()*12-6;return [u+Math.sin(a*.5)*1.7+(rnd()-.5)*6,v+a,.17+rnd()*.44]},['#ffdc9e','#f4b557','#ffd6aa'])
            paint(lights,oval(u,v,2.2),'#38ffb457')
        }
        const limb=part('daybreak',270,104,{r:[0,11,19,29],a:[0,.96,.38,0]})
        line(limb,arc(270,104,65.1,65.1,3.21,4.46),'#bfaae2ff',1.62)
        shine(api,limb,237.7,47.6,6,'#eefaff','#aedfff')
    },
}
