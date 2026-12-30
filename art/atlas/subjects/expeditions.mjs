// 极旅。支点、鱼线和降绳共用画面坐标，确保收放与手势相接。
function turn(x,y,u,v,r){
    const a=r*Math.PI/180
    return [x+(u-x)*Math.cos(a)-(v-y)*Math.sin(a),y+(u-x)*Math.sin(a)+(v-y)*Math.cos(a)]
}

function link(part,id,start,end,parent){
    const [x,y]=start(0),[u,v]=end(0)
    const theta=Math.atan2(v-y,u-x),d=Math.hypot(u-x,v-y)
    const span=t=>{
        const [a,b]=start(t),[c,e]=end(t),h=c-a,k=e-b
        return [Math.atan2(k*Math.cos(theta)-h*Math.sin(theta),h*Math.cos(theta)+k*Math.sin(theta))*180/Math.PI,Math.hypot(h,k)/d]
    }
    return part(id,x,y,{x:t=>start(t)[0]-x,y:t=>start(t)[1]-y,axis:theta*180/Math.PI,r:t=>span(t)[0],sx:t=>span(t)[1]},parent)
}

// 由抓握点反推两节关节的角度。姿态只在编写动作表时求解，运行时直接读取关键帧。
function hold(part,id,[x,y,u,v,p,q],target,sign=1,parent){
    const a=Math.hypot(u-x,v-y),b=Math.hypot(p-u,q-v),rad=Math.PI/180
    const base=Math.atan2(q-y,p-x)
    const pose=t=>{
        const [dx,dy]=target(t)
        const h=p+dx-x,k=q+dy-y,d=Math.hypot(h,k)
        const bend=(a*a+d*d-b*b)/(2*a*d)
        if(Math.abs(bend)>1.0001)throw Error(id+' grip at '+t+' is beyond reach')
        const direction=base+Math.atan2(k*Math.cos(base)-h*Math.sin(base),h*Math.cos(base)+k*Math.sin(base))
        const high=direction-sign*Math.acos(Math.min(1,Math.max(-1,bend)))
        const low=sign*Math.acos(Math.min(1,Math.max(-1,(d*d-a*a-b*b)/(2*a*b))))
        return [high/rad,low/rad]
    }
    const still=pose(0)
    const upper=part(id+'upper',x,y,{r:t=>pose(t)[0]-still[0]},parent)
    const lower=part(id+'lower',u,v,{r:t=>pose(t)[1]-still[1]},upper)
    const hand=part(id+'grip',p,q,{r:t=>(target(t)[2]??0)-pose(t)[0]-pose(t)[1]+still[0]+still[1]},lower)
    return [upper,lower,hand]
}

