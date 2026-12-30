// 海图。绳端与关节共用支点，处理起吊、收缆、压杆和扇翅。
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
    vtharborlion({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('金滑轮绞起麻缆，沉重的铁锚落后半拍才跟着绳环回摆。船首的双尾旗鼓起两道波纹。','收紧麻缆','铁锚悬起','双尾旗扬起',[.21,.496,.793])
        const sky='#04131f',brass='#8f460e',gold='#f6b44b',bright='#ffe797',bronze='#4f270b'
        const gilt=[215,50,233,66,'#f8c360','#ffde83','#a9520c','#e8a846','#ffd965']
        const iron=[185,148,222,174,'#464246','#775f50','#52483f','#342c26','#221d1c']
        const red=[311,19,311,37,'#871506','#b01c0e','#b90c08','#750e03']
        patch('M164 135 L196 126 L208 105 L208 57 L214 57 L215 114 L225 132 L252 136 L251 185 L165 186Z',sky,-157,0)
        patch('M307 13 L359 13 L359 45 L307 45Z',sky,-195,0)
        const rise=t=>28*Math.sin(Math.PI*t)**2
        const pendulum=t=>Math.sin(4*Math.PI*t)*4.25*Math.sin(Math.PI*t)
        const rotate=t=>rise(t)/13*180/Math.PI
        const wheel=part('wheel',223.7,59.4,{r:rotate})
        const pivot=t=>turn(223.7,59.4,210.7,59.4,pendulum(t))
        const tie=t=>turn(223.7,59.4,210.7,118.2-rise(t),pendulum(t))
        const anchor=part('knot',210.7,118.2,{x:t=>tie(t)[0]-210.7,y:t=>tie(t)[1]-118.2,r:pendulum})
        const chain=part('ring',210.7,118.2,{r:[0,-3,3,-5,4,-3,0],delay:.038},anchor)
        const flukes=part('anchor',210.6,135.3,{r:[0,5,-8,5,6,-4,-2,4,0],delay:.091},chain)
        // 绳长缩短时，留在缆上的捻纹仍按固定间距向上滚动。
        const wire=link(part,'hoist',pivot,tie)
        line(wire,'M210.7 59.4 L210.7 118.2',bronze,3.87)
        line(wire,'M210.7 59.4 L210.7 118.2','#cc792c',2.93)
        line(wire,'M209.9 59.4 L209.9 118.2',bright,.62)
        for(let k=0;k<4;k++){
            const pitch=2.62,start=109-12.5*k
            const group=part('twist'+k,210.7,start,{a:t=>Math.min(1,Math.max(0,(start-62-rise(t))/12))},anchor)
            line(group,Array.from({length:5},(_,j)=>`M209.4 ${start-j*pitch} L212 ${start-j*pitch-1.92}`).join(' '),bronze,.6)
        }
        skin(wheel,oval(223.7,59.4,12.81),sky,brass,.71)
        detail(wheel,oval(223.7,59.4,11.76),null,gilt,2.4)
        detail(wheel,Array.from({length:6},(_,j)=>{
            const [u,v]=turn(223.7,59.4,223.7,47.4,j*60)
            return `M223.7 59.4 L${u} ${v}`
        }).join(' '),null,gilt,1.64)
        skin(null,'M221.7 42 L226.2 42 L226.2 59.5 L221.7 59.5Z',gilt,brass,.45)
        paint(null,oval(224,59.4,3.77),gilt,brass,.83)
        paint(null,oval(224,59.4,1.82),brass,bright,.33)
        line(chain,oval(210.7,126.6,7.86,9.47),bronze,2.89)
        line(chain,oval(210.7,126.6,7.86,9.47),[204,119,218,136,'#ca976c','#2b2825','#8f643e','#2f2119'],2.27)
        skin(anchor,'M207 104 L214 104 L215 112 L213 121 L209 121 L207 117Z',gilt,bronze,.61)
        detail(anchor,'M207 106 L214 105 M207 109 L214 108 M207 112 L214 111 M208 115 L213 113',null,bronze,1.04)
        skin(flukes,'M207 134 Q210 129 214 134 L216 156 C218 170 247 160 246 139 C256 158 237 174 221 177 L210.5 182.2 L202 178 C178 175 165 151 176 138 C173 155 198 171 204 158Z',iron,'#ab764d',.54)
        detail(flukes,'M176 138 Q172 157 188 164 L210 172 L209 135 L205 156 Q201 165 189 161Z',[184,147,200,168,'#b59c7c','#6d5e53','#887366'])
        detail(flukes,'M211 136 L210.7 181 L219 176 Q247 168 248 148 L235 164 L219 167Z',[213,153,217,177,'#463028','#332823','#1d1715'])
        line(flukes,'M210.2 137 L210.5 182 M176 149 Q185 166 209 169 M245 145 C239 166 221 165 215 169','#a37b5d',.53)
        const flutter=(id,x,y,w,delay,p)=>part(id,x,y,{r:[0,6,-10,8,12,-11,5,-4,0].map(q=>q*w),delay},p)
        const flag=flutter('staff',307,27,1,0)
        const fold=flutter('fold',327,30,1.38,.052,flag)
        const fork=flutter('end',343,28,2.15,.088,fold)
        const tieback=flutter('streamer',307,16,1.35,.122)
        skin(flag,'M307 18 L316 21 L329 24 L328 39 Q316 33 307 37Z',red,gold,.38)
        detail(flag,'M309 28 Q310 25 316 27 C314 20 322 25 322 29 C317 32 311 29 315 28 M320 31 Q327 29 325 33',null,gold,.84)
        skin(fold,'M327 24 C334 28 341 20 346 23 L345 26 Q339 24 334 30 L344 31 L348 34 C340 33 334 41 326 38Z',red,gold,.44)
        paint(fork,'M342 24 Q347 22 355 30 C349 31 347 26 342 26Z M342 31 Q347 30 355 39 C349 36 346 33 342 34Z',red,gold,.34)
        line(tieback,'M307 15 Q319 21 322 17',gold,.85)
        const shine=part('lacquer',308,111,{a:[0,.73,.45,0,.56,.62,0],x:[0,1,7,0,1,7,0]})
        paint(shine,'M297 113 Q299 103 309 102 L305 108 L302 114Z','#73fff8a6')
    },

    vtxunpu({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('蟳埔姑娘用戴着手套的左手稳住蚝壳，右腕沿壳缘轻旋，刀尖巧巧挑起蚝肉。发髻边的花枝跟着颤了一下。','稳住蚝壳','转腕剥离','挑起蚝肉',[.18,.387,.601])
        const pink='#fdcace',brown='#71361e',red='#d84e4a',bright='#fff2d6',blue='#414d88',ink='#242031'
        const peach=[203,124,221,139,'#ffddbb','#fba47f','#dc7047']
        const indigo=[225,110,233,133,'#8086b6','#5b65a6','#2b3269','#3c488b']
        const linen=[203,177,199,203,'#fff9e8','#ffdaba','#a77754']
        const shell=[185,156,182,186,'#e6b392','#fff3e0','#f2d6b4','#816237','#483016']
        patch('M163 158 L174 152 L197 153 L198 132 L216 109 L244 106 L273 104 L265 137 L258 145 L225 140 L209 177 L220 181 L236 187 L233 207 L192 205 L174 186 L164 175Z',pink,-131,0)
        patch('M206 114 L230 107 L270 104 L264 140 L234 145 L214 154 L195 160 L195 135Z',pink,-127,0)
        patch('M166 166 L190 162 L216 166 L221 182 L244 192 L269 188 L271 211 L210 207 L190 204 L174 192Z',[222,164,221,208,'#fecccf','#fdccce','#f9c8c8','#dec0ae'])
        paint(null,'M191 205 L220 197 L267 201 L277 214 L214 214Z',[221,199,220,214,'#ffdad2','#c78968','#865b43','#cc8e71'])
        line(null,'M199 205 L241 209 M219 212 L246 209 L252 210 M213 206 L238 206','#825238',.56)
        const tilt=t=>6.4*Math.sin(Math.PI*t)**2
        const brace=part('brace',272,198,{r:tilt})
        const twist=part('palm',230,197,{r:t=>3.9*Math.sin(2*Math.PI*t)},brace)
        const pos=t=>turn(272,198,...turn(230,197,199,171,3.9*Math.sin(2*Math.PI*t)),tilt(t))
        // 刃尖先顺内壁移动，再带起蚝肉，抬刀时手套仍稳稳托住壳底。
        const lift=t=>t<.34||t>.865?0:Math.sin(Math.PI*(t-.34)/.525)**2
        const cut=t=>{
            const a=-14*Math.sin(2*Math.PI*t)*Math.sin(Math.PI*t)+9*lift(t)
            const [u,v]=pos(t),[x,y]=turn(210.7,142,199,171,a)
            return [u-x-6.1*Math.sin(Math.PI*t)**2+15*lift(t),v-y-14.5*lift(t),a]
        }
        const [arm,elbow,tool]=hold(part,'knife',[273,122,216.5,119.5,210.7,142],cut,-1)
        const floral=(g,x,y,r)=>{
            const petals=Array.from({length:5},(_,i)=>oval(x+r*Math.cos(i*1.257),y+r*Math.sin(i*1.257),r*.69)).join(' ')
            detail(g,petals,'#edd1be')
            detail(g,oval(x,y,r*.59),blue)
        }
        skin(arm,'M211 119 Q222 108 239 111 L261 106 L276 107 L268 124 L260 143 Q248 137 230 141 L215 132Z',indigo,ink,.49)
        for(const [x,y] of [[231,125],[247,114],[258,128],[242,135]])floral(arm,x,y,2.17)
        detail(arm,'M224 112 Q232 120 231 139 M237 113 L239 121 M253 108 L248 119 L251 137',null,'#282957',.92)
        skin(elbow,'M206 125 Q209 107 228 112 Q239 116 231 136 Q225 143 213 134Z',indigo,ink,.52)
        detail(elbow,'M211 115 Q227 111 229 121 L224 134 M229 113 Q236 123 229 130',null,'#b9b8d1',.87)
        skin(elbow,'M207 132 Q205 120 215 115 Q232 111 225 135 L221 147 L203 142Z',peach,brown,.39)
        detail(elbow,'M221 118 Q225 125 221 132 M210 125 L215 123',null,'#f4cca3',1.04)
        skin(brace,'M230 190 L270 189 Q281 195 278 208 Q276 214 230 205Z',[254,189,250,209,'#ffe2b8','#f8a478','#df794e'],brown,.53)
        skin(twist,'M177 186 L207 177 L230 186 L231 207 L211 207 Q181 202 177 186Z',linen,brown,.38)
        detail(twist,'M180 188 Q192 200 205 197 M182 193 Q193 205 201 201 M211 183 L210 205 M219 185 L217 204 M227 190 L222 205',null,'#ba8a67',.64)
        skin(twist,'M166 166 L171 157 Q180 149 194 160 L215 171 Q222 187 195 189 Q168 182 166 174Z',shell,brown,.48)
        paint(twist,'M170 161 Q176 150 193 159 L212 171 Q219 179 201 181 Q178 179 170 161Z',[174,162,209,177,'#f7e7e6','#dfc5bf','#fff2e3','#e8d2b8'],brown,.36)
        detail(twist,'M167 169 L175 174 L171 168 L184 179 L177 170 L195 183 L186 177 M192 181 L198 185 L211 182',null,ink,.71)
        line(twist,'M171 161 L180 165 M175 159 L187 164 M185 158 L192 164 M193 160 L197 166','#edd8cc',.73)
        skin(tool,'M212 143 L216 145 L208 160 L201 172 L197 170 L202 156Z',[198,163,205,166,'#ab9b8e','#e4e4df','#7a6f72'],brown,.48)
        detail(tool,'M212 143 L216 145 L209 159 L203 156Z',brown)
        detail(tool,'M204 156 L208 157 M203 158 L208 160',null,'#c68850',.83)
        skin(tool,'M200 136 L209 128 Q223 125 223 142 L218 152 Q214 158 211 154 L216 145 Q211 144 202 157 L200 157 L201 151 L198 148Z',peach,brown,.48)
        detail(tool,'M202 151 L208 141 L213 138 M200 149 L204 140 L209 136 M199 145 L202 138 L206 135 M210 149 L217 142 L219 143',null,'#c66943',.58)
        skin(tool,'M181 170 Q188 161 201 170 Q211 175 205 178 Q197 182 185 176Z',[188,167,190,178,'#bc8152','#fff1c9','#e3b282','#fcdfba'],brown,.44)
        detail(tool,'M183 171 Q192 162 205 174 L201 171 M188 172 L194 175 L191 172',null,bright,1.23)
        skin(twist,'M200 176 Q213 175 230 188 L227 196 L211 191 L198 183Z',linen,brown,.42)
        detail(twist,'M204 176 L201 182 M208 177 L205 184 M212 178 L208 186 M216 179 L212 188 M226 186 L221 193',null,'#c6885b',.47)
        line(twist,'M233 189 L229 207',blue,1.69)
        skin(null,'M267 187 Q280 181 291 188 L281 209 L275 211 Q282 199 267 187Z',indigo,ink,.37)
        floral(null,280,193,2.46)
        patch('M325 50.6 L347 47.6 L347 52 L326 54Z M332 57 L350 57 L349 77 L334 70Z',pink,-171,0)
        paint(null,'M325 50 L333 47 L333 54 L326 56Z','#b33038')
        const pin=part('hairpin',314,54,{r:[0,7,-6,8,-11,5,-2,0],delay:.07})
        const twig=part('twig',331,62,{r:[0,12,-16,6,-5,18,-7,0],delay:.094},pin)
        line(twig,'M328 61 L340 65 L346 62 M337 64 L341 73','#7d5126',.65)
        for(const [x,y] of [[342,61],[345,64],[339,66],[342,72],[337,69]]){
            skin(twig,oval(x,y,1.56,2.16),red,'#932e14',.31)
            detail(twig,oval(x-.53,y-1,.53),bright)
        }
        skin(pin,'M314 52 L346 49 L346 51 L315 55Z',[330,49,330,54,'#fce3ae','#c8844c','#825227'],brown,.36)
        const blink=part('lash',260,78,{a:[0,0,0,0,.92,0,0,0,.84,0,0]})
        paint(blink,'M256 76 L266 75 L262 80 L257 81Z',[260,76,260,80,'#ebb18c','#ffae8b'])
        line(blink,'M257 80 Q260 81 264 77',brown,.56)
    },

    vtdocklift({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('桥吊小车把箱子送向船头，先减速消摆，再慢慢放长两根钢索。箱底落定，锁爪松开，船灯在水面拉开一道金线。','载箱过梁','减速消摆','落箱松锁',[.137,.417,.689])
        const steel='#112344',dark='#011e4d',gold='#ffc264',cream='#fff09e',iron='#50201d'
        const metal=[242,84,243,93,'#ffde82','#b56124','#ffcf72','#733018']
        const green=[223,151,254,160,'#cdf5a2','#90eca0','#6ad795','#b3f5a1']
        const sky=[209,90,210,188,'#001d50','#01204f','#022054','#05265a']
        patch('M236 88 L255 88 L254 140 L268 147 L269 172 L222 172 L222 151 L232 149 L237 144Z',sky,-131,0)
        patch('M238 83 L253 83 L253 89 L238 89Z',iron,-30,0)
        const ease=(t,a,b)=>{
            const s=Math.min(1,Math.max(0,(t-a)/(b-a)))
            return s*s*(3-2*s)
        }
        const slide=t=>44*ease(t,.025,.236)-13*ease(t,.258,.49)-31*ease(t,.787,.962)
        const swing=t=>(4.2*Math.sin(7*Math.PI*t)-4.4*Math.sin(4*Math.PI*t))*Math.sin(Math.PI*t)**.82*(1-ease(t,.42,.592))
        const down=t=>-23*ease(t,0,.214)+54.1*ease(t,.366,.648)-31.1*ease(t,.776,1)
        const release=t=>ease(t,.641,.684)-ease(t,.753,.794)
        const carriage=part('rail',245,89,{x:slide})
        const lift=part('hooks',245,145,{y:t=>down(t)-4*release(t),x:swing},carriage)
        const box=part('load',245,145,{y:down,x:swing},carriage)
        for(const [i,x] of [239,252].entries()){
            const cord=link(part,'wire'+i,()=>[x,90],t=>[x+swing(t),145+down(t)-4*release(t)],carriage)
            line(cord,`M${x} 90 L${x} 145`,gold,.34)
            const reel=part('reel'+i,x,90.2,{r:t=>(i?-1:1)*(down(t)-4*release(t))*28},carriage)
            paint(reel,oval(x,90.2,1.89),metal,iron,.39)
            line(reel,`M${x-1} 90 L${x+1} 90`,iron,.56)
            line(reel,`M${x} 89 L${x} 91`,cream,.42)
        }
        skin(carriage,'M239 84 L252 84 L252 91 L239 91Z',metal,iron,.44)
        detail(carriage,'M240 85 L250 85 L250 88 L240 88Z',steel)
        detail(carriage,'M245 85 L245 88',null,gold,.48)
        const lamp=part('light',245,91,{a:[.18,.82,.31,.83,.51,1,.63,.24,.18]},carriage)
        paint(lamp,'M242 91 L249 91 L259 123 L231 123Z',[245,91,245,123,'#93ffce47','#26ffb53a','#00ffbb39'])
        paint(lamp,oval(245,91,1.79,.51),cream)
        skin(box,'M223.9 153 L256.4 148 L266.8 151 L266.8 167 L233 171 L223.9 169Z',green,'#072d2b',.52)
        detail(box,'M256.4 148 L266.8 151 L266.8 167 L256 166Z',[256,158,267,158,'#228373','#18594f','#37937e'],dark,.3)
        detail(box,'M224 169 L256 165 L267 167 L234 171Z','#06282e')
        detail(box,Array.from({length:15},(_,i)=>`M${225.5+i*2} ${154-i*.28} L${225.5+i*2} ${168-i*.26}`).join(' '),null,'#399f70',.61)
        detail(box,Array.from({length:4},(_,i)=>`M${258+i*2} ${150+i*.39} L${258+i*2} ${165+i*.33}`).join(' '),null,'#9ace7a',.43)
        line(box,'M224 153 L256 148 M224 168.8 L257 165.1','#d8fdb5',.46)
        line(lift,'M233 151 L234 149 L255 145.6 L262 148.4',iron,2.37)
        line(lift,'M233 151 L234 149 L255 145.6 L262 148.4',gold,1.27)
        line(lift,'M239 145 L241 148 L237 148Z M252 145 L253 146',gold,1.07)
        for(const [j,[x,y]] of [[233,150],[256,146]].entries()){
            const claw=part('lock'+j,x,y,{r:t=>(j?-1:1)*58*release(t)},lift)
            line(claw,`M${x} ${y} L${x} ${y+2} L${x+(j?-1:1)} ${y+2}`,gold,.85)
            paint(lift,oval(x,y,.79),metal,iron,.29)
        }
        const glow=part('hull',248,219,{sx:[.9,1.62,.82,1.8,1.24,.91,.67,.9],a:[.13,.61,.23,.47,.75,.5,.31,.13]})
        line(glow,'M244 215 L249 215 M246 216 L251 216 M241 218 L248 218 M243 220 L253 220 M241 222 L251 222 M245 226 L248 226 M243 229 L252 229',gold,.47)
    },

    vtkelp({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('海风从左穿过竹架，七束海带先后翻出金黄的背面。风势放缓，较重的叶梢最后才落下，竹结上的红绸又翘起一点。','海风初起','叶片翻面','叶梢回落',[.181,.463,.787])
        const sky=[265,45,265,174,'#fae9b1','#fbe9af','#fbe8ad','#fcebbb']
        const bronze='#805312',wheat='#efc846',red='#cd4219'
        patch('M225 64 L322 45 L333 74 L331 147 L302 157 L261 173 L242 175 L233 155 L210 182 L198 178 L204 130 L212 95 L216 79Z',sky,-174,0)
        patch('M324 43 L333 64 L332 154 L300 159 L274 164 L259 174 L240 167 L204 182 L213 104 L241 76Z',sky,-194,-8)
        patch('M339 40 L360 43 L360 83 L344 75 L340 57Z',sky,-173,0)
        skin(null,'M183 188 L216 61 L220 62 L186 189Z',[194,145,199,146,'#653413','#edbd75','#9b621d'],bronze,.46)
        detail(null,'M188 158 L195 160 M194 134 L201 136 M202 112 L208 114 M211 82 L215 84',null,'#9b6927',.66)
        patch('M306 147 L313 147 L313 155 L306 155Z M259 157 L263 157 L263 171 L259 171Z',sky,-156,-6)
        const blades=[
            [[231,65,.51,219,8],[222,91,5.9,211,15.1],[217,120,6.8,222.4,16.6],[214,153,6.5,202,6.7],[205.4,180,.4]],
            [[246.6,62.3,.9,240.8,5.8],[240,87,3.8,248,7.1],[238,113,.82,231.5,11.9],[236,143,2.6,235,3.5],[230.5,159,.55]],
            [[259.9,56.5,.92,260.8,15.3],[256.8,95,4.53,265.6,10.2],[251,128,5.64,243,7.4],[251.5,151,4.18,249,4.5],[253,172,.48]],
            [[276,55.6,.63,273.7,8.8],[274.5,81,.69,273,13.1],[272,120,.9,262,8.16],[269.5,147,1.42,268.4,5.92],[261.3,170,.37]],
            [[290.6,51.3,.6,283,11.3],[290.3,84,4.5,293.5,5.6],[286.2,109,2.56,278.6,12.7],[283.2,145,2.03,286,4.8],[281.4,158,.42]],
            [[305.1,49.4,.81,305.2,7.73],[303.8,71,.73,301,8.67],[299.5,98,.84,305,7.12],[299.7,124,1.8,296.2,5.72],[298,156,.42]],
            [[318,46.3,.7,317.5,11.3],[319.8,73,6.91,319,16.5],[317.2,112,4.1,324.8,8.92],[317.5,131,2.58,313.2,6.81],[309.9,151.2,.4]]
        ]
        for(let i=0;i<7;i++){
            const front=i%2===0,leaves=blades[i]
            let base='root'
            for(let j=0;j<4;j++){
                const [x,y,r,c,w]=leaves[j],[u,v,d]=leaves[j+1],m=(y+v)/2
                const tilt=(.93+.18*Math.cos(i*1.2))*(j===0?1:.45+j*.22)
                const blade=part('leaf'+i+j,x,y,{
                    r:(j?[0,4,-7,-6,8,-4,-4,8,0]:[0,-12,4,-5,-7,-12,-3,6,0]).map(a=>a*tilt),
                    delay:.017*i+.052*j
                },base)
                const path=`M${x-r} ${y-.72} Q${c-w} ${m} ${u-d} ${v+.69} L${u+d} ${v+.69} Q${c+w} ${m} ${x+r} ${y-.72}Z`
                const shade=front?
                    [x,y,u,v,'#705207','#ac8503','#baa008','#8c6706']:
                    [x,y,u,v,'#806407','#d7ad0a','#f0cc1c','#b48302']
                if(j>1)shade.splice(4,4,'#a38106','#e1b915','#f8ca24','#d29703')
                skin(blade,path,shade,'#926b05',.3)
                const vein=`M${x} ${y} Q${c} ${m} ${u} ${v}`
                detail(blade,vein,null,'#836513',.44)
                detail(blade,`M${x-.6} ${y+.72} Q${c-w*.73} ${m} ${u-d*.7} ${v-.6}`,null,'#f2cd44',.76)
                if(j===2&&(i===2||i===4)){
                    const fleck=part('gold'+i,x,y,{a:[0,.58,.2,0,.67,.1,0],delay:i*.037},blade)
                    paint(fleck,path,[x,y,u,v,'#00fffeb6','#a6ffef72','#00fff5bb'])
                }
                base=blade
            }
            const [[x,y]]=leaves
            line(null,`M${x-1.34} ${y-7} L${x} ${y+1} L${x+.7} ${y-7}`,bronze,.62)
            paint(null,oval(x,y-.8,1.04),wheat,bronze,.32)
        }
        const root=part('knot',337.7,39.7,{r:[0,-2,13,4,16,12,0]})
        const short=part('short',344,46,{r:[0,8,7,14,-3,12,0],delay:.071},root)
        const long=part('long',345,61,{r:[0,-1,12,-4,10,-1,0],delay:.135},root)
        skin(root,'M335 37 L341 39 L349 62 L343 62 L337 44Z',[336,44,346,62,'#9a2508','#eb7142','#a93912'],red,.32)
        skin(short,'M341 41 L356 51 L351 59 L340 45Z',red,bronze,.3)
        skin(long,'M343 59 L349 60 L356 72 L355 82 L351 73 L347 71Z',red,bronze,.36)
        detail(long,'M346 62 L350 69 L352 67 L355 76',null,'#ef9463',.63)
    },

    vthktender({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('两道钢缆收短，栈桥绕码头的铰轴抬起。渡轮轻轻离岸，舱门合上，水面留下几簇金色窗影。','拉起栈桥','渡轮离岸','港灯映水',[.265,.547,.803])
        const rim='#211515',ochre='#ce7734',gold='#ffbf55',cream='#fff2c1',jade='#28342e'
        const sky=[235,96,240,197,'#492853','#482955','#49315a','#493355']
        const water=[315,147,315,187,'#65517c','#5d4874','#47335e']
        const hull=[222,168,219,205,'#49513e','#293133','#18231f','#1c1716']
        const shell=[207,143,288,167,'#a76e50','#f6c58a','#c58b66','#9b6047']
        const light=[216,142,216,156,'#7e4117','#eba035','#ffdd7d','#c4742b']
        patch('M186 191 L193 138 L211 131 L228 101 L228 92 L235 92 L242 117 L256 134 L286 144 L310 153 L315 193 L271 202 L204 205Z',sky,-133,0)
        patch('M257 141 L258 120 L270 120 L271 137 L279 141 L286 116 L290 116 L292 141 L302 150 L311 153 L311 190 L276 198Z',water)
        patch('M309 158 L331 91 L338 91 L321 165Z',[321,91,319,156,'#4b3261','#533c67','#443259','#60517b'])
        patch('M296 164 L349 137 L346 164 L297 187Z',water)
        paint(null,'M245 143 Q280 138 291 129 L309 122 L332 115 L334 144Z','#303154')
        line(null,'M258 145 L337 144 M291 149 L325 147 M299 154 L334 151 M309 163 L340 160 M309 168 L328 166','#745a83',.74)
        skin(null,'M298 142 L298 132 L308 125 L321 118 L329 119 L326 132 L324 143Z','#353456')
        detail(null,'M302 142 L302 134 M307 142 L307 136 M314 142 L314 131 M318 142 L318 136',null,'#f29f62',.76)
        paint(null,'M203 130 Q224 110 224 95 C224 88 238 88 240 102 Q247 122 258 127 L263 142 L195 150Z',[217,103,237,151,'#48254e','#4a2c56','#4a2f5a','#4a2f5b'])
        paint(null,'M246 128 Q269 110 295 114 L300 125 L288 131 L282 135 L259 141Z',[249,116,288,130,'#4c305e','#4e3361','#563a67'])
        paint(null,'M276 172 L324 167 L324 182 L319 192 L268 201Z',[305,172,307,194,'#00574470','#b6503d64','#00574366'])
        const travel=t=>Math.sin(Math.PI*Math.max(0,Math.min(1,(t-.196)/.657)))**2
        const bob=t=>1.77*Math.sin(4*Math.PI*t)-1.42*travel(t)
        const heel=t=>1.6*Math.sin(4*Math.PI*t)
        const boat=part('ferry',252,189,{x:t=>-15.5*travel(t),y:bob,r:heel})
        const smokestack=part('stack',264,138,{a:[0,.26,.5,.18,.4,.24,0],x:[0,-1,7,17,27,28,0],y:[0,-3,-11,-15,-21,-23,0]},boat)
        paint(smokestack,'M260 122 Q253 107 264 104 Q269 95 277 104 Q286 117 270 115 L266 123Z',[264,121,264,102,'#8f55404b','#7a938a8e','#0079748b'])
        skin(boat,'M258 138 L258 122 L270 122 L270 142Z',[259,132,269,132,'#835a42','#d7a167','#9d6a42'],rim,.44)
        detail(boat,'M258 121 L270 121 L270 127 L258 127Z',jade)
        for(const [i,[x,y,b]] of [[231,101,135],[288,121,144]].entries()){
            line(boat,`M${x} ${y} L${x} ${b+1}`,shell,i?1:1.83)
            line(boat,`M${x-3} ${y+2} L${x+3} ${y+2} M${x} ${y+5} L${x-17} ${b} M${x} ${y+5} L${x+18} ${b+3}`,ochre,.47)
            const buoy=part('lamp'+i,x,y,{a:[.56,.9,.45,.96,.71,.93,.56],delay:i*.158},boat)
            paint(buoy,oval(x,y-3,i?1.13:1.75,i?2.02:2.59),cream,gold,.81)
        }
        skin(boat,'M189 191 L192 184 L194 139 Q208 127 286 143 L308.5 153 L312 187 Q310 199 208 205 L199 203Z',hull,rim,.52)
        detail(boat,'M193 166 L194 139 Q204 128 270 139 L308 153 L309 171Z',shell,ochre,.37)
        const row=(top,count,start,end)=>{
            let windows='',bars=''
            for(let j=0;j<count;j++){
                const x=start+(end-start)*j/count,h=(end-start)/count
                const y=top+(x<211?(211-x)*.148:(x-211)*.124)
                const u=x+h-1.23
                windows+=`M${x} ${y} L${u} ${y+.64} L${u} ${y+10.1} L${x} ${y+9.5}Z `
                bars+=`M${x+1} ${y+5} L${u-1} ${y+5.2} `
            }
            detail(boat,windows,[219,top,222,top+15,'#783912','#ffc353','#fcde94','#ffb142'],rim,.56)
            detail(boat,bars,null,'#fff3ba',.51)
        }
        row(141,12,196,308)
        row(168,10,194,288)
        detail(boat,'M190 189 Q219 186 259 191 L312 187 M196 196 L208 204 L276 199',null,ochre,.58)
        detail(boat,oval(214,158,4.81),null,cream,1.17)
        paint(boat,'M286 163 L297 164 L297 168 L309 158 L311 187 L287 189Z',hull,rim,.45)
        paint(boat,'M288 165 L294 165 L295 184 L288 185Z',light,rim,.54)
        const panel=part('door',295,174,{sx:t=>.04+.96*travel(t)},boat)
        paint(panel,'M288 165 L295 165 L295 185 L288 185Z',jade,ochre,.32)
        paint(panel,'M289 167 L294 167 L294 174 L289 174Z',gold,rim,.39)
        paint(boat,'M299 160 L307 161 L307 165 L299 165Z',light,rim,.51)
        paint(boat,'M299 170 L307 170 L307 178 L299 178Z',light,rim,.62)
        line(boat,'M303 170 L303 178 M297 169 L297 187 M303 160 L303 165',rim,.61)
        const angle=t=>31*Math.sin(Math.PI*t)**1.4
        const ramp=part('bridge',344,162,{r:angle})
        skin(ramp,'M288 185 L344 159 L344 163 L288 189Z',[310,172,312,178,ochre,'#572516',rim],rim,.45)
        const rails='M288 165 L343 141 M288 175 L343 153 M288 185 L343 161'
        line(ramp,rails,rim,1.8)
        line(ramp,rails,gold,1.09)
        for(let j=0;j<9;j++){
            const x=289+7*j,y=165-(x-288)*.425
            line(ramp,`M${x} ${y} L${x} ${y+20}`,ochre,1.12)
            line(ramp,`M${x-.3} ${y} L${x-.3} ${y+20}`,cream,.47)
        }
        for(const [i,[x,y,u,v]] of [[331.5,92,314,154],[338.4,92,319.5,152]].entries()){
            const cord=link(part,'winch'+i,()=>[x,y],t=>turn(344,162,u,v,angle(t)))
            line(cord,`M${x} ${y} L${u} ${v}`,rim,.75)
            line(cord,`M${x+.27} ${y} L${u+.27} ${v}`,'#aa7441',.26)
            paint(ramp,oval(u,v,1.19),ochre,rim,.35)
        }
        skin(null,'M342 143 L350 137 L350 174 L342 171Z',[343,154,355,158,rim,'#9c5a28',rim])
        for(let i=0;i<3;i++){
            const reflection=part('lights'+i,224+25*i,205,{x:t=>-11*travel(t),y:bob,sx:[.7,1.32,.8,1.14,.75,1,.7],a:[0,.38,.62,.69,.31,.16,0],delay:i*.034})
            line(reflection,Array.from({length:9},(_,j)=>`M${216+i*26+(i+j)%4} ${209+j*1.57} L${226+i*26+(2*j)%7} ${209+j*1.57}`).join(' '),gold,.65)
        }
    },

    vtsaltpan({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('盐工拧腰收肘，把长耙朝脚边拖来。雪白的盐晶沿着耙口堆起，松手回耙时一小串卤水落回池中。','挺腰发力','耙起盐粒','卤水滴落',[.188,.523,.736])
        const blue=[261,65,239,162,'#b7d1e4','#bed6e6','#c2d6df']
        const edge='#5e3d2a',dark='#402419',white='#fffcf6',shell='#fde0d6'
        const skinTone=[307,85,319,110,'#bc7347','#eea065','#c47740','#93562c']
        const shirt=[305,85,298,118,'#fffdf1','#f2e5d8','#c7b3a4','#a38e81']
        const straw=[274,59,282,75,'#ffdf9e','#d99c54','#875220']
        patch('M264 77 L274 58 L299 60 L301 74 L339 78 L339 101 L332 116 L307 115 L301 122 L267 139 L250 145 L268 112 L276 89Z',blue,-158,0)
        patch('M271 90 L322 75 L345 93 L340 113 L304 117 L284 111 L264 127 L253 142 L247 142Z',blue,-215,0)
        patch('M184 176 L251 133 L260 128 L309 108 L313 113 L240 153 L189 184Z',[190,177,254,137,'#bed5e3','#bed5e2','#bed5e3'])
        patch('M135 186 L164 190 L187 178 L194 177 L186 195 L212 198 L212 209 L135 197Z',[173,179,170,206,'#d8d6cc','#b9c9d0','#debec0','#e3bcb6'],-92,0)
        patch('M224 151 L251 136 L258 144 L239 152 L220 163Z',blue,-87,0)
        patch('M171 187 L182 175 L200 166 L208 170 L194 185Z',[188,173,188,188,'#c4d7de','#c4d7de','#c0d4df','#9b9a96','#e6dfd9','#e0d6cf','#b9cfd7'],23,-1)
        const power=t=>Math.sin(Math.PI*t)**2
        const pitch=t=>10.8*power(t)
        const lift=t=>t<.54||t>.964?0:8.1*Math.sin((t-.54)/.424*Math.PI)**2
        const draw=t=>29.9*power(t)
        const drag=t=>2.73*power(t)-lift(t)
        const angle=t=>-4.9*power(t)+.4*lift(t)
        const grip=(x,y,t)=>{
            const [h,k]=turn(189,179,x,y,angle(t))
            const [u,v]=turn(321,119,h+draw(t),k+drag(t),-pitch(t))
            return [u-x,v-y,angle(t)-pitch(t)]
        }
        const torso=part('torso',321,119,{r:pitch})
        const face=part('face',292,86,{r:t=>-10*power(t)+5*Math.sin(2*Math.PI*t)},torso)
        const cap=part('hat',284,69,{r:[0,3,-3,6,-5,3,-1,0],delay:.08},face)
        const [back,arm,low]=hold(part,'back',[288,95,269,112,257.2,138],t=>grip(257.2,138,t),-1,torso)
        const [shoulder,elbow,palm]=hold(part,'front',[309,82,332,89,308,112],t=>grip(308,112,t),1,torso)
        skin(face,'M272 74 Q279 66 292 66 L296 79 L297 98 L286 88 L284 86 L279 88 L276 85 L276 82 L274 81Z',[274,78,291,83,'#97562f','#bf7543','#7f4020'],edge,.4)
        detail(face,'M271 74 L285 71 L285 76 L289 72 L294 79 L294 65Z',dark)
        detail(face,'M274 76 L278 76 L276 77 M276 84 L280 84 M286 75 L288 74 L287 77 M278 85 L282 86 L279 87',null,dark,.63)
        skin(cap,'M267 77 L275 59 L298 65 L294 70 L293 68Z',straw,edge,.52)
        detail(cap,'M270 75 L275 60 L272 75 L276 61 L278 73 L277 62 L286 70 L278 60 L294 65 M271 68 L281 64 L292 65 M270 72 L289 66',null,'#b37b43',.54)
        skin(back,'M286 87 L273 100 L266 112 L275 117 L294 103Z',shirt,edge,.31)

        skin(arm,'M271 107 Q269 111 265 112 L256 131 L259 137 L274 118 L279 112Z',[268,110,275,116,'#d68954','#ecb688','#8b5028'],edge,.41)
        detail(arm,'M269 115 L265 125 L273 116 M261 130 L266 120',null,'#ecb68b',.77)
        skin(back,'M269 109 L276 99 L285 106 L278 116Z',shirt,edge,.32)
        skin(torso,'M284 90 L289 87 L300 100 L292 78 Q309 72 322 79 L321 99 L339 113 L322 127 L309 120 L301 113 L288 105Z',shirt,'#906442',.42)
        paint(torso,'M297 111 L317 98 L320 94 L324 94 L326 102 L315 117 L307 117 L304 120Z',[306,102,318,114,'#c8b5a8','#aa9083','#d5c7bc','#c8b5a6'])
        line(torso,'M307 117 L319 105 L313 113 L322 107 M313 104 L319 101','#b2947a',.65)
        detail(torso,'M294 80 L299 96 L300 102 L288 87 M310 99 L318 102 L311 103 L326 111 L312 108 L319 117 M307 94 L308 111',null,'#ac9785',.89)
        const metal=[152,190,153,200,'#f4c398','#9a653c','#643a23','#b48563']
        const salt=part('ridge',173,196,{x:draw,y:t=>drag(t)+lift(t),sy:t=>.27+.9*power(t)})
        paint(salt,'M139 193 Q144 189 157 194 L169 193 L179 197 L183 195 L205 200 L203 206 L162 203Z',[167,194,168,205,'#fff9ee','#eed8cf','#e7b9af'])
        const rake=part('rake',189,179,{x:draw,y:drag,r:angle})
        const stick='M189 179 L310 111'
        line(rake,stick,edge,3.27)
        line(rake,stick,'#b47a47',2.41)
        line(rake,stick,'#e2a973',.79)
        const brace='M162 192 L189 179 L185 195 M189 179 L174 193'
        line(rake,brace,edge,2.29)
        line(rake,brace,'#deaf7e',1.46)
        skin(rake,'M139 188 L210 199 L211 206 L139 193Z',metal,edge,.39)
        line(rake,'M141 189.3 L208 199.3',shell,.65)
        paint(rake,oval(208.7,202.6,1.37,2.66),dark)
        for(let i=0;i<3;i++){
            const grit=part('spray'+i,163+i*12,194,{x:draw,y:t=>drag(t)+lift(t)-4*Math.max(0,Math.sin((6*t-i*.7)*Math.PI)),a:[0,.4,.72,.87,1,.5,0,0]})
            paint(grit,Array.from({length:15},(_,k)=>oval(143+i*18+1.15*k,195+i*2.8+(k*13%6)+k*.19,.38+(k%4)*.17)).join(' '),white)
        }
        const drops=part('drops',172,198,{x:[0,10,25,21,17,17,0],y:[0,0,0,-4,-6,2,0],a:[0,0,0,0,.89,.2,0]})
        paint(drops,oval(151,197,.62,1.4)+oval(160,202,.54,1.31)+oval(188,205,.57,1.3)+oval(190,201,.53,.91),white)
        skin(shoulder,'M303 89 Q304 67 327 81 L334 87 L329 93 L312 94Z',shirt,edge,.46)
        detail(shoulder,'M308 77 L313 89 L314 80 L321 91 M320 90 Q318 83 326 80',null,'#a68b72',.84)
        skin(elbow,'M323 89 L327 82 Q340 87 336 93 L312 113 L305 110 L327 90Z',skinTone,edge,.46)
        detail(elbow,'M309 108 L324 97 L330 90 M319 102 L331 90 L329 95',null,'#dda169',.79)
        skin(shoulder,'M315 90 L321 78 L327 81 L320 93Z',shirt,edge,.29)
        for(const [g,x,y] of [[low,257.2,138],[palm,308,112]]){
            skin(g,oval(x,y,5.54,5.01),[x-5,y-5,x+5,y+5,'#eda971','#c67339','#77401d'],edge,.47)
            detail(g,`M${x-4} ${y+3} L${x-3} ${y-2} M${x-1} ${y+4} L${x} ${y-1} M${x+2} ${y+3} L${x+3} ${y-1}`,null,edge,.48)
        }
    },

    vtsearescue({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('探照灯从浪尖扫过，吊篮贴近水面又稳稳升起。旋翼切开海风，尾桨守住机头方向，篮底的几串水珠逐渐断开。','探灯寻浪','吊篮沾水','卷扬收绳',[.163,.311,.723])
        const sky=[224,57,339,43,'#1f4266','#204777','#2e659d']
        const cloud=[304,54,333,71,'#215484','#285c8c','#21527e']
        const deep='#181c24',steel='#8a929e',white='#fff9d3',gold='#ffb619',red='#b73119'
        patch('M175 68 L236 60 C214 57 187 56 182 51 Q185 42 232 51 L262 56 L315 29 L322 36 L277 57 L346 48 L345 53 L264 63 L176 74Z',sky,-151,0)
        patch('M267 57 C291 34 306 30 320 30 Q325 36 301 46 L289 54 Q324 47 345 48 L347 53 L275 61Z',[266,61,314,32,'#204976','#205084','#2c5a8b'])
        patch('M332 75 L341 69 L335 56 L339 55 L347 68 L354 57 L359 61 L350 71 L359 84 L354 87 L346 77 L340 76 L332 79Z',cloud)
        patch('M265.7 101 L268 100 L268.5 155 L275 162 Q292 170 284 184 Q256 190 248 186 Q241 173 264 161Z',[233,120,277,188,'#18406a','#1c446c','#1f4a76'],-157,0)
        patch('M143 131 Q177 94 205 99 L210 106 C210 131 175 163 141 146Z',[151,147,202,112,'#1d4569','#23486b','#204468'],-76,0)
        paint(null,'M137 134 Q170 96 206 98 L211 105 Q197 143 186 145 Q150 158 137 134Z',[143,118,202,128,'#0026486d','#5f315474','#002b4f73'])
        skin(null,'M329 92 L345 72 L354 73 L347 76 L344 88Z',[342,73,345,86,'#8d150e','#de2816','#5a0a0c'],deep,.31)
        const plane=part('plane',262,60,{sy:.169,r:-7.9})
        const rotor=part('rotor',262,60,{r:t=>22+720*(.81*t+.19*t*t*(3-2*t))},plane)
        paint(plane,oval(262,60,85.8),'#199bcbe9')
        for(let i=0;i<4;i++){
            const mark=(x,y)=>turn(262,60,x,y,i*90).join(' ')
            paint(rotor,`M${mark(265,58)} L${mark(337,55)} L${mark(348,59)} L${mark(339,63)} L${mark(267,62)}Z`,[254,38,287,93,deep,'#3d4a58','#151824'],deep,.53)
            line(rotor,`M${mark(268,58)} L${mark(337,55)}`,steel,1.32)
            line(rotor,`M${mark(337,56)} L${mark(347,59)}`,'#992519',2.37)
            paint(rotor,`M${mark(281,60)} L${mark(347,59)} L${mark(342,80)}Z`,'#2bb8cced')
        }
        skin(null,'M255 59 L261 56 L268 59 L267 67 L258 67Z',[261,55,262,67,'#c1c1b7',deep,'#231f1b'],deep,.34)
        line(null,'M258 57.5 L264 57.2','#d0c6af',.53)
        skin(null,'M231 76 Q249 66 267 66 L286 70 L303 80 L287 79 L266 80 L250 75Z',[255,69,256,78,'#a3190d','#cc2b1c','#901309'])
        detail(null,oval(264,73,3.36,4.04),deep,steel,.45)
        detail(null,'M233 75 Q246 70 252 70 L263 68',null,'#ed7553',.41)
        const tail=part('rudder',346,70.8,{r:t=>-1080*t})
        paint(null,oval(346,70.8,13.75),'#39bec8e7')
        for(let i=0;i<4;i++){
            const p=r=>turn(346,70.8,346+r,70.8,50+90*i).join(' ')
            line(tail,`M${p(1.4)} L${p(12.5)}`,steel,1.62)
            line(tail,`M${p(8.4)} L${p(9.4)} M${p(11.8)} L${p(12.7)}`,red,1.61)
        }
        paint(null,oval(346,70.8,2.25),deep,steel,.61)
        const light=part('search',209,104,{r:[0,-18,-61,-72,-59,-29,-7,0],a:[.8,.55,.94,1,.7,.91,.62,.8]})
        paint(light,'M208 102 L164 121 L181 144 L211 106Z',[209,104,175,134,'#fcffdb87','#5ff4dfb2','#00ffeed2'])
        paint(light,'M208 103 L179 122 L186 130 L210 105Z',[209,104,182,127,'#defffdeb','#00ffefbc'])
        skin(null,oval(209.1,104.3,2.96,2.46),white,gold,.51)
        const height=t=>35.4*Math.sin(Math.PI*t)**2*Math.sin(2*Math.PI*t-.19)
        const sway=t=>10.3*Math.sin(4*Math.PI*t)*Math.sin(Math.PI*t)
        const cord=link(part,'hoist',()=>[267.1,100.4],t=>[267.2+sway(t),161+height(t)])
        line(cord,'M267.1 100.4 L267.2 161',deep,.8)
        line(cord,'M267.1 100.4 L267.2 161','#f2dcaf',.41)
        const spool=part('spool',267.1,100.4,{r:t=>height(t)*24})
        paint(spool,oval(267.1,100.4,1.16),deep,steel,.42)
        line(spool,'M266 100.4 L268 100.4',white,.39)
        const hook=part('hook',267.2,161,{x:sway,y:height,r:t=>-sway(t)*.6})
        const basket=part('basket',267.2,162.5,{r:[0,-6,5,-9,5,14,-6,4,0],delay:.043},hook)
        line(hook,'M267.2 154 L267.2 158',steel,1.78)
        line(hook,oval(267.2,159,1,1.82),gold,.62)
        line(basket,'M251 175 L267.2 161 L284 172 M261 174 L267.2 161',gold,.67)
        skin(basket,'M250.8 175 L283.5 171.4 L283.4 179 L251.2 183Z',[265,173,266,184,'#a56508','#fed849','#975509',deep],gold,.33)
        detail(basket,'M251 175 L284 172 L283 179 L252 182Z',deep,gold,.46)
        const ring=part('float',269,174,{r:[0,-5,4,-8,7,-3,2,0],delay:.063},basket)
        paint(ring,oval(269.5,174.9,9.54,3.25),null,red,2.8)
        line(ring,'M264 171 L265 173 M272 171 L271 173 M263 176 L264 179 M272 176 L273 179',white,.88)
        line(basket,'M251 175 L284 172 L283 179 L251 182Z M260 174 L261 181 M277 173 L277 179',gold,.73)
        for(let i=0;i<3;i++){
            const group=part('drain'+i,265,182,{x:t=>sway(t)-4*Math.sin(Math.PI*t),y:t=>height(t)+14*Math.sin(3*Math.PI*t-i*1.37)**2,a:[0,.11,.32,.63,.87,.96,.71,0]})
            line(group,Array.from({length:6},(_,j)=>`M${251+i+5*j} ${183+i*3+j%3} L${250+i+5*j} ${186+i*3+j%3}`).join(' '),'#c4dfecf4',.42)
        }
        const foam=part('wake',263,208,{a:[0,0,.54,1,.3,0,0,0],sx:[.52,.32,1,1.56,1.9,2.13,1,.52]})
        line(foam,'M248 209 Q260 202 277 207 M249 211 L260 209 L280 209','#daeff2',.57)
    },

    vtshellgourd({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('木柄顺着飞轮绕过一圈，齿条提起压头又缓缓压下。椰汁落进杯底，奶白的涟漪推着一圈细泡向外散开。','提起压头','齿条咬合','椰汁入杯',[.243,.528,.781])
        const green='#126544',dark='#163a2b',light='#8ebd69',brass='#bf7b29',cream='#fff4d5',ivory='#fcebb6'
        const iron=[260,64,275,64,'#7e5635','#ffe9da','#d1ad82','#7a756e','#5f4121']
        const bamboo=[282,70,310,75,'#72ad5c','#00563f','#407949','#1d462c']
        patch('M260 27 L275 25 L277 76 L259 76Z',[266,26,267,75,'#9b5420','#79431d','#a46632',ivory,ivory])
        patch('M259 88 L275 88 L284 102 L281 125 L242 126 L242 119 L259 110Z',ivory)
        patch('M317 114 Q345 107 345 119 Q348 131 315 124Z',[334,112,337,126,'#faebc6','#f9edc8','#f6ebcd'])
        patch(oval(307,95.5,19.88,33.75),ivory)
        paint(null,'M289 84 Q299 86 298 95 L298 131 L289 127Z',[286,92,297,96,green,dark,'#163923'])
        paint(null,'M241 117 L247 114 L247.5 127 L241 127Z',[241,122,247,123,'#144828','#1c3e25','#253522'])
        const phase=t=>{
            const u=Math.min(1,t/.728)
            return Math.sin(Math.PI*u)**2
        }
        const lift=t=>-16.88*phase(t)
        const rack=part('rack',267,69,{y:lift})
        paint(rack,'M262 34 L275 34 L275 92 L262 92Z',iron,'#683d20',.37)
        skin(rack,'M262 34 L275 34 L275 69 L262 69Z',iron)
        skin(rack,'M260 28 L268 25 L277 27 L277 36 L260 36Z',bamboo,brass,.55)
        detail(rack,'M261 28 L268 27 L275 28 M270 28 L270 35',null,light,.51)
        line(rack,Array.from({length:19},(_,i)=>`M268 ${37+i*2.6} L271 ${37+i*2.6}`).join(' '),'#522e16',1.23)
        skin(rack,'M262 89 L272 88 L272 113 L276 116 L257 116 L262 112Z',iron,brass,.38)
        skin(rack,'M243 120 L250 116 L260 114 L274 114 L283 117 L287 126 L243 126Z',[246,114,279,121,'#85532b','#ddd3c9','#ffffec','#be8656','#cbac88','#7b6146'],brass,.48)
        line(rack,'M243 120 L283 120',cream,.61)
        line(rack,'M243 125 L283 125','#85522b',.73)
        skin(null,'M254 73 Q259 69 278 73 L280 91 Q267 95 254 91Z',bamboo,dark,.46)
        detail(null,'M258 76 L258 89 M254 89 L273 91',null,'#b6c454',.51)
        paint(null,'M247 126 Q260 114 276 123 L281 126Z',[267,120,268,126,'#f8d195','#fff3cc','#d6a671'])
        skin(null,'M246 126 L282 126 L281 137 L247 137Z',[247,126,282,128,'#795a36','#f2ddb4','#ae8c65','#c7ab7c','#8b674d'],brass,.38)
        detail(null,Array.from({length:10},(_,i)=>oval(248.5+i*3,130,.72)+oval(249+i*3,134,.72)).join(' '),'#583c25')
        const plane=part('plane',307.8,95.5,{sx:.554})
        const spin=part('spin',307.8,95.5,{r:t=>-325*phase(t)},plane)
        const spokes=Array.from({length:6},(_,j)=>{
            const point=(x,y)=>turn(307.8,95.5,x,y,j*60).join(' ')
            return `M${point(310,91)} Q${point(326,96)} ${point(341,91)} L${point(341,100)} Q${point(325,95)} ${point(310,100)}Z`
        }).join(' ')
        paint(spin,spokes,[274,94,342,94,green,'#24755c','#a8b564','#14563f','#064934'],dark,.58)
        line(spin,Array.from({length:6},(_,j)=>`M${turn(307.8,95.5,313,94,j*60).join(' ')} L${turn(307.8,95.5,339,93,j*60).join(' ')}`).join(' '),light,.47)
        const rim='M329 96 C330 143 282.5 147 282 95 C282 47 330 43 329 96Z M324 96 C324 52 290 55 290 96 C290 138 324 136 324 96Z'
        skin(null,rim,[287,76,328,112,'#1a7861','#87a540',green,dark,'#457855'],dark,.52)
        paint(null,'M315 122 Q319 118 320 114 L326 114 Q324 121 320 125Z',[317,120,325,123,'#488557',green,'#0d392e'])
        line(null,'M323 114 Q321 121 318 123','#d2ab56',.64)
        detail(null,oval(306.1,95.2,21.2,37.2),null,'#e1ba52',.92)
        detail(null,oval(307,95.2,17.3,31),null,'#1f7249',.76)
        skin(null,oval(308.5,95.6,5.39,7.35),bamboo,dark,.42)
        paint(null,oval(311,95.6,2.54,3.47),iron,brass,.65)
        const pin=t=>turn(307.8,95.5,327.2,119.6,-325*phase(t))
        const handle=part('crank',318.6,119.6,{x:t=>(pin(t)[0]-327.2)*.554,y:t=>pin(t)[1]-119.6})
        skin(handle,'M316 116 L321 116 L321 123 L316 123Z',[319,116,320,123,light,green,dark],dark,.37)
        skin(handle,'M320 117 Q344 109 344 120 Q343 129 320 123Z',[331,113,331,124,'#ffb957','#ce6d23','#a24112','#69300c'],brass,.49)
        detail(handle,'M321 118 L340 116 M321 121 L332 123',null,'#e69c37',.68)
        detail(handle,oval(341,119.8,1.5,2.15),'#62270b',brass,.64)
        const milk=part('pour',252,149,{sy:[[0,.1],[.46,.1],[.54,1],[.742,.92],[.82,.04],[1,.1]],a:[0,0,0,0,.3,.94,1,.9,.12,0,0]})
        paint(milk,'M250 148 Q253 154 250 188 L253 189 Q254 174 254 148Z',[250,174,254,174,'#dfa56b',cream,'#fffaea','#dab479'])
        const water=part('level',250,199,{sy:[.86,.83,.74,.58,.54,.75,1.47,2.07,1.92,1.36,.86]})
        paint(water,'M240 182 L261 182 L260 199 L241 199Z',[240,187,261,187,'#f8e2ae','#fff6d7','#f9deb6','#fce7bf'])
        paint(water,oval(250.5,182,10.5,1.47),cream)
        const foam=part('foam',251,182,{sx:[.18,.16,.42,.72,1,.18],a:[0,0,0,.9,.64,0]},water)
        line(foam,oval(251,182,8,.88),'#dcad76',.47)
        paint(foam,oval(243,182,.74)+oval(245,181,.62)+oval(256,182,.85),'#fffdf4')
        line(null,'M238 155 L241 201 Q248 205 260 202 L263 155','#f8eac5',.72)
        line(null,'M241 157 L243 194 M258 166 L256 193','#f6fbe5',.67)
    },

    vtcoralbarge({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('压低斗笠，俯身送出长橹。蚝农双手一收，桨叶绕着木桩从水里兜出一弯白沫。','俯身送橹','桨叶入水','回身收橹',[.235,.436,.714])
        const earth='#695449',paper='#f7efe8',ink='#463a34',foam='#ebebe0'
        const jacket=[320,120,323,145,'#c78772','#a85a49','#7a4235','#b86551']
        const flesh=[291,126,296,133,'#976545','#ebbd98','#ca896c','#7f543e']
        const timber=[213,185,222,196,'#a0886f','#5e5148','#463d37','#766859']
        patch('M286 126 L307 117 L319 112 L312 99 L333 96 L340 114 L332 113 L329 127 L315 130 L286 134Z',paper,-113,0)
        patch('M298 143 L306 117 L333 112 L332 135 L325 143 L325 153 L314 148 L305 143Z',[313,126,316,146,paper,'#ece6e1','#eae4de'],-120,0)
        patch('M280 134 L287 124 L309 119 L314 133 L294 135 L282 140Z',[291,124,291,139,paper,'#ede9e4','#deddda'],-91,0)
        patch('M257 158 L288 129 L293 134 L257 165Z',[273,140,273,160,'#deddda','#d4d7d3','#eee9e4','#ece7e1'],-24,0)
        patch('M232.1 178 L255.3 157 L254.3 166 L238.6 178.4Z',[239,157,240,178,'#eee9e2','#ede8e1','#eeeae1'])
        patch('M219 187.6 L232 177.7 L241 177.9 L230 188Z',[232,178,232,187,'#c5b7a5','#ece6dc','#685e52','#e4d9ca','#c8baab','#8e8475','#5a554b','#645b51'])
        patch('M183 197 L217 187 L242 186.7 L235 200 L199 203Z',[226,188,226,202,'#687e78','#93a39e','#abb7b1','#a4b5af'],64,0)
        line(null,'M230 178 L244 178.5 M222 181.3 L244 181.5 M217 186 L241 186.3','#605850',.51)
        line(null,'M227 182.6 L246 182.7 M221 184 L229 184','#e6d8c5',.48)
        detail(null,'M193 195 Q224 193 237 194 M195 199 L224 197 M205 193 Q223 190 237 191 M187 197 L211 196 M220 200 L232 198',null,'#6b847c',.84)
        detail(null,'M206 194 L228 192 M199 199 L232 196 M223 189 L236 189',null,'#c5d0c2',.56)
        line(null,'M273 151 L289 151 M291 151 L297 151 M324 151 L333 151','#d3d6d2',.49)
        paint(null,oval(289,151,1.8,.82)+oval(294,151,2.1,.94)+oval(326,151,2,.87),'#a8bec0')
        paint(null,'M302 143 Q308 139 317 143 L319 148 L315 152 L306 152Z',[304,141,317,149,'#392f2b','#554c45','#43413c'])
        const sweep=t=>Math.sin(Math.PI*Math.min(1,t/.828))**2
        const roll=t=>Math.sin(Math.PI*Math.max(0,(t-.691)/.309))**2
        const oar=t=>-20.6*sweep(t)+5.61*roll(t)
        const lean=t=>-36.9*sweep(t)+2.23*roll(t)
        const grip=(x,y,t)=>{
            const [h,k]=turn(256.6,161.4,x,y,oar(t))
            const [u,v]=turn(312,144.5,h,k,-lean(t))
            return [u-x,v-y,oar(t)-lean(t)]
        }
        const body=part('body',312,144.5,{r:lean})
        const head=part('head',326,113,{r:t=>18*sweep(t)-6*Math.sin(2*Math.PI*t)},body)
        const hat=part('straw',325,105,{r:[0,3,-1,3,-3,2,0],delay:.08},head)
        const [far,arm,low]=hold(part,'far',[322,118,310,120,291,128.5],t=>grip(291,128.5,t),-1,body)
        const [near,elbow,gripNear]=hold(part,'near',[323,121,312,125,290,130],t=>grip(290,130,t),1,body)
        const blade=part('blade',256.6,161.4,{r:oar})
        skin(far,'M324 115 L311 118 Q309 117 308 122 Q315 123 324 121Z',jacket,ink,.27)
        skin(arm,'M311 119 Q303 120 299 123 L289 127 L289 129 L297 128 L311 122Z',flesh,earth,.22)
        detail(arm,'M294 127 L306 122 L309 122',null,'#ffe2b6',.45)
        paint(body,'M304 143 L311 137 L318 140 L318 145 L311 149 L304 148Z','#4c4641')
        skin(head,'M321 104 L320 105 L319 107 L320 107 L320 111 L323 112 L323 115 L329 114 L329 111 L331 109 L328 105Z',flesh,earth,.25)
        detail(head,'M322 103 L329 104 L331 110 L328 110 L327 106 L324 106Z M319.5 106 L320 105 L322 106Z M320 109 L322 109 L320 109.4Z',ink)
        detail(head,'M323 111 L326 108 M327 106 Q329 108 327 109',null,earth,.32)
        skin(hat,'M313.4 100 Q317 98 331.3 97.3 Q336 104 339 113 Q333 113 313.4 100Z',[323,99,321,106,'#d9c6ae','#e7ceb0','#b09b81','#5a4634'],earth,.32)
        detail(hat,'M315 100 L336 111 M331 98 L322 103 M332 99 L331 108 M328 98 L317 101 M323 100 L333 105 M327 99 L334 103',null,earth,.34)
        line(head,'M325.8 106 L322 113',ink,.37)
        skin(body,'M301.5 143 Q309 135 318 120 Q319 114 330 112.5 Q335 124 323 142 L323 152 L317 148 L316 142 L314 145 Q308 140 301.5 143Z',jacket,ink,.24)
        detail(body,'M311 137 Q320 130 322 123 L319 132 L321 145 L317 137 L317 134Z M321 120 L328 117 L328 115 L316 120Z','#814735')
        detail(body,'M305 141 Q310 139 315 143 M317 119 Q322 115 329 114 M323 136 Q328 132 329 127',null,'#da9e80',.67)
        skin(blade,'M206 198 Q218 187 228 184 L289 129 L291 131 L231 186 Q228 194 218 198 L212 198Z',timber,ink,.38)
        line(blade,'M211 196 L229 185 L289 130','#bba287',.42)
        detail(blade,'M213 197 L226 190 L230 186 M218 197 L224 192',null,'#40352f',.5)
        skin(null,'M253.7 156 L259 156 L260 166 L253 166Z',[254,160,259,160,'#857767','#a4917d','#4f4943'],ink,.34)
        detail(null,'M254 157 L258 157 M253 160 L260 162 M253 161 L259 163 M254 164 L259 164',null,'#c2a47f',.59)
        skin(low,'M288 129 L289 126 L294 126 L294 129 L291 133 L289 132Z',flesh,earth,.35)
        skin(near,'M325 116 Q320 116 310 121 L312 129 Q322 128 326 124 Q329 120 325 116Z',jacket,ink,.24)
        detail(near,'M314 123 Q318 125 325 123 L313 128Z','#6e392d')
        skin(elbow,'M311 123 L301 126 L291 128 L292 131 L307 129 L313 127Z',flesh,earth,.29)
        detail(elbow,'M294 129 L308 125',null,'#fae1b6',.58)
        skin(near,'M309 122 L313 121 L315 128 L312 129Z',jacket,earth,.32)
        line(near,'M311 122 L313 128','#eab99e',.61)
        skin(gripNear,'M295 128 Q286 125 287 131 L289 130 L292 132 L295 130Z',flesh,earth,.22)
        detail(gripNear,'M288 129 L290 128 L292 129 M288 130 L290 129',null,earth,.28)
        const tip=t=>turn(256.6,161.4,213,197,oar(t))
        const wake=part('wake',213,197,{x:t=>tip(t)[0]-213,y:t=>tip(t)[1]-197})
        const froth=part('foam',213,197,{sx:[1,1.35,.89,.68,.96,1.43,.74,1],sy:[1,1.5,.81,.58,.81,1.5,.87,1]},wake)
        paint(froth,'M192 199 L202 197 L201 195 L207 197 L211 196 L220 197 L224 195 L224 197 L231 198 L217 199 L207 199 L202 201Z',foam)
        line(froth,'M189 200 Q210 203 228 200 M223 196 Q228 194 235 195','#637e76',.67)
        paint(froth,oval(204,195,.85)+oval(201,193,.39)+oval(198,196,.6)+oval(225,193,.58)+oval(228,194,.81)+oval(230,192,.34),foam)
        const swell=part('swell',215,201,{sx:[.5,.7,1.28,1.49,1.56,1.68,.5],y:[0,1,3,4,5,5,0],a:[0,.6,.84,.59,.27,0,0]})
        line(swell,'M188 200 Q201 207 230 201 M228 200 Q242 199 246 201','#526d66',.52)
        line(swell,'M194 203 Q208 205 218 203 M225 201 Q241 198 248 200',foam,.61)
    },

    vtseaguard({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('精卫衔着一粒朱石迎浪俯冲。两翼从肩到羽尖次第拍下，赤爪收拢，金冠与尾羽在回风里先后展开。','展翼迎浪','昂首衔石','收爪掠海',[.246,.519,.759])
        // 翎片的金线按大稿勾勒，动画和桌面端共用同一组边缘。
        const trace=s=>s.replace(/\d+/g,n=>(n*360/1536).toFixed(2))
        const gilt='#ffc95d',pale='#ffefae',bronze='#b07325',black='#19162a',ruby='#a6220a'
        const enamel=[261,52,292,73,'#12223a','#056563','#169494','#0e4c54','#101e38']
        const deep=[215,119,187,174,'#101027','#1c2b59','#272451','#88442b','#ffb739']
        const plumage=[279,88,340,39,'#0d1224','#293d75','#22254a','#953925','#ffb53e']
        const white=[227,88,212,117,'#ba793a','#fff2d7','#fffcf2','#dbad6d','#87471a']
        const brass=[210,73,251,94,'#7e3406','#ffe59a','#cb7406','#ffc351','#622808']
        patch('M189 101 L198 85 L222 70 L260 52 L267 80 L256 99 L264 128 L242 133 L224 112 L197 108Z',[205,80,249,107,'#003526','#002e22','#00291c'],-130,0)
        patch('M245 96 L257 83 L259 60 L301 3 L329 2 L346 30 L342 63 L320 92 L294 112 L270 113 L248 110Z',[267,37,340,62,'#003024','#003423','#023024'],-213,0)
        patch('M282 109 L323 91 L345 94 L358 111 L357 141 L343 141 L341 149 L337 149 L331 143 L317 144 L301 144 L250 146 L256 128 L269 108Z',[284,110,341,125,'#00271c','#00281d','#013025'],-221,0)
        patch('M147 162 L154 143 L224 109 L250 106 L261 127 L242 158 L210 182 L164 181Z',[173,163,246,140,'#002d21','#002d1e','#00291e'],-131,0)
        const beat=t=>Math.sin(t*2*Math.PI)**2*(.9+.1*Math.sin(t*2*Math.PI))
        const dive=part('dive',250,112,{x:t=>-12*beat(t)-3.5*Math.sin(t*Math.PI)**2,y:t=>7.8*beat(t)+2.49*Math.sin(t*Math.PI)**2,r:[0,-.75,-2.1,1.2,.85,.62,-1.8,-1.7,0]})
        const far=part('distant',249,104,{r:t=>21*beat(t)},dive)
        const fore=part('fore',271,81,{r:t=>12.2*beat(t),delay:.021},far)
        const primaries=part('quills',286,59,{r:t=>6.8*beat(t),delay:.043},fore)
        skin(primaries,trace('M1132 292 Q1336 87 1291 22 Q1346 25 1312 110 Q1365 54 1363 18 Q1404 39 1366 105 Q1408 76 1414 43 Q1443 78 1403 135 Q1440 121 1449 99 Q1463 142 1408 205 Q1444 186 1460 168 Q1466 227 1372 265 Q1418 259 1442 246 Q1434 295 1366 312 Q1381 314 1406 314 Q1382 357 1327 352 Q1351 359 1366 361 Q1347 399 1281 365 L1163 330Z'),plumage,gilt,.52)
        detail(primaries,trace('M1220 197 Q1305 139 1321 74 M1289 168 Q1378 95 1374 38 M1274 211 Q1409 124 1417 60 M1282 242 Q1420 181 1450 108 M1283 264 Q1425 218 1456 180 M1289 289 Q1413 274 1435 256 M1285 308 Q1366 338 1399 319 M1276 327 Q1348 370 1361 363'),null,'#c57843',.42)
        detail(primaries,trace('M1246 183 Q1306 126 1318 95 M1247 221 Q1364 144 1380 74 M1268 235 Q1404 174 1415 113 M1265 259 Q1380 231 1425 187 M1269 274 Q1339 282 1390 259 M1269 299 Q1307 314 1379 310 M1252 321 Q1297 342 1347 355'),null,gilt,.52)
        detail(primaries,trace('M1296 25 Q1324 41 1315 78 M1367 24 Q1384 44 1379 60 M1415 50 L1418 66 M1449 107 L1449 127 M1456 177 L1450 194 M1440 249 L1431 262 M1399 317 L1384 322'),null,pale,.59)
        skin(far,trace('M1024 416 L1151 299 L1284 347 Q1322 384 1325 397 Q1322 417 1284 407 Q1304 435 1260 434 Q1266 461 1229 444 Q1231 481 1198 458 Q1208 487 1166 466 L1120 484 L1032 453Z'),[261,91,296,106,'#131a34','#213467','#162652','#9a4c38'],gilt,.46)
        detail(far,trace('M1250 347 Q1295 380 1322 397 M1238 356 Q1268 388 1296 412 M1215 359 Q1258 421 1284 430 M1180 370 L1255 448 M1158 375 Q1190 423 1227 462 M1139 387 L1198 468 M1104 396 L1167 465'),null,gilt,.52)
        skin(fore,trace('M1088 379 L1110 285 Q1128 247 1160 211 L1156 235 Q1193 197 1194 181 L1195 211 Q1256 160 1274 122 Q1275 161 1215 218 L1299 136 Q1311 161 1277 206 L1309 186 Q1316 223 1273 254 L1298 246 Q1297 300 1243 298 L1267 305 Q1255 342 1212 332 L1234 344 Q1229 371 1187 363 L1205 373 Q1208 398 1159 392 L1129 419 L1073 409Z'),enamel,gilt,.52)
        detail(fore,trace('M1116 300 Q1195 212 1274 127 M1149 262 Q1248 210 1298 140 M1157 274 Q1253 240 1304 192 M1169 297 Q1258 292 1293 252 M1163 321 Q1215 337 1260 306 M1152 345 Q1202 364 1227 346 M1144 365 Q1162 392 1205 379'),null,gilt,.55)
        detail(fore,trace('M1201 249 L1292 153 M1202 262 L1292 207 M1185 286 L1280 266 M1184 310 L1247 311 M1171 336 L1221 346'),null,'#65cac5',.64)
        skin(far,trace('M1005 425 Q1093 419 1111 307 Q1132 283 1164 257 Q1188 241 1172 272 Q1209 265 1203 290 Q1197 305 1181 303 Q1206 326 1172 336 Q1185 360 1156 364 Q1167 375 1145 382 Q1196 424 1140 414 Q1192 446 1122 428 Q1138 450 1102 441 Q1122 462 1083 454 L1034 471Z'),enamel,gilt,.53)
        detail(far,trace('M1053 417 Q1106 401 1130 301 M1095 386 Q1149 419 1130 380 M1099 369 Q1158 397 1144 359 M1111 352 Q1160 365 1143 334 M1115 332 Q1160 349 1151 317 M1120 310 Q1169 320 1155 295 M1127 288 Q1157 300 1164 268 M1068 414 Q1124 448 1106 412 M1079 401 Q1134 433 1120 401'),null,gilt,.5)
        const fan=part('fan',278,118,{r:[0,-3,-9,-5,3,6,-2,-8,-6,0],delay:.03},dive)
        const top=part('streamer',282,115,{r:t=>-8*beat(t),delay:.06},fan)
        const under=part('under',286,119,{r:t=>6*beat(t),delay:.083},fan)
        skin(under,trace('M1175 496 Q1356 465 1438 514 Q1504 549 1486 589 Q1483 551 1421 539 Q1467 582 1449 631 Q1440 577 1354 557 L1386 603 Q1328 592 1272 536 Q1314 580 1292 608 Q1287 557 1231 526 L1168 519Z'),[292,122,334,149,'#111733','#19325b','#74372c','#d0712e'],gilt,.39)
        detail(under,trace('M1195 501 Q1417 511 1454 560 M1221 511 Q1396 551 1442 604 M1219 506 Q1328 525 1368 588 M1242 521 Q1356 567 1375 600 M1286 507 Q1465 513 1483 580'),null,gilt,.38)
        skin(top,trace('M1194 488 Q1267 486 1315 439 Q1412 361 1481 439 Q1418 395 1307 467 Q1460 408 1507 493 Q1523 517 1514 536 Q1499 472 1353 484 L1225 504Z'),[292,112,350,124,'#082527','#22204f','#212f65','#9b411e','#ed902a'],gilt,.43)
        detail(top,trace('M1231 488 Q1271 484 1346 449 Q1425 416 1470 431 M1260 490 Q1330 466 1368 450 M1264 493 Q1470 408 1509 520 M1321 469 Q1443 436 1490 480'),null,gilt,.4)
        const low=part('farfoot',270,126,{r:t=>-38*beat(t)},dive)
        const foot=part('foot',280,126,{r:t=>-47*beat(t),delay:.07},dive)
        skin(low,trace('M1143 535 L1162 535 L1146 550 Q1176 538 1173 564 Q1163 549 1140 568 Q1138 593 1164 582 Q1153 600 1134 586 Q1110 584 1126 558Z'),ruby,gilt,.36)
        skin(foot,trace('M1185 529 L1202 531 L1196 566 Q1225 536 1230 571 Q1220 558 1201 577 Q1202 602 1222 593 Q1210 612 1192 599 Q1167 594 1187 565Z'),ruby,gilt,.36)
        detail(foot,trace('M1191 554 L1199 554 M1190 567 L1196 567 M1192 575 Q1183 598 1202 600'),null,'#e99b54',.68)
        skin(dive,trace('M965 413 L1048 424 Q1089 405 1132 446 Q1191 494 1255 512 L1210 508 L1228 522 L1184 514 Q1224 557 1156 543 Q1101 548 1017 509 Q982 477 965 413Z'),enamel,gilt,.46)
        detail(dive,trace('M1002 444 Q1054 456 1046 433 M1024 455 Q1088 485 1073 449 M1073 451 Q1129 478 1120 448 M1064 476 Q1148 506 1123 465 M1127 480 Q1183 501 1177 483 M1105 491 Q1186 528 1148 494'),null,gilt,.51)
        skin(dive,trace('M939 410 L1021 422 Q1052 439 1063 472 L1091 507 L1133 523 L1104 510 L1205 538 Q1186 558 1123 539 Q991 532 978 460Z'),white,bronze,.34)
        detail(dive,trace('M973 439 Q1028 464 1021 435 M990 459 Q1042 491 1035 457 M1018 486 Q1082 530 1061 486 M1106 511 Q1143 541 1161 526 M1148 526 L1189 541'),null,bronze,.46)
        const nape=part('nape',236,105,{r:t=>-10.6*beat(t)+4.8*Math.sin(Math.PI*2*t)},dive)
        const crown=part('crown',214,89,{r:[0,-4,5,13,4,-7,1,10,6,0],delay:.046},nape)
        skin(crown,trace('M890 391 Q899 326 973 301 Q1006 290 1014 278 L1005 299 L1055 259 Q1041 280 1031 297 Q1018 317 978 326 Q1034 333 1051 295 Q1062 270 1101 253 Q1078 274 1073 297 Q1069 344 1011 346 Q1072 372 1101 310 Q1081 387 1023 365 L966 357 L912 396Z'),brass,gilt,.47)
        detail(crown,trace('M911 370 Q931 324 986 307 L1028 287 M948 352 Q969 324 1019 329 Q1066 317 1067 285 M974 355 Q1057 367 1077 343'),null,pale,.72)
        const jaw=part('lowerbeak',216,98,{r:[0,1,5,1,0,-1,3,1,0]},nape)
        const stone=part('pebble',202,101,{r:[0,-9,-17,-14,3,8,-9,-4,0],y:[0,.23,-.57,.37,0]},nape)
        skin(stone,trace('M837 450 C816 424 885 386 896 419 Q898 433 863 454 Q844 460 837 450Z'),[197,96,206,105,'#ff8b51','#ef3008','#930900','#4d1207'],gilt,.31)
        detail(stone,trace('M846 441 L853 423 L875 420 M858 424 L868 443 L887 427 M840 430 L853 432'),null,'#ef895b',.48)
        skin(jaw,trace('M922 414 L934 426 Q871 462 862 456 L902 425Z'),[208,99,210,106,'#6c3618','#ffffdf','#bd8442'],bronze,.31)
        skin(nape,trace('M826 423 Q842 392 891 383 Q932 351 974 357 Q1010 360 1046 395 L1015 399 L1061 423 L1026 423 Q1073 457 1049 460 L998 446 L1005 458 Q962 433 925 437 L911 411 Q875 400 826 423Z'),white,bronze,.43)
        detail(nape,trace('M887 393 L910 380 L958 357 L980 358 L967 372 L992 369 L973 382 L949 383 Q939 417 909 393Z M875 394 L890 389 L893 394Z'),black)
        detail(nape,oval(218.9,90.8,3.68,3),black,gilt,.65)
        detail(nape,oval(218.2,90.2,.84),pale)
        detail(nape,trace('M888 385 L899 404 M925 406 L966 391 L985 396 M940 417 L954 408 L979 417 M966 426 L982 418 L1026 441 M978 400 L1017 411 M928 399 Q954 405 956 380'),null,bronze,.54)
        const near=part('near',237,113,{r:t=>-20.9*beat(t)},dive)
        const wrist=part('wrist',216,126,{r:t=>-11.7*beat(t),delay:.029},near)
        const pinions=part('tips',210,132,{r:t=>-6.4*beat(t),delay:.06},wrist)
        skin(pinions,trace('M987 528 Q1083 579 1071 609 Q1064 633 1042 603 Q1062 648 1035 647 L1016 613 Q1032 662 1001 679 L987 626 Q998 700 961 711 L952 653 Q955 728 909 739 L917 685 Q891 767 840 767 L873 711 Q816 782 768 765 L814 720 Q745 758 696 738 Q735 721 778 672 Q695 717 642 690 Q721 677 773 631 Q683 668 657 623 Q709 648 805 587 Q748 619 723 594 Q798 591 871 534Z'),deep,gilt,.51)
        detail(pinions,trace('M665 630 Q728 650 853 553 M654 693 Q745 704 860 558 M713 737 Q789 727 880 565 M788 757 Q844 729 904 563 M853 761 Q911 723 922 567 M916 730 Q942 694 944 557 M967 699 Q975 620 957 554 M1006 666 L974 552 M1039 636 L988 548 M1064 608 L995 543'),null,'#bf8243',.47)
        detail(pinions,trace('M770 633 L856 551 M770 679 L876 550 M797 734 L899 545 M866 731 L917 548 M915 694 L936 541 M952 673 L948 543 M994 647 L959 527 M1024 632 L968 524'),null,gilt,.49)
        detail(pinions,trace('M647 692 L671 691 M666 629 L693 634 M703 738 L723 735 M775 764 L790 756 M845 764 L858 754 M914 735 L920 724 M964 704 L968 689'),null,pale,.77)
        skin(wrist,trace('M811 556 L838 541 L889 509 Q948 482 974 494 Q994 530 980 560 Q979 598 938 575 Q915 610 911 575 Q867 630 880 591 Q819 630 846 578 Q787 627 806 585 L845 555Z'),[208,118,216,139,'#103146','#11696b','#209e94','#0b3d48'],gilt,.51)
        detail(wrist,trace('M805 600 L887 524 M848 579 L897 529 M881 594 L916 517 M908 583 L934 521 M938 571 L948 511 M960 557 L955 502'),null,gilt,.57)
        detail(wrist,trace('M852 586 L886 546 M885 588 L908 544 M920 575 L929 544 M949 570 L950 544'),null,'#68bcb7',.65)
        skin(near,trace('M844 527 Q916 483 982 470 Q1027 500 1098 536 Q1118 583 1080 555 Q1117 608 1043 571 Q1033 599 1014 559 Q980 610 968 562 Q944 593 941 549 Q915 572 912 532 Q889 552 883 527 L858 543Z'),enamel,gilt,.56)
        detail(near,trace('M864 522 Q903 514 919 497 M888 526 Q912 532 936 498 M915 536 Q942 543 954 498 M942 550 Q965 554 974 502 M968 563 Q993 571 987 517 M1014 558 Q1022 546 1002 508 M1041 568 Q1046 548 1010 510 M1087 557 L1026 512 M922 503 Q957 515 983 478'),null,gilt,.56)
        detail(near,trace('M857 522 Q887 505 937 495 M950 494 L974 482 M950 518 L964 509 M973 542 L980 524 M1004 548 L996 525'),null,pale,.68)
    },
}