export default {
    vtpolarreel({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('冰面传来轻轻一拽，钓手扬腕收线。银鳟甩尾出水，在半空打了个挺又钻回冰洞。','竿尖下沉','提起银鳟','甩尾入水',[.167,.533,.734])
        const blue='#18283d',red='#be3318',white='#fffaca',gold='#e29037'
        const sky=[193,70,195,156,'#c6edec','#c6edec','#caeeea','#d6eee7']
        const parka=[254,110,258,129,'#eb3b0f','#e95927','#bd2112','#8b211b']
        const glove=[235,118,244,126,'#f8ecd8','#c89f74','#e3d2ad']
        patch('M168 113 L221 113 L245 110 L269 106 L266 115 L258 134 L235 141 L214 141 L210 125 L168 125Z',sky,-141,0)
        patch('M170.45 121 L171.48 121 L172.2 212 L171.22 212Z',[171,121,171,212,'#c5efeb','#caefec','#d6ede9','#e3eee6','#8bc3d6'],4,0)
        patch('M262 75 L268 61 L279 48 L279 41 L295 41 L297 57 L288 83 L284 96 L269 90Z',sky,-157,0)
        paint(null,'M277 86 L291 74 L297 88 L284 96 L274 94Z',[282,81,289,92,'#d49168','#a86843','#4e3635'])
        const nod=part('head',291,83,{r:[0,-6,-12,5,8,-6,-2,0]})
        const pom=part('pompom',287,50,{r:[0,26,-18,22,-14,11,-5,0],delay:.064},nod)
        const profile='M264 71 C265 59 280 41 298 53 L299 66 L287 80 L278 91 L274 86 L270 85 L270 79 L266 76Z'
        skin(nod,profile,[275,60,282,89,'#253143','#7a3518','#fab471','#ce734c'],'#6b3a2e',.36)
        detail(nod,'M263 71 Q273 42 298 52 L292 74 Q274 66 263 71Z',blue)
        detail(nod,'M269 61 L294 65',null,white,5.23)
        detail(nod,'M269 61 L274 60 L280 65 L285 61 L293 65 M270 66 L292 70',null,red,.83)
        detail(nod,'M272 77 L275 76 M274 84 L278 82 M270 70 L276 73 L280 75',null,'#6a2712',.89)
        skin(pom,oval(287.7,46.9,6.1,4.37),red)
        detail(pom,'M281 47 L288 49 L284 44 M287 50 L289 43 L292 47',null,'#f67039',1.27)
        skin(null,'M269 93 L276 92 L297 65 L311 73 L295 82 L284 103 L274 100Z',[278,75,289,96,'#fff6db','#e6be94','#9c7457'])
        const crest=t=>Math.sin(Math.PI*t)**2
        const tug=t=>crest(t)*(.48+.6*Math.cos((t-.54)*2.53*Math.PI))
        const raise=t=>16*tug(t)
        const flex=t=>24*tug(t)+4*crest(t)*Math.sin(13*t)
        const flick=t=>-22*crest(t)*(.45+.7*Math.sin(8*Math.PI*t))
        const elbow=part('elbow',270,116,{r:raise})
        const wrist=part('wrist',236.2,124.6,{r:flex},elbow)
        const tip=part('tip',198,117.1,{r:flick},wrist)
        skin(elbow,'M243 113 Q256 108 267 108 L275 114 L267 126 Q255 134 245 131Z',parka,'#942511',.49)
        detail(elbow,'M266 111 L259 116 L250 112 M246 114 L251 123 L252 129',null,'#f87235',1.09)
        skin(wrist,'M228 122 Q234 114 243 114 Q252 119 245 129 Q239 137 230 129Z',glove,blue,.38)
        detail(wrist,'M231 120 Q237 124 235 132 M237 117 Q244 120 241 132',null,blue,2.67)
        detail(wrist,'M234 119 Q240 122 238 132 M241 115 Q246 121 245 129',null,red,1.07)
        line(wrist,'M232 126 L214 120','#734420',2.82)
        line(wrist,'M229 125 L215 120.7',gold,.86)
        line(wrist,'M216 120 L198 117.1','#9b4619',1)
        line(tip,'M198 117.1 Q181 114 171 121','#994919',.95)
        line(tip,'M198 117.1 Q181 114 171 121',gold,.51)
        paint(tip,oval(171,121,.82)+oval(183,116.25,.68),null,'#5d4530',.39)
        const spool=part('reel',223.5,133.1,{r:t=>-684*tug(t)},wrist)
        line(wrist,'M226 124 L224 130',blue,2.55)
        skin(spool,oval(223.5,133.1,6.41),[218,131,230,136,'#62452e','#f5dcc8','#697581','#a79d8b'],blue,.45)
        detail(spool,Array.from({length:7},(_,k)=>oval(223.5+4.6*Math.cos(k*.898),133.1+4.6*Math.sin(k*.898),.76)).join(' '),blue)
        line(spool,'M223 133 L230 138',blue,1.12)
        paint(spool,oval(230,138,1.62),blue,gold,.42)
        const pole=t=>turn(270,116,...turn(236.2,124.6,...turn(198,117.1,171,121,flick(t)),flex(t)),raise(t))
        const height=t=>t<.264||t>.773?0:Math.sin((t-.264)/.509*Math.PI)**1.5
        const hook=t=>[171.7+height(t)*(19+8*Math.sin(t*4*Math.PI)),211-53*height(t)]
        const wire=link(part,'line',pole,hook)
        line(wire,'M171 121 L171.7 211','#8099a7',.43)
        const fish=part('trout',171.7,211,{x:t=>hook(t)[0]-171.7,y:t=>hook(t)[1]-211,r:[0,0,0,-9,18,-27,24,-7,0,0,0],sy:[[0,1],[.329,.27],[.4,1],[.621,1],[.709,.36],[1,1]],a:[[0,0],[.326,0],[.371,1],[.663,1],[.71,0],[1,0]]})
        const fin=part('caudal',172,230,{r:[0,17,-22,39,-46,21,-53,34,-6,0]},fish)
        const scales=[166,221,177,221,'#155170','#9cc1d7','#f8d7ab','#ece9dc']
        paint(fin,'M171 228 L164 235 L171 233 L178 236 L173 228Z',gold,'#954c2e',.52)
        paint(fish,'M172 211 Q162 216 171 231 L173 231 Q182 214 172 211Z',scales,blue,.44)
        paint(fish,'M168 217 L164 220 L168 224Z M174 218 L180 222 L175 224Z',gold)
        paint(fish,oval(171,214,1.1),blue,white,.42)
        line(fish,'M168 217 Q172 219 176 216','#df6b3a',.71)
        skin(null,'M154 211 Q173 214 197 210 L200 214 Q173 221 160 216Z',[164,211,164,218,'#e9fbfe','#bfebf3','#75b4d1'])
        for(let i=0;i<2;i++){
            const wave=part('wake'+i,174,210,{a:[0,0,.93,.63,0,0,.81,.7,0],sx:[.24,.26,.63,1.2,.22,.31,.72,1.2,.24],delay:.087*i})
            line(wave,oval(174,210,13.33,1.57),white,.59)
        }
    },

    vtdunhuang({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('临摹者顺着石绿的飘带转腕，用笔锋勾出一道金线。她俯身细看，头巾尾端也被大漠的风轻轻托起。','转腕','勾金','收笔',[.221,.49,.797])
        const sky=[273,51,278,116,'#f9bb82','#fcc28a','#fdc791']
        const ink='#683414',hair='#301a12',red='#ab2b10',lapis='#202238'
        const khaki=[289,89,294,109,'#bb8740','#694421','#523314','#704421']
        const sienna=[254,66,267,88,'#eb9654','#f3b074','#db8647','#b35929']
        patch('M239 62 L269 61 L273 75 L286 88 L305 83 L305 110 L282 114 L267 108 L244 75 L239 70Z',sky,-150,0)
        patch('M284 74 L301 84 L308 77 L299 65 L317 83 L300 98 L278 91Z',sky,-178,0)
        patch('M289 74 L288 51 L309 38 L328 42 L344 78 L314 79 L305 84 L297 75Z',sky,-158,0)
        patch('M325 44 L360 46 L360 99 L336 85 L324 76Z',sky,-179,0)
        patch('M229 64 L238 65 L238.4 69 L228 66Z','#efa66d',1,5)
        const p=t=>Math.sin(Math.PI*t)**2
        const trace=q=>[229.7-10*Math.sin(Math.PI*q*1.24)+5*q,65.6+39*q]
        const follow=t=>{
            const q=p(t),a=-26*q+4*Math.sin(Math.PI*q)
            const [x,y]=turn(251.7,69.2,229.7,65.6,a)
            const [u,v]=trace(q)
            return [u-x,v-y,a]
        }
        const [upper,lower,grip]=hold(part,'artist',[309,91,274,101,251.7,69.2],follow)
        // 沿同一曲线逐段显色，笔尖与新画出的金线对齐。
        for(let j=0;j<8;j++){
            const a=j/8,b=(j+1)/8
            const [x,y]=trace(a),[u,v]=trace(b),[h,k]=trace((a+b)/2)
            const stroke=part('gold'+j,x,y,{a:t=>Math.max(0,Math.min(1,8*(p(t)-a)))})
            const path=`M${x} ${y} Q${2*h-(x+u)/2} ${2*k-(y+v)/2} ${u} ${v}`
            line(stroke,path,'#dc8b13',1.32)
            line(stroke,path,'#fff09c',.73)
        }
        const head=part('face',311,78,{r:t=>-11.5*p(t)})
        const scarf=part('knot',324,59,{r:[0,-9,-13,5,-4,-10,0]},head)
        const ribbon=part('ends',338,61,{r:[0,-12,11,-16,9,-5,0],delay:.095},scarf)
        const tail=part('backtie',331,72,{r:[0,17,7,-13,4,11,0],delay:.053},head)
        skin(ribbon,'M335 59 Q344 59 353 53 L360 55 Q347 60 345 63 L360 69 L360 72 L343 66 L335 62Z',red,ink,.29)
        skin(scarf,'M321 51 Q331 51 337 57 L344 58 L338 64 Q327 56 321 64Z',[322,53,339,62,'#a6230b','#eb4a19','#8a200b'],ink,.27)
        skin(tail,'M325 68 C338 84 349 72 355 87 L360 91 L360 94 L354 92 Q343 82 335 81 L328 73Z',red,ink,.34)
        detail(tail,'M337 79 Q351 80 355 88 M341 82 Q349 82 355 90',null,'#ff7936',.41)
        skin(head,oval(327,70,8.7,6.81),hair)
        skin(head,'M294 57 Q296 42 307 45 L328 59 Q325 71 317 75 L309 87 L300 72 Q290 74 291 69 L292 67 L291 66 L292 65 L290.6 62 L294 60Z',[291,61,312,76,'#f3ab67','#f0a567','#db8645','#ad592e'],ink,.34)
        detail(head,'M297 48 Q304 40 319 48 L328 64 Q328 73 315 73 L310 62 L306 67 L299 51Z',hair)
        detail(head,'M294 58 L299 58 L297 59Z M292 66 L295 67 L292 68Z',ink)
        detail(head,'M307 64 Q313 60 310 66 L308 68 M295 55 Q298 54 300 56',null,ink,.44)
        skin(head,'M303 44 Q321 38 334 57 L326 68 Q317 62 303 44Z',[305,44,328,55,'#d84918','#982307','#d3440f','#882009'],ink,.43)
        detail(head,'M308 44 L321 59 L316 43 L325 62 L326 49 L329 58',null,'#e6662c',.61)
        skin(upper,'M269 104 L274 91 Q293 98 305 84 L313 98 Q289 121 269 104Z',khaki,ink,.46)
        detail(upper,'M279 107 L278 96 L283 106 L284 98 Q291 110 298 103 L289 94 M282 101 L290 104',null,'#442c1c',.61)
        skin(lower,'M250 71 L257 70 Q258 80 276 93 L271 101 Q255 87 250 71Z',sienna,ink,.36)
        skin(upper,'M268.5 105 L274 91 L280 93 L275 110Z',[269,99,278,103,'#c78c59','#dfab75','#85522c'],ink,.37)
        line(grip,'M235.2 66 L266.4 68',hair,.82)
        line(grip,'M236 65.7 L259 67','#e99958',.23)
        paint(grip,'M229.7 65.6 Q233 64.9 237 65.8 L237 67 Q233 67 229.7 65.6Z',red)
        skin(grip,'M245 66 Q251 61 255 67 L257 74 L251 74 L247 70 L245 72 L246 68Z',sienna,ink,.41)
        detail(grip,'M245 66 L250 65 L253 68 M245 70 L249 66 L252 71 M252 68 L255 67',null,ink,.46)
        skin(null,'M265 133 L272 119 L292 115 L300 119 L304 130 L282 135Z',lapis)
        skin(null,'M264 132 Q265 117 282 117 L293 115 L298 125 Q271 115 268 139Z',[270,116,277,125,'#ae5e33','#f4a566','#e29052'],ink,.38)
        paint(null,'M293 118 Q300 106 298 95 Q301 80 315 80 L309 122Z',khaki,ink,.31)
        line(null,'M302 87 Q303 99 300 108','#bf8757',.82)
        skin(null,'M302 101 Q300 84 315 74 Q320 73 328 83 L320 99Z',khaki,ink,.36)
        detail(null,'M304 93 Q308 79 318 75 L311 87',null,'#d7a575',.8)
        skin(null,'M305 84 Q316 73 326 89 L318 108 L305 128 L297 126 L290 114 L300 106Z',khaki,ink,.43)
        detail(null,'M294 115 Q301 113 304 126 M299 112 L308 116 L300 112 L308 106 M312 87 L315 91',null,'#432717',.68)
        skin(null,'M290 114 L296 113 L305 126 L300 128Z','#d6a577',ink,.41)
    },

    vtsummitcairn({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('山风掠过积雪的檐角，三筒莲纹依次转向明处。铜面渐渐停稳，五片经幡的穗边仍在翻动。','第一筒起转','莲纹相错','风过幡角',[.221,.429,.738])
        const gold='#ffcb58',shadow='#683312',pale='#ffef97'
        const air=[296,22,338,50,'#96dfc2','#98e3c4','#90dabc']
        patch('M280 32 L316 31 L354 18 L358 39 L323 44 L282 47Z',air,-164,0)
        line(null,'M277 31 Q311 42 356 15',shadow,.38)
        const flags=[
            [282.4,32.8,11.8,1.1,5.1,10.2,'#c5220a','#f34a17'],
            [295.8,33.9,11.4,-1,6.3,9.8,'#ffcd09','#f69010'],
            [309.2,32.4,11.9,-2.1,6.4,9.1,'#006528','#098b37'],
            [323.5,29.8,11.6,-3.7,6.7,8.8,'#013f81','#1261c1'],
            [337,25.5,11.6,-5,6.6,8.4,'#e4ccc3','#fffee0']
        ]
        for(const [i,[x,y,w,h,a,b,dark,light]] of flags.entries()){
            const breeze=part('flag'+i,x+w/2,y+h*.5,{r:[0,-3,2,1,-4,3,-1,0],sx:[1,.93,1,.92,1,.95,1],delay:.04*i})
            const edge=part('fray'+i,x+a*.46+w*.5,y+b*.44+h*.5,{r:[0,-35,-19,9,23,-29,8,-16,0],sy:[1,.56,.77,1.05,.83,.66,1],delay:.024+.048*i},breeze)
            const cloth=[x,y,x+a,y+b,dark,light,dark]
            skin(breeze,`M${x} ${y} L${x+w} ${y+h} L${x+w+a*.6} ${y+h+b*.6} L${x+a*.6} ${y+b*.6}Z`,cloth,dark,.22)
            skin(edge,`M${x+a*.34} ${y+b*.34} L${x+w+a*.34} ${y+h+b*.34} L${x+w+a} ${y+h+b-.4} L${x+w+a-.9} ${y+h+b} L${x+w+a+.5} ${y+h+b+1} L${x+a+.8} ${y+b} L${x+a} ${y+b+1.5}Z`,cloth,dark,.19)
            detail(edge,`M${x+a} ${y+b-1.9} L${x+w+a-.43} ${y+h+b+1.1}`,null,light,.47)
        }
        // 玉莲和背面的莲纹处于同一圆柱的两侧，随转角投影，边缘压窄后由背面接替。
        for(const [i,[x,y,r,h]] of [[225.1,121.1,15.25,11.7],[263.8,119.7,15.77,12.25],[304.8,117.9,16.14,12.41]].entries()){
            const base=`M${x-r} ${y-h} Q${x} ${y-h-2.6} ${x+r} ${y-h} L${x+r} ${y+h} Q${x} ${y+h-2} ${x-r} ${y+h}Z`
            paint(null,base,[x-r,y,x+r,y,'#6b390e','#ac6619','#84742c','#835010','#59320a'],shadow,.29)
            paint(null,`M${x-r} ${y+4} Q${x-3} ${y-1} ${x+r} ${y+3} L${x+r} ${y+h} Q${x} ${y+h-2} ${x-r} ${y+h}Z`,[x-r,y,x+r,y,'#64380e','#1e7963','#227054','#27523e','#512f0c'])
            const progress=t=>Math.PI*2*(t*t*(3-2*t))*(i===1?2:1)
            for(let k=0;k<2;k++){
                const turn=t=>progress(t)+k*Math.PI
                const petal=part('lotus'+i+k,x,y,{
                    x:t=>.53*r*Math.sin(turn(t)),
                    sx:t=>Math.max(.023,Math.cos(turn(t))),
                    a:t=>Math.max(0,Math.min(1,Math.cos(turn(t))*7)),delay:.133*i
                })
                const s=path=>path.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g,(_,a,b)=>(x+(a-225)*r/15.25)+' '+(y+(b-121)*h/11.7))
                const bloom=s('M211 124 Q217 124 213 117 L216 117 L219 113 L220 116 L224 111 Q228 112 229 116 L234 114 L234 118 L237 117 L236 122 L233 124 L237 128 L227 127 L224 130 L222 127 L212 129 L216 125Z')
                skin(petal,bloom,[x-8,y-6,x+7,y+7,'#ffe679','#e9a31c','#d37b17','#ffcd3b'],gold,.31)
                detail(petal,s('M224 126 Q218 121 224 116 Q230 121 224 126Z M221 125 Q214 124 214 118Z M227 125 Q232 118 234 118 Q234 123 227 125Z'),[x-3,y-5,x+2,y+3,'#fb7409','#9e1609','#b72911'],pale,.42)
                detail(petal,s('M219 114 Q219 116 221 118 M230 115 L228 119 M224 130 L224 122 M217 127 L221 125 L225 127 L234 127'),null,shadow,.37)
            }
            const z=y+h+5.3
            paint(null,`M${x-r} ${z-4} Q${x} ${z-6} ${x+r} ${z-4} L${x+r} ${z+5} Q${x} ${z+3} ${x-r} ${z+5}Z`,[x-r,z,x+r,z,shadow,'#e2800c','#f4b22e','#b46511',shadow],gold,.39)
            for(let n=0;n<3;n++){
                const phase=t=>progress(t)+Math.PI*2*n/3
                const scroll=part('enamel'+i+n,x,z,{
                    x:t=>r*.81*Math.sin(phase(t)),sx:t=>Math.max(.02,Math.cos(phase(t))),
                    a:t=>Math.max(0,Math.min(1,Math.cos(phase(t))*7)),delay:.133*i
                })
                const pattern=`M${x-7} ${z+4} Q${x-8} ${z-3} ${x-3} ${z} Q${x} ${z-6} ${x+3} ${z} Q${x+8} ${z-3} ${x+7} ${z+4}Z`
                skin(scroll,pattern,[x-4,z-2,x+5,z+3,'#25826f','#ab1f0b','#dc461b','#176444'],gold,.38)
            }
            const gloss=part('sun'+i,x,y,{x:t=>r*.7*Math.sin(progress(t)),a:t=>.26*Math.sin(progress(t))**2,delay:.133*i})
            paint(gloss,`M${x-4} ${y-h-5} L${x+3} ${y-h-5} L${x+4} ${y+h+9} L${x} ${y+h+9}Z`,[x-4,y,x+3,y,'#00ffec95','#ffee97','#00ffed96'])
        }
    },

    vtlimecave({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('探洞者松开制动绳，一脚踩稳才把另一脚放下去。她低头照向洞底，发梢和腰带上的锁扣随后摆回来。','探脚落点','下放制动绳','仰头照亮岩壁',[.193,.489,.856])
        const abyss=[209,80,285,121,'#002441','#002a45','#013553']
        const chasm=[260,95,326,136,'#02354f','#004466','#085871']
        const deep='#101c24',skinTone='#ecab88',rim='#edeee1',brass='#ffaf24',rope='#fd6408'
        const orange=[281,112,289,125,'#fc8220','#eb6113','#953010','#4c210a']
        const teal=[231,85,253,95,'#209596','#146974','#105663','#163644']
        const grey=[316,114,323,117,'#262f31','#554733','#161e22']
        patch('M225 53 L263 40 L277 39 L268 65 L265 91 L277 107 L271 139 L233 137 L216 110 L212 75Z',abyss)
        patch('M253 74 L265 67 L270 43 L279 43 L274 83 L273 102 Q303 84 324 103 L328 121 L324 134 L318 143 L306 136 L293 128 L266 131Z',chasm)
        patch('M254 118 L253.3 118 L248.8 213 L250.7 213 L256.4 132Z','#06334e',-6,0)
        patch('M329 92 L337 96 L331 120 L327 123 L320 140 L312 148 L311 157 L306 152 L322 123 L325 105Z',[323,99,335,103,'#be9967','#d8b47a','#59422c','#ebd698'],14,-3)
        detail(null,'M328 109 L331 97 L331 105 L335 95 L331 110 M318 137 L325 117 L322 134 M329 116 L327 125 L321 133',null,'#efd9bd',.55)
        paint(null,'M335 95 Q331 109 326 118 L322 128 L316 141 L309 148 L304 160 L321 140 L331 116Z',[317,135,328,139,'#f5cf91','#a17544','#5e5247','#c5915a','#f6cf83'])
        line(null,'M336 96 L329 112 L331 109 L322 130 L318 134 L316 141 M332 114 L326 128 M318 141 L309 148 L303 161 M318 144 L313 151','#fff1cc',.79)
        paint(null,'M283 103 Q304 60 315 28 L321 44 L317 94Z',[300,67,319,71,'#030fc3ee','#140de2fb','#001cd2ee'])
        const cord=(g,s)=>{
            line(g,s,'#8c3109',1.39)
            line(g,s,rope,.99)
            line(g,s,'#ffaf36',.38)
        }
        const descent=t=>22*Math.sin(Math.PI*t)**2
        const offset=t=>-.073*descent(t)
        const stride=(i,t)=>{
            const u=Math.max(0,Math.min(1,(descent(t)/22-(i?.03:.42))/.54))
            const d=u*u*(3-2*u),flex=Math.sin(Math.PI*d)
            return [-11.3*d-offset(t)-2.2*flex,22*d-descent(t),-11*flex]
        }
        const pull=t=>8*Math.sin(2*Math.PI*t)**2
        const guide=t=>[-.073*pull(t),pull(t),0]
        const brake=t=>[.237*pull(t),-.62*pull(t),6*Math.sin(4*Math.PI*t)]
        const limbs=[
            [263.5,118,294.5,103.5,317,112.7],
            [263.5,121,292,116,310,132],
            [249,86,261,77,271.4,55.8],
            [242,87,239.5,106.6,255.5,119]
        ]
        const body=part('harness',265,113,{x:offset,y:descent})
        const [shin,boot,foot]=hold(part,'leftleg',limbs[1],t=>stride(1,t),1,body)
        const [thigh,calf,toe]=hold(part,'rightleg',limbs[0],t=>stride(0,t),1,body)
        const [leftarm,fore,hand]=hold(part,'guide',limbs[2],guide,1,body)
        const [arm,elbow,fingers]=hold(part,'brake',limbs[3],brake,-1,body)
        const nod=part('face',242,79,{r:t=>29*Math.sin(Math.PI*t)**2},body)
        const hair=part('ponytail',229,77,{r:[0,13,25,-4,-18,1,-21,-4,0],delay:.051},nod)
        const swing=part('clip',246.5,117,{r:[0,-12,21,-9,17,10,-23,8,0]},body)
        skin(shin,'M263 118 Q285 113 294 112 L296 122 L265 127Z',orange,deep,.47)
        skin(boot,'M289 118 Q291 108 299 115 L313 128 L308 137 L290 124Z',orange,deep,.47)
        detail(boot,'M291 121 L295 114 L307 133 L302 126 L307 134',null,'#7d2809',.68)
        skin(foot,'M308 135 L312 129 Q317 132 319 124 Q325 118 323 130 L318 143 L311 139Z',grey,deep,.51)
        line(foot,'M315 142 L322 128',deep,1.21)
        skin(leftarm,'M246 82 L260 73 L265 81 L251 91Z',teal,deep,.42)
        skin(fore,'M258 75 L266 65 L270 57 L274 61 L265 80 Q262 84 258 75Z',[264,72,268,66,'#258890','#1f8491',skinTone],deep,.41)
        detail(fore,'M262 70 L268 73 M261 72 L267 76 M262 77 L257 75',null,'#64d2bf',.59)
        const palm=(g,x,y)=>{
            skin(g,oval(x,y,3.8,5.34),[x-3,y-3,x+2,y+2,'#7f9198','#2a3946','#151f25'],deep,.56)
            detail(g,`M${x-1} ${y-3} L${x+2} ${y-1} M${x-2} ${y-1} L${x+2} ${y+1} M${x-2} ${y+1} L${x+1} ${y+3}`,null,'#8195a7',.47)
        }
        const feed=link(part,'feed',()=>[276.5,0],t=>[269.9+offset(t),86.2+descent(t)])
        cord(feed,'M276.5 0 L269.9 86.2')
        palm(hand,271.4,55.8)
        skin(hair,'M230 76 L216 83 L221 81 L217 90 L225 82 L227 90 L230 82Z','#111822')
        detail(hair,'M217 85 Q223 77 230 77 M220 88 L226 79 M222 83 L225 88',null,'#8f7262',.49)
        const beam=part('beam',240,58,{a:[.83,.47,.92,.63,.95,.72,.49,.82,.83]},nod)
        paint(beam,'M241 58 L275 31 L270 56Z',[242,58,272,41,'#cbfaffff','#4ac9f4ff','#00cbffff'])
        skin(nod,'M229 78 Q216 59 238 58 L245 63 L248 72 L243 75 L246 81 L238 82Z',[226,68,244,70,'#25211c','#1a1119',skinTone],deep,.44)
        detail(nod,'M242 66 L243 67 L241 68 M245 71 L247 71 M236 68 Q234 72 240 75',null,deep,.61)
        skin(nod,'M228 76 C215 66 232 52 242 61 Q233 62 228 76Z',[225,61,233,73,'#ffdc50','#ffa800','#a35205'],deep,.44)
        detail(nod,'M226 68 L230 65 M232 64 L235 62',null,deep,1.08)
        paint(nod,oval(241,58,2.31),rim,deep,.52)
        skin(body,'M233 80 L246 77 L257 90 L262 100 L252 115 L236 108Z',teal,deep,.58)
        detail(body,'M234 83 L249 78 L255 95 M241 85 L250 99 L259 98',null,'#67cbba',.68)
        skin(body,'M232 89 C220 92 220 108 229 116 L240 119 L246 115 L244 104Z',[225,92,242,117,'#64574b','#252d30','#191c20'],deep,.41)
        detail(body,'M228 94 L233 113 L244 115 M224 106 L236 96',null,'#943516',.93)
        skin(thigh,'M256 114 L287 98 Q299 91 299 105 Q288 121 269 126 Q254 126 256 114Z',orange,deep,.53)
        detail(thigh,'M258 119 L283 106 L294 98 M274 119 L295 102',null,brass,.47)
        skin(calf,'M289 100 Q294 93 300 99 L318 107 L316 118 L294 112Z',orange,deep,.43)
        detail(calf,'M293 103 L295 109 L299 100 L301 110 L306 104 L313 114',null,'#6a2811',.71)
        skin(toe,'M315 116 L317 107 L322 109 L329 98 Q337 95 331 112 L327 122Z',grey,deep,.67)
        line(toe,'M326 121 L330 111 L332 100',deep,1.16)
        detail(toe,'M321 109 L325 111 M323 107 L327 109 M325 105 L328 107',null,'#af8b60',.51)
        line(body,'M248 111 L266 102 L272 122 M267 104 L261 125','#7b1810',2.81)
        line(body,'M248 111 L266 102 L272 122 M267 104 L261 125','#f9341b',1.17)
        line(swing,'M246 116 L245 127 Q246 132 248 128 L248 123 L246 122','#809394',1.1)
        line(body,'M266 95 L263 101 L262 105','#b9bdba',1.61)
        paint(body,'M265 100 L267 86 L273 86 L270 95Z',[265,90,273,93,'#3f5263',rim,'#996448'],deep,.49)
        paint(body,oval(269.6,89,1.73)+oval(267.8,94,1.16),deep)
        const brakePoint=t=>[255.5+offset(t)+brake(t)[0],119+descent(t)+brake(t)[1]]
        const slack=link(part,'linebelow',brakePoint,()=>[249.9,212.6])
        const taut=link(part,'lineabove',t=>[268+offset(t),94+descent(t)],brakePoint)
        cord(taut,'M268 94 L255.5 119')
        cord(slack,'M255.5 119 L249.9 212.6')
        skin(arm,'M233 94 Q235 78 246 83 L247 91 L245 109 L236 110Z',teal,deep,.51)
        detail(arm,'M234 99 L244 97 L237 103 L245 105 M239 95 L240 90',null,'#50b6bf',.53)
        skin(elbow,'M236 107 L243 104 L258 117 L254 123 L240 111Z',skinTone,deep,.52)
        detail(elbow,'M236 107 L244 102 L248 109 L242 113Z',teal)
        palm(fingers,255.5,119)
        for(const j of [0,1]){
            const wake=part('wake'+j,250,213,{sx:[.33,1.2,2.38,.33],sy:[.43,.91,1.66,.43],a:[0,.79,0,0],delay:j*.24})
            line(wake,oval(250,213,11.23,1.77),'#c6fafa',.43)
        }
    },

    vtsnowyak({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('牦牛低头试了试脚下的碎石，耳朵微抖，白尾高高甩过鞍毯。额前红穗和颈上的小铃一前一后才停。','前蹄试探','俯身抖耳','白尾扬起',[.188,.407,.694])
        const paper='#f7e7d3',ink='#2b231d',brown='#594131',ivory='#ffecca',gold='#c48740'
        const fur=[179,118,203,146,'#4e4239','#262328','#201f20','#352e2b','#302629']
        const tuft=[316,72,345,116,'#ffedca','#be9469','#ecd1ac','#533d2d','#3f332a']
        patch('M161 136 L170 112 L182 90 L195 95 L199 87 L211 96 L211 120 L210 149 L194 153 L164 146Z',paper,-121,0)
        patch('M193 145 L209 145 L211 161 L203 168 L193 168Z',paper,-109,0)
        patch('M309 74 L331 60 L356 60 L358 124 L321 124 L315 107Z',paper,-242,0)
        patch('M207 165 L218 172 L210 183 L204 198 L192 200 L192 184Z',paper,-29,0)
        patch('M193 188 L203 189 L204 199 L193 201Z',[196,188,196,201,'#f5e6d1','#e4dbd2','#d6d1cf'], -12,0)
        const leg=part('knee',216,160,{r:[0,8,18,-6,-16,-9,5,11,0]})
        const foot=part('cannon',203,178,{r:[0,-13,-26,-4,13,-8,-14,8,0],delay:.044},leg)
        const hoof=part('hoof',198.8,193,{r:[0,-28,11,24,4,-11,9,0],delay:.095},foot)
        skin(leg,'M213 152 L226 164 L212 178 L207 183 L206 181 L202 186 L203 182 L194 181 L201 177 L195 178Z',fur,ink,.35)
        detail(leg,'M218 163 L199 178 L207 175 L205 180 L215 170 M218 158 L203 170',null,brown,.77)
        skin(foot,'M202 176 L209 179 L205 188 L203 187 L205 192 L201 196 L193 194 Q198 186 202 176Z',fur,ink,.36)
        skin(hoof,'M193.2 193.4 Q199 188 203 194 Q202 198 194.1 200.6Z',[194,192,200,198,'#52412f','#d6ae7b','#543321'],ink,.52)
        line(hoof,'M195 198 L200 193',ivory,.46)
        const tail=part('tail',319,115,{r:[0,-5,-12,-6,-13,-21,-9,-3,0]})
        const plume=part('plume',339,93,{r:[0,5,-11,7,1,-18,-10,3,0],delay:.083},tail)
        skin(tail,'M316 112 Q337 107 330 90 L346 95 Q350 111 336 117 L348 119 Q334 121 319 118Z',fur)
        paint(tail,'M338 97 Q352 92 351 102 L346 109 L337 113Z',[340,101,351,106,'#61472d','#b48d60','#ddbb95'])
        detail(tail,'M318 112 Q340 107 336 94 M325 117 Q345 111 339 94',null,brown,.75)
        skin(plume,'M318 88 Q308 85 312 78 Q314 84 322 83 Q321 65 339 62 Q325 64 325 79 Q335 60 352 67 Q332 68 340 76 Q359 75 354 97 Q353 110 357 105 Q353 119 335 119 Q344 94 329 90 Q320 92 316 95Z',tuft)
        detail(plume,'M315 84 C319 89 342 82 345 99 M326 82 Q330 66 345 66 M334 78 Q360 86 343 110 M317 92 C336 76 350 111 337 118',null,'#b9976f',.7)
        detail(plume,'M329 78 Q333 61 351 68 M314 79 Q314 84 329 85 Q359 85 345 108',null,ivory,1.12)
        skin(null,'M310 111 Q328 109 336 127 L326 121 L331 128 L320 125Z',fur)
        skin(null,'M194 125 Q202 104 221 99 L225 137 L204 150Z',fur)
        detail(null,'M197 126 Q204 109 220 102 L212 109 L219 108 M208 132 L202 145 M210 128 L221 107',null,brown,.79)
        const head=part('head',208,124,{r:[0,-6,-14,-22,-9,1.8,-8,-4,0]})
        const ear=part('ear',198,119,{r:[0,-29,-43,12,-3,-43,8,0],delay:.11},head)
        const tassel=part('silk',181,112,{r:[0,17,-5,-26,15,35,-24,10,0],delay:.061},head)
        const bell=part('bell',204,149,{r:[0,11,24,37,8,-21,-16,21,0],delay:.059},head)
        const face='M164 138 L171 128 Q175 112 184 108 Q192 103 205 108 L212 114 L213 131 L207 148 L195 144 L193 150 L190 145 L187 149 L183 145 L182 147 L178 144 Q165 147 164 138Z'
        skin(head,face,fur,ink,.36)
        detail(head,'M173 132 Q173 127 185 117 L179 124 M179 140 L182 143 L188 134 L185 142 L193 136 L191 142 L199 129 M176 121 L185 111 L181 118 L191 108',null,'#6f6054',.65)
        skin(head,'M178 115 Q167 112 181 94 Q174 108 181 111Z M194 115 C210 109 195 101 200 89 Q199 95 206 104 C211 113 200 118 194 115Z',[195,97,205,116,ivory,'#ac7e4d',ivory,'#86582e'],brown,.39)
        skin(head,'M164 138 Q169 132 179 142 Q169 147 164 142Z',[166,134,168,144,ivory,brown,'#bc9879'],ink,.34)
        detail(head,oval(168,138,1.87,1.21),ink)
        paint(head,oval(187.1,122.4,2.03,1.4),ink,'#a58869',.44)
        paint(head,oval(186.5,122,.53),ivory)
        skin(ear,'M197 118 Q203 115 211 120 Q207 125 197 121Z',[202,117,201,123,'#453834','#b78b61',brown],ink,.39)
        skin(tassel,'M183 112 L180 126 L172 125 L179 111Z',[174,116,181,125,'#b51509','#e13212','#79170b'])
        line(tassel,'M180 114 L173 125 M182 114 L180 126','#a91d0c',.41)
        paint(head,oval(181.6,111.3,2.68,2.17),'#c12a13','#782312',.46)
        line(head,'M212 133 Q210 143 204 149','#a7692e',1.9)
        skin(bell,'M202 149 L206 149 Q210 153 209 163 L195 162 Q198 159 199 153Z',[197,154,209,156,'#8b5c23',ivory,gold,brown],ink,.47)
        line(bell,'M198 159 Q202 158 208 160',gold,.83)
        const clapper=part('tongue',202,161,{r:[0,-19,24,43,-37,49,-18,0]},bell)
        line(clapper,'M202 161 L201 165',brown,.73)
        paint(clapper,oval(201,165,1.11),gold,brown,.52)
    },

    vtsaltwind({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('风从盐湖上吹来，七节橙白风袋从根部接力鼓起。风杯绕着立轴越转越快，方寸电池板掠过一道湖光。','风袋垂下','风杯加速','风尾翻卷',[.227,.54,.772])
        const air=[257,23,257,96,'#8ad7d5','#8cd6d4','#91d8d5']
        const copper='#a9612a',sun='#fff6df',steel='#4a5569',navy='#223b7b'
        patch('M221 42 L297 26 L298 49 L221 50Z',air,-173,0)
        patch('M269 85 L299 84 L300 97 L269 97Z',air,-153,0)
        const seams=[[298.8,37.7,10.29],[283.8,38.6,8.38],[271.5,39.2,7.01],[260.4,40.1,5.66],[250.3,41.8,4.68],[240.5,43.5,3.77],[231.8,44.7,3.19],[224.5,45.8,2.55]]
        let up='root'
        for(let i=0;i<7;i++){
            const [x,y,r]=seams[i],[u,v,w]=seams[i+1]
            const weight=i<3?1:1.26+(i-3)*.18
            const cloth=part('cloth'+i,x,y,{
                r:[0,-6.6,-12.7,-3,4.1,2.5,-9.4,1.7,0].map(d=>d*weight),
                delay:i*.026
            },up)
            const edge=i%2?'#c38c64':'#bc430d'
            const fill=[x,y-r,x,y+r,...(i%2?['#f4e1c2','#fff8eb','#fae4ce','#e0b68b']:['#ffbc63','#ff7b22','#ed5705','#db5511'])]
            const shape=`M${x} ${y-r} Q${x-3} ${y} ${x+.3} ${y+r} L${u-.6} ${v+w} Q${u-3} ${v} ${u-.6} ${v-w}Z`
            skin(cloth,shape,fill,edge,.24)
            detail(cloth,`M${x-1.7} ${y+.27*r} L${u-.6} ${v+w*.37} L${x-2} ${y+1.9}`,'#31ffc486')
            line(cloth,`M${x-.9} ${y-r+.3} L${u} ${v-w+.32}`,'#9bfff4c7',.27)
            up=cloth
        }
        skin(null,oval(298.6,38,3.12,10.23),[296,38,302,38,'#6f391d','#e29f5f','#d68a41','#efe4cd'],copper,.46)
        line(null,'M294 37.7 L314 37.7','#6a5441',.49)
        const angle=t=>4*Math.PI*(t*t*(3-2*t))+(1-Math.cos(4*Math.PI*t))*.45
        for(let i=0;i<2;i++){
            const a=t=>angle(t)+i*Math.PI,x=i?274.6:295,y=91.3
            const spot=t=>[285+Math.cos(a(t))*10.22,91.3+Math.sin(a(t))*1.94]
            const bar=part('shaft'+i,285,91.3,{
                r:t=>{
                    const s=Math.sin(a(t)),c=Math.cos(a(t))
                    return (angle(t)+Math.atan2((1.94-10.22)*s*c,10.22*c*c+1.94*s*s))*180/Math.PI
                },
                sx:t=>Math.hypot(spot(t)[0]-285,spot(t)[1]-91.3)/10.22
            })
            const cup=part('cup'+i,x,y,{x:t=>spot(t)[0]-x,y:t=>spot(t)[1]-y,
                sx:t=>.91+.13*Math.sin(a(t)),sy:t=>1+.084*Math.sin(a(t))})
            const silver=[x-4,y-3,x+4,y+3,'#53697c','#acb9c4','#fffef1','#a5afb9','#5a6171']
            line(bar,`M285 91.3 L${spot(0)[0]} 91.3`,steel,.93)
            line(bar,`M285 91.1 L${spot(0)[0]} 91.1`,sun,.37)
            skin(cup,oval(x,y,4.15,4.28),silver,steel,.41)
            const hollow=part('cupinside'+i,x,y,{sx:t=>.1+.86*Math.max(0,Math.cos(a(t))),a:t=>Math.max(0,Math.cos(a(t)))},cup)
            paint(hollow,oval(x,y,3.8),[x+3,94,x-4,87,'#293948','#526872','#efdfce'],sun,.34)
            line(cup,`M${x-4} 91 L${x+4} 91`,steel,.37)
        }
        paint(null,'M284 96 L284 91 Q285.6 88 287 91 L287 96Z',[284,93,287,93,steel,sun,steel])
        const gleam=part('reflection',324,131,{x:[0,3,12,16,8,0],a:[0,0,.54,0,.22,0]})
        paint(gleam,'M319 126 L324 126 L319 140 L312 141Z','#8df8fffe')
    },

    vtlusheng({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('苗家小伙屈膝挑起草鞋，双手托着芦笙随步子上下起伏。腰间红缨慢半拍，头帕上的银花迎风翻飞。','提膝','挑脚','甩缨',[.203,.461,.737])
        const paper='#d3d99e',blue='#151932',white='#f5e8bb',red='#af2a0e',copper='#7a330a',amber='#e19843',brown='#3d1e12'
        const flesh=[225,128,240,138,'#e4904e','#fbc37f','#cf7135']
        const cotton=[262,90,269,110,'#121a3b','#141729','#292b47','#151a33']
        patch('M223 1 L236 0 L258 44 L256 74 L286 58 L287 61 L286 79 L266 115 L244 114 L240 95 L224 87Z',paper,-161,0)
        patch('M322 37 L356 33 L358 54 L347 70 L329 62 L320 55Z',paper,-187,0)
        patch('M199 159 L213 151 L219 119 L236 110 L252 110 L278 119 L271 147 L247 153 L242 150 L230 181 L199 169Z',paper,-143,0)
        patch('M288 117 L329 131 L337 153 L324 162 L322 168 L295 174 L292 144Z',paper,-180,0)
        const blossom=(g,x,y,r,color)=>{
            const petals=Array.from({length:6},(_,k)=>{
                const point=(p,d=0)=>[x+p*r*Math.cos(k*Math.PI/3+d),y+p*r*Math.sin(k*Math.PI/3+d)].join(' ')
                return `M${x} ${y} Q${point(.74,-.53)} ${point(1)} Q${point(.74,.53)} ${x} ${y}Z`
            }).join(' ')
            detail(g,petals,color,white,.39)
            detail(g,oval(x,y,r*.19),white)
        }
        const angle=t=>-19*Math.sin(2*Math.PI*t)**2
        const grip=t=>{
            const a=angle(t),[u,v]=turn(286.6,60,241.4,87.6,a)
            return [u-241.4,v-87.6,a]
        }
        const [upper,fore,hand]=hold(part,'player',[307,91,278,103,241.4,87.6],grip)
        const wind=part('windchest',286.6,60,{r:angle})
        const thigh=part('stride',276,132,{r:[0,-8,7,-5,-16,-4,7,-3,0]})
        const shin=part('knee',234,128,{r:[0,-9,11,25,16,-14,16,2,0],delay:.047},thigh)
        const shoe=part('shoe',223,163,{r:[0,21,-5,21,-13,7,-22,0],delay:.085},shin)
        const fringe=part('apron',299,121,{r:[0,5,-8,-12,7,12,-5,-10,0],delay:.067})
        const threads=part('fringes',304,158,{r:[0,5,-17,-6,19,4,-13,0],delay:.102},fringe)
        const ribbon=part('scarf',317,41,{r:[0,12,21,9,1,-13,2,16,0]})
        const lower=part('tie',317,43,{r:[0,8,3,-8,11,-11,2,0],delay:.122})
        paint(null,oval(317.8,43.5,4.4,5.17),blue)
        skin(ribbon,'M314 38 Q325 46 334 38 Q345 32 354 39 L350 41 L354 48 C339 39 330 57 314 38Z',blue)
        skin(lower,'M318 41 Q327 53 344 67 L342 61 L348 58 Q333 51 318 41Z',blue)
        blossom(ribbon,342,40,3.65,white)
        blossom(lower,336,56,3.54,white)
        skin(null,'M260 160 Q267 130 279 118 L290 120 L276 160Z',cotton)
        paint(null,'M257 150 L268 120 L290 118 L277 152Z',cotton)
        line(null,'M258 151 L280 123','#4c4458',.47)
        skin(shin,'M229 125 Q239 124 241 138 L228 165 L219 161Z',flesh,brown,.41)
        detail(shin,'M225 142 Q231 139 237 144 L229 163 L219 159Z',blue)
        detail(shin,'M225 145 L235 149 L222 151 L232 155 L220 157 L229 161',null,white,1.06)
        skin(shoe,'M220 160 Q228 161 230 173 L228 178 Q202 169 204 162 L214 160Z',[214,160,210,168,white,amber,copper],brown,.47)
        detail(shoe,'M205 163 L227 174 M211 160 L209 165 M215 161 L212 166 M221 162 L217 168 M225 163 L222 172',null,brown,.44)
        skin(thigh,'M278 122 Q257 116 237 112 Q227 115 221 128 Q235 129 242 146 Q264 159 278 136Z',cotton,blue,.46)
        paint(thigh,'M247 144 L263 132 L272 141 L265 147 Q251 155 244 146Z',cotton)
        line(thigh,'M250 149 L260 140','#434056',.55)
        blossom(thigh,239,123,7.37,white)
        blossom(thigh,233,120,3.61,white)
        detail(thigh,'M225 124 Q235 124 243 143 M245 115 L254 129 L258 133 L255 119 M269 120 L274 131',null,'#494760',.87)
        skin(fringe,'M287 119 L309 123 L317 142 L330 145 L324 151 L312 145 L317 158 L294 162 L292 154 L281 154 L282 123Z',blue,red,.92)
        blossom(fringe,297,125,7.47,red)
        blossom(fringe,300,143,8.6,white)
        detail(fringe,'M284 122 L284 151 L293 150 L289 119 M312 142 L326 148 M295 158 L315 153',null,white,.87)
        skin(threads,'M294 158 L316 155 L321 166 L296 173Z',red)
        detail(threads,Array.from({length:8},(_,k)=>`M${296+k*2.6} ${159-k*.46} L${298+k*2.8} ${172-k*.85}`).join(' '),null,amber,.8)
        skin(wind,'M245 86 L277 92 L285 100 L250 103 L242 98Z',cotton,blue,.41)
        line(wind,'M286.6 60 L256 79',brown,2.17)
        line(wind,'M286.6 60 L256 78.7',amber,.75)
        for(const [i,y] of [2,14,24,33,40,46].entries()){
            const x=229.8+4.26*i
            const pipe=`M${x} ${y} L${x+3.85} ${y} L${x+4.4} 79 L${x+.68} 79Z`
            skin(wind,pipe,[x,y,x+4,y,copper,'#fcd56f','#b15817'],brown,.28)
            paint(wind,oval(x+1.8,y+.57,1.76,.55),brown,amber,.23)
        }
        line(wind,'M229.6 34 L234 34 M234 39 L238 39 M238 44 L242 44 M242 47 L246 47 M246 52 L250 52 M250 56 L254 56 M230 70.4 L254 70.4',red,1.04)
        skin(wind,'M226 79 L258 78 L259 86 L227 86Z',[243,78,243,86,'#662e14','#d48742','#512409'],brown,.39)
        skin(upper,'M278 93 L299 87 Q314 79 319 95 Q310 105 280 112Z',blue,blue,.43)
        skin(fore,'M246 87 L285 93 L283 110 L250 112Z',cotton,blue,.38)
        blossom(fore,268,103,8.63,red)
        detail(fore,'M254 88 L251 111 M259 89 L256 111 M281 96 L280 107',null,white,.81)
        skin(hand,'M252 95 L246 93 L234 93 L230 90 L231 87 L237 85 L236 81 L240 79 L245 84 L254 89Z',[236,82,236,94,'#da8a4a','#f4bc78','#bf6830'],brown,.43)
        detail(hand,'M231 89 L239 90 M234 92 L240 92 M235 87 L239 86 M238 81 L242 84',null,copper,.41)
        skin(null,'M281 84 L288 78 L289 83 L284 88Z',blue)
    },

    vticeauger({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('采冰人俯身摇动曲柄，冰钻每压一回，钻刃就把碎冰旋出洞口。第三回收力抬起，冰屑落在厚厚的棉鞋旁。','前推曲柄','俯身压钻','带出冰屑',[.168,.5,.872])
        const sun='#fcda7b',edge='#462712',warm='#bd511d',blue='#142448',white='#fffdfa'
        const coat=[281,63,295,83,'#e9951e','#ffc239','#e68d0a','#9a4805']
        const mitten=[247,87,260,99,'#c19977','#83513b','#583524','#341a15']
        const steel=[220,138,226,138,'#354152','#e5dcdc','#ffffff','#a79076','#606771','#343d49']
        const iron='#3f4140',hat=[274,19,281,36,'#322f26','#77675d','#e4cfb0','#6e6052','#2f2a25']
        patch('M214 113 L218 41 L254 40 L252 11 L309 9 Q339 25 349 75 L340 103 L298 112 L258 109Z',sun,-151,0)
        patch('M214 98 L230 98 L232 214 L215 215Z',[216,166,217,214,sun,sun,'#e2ddd5','#b7c1ce','#d2d8dd'],-20,0)
        skin(null,'M286 111 Q297 102 292 98 Q305 92 333 81 Q344 95 338 112 L332 123 L310 122Z',[305,98,314,122,blue,'#2b53a5',blue])
        detail(null,'M298 103 Q303 95 331 89 L306 104 L301 115 M321 97 L333 95 L336 105 L326 112 L318 104 M314 100 L309 119',null,'#294375',1.24)
        const strain=t=>Math.sin(3*Math.PI*t)**2
        const sink=t=>5.5*Math.sin(Math.PI*t)**2
        const lean=t=>-11.4*strain(t)-.47*sink(t)
        const torso=part('back',316,104,{r:lean,y:t=>.49*sink(t)})
        const face=part('face',290,42,{r:[0,5,1,-6,9,14,5,0]},torso)
        const ear=part('earflap',285,27,{r:[0,7,-9,11,-2,9,-13,0],delay:.034},face)
        const squeeze=t=>1-.405*strain(t)
        const drop=t=>4.1*strain(t)
        const grip=(x,y,t)=>{
            const p=223.4+(x-223.4)*squeeze(t),q=y+.51*sink(t)+(x-223.4)*drop(t)/35.6
            const [u,v]=turn(316,104,p,q,-lean(t))
            return [u-x,v-y,-lean(t)+3*strain(t)]
        }
        const [coatBack,foreBack,handBack]=hold(part,'rear',[285,55,260,61,234,59],t=>grip(234,59,t),1,torso)
        const [arm,fore,hand]=hold(part,'front',[308,53,295,84,259,93],t=>grip(259,93,t),1,torso)
        skin(coatBack,'M279 47 Q269 47 253 52 L256 69 L284 67Z',coat,edge,.42)
        detail(coatBack,'M264 50 L270 67 M268 49 L275 62 M276 51 L280 63',null,'#9d560c',1.14)
        skin(foreBack,'M241 51 L259 49 Q266 56 262 69 L241 68Z',coat,edge,.41)
        detail(foreBack,'M246 51 L249 57 L246 67 M253 50 Q259 61 253 64 M259 53 L261 61',null,'#9b550e',1.2)
        skin(face,'M266 32 Q281 13 297 33 L288 46 L282 49 L276 52 L273 49 L271 49 L271 45 L269 45 L269 41 L266 39Z',[269,37,282,48,'#331d17','#d05224','#ed8e49',warm],edge,.42)
        detail(face,'M266 37 Q274 29 286 35 L295 40 L286 47 L283 35 L273 36Z M269 39 L274 37 L272 40Z M271 48 L275 47',edge,edge,.4)
        detail(face,'M285 40 Q289 39 286 36 M270 43 L272 45 M270 36 L274 35',null,edge,.66)
        skin(face,'M257.5 26 Q264 14 275 12 Q291 11 295 26 L277 34 L262 37Z',hat,edge,.52)
        skin(ear,'M277 28 Q274 16 290 15 L296 25 Q308 25 309 33 Q299 47 277 28Z',hat,edge,.42)
        detail(ear,'M280 26 L285 29 L282 24 L290 29 M294 28 L300 33 L300 30 L303 34 M289 19 L294 24 L291 23',null,'#ceb89d',1.18)
        paint(null,'M303 86 L329 76 L336 91 L306 109Z',blue)
        skin(torso,'M276 55 L283 56 L291 40 Q303 35 318 45 L334 70 L328 80 L296 88Z',coat,edge,.36)
        skin(torso,'M277 59 L294 66 L312 41 L320 44 L302 72 L320 84 L333 69 L336 82 L310 99 L294 107 L294 97Z',[284,72,297,107,'#315a9f','#163979','#0f203b','#222f57'],blue,.4)
        detail(torso,'M306 48 L292 70 L278 63 M296 98 L333 78 M296 103 L328 86',null,'#497acc',.71)
        const drill=part('screw',223.4,94.7,{y:sink})
        skin(drill,'M220.7 100 L225.8 100 L226.3 216 L221.3 216Z',steel,iron,.44)
        line(drill,'M222.3 106 L222.7 215',white,.64)
        const forward=t=>t-Math.sin(6*Math.PI*t)/(6*Math.PI)
        for(let i=-1;i<5;i++){
            const h=138+i*15.23
            const shift=t=>15.23*forward(t)
            const edge=part('flight'+i,223,h,{y:shift,a:t=>Math.min(1,Math.max(0,(218-h-shift(t))/9),Math.max(0,(h+shift(t)-125)/10))},drill)
            paint(edge,`M221.3 ${h+12} C202 ${h+4} 242 ${h+5} 225.6 ${h} L225.6 ${h+1.5} Q238 ${h+1.8} 222 ${h+12}Z`,[222,h+2,224,h+10,'#55626b','#c8b59b',white,'#9f927d',iron],iron,.4)
            line(edge,`M216.7 ${h+8} L230 ${h+2}`,white,.58)
        }
        skin(null,'M210 215 L220 214 L224 215 L230 212 L234 215 L239 220 L208 221Z',[217,213,219,222,white,'#9cb8cb','#cbd9de'])
        skin(drill,'M219 97 L227.3 97 L227 104.3 L219 104.3Z',steel,iron,.47)
        const lever=t=>[223.4+35.6*squeeze(t),94.7+drop(t)]
        const hinge=t=>[223.4+25.6*squeeze(t),94.7+25.6/35.6*drop(t)]
        const knob=t=>[223.4+10.6*squeeze(t),59+10.6/35.6*drop(t)]
        const crank=link(part,'handle',()=>[223.4,94.7],lever,drill)
        const top=link(part,'elbow',t=>[knob(t)[0],knob(t)[1]+14.5],t=>[hinge(t)[0],hinge(t)[1]-15.5],drill)
        const up=part('column',249,94.7,{x:t=>hinge(t)[0]-249,y:t=>hinge(t)[1]-94.7},drill)
        const upper=part('cap',234,59,{x:t=>knob(t)[0]-234,y:t=>knob(t)[1]-59},drill)
        for(const [p,s] of [[crank,'M223.4 95 L259 94.7'],[up,'M249 94.7 L249 79.2'],[top,'M249 79.2 L234 73.5'],[upper,'M234 73.5 L234 59']]){
            line(p,s,'#8d5004',4.9)
            line(p,s,'#ffb900',4.15)
            line(p,s,'#fff071',.96)
        }
        const handShape=(g,x,y)=>{
            skin(g,`M${x-10} ${y} Q${x-6} ${y-12} ${x+9} ${y-7} L${x+11} ${y+6} Q${x-7} ${y+10} ${x-10} ${y}Z`,[x-4,y-6,x+5,y+6,...mitten.slice(4)],edge,.58)
            detail(g,`M${x-7} ${y+3} L${x-5} ${y-4} M${x-3} ${y+5} L${x-1} ${y-3} M${x+1} ${y+5} L${x+3} ${y-3}`,null,edge,.86)
        }
        handShape(handBack,234,59)
        skin(arm,'M285 75 Q296 45 307 45 Q327 46 311 70 L296 85Z',coat,edge,.53)
        detail(arm,'M292 68 L305 72 L296 63 L309 65 L304 56 L311 57 L304 52',null,'#b9650c',1.26)
        skin(fore,'M266 85 L289 73 Q302 78 298 86 L270 100Z',coat,edge,.52)
        detail(fore,'M269 85 L275 98 M275 81 L283 93 L282 81 L290 88 M292 76 L295 85',null,'#97530c',1.05)
        handShape(hand,259,93)
        for(let j=0;j<2;j++){
            const chip=part('chip'+j,224,212,{y:[0,-4,-11,-3,0,-13,-5,0,-8,-4,0],x:[0,3,9,13,0,8,12,0,6,11,0].map(x=>j?x:-x),a:[0,.6,.92,0,0,1,0,0,1,.56,0],delay:.074*j})
            paint(chip,oval(224,212,.84)+oval(228,211,1.07)+oval(222,210,.6),white)
        }
    },

    vtgeysercamp({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('夜风轻晃挂铁壶的弯钩，篝火舔上壶底。水滚时壶盖连跳两下，白汽从壶嘴打着卷飘出。','弯钩轻摆','壶盖跳起','白汽散去',[.197,.472,.764])
        const sky=[260,90,264,163,'#183e66','#193f66','#1a4065','#254469']
        const red='#bd3c10',warm='#ff952a',light='#ffe5bd',rust='#380f05',dark='#120e0b'
        patch('M264 74 L270 72 L271 91 Q297 96 289 119 L294 132 L295 160 L289 163 L246 163 L241 158 L227 133 L229 123 L244 132 L245 125 Q241 94 263 91Z',sky,-138,0)
        paint(null,'M245 164 L264 147 L273 142 L277 123 L288 115 L288 140 L295 132 L295 159 L288 164Z',[289,114,281,162,'#7589b7','#364f7d','#304469','#243d5f'])
        paint(null,'M290 130 L301 123 L295 134 L292 135 L298 142 L287 149 L301 143 L285 159 L280 157Z','#485e89')
        paint(null,'M281 131 L293 118 L289 127 L294 119 L295 124 L279 142Z M291 140 L294 132 L295 144 L282 150Z','#365780')
        paint(null,'M278 92 L283 92 L288.5 163 L283 164Z',[280,132,287,132,'#352822','#7a5542','#3f291e'])
        line(null,'M279 93 L281 107 L280 109 L283 126 L283 139 L285 145 L285 158','#9f6b43',.7)
        patch('M232 187 L244 166 L267 163 L272 178 L273 192 L261 194 L253 187 L245 192Z',[256,163,256,190,'#394059','#554048','#905533','#b4430d'])
        for(let j=0;j<3;j++){
            const [x,y,r]=[[247,192,13],[263,196,-8],[255,191,7]][j]
            const f=part('flame'+j,x,y,{r:[0,-11,8,-8,-15,9,3,-4,10,-8,0].map(a=>a*(1-j*.16)),sy:[1,.75,1.13,.82,1.14,.83,1.03,.71,1.05,1],delay:.064*j})
            const c=part('flametip'+j,x+1,y-13,{r:[0,19,-20,-8,11,-14,4,-19,18,0],delay:.106+j*.038},f)
            const crown=[x+3,y-25,x,y,'#c8f25b12','#ff8a19','#ffdd58','#ffffbf']
            const path=`M${x-6} ${y} Q${x-9} ${y-7} ${x-1} ${y-17} L${x} ${y-12} L${x+4} ${y-18} Q${x+8} ${y-5} ${x+5} ${y}Z`
            if(j===2)skin(f,path,crown)
            else paint(f,path,crown)
            paint(c,`M${x-3} ${y-11} C${x-6} ${y-18} ${x+r} ${y-21} ${x+4} ${y-29} Q${x+12} ${y-23} ${x+4} ${y-11}Z`,crown)
            line(c,`M${x+2} ${y-14} Q${x+r} ${y-19} ${x+4} ${y-23}`,'#ffee84',.84)
            line(f,`M${x-4} ${y-1} Q${x+1} ${y-3} ${x} ${y-11}`,'#fffaca',1.32)
        }
        skin(null,'M231 197 L258 185 L260 187 L258 192 L243 197Z M258 194 L274 201 L270 205 L254 198Z M260 183 L281 195 L276 199 L264 191Z',[251,186,255,197,'#3a1909','#79200d','#302018'],dark,.47)
        detail(null,'M240 194 L257 187 M267 189 L278 196 M260 195 L270 201',null,'#ef5224',.82)
        skin(null,'M228 204 Q233 193 244 195 L259 199 L253 204Z',[236,194,243,207,'#e77f29','#533732','#273041'])
        const hook=part('hook',267,70,{r:[0,9,3,-8,-5,7,4,-3,0]})
        const bail=part('bail',267.3,93,{r:[0,5.6,-7.8,4.5,2.5,-3.3,0],delay:.045},hook)
        const pot=part('pot',268,124,{r:[0,-6,5,9,-3,-2,4,0],delay:.096},bail)
        const lid=part('lid',285,124,{r:[[0,0],[.305,0],[.37,7.9],[.418,0],[.47,11.4],[.52,0],[.54,1.54],[.57,0],[.69,0],[.732,6],[.794,0],[1,0]]},pot)
        const iron='M269.3 75 Q268.8 69 265.1 73 C263 79 273 81 266 87 C261 95 272 99 269 90'
        line(hook,iron,dark,1.83)
        line(hook,iron,'#95533a',.49)
        const handle='M248 127 C235 84 298 79 287.6 127'
        line(bail,handle,dark,2.22)
        line(bail,handle,'#b68362',.49)
        const enamel=[243,143,295,150,'#752304','#d74608','#fb5e14','#bd3911','#571809']
        skin(pot,'M246 151 Q234 152 236 138 Q235 129 229 129 L232 126 Q240 126 242 139 L249 141Z',enamel,rust,.54)
        detail(pot,'M231 127 Q239 128 239 138 Q239 146 247 147',null,'#ffb453',1.12)
        paint(pot,'M229 129 L232 126 L233 127 L231 129Z',dark,light,.36)
        skin(pot,'M244 140 L247 131 L252 128 L252 124 L285 123 L287 129 Q295 130 294 155 C294 165 247 165 244 158 L244 152 Q251 149 248 141Z',enamel,rust,.43)
        detail(pot,'M248 132 Q257 127 282 131 Q267 127 253 134 L252 136Z',warm)
        detail(pot,'M244 154 Q262 158 293 153 L293 158 Q267 167 244 158Z M249 143 L252 151 L249 154 L247 146Z',rust)
        detail(pot,'M258 135 L262 134 L266 136 L262 136 L259 138Z M275 154 L277 151 L280 152 L284 150 L286 154Z','#e8ceac')
        for(const x of [247.5,289.3])paint(pot,oval(x,125,1.78,3.46),rust,dark,.54)
        paint(pot,oval(268.5,124.6,17.6,2.21),dark,'#73665c',.75)
        const heat=part('firelight',257,155,{sx:[1,1.71,.84,2,.96,1.45,.91,1],a:[.94,.39,.83,.68,.91,.46,.95,.52,.94]},pot)
        paint(heat,oval(258,154.3,9,4.8),[258,149,258,159,'#00ffe588','#84ff7300','#d7fff3a2','#00ff7103'])
        line(heat,'M249 157 L254 156 L257 153 L257 157 L265 157',warm,.82)
        skin(lid,'M250 124 Q256 117 266 117 L270 117 Q282 118 287 124Z',[256,119,281,126,'#f8d398','#e2520e',red,'#652008'],dark,.36)
        line(lid,'M250 124 Q269 122.9 286 124','#baa683',.81)
        line(lid,'M268 117 L268 115',rust,3.82)
        skin(lid,oval(268.4,113.4,4.03,2.46),[268,111,268,116,'#aa9d92','#2b211e',dark],dark,.58)
        for(let j=0;j<3;j++){
            const mist=part('steam'+j,231,127,{x:[0,-2,-6,-13,-16,0],y:[0,-4,-11,-22,-37,0],r:[0,-7,8,0,-12,0],a:[0,0,.63,.47,.19,0,0],sx:[.27,.58,.86,1.17,1.39,1.52,.27],sy:[.15,.3,.66,.81,1,1.07,.15],delay:.156*j},pot)
            paint(mist,'M230 126 C217 119 239 120 225 110 C246 119 222 121 230 126Z',[232,126,228,109,'#bad8ebf6','#f4eeed','#51d6eafd'])
        }
        skin(null,'M197 161 L215 127 L230 99 L252 61 L259 66 L238 105 L222 138 L205 166Z',[211,135,217,139,'#d5c3b2','#a17a59','#6c4830','#f17923'])
        detail(null,'M209 143 L217 145 M215 132 L223 134 M222 113 L232 117 M238 91 L243 94 M245 77 L253 78',null,'#543525',1.37)
    },

    vtsteppewheel({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('毡卷从套脑旁沿椽子铺开，一片接一片盖住红木格架。蓝色系带被风挑起，门扇朝里轻轻合上。','毡卷展开','合上木门','风扬系带',[.293,.548,.738])
        const red='#b00e05',dark='#6a240d',white='#ffe0b7',rope='#233557',gold='#eb8408'
        const slope=[312,123,305,136,'#ffe2ba','#efbf92','#c18046','#864524']
        const roll=[296,125,296,149,'#fde0bc','#f7cba2','#d9a065','#b66b26']
        const plank=[205,172,231,172,'#fd930b','#db5a02','#f88105','#c64400']
        patch('M203 154 L221 154 L223 198 L203 199Z',[216,155,217,197,'#824423','#734129','#684217','#706022'])
        paint(null,'M205 157 L216 154 L217 195 L204 195Z',[205,170,217,173,'#8f5322','#c68146','#7b480e'])
        for(let i=0;i<3;i++){
            const y=155+i*13
            line(null,`M204 ${y} L217 ${y+13} M217 ${y} L204 ${y+13}`,red,1.76)
            paint(null,oval(210.5,y+6.5,.73),gold)
        }
        paint(null,'M203 191 L218 194 L218 198 L204 197Z',white)
        line(null,'M202 158 L218 162 M201 187 L218 191',rope,1.11)
        const fit=t=>Math.sin(Math.PI*t)**2
        const swing=t=>Math.sin(Math.PI*Math.min(1,Math.max(0,(t-.173)/.76)))**2
        const panel=part('outside',222,155,{sx:t=>Math.max(.05,1-2.3*swing(t)),a:t=>Math.min(1,Math.max(0,(1-2.3*swing(t))*12)),r:t=>-3*swing(t)})
        skin(panel,'M205 154 L222.6 155 L222.4 196 L205 199Z',plank,dark,.41)
        detail(panel,'M207 156 L220 157 L220 193 L207 196Z',null,gold,1.6)
        detail(panel,'M207 160 L210 160 M207 162 L210 162 M208 189 L210 189 M208 191 L210 191',null,white,.54)
        const shut=part('inside',222,155,{sx:t=>Math.max(.042,(swing(t)-.434)/.566),a:t=>Math.max(0,Math.min(1,(swing(t)-.434)*11)),r:t=>4*(1-swing(t))})
        paint(shut,'M222 155 L245 156 L245 197 L222 196Z',plank,dark,.42)
        paint(shut,'M225 158 L242 159 L242 194 L225 193Z',[226,163,241,189,'#9c4105','#d95805','#ed7e13'],gold,1.26)
        line(shut,'M229 164 L234 160 L239 165 L234 169Z M229 187 L234 183 L239 188 L234 192Z M234 169 L234 183',gold,.8)
        paint(shut,oval(241,177,1.7),null,white,.85)
        skin(null,'M216 150 L251 151 L251 156 L216 155Z',plank,dark,.34)
        // 一道接缝展开后再打开下一道，毡头与接缝处在同一弧面上。
        patch('M282 133 L289 125 L318 130 L354 138 L353 147 L331 150 L290 149Z',slope)
        paint(null,'M277 104 Q299 111 353 138 L353 146 L290 148 L282 127Z',[309,117,308,147,'#ffe1bd','#f5cfab','#e5b484','#d9a473'])
        line(null,'M280 104 L291 143 L346 140 M286 102 Q316 126 350 136','#b67631',.56)
        const fold=t=>Math.min(1,fit(t)*1.13)
        const root=f=>[283-31*f,100.5+3.6*Math.sin(Math.PI*f)]
        const rim=f=>[291-92*f,147+6*Math.sin(Math.PI*f)-.8*f]
        for(let i=0;i<8;i++){
            const q=i/8,p=(i+1)/8
            const [x,y]=rim(q),[a,b]=rim(p),[u,v]=root(q),[m,n]=root(p)
            const felt=part('felt'+i,x,y,{axis:Math.atan2(v-y,u-x)*180/Math.PI+90,sx:t=>.03+.97*Math.min(1,Math.max(0,8*fold(t)-i)),a:t=>Math.min(1,Math.max(0,8*(8*fold(t)-i)))})
            const panel=[a,b,x,y,...(i%2?['#f5c59e','#ffe0ba','#dfaf83']:['#ffd9b2','#f6c99b','#eaba8b'])]
            paint(felt,`M${u+1.7} ${v} L${m-.5} ${n} L${a-.34} ${b} L${x+1.6} ${y}Z`,panel)
            line(felt,`M${u} ${v} L${x} ${y} L${a} ${b}`,'#cc8c4b',.36)
            line(felt,Array.from({length:7},(_,j)=>{const z=(j+1)/8,c=u+(x-u)*z,d=v+(y-v)*z;return `M${c-1} ${d} L${c+1} ${d-.2}`}).join(' '),gold,.48)
            line(felt,`M${x-4} ${y-1} L${x-4} ${y+1} M${a+3} ${b-1} L${a+3} ${b+1}`,'#cc7834',.58)
        }
        const rollArm=part('blanket',291,138,{
            x:t=>rim(fold(t))[0]-291,y:t=>rim(fold(t))[1]-147+2*fold(t),
            r:t=>25*fold(t),sx:t=>1-.71*fold(t),sy:t=>1-.34*fold(t)
        })
        skin(rollArm,'M285 127 Q323 132 352 138 L353 146 L294 149Z',roll,'#ad641e',.43)
        detail(rollArm,'M300 147 L300 149 M305 146 L305 148 M310 146 L310 148 M315 146 L315 148 M320 146 L320 148 M325 146 L325 148 M330 145 L330 148 M335 145 L335 148 M340 145 L340 147',null,gold,.71)
        const spool=part('roll',291,138,{x:t=>rim(fold(t))[0]-291,y:t=>rim(fold(t))[1]-147+2*fold(t),r:t=>-680*fold(t),sx:t=>1-.64*fold(t),sy:t=>1-.64*fold(t)})
        skin(spool,oval(291,138,9.3,10.8),[283,130,303,150,'#fff2cf','#cc904f','#e5b787','#ffe0aa'],gold,.4)
        detail(spool,'M299 136 Q297 126 287 129 C275 134 289 154 296 144 C302 137 291 126 286 135 C283 142 295 147 294 139 Q293 134 289 137',null,'#a1611d',1.08)
        const knot=part('tie',323,147,{r:[0,36,16,-25,8,-21,35,7,0]},rollArm)
        line(rollArm,'M313 129 Q322 137 323 147',rope,.87)
        line(knot,'M323 147 C315 140 322 158 323 147 C330 142 330 151 323 147 L321 155 M323 147 L327 153',rope,.84)
        skin(null,oval(269.4,98.7,19.34,7.3),[269,91,269,106,red,'#831705','#cc3406','#790f06'],dark,.28)
        detail(null,oval(269.4,98.7,15.1,4.1),'#823519',gold,.64)
        detail(null,'M255 98 L284 99 M259 96 L280 102 M282 96 L260 102 M270 95 L268 103',null,gold,.94)
    },
}
