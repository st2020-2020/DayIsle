// 造物 • mechanical linkage, materials and inertia in the ten workshop paintings.
// The same joints carry the textured App surfaces and simplified desktop details.
const cream='#FFF5D3', brass='#CA9137', ink='#201421'
const gold=(x,y,w=8,h=13)=>[x,y,x+w,y+h,'#7C4310','#E9AC48','#FFF8A7','#CD8524','#FFE090']
const silver=(x,y,w=5,h=8)=>[x,y,x+w,y+h,'#432F28','#C9B6A2','#FFFEF5','#6B5743','#F7D29D']
const star=(x,y,r)=>'M'+[x-r,y]+'Q'+[x,y,x,y-r*1.25,x,y,x+r,y,x,y,x,y+r*1.25,x,y,x-r,y]+'Z'
export default {
    cuckoo({describe,part,paint,skin,line,detail,oval,patch}) {
        describe('钟摆来回划弧，二楼的小木鸟探头、抬翅，张嘴报时两次，木门轻轻回弹。','摆动','报时','收翅',[.134,.367,.71])
        patch('M268 159 L275 159 L275 194 Q286 201 285 209 Q285 222 271 221 Q255 220 259 208 Q259 197 268 194Z',
            [274,159,273,218,'#757350','#A29F73','#A8A879','#B2B284'])
        const swing=part('pendulum',271.9,160.7,{r:t=>Math.sin(t*Math.PI*6)*11.9*Math.pow(Math.sin(t*Math.PI),.49)})
        skin(swing,'M270.2 161 L273 161 L273 201 L270.2 201Z',gold(270,165,3,0))
        skin(swing,oval(272,208,11.93,12.12),gold(263,198,12,17),'#9C5F16',.49)
        detail(swing,oval(272,208,10.4),null,cream,.5)
        const gleam=part('shine',272,208,{r:[0,-24,15,-24,19,-22,12,0],a:[.23,.46,.27,.44,.21,.41,.25,.23]},swing)
        paint(gleam,'M264 202 Q270 195 277 199 L272 208 L279 216 Q273 221 267 218 L272 208Z',cream)
        // Two small winding weights clear the pendulum. They stay on their own chains.
        for(const [i,x] of [244,299].entries()){
            const weight=part(i?'right':'left',x,155,{r:[0,.55,-1.6,.62,-1,.93,-.2,0].map(v=>v*(i?-1:1)),delay:.034*i})
            skin(weight,'M'+[x,173]+'C'+[x+12,175,x+7,207,x,210,x-8,206,x-12,176,x,173]+'Z',
                [x-8,175,x+5,186,'#974D17','#E9A254','#81340D'])
            for(let k=0;k<5;k++){
                const y=181+k*5
                detail(weight,'M'+[x-6,y]+'Q'+[x-4,y+3,x,y-2,x+4,y+3,x+6,y],null,'#E7AD67',.8)
            }
        }
        const second=part('seconds',273.5,107.15,{r:[[0,0],[.25,0],[.278,6.4],[.286,6],[.53,6],[.558,12.4],[.566,12],[.81,12],[.838,18.4],[.846,18],[1,18]],
            a:[0,.75,.85,.85,.84,.71,0]})
        line(second,'M267 112 L292 91','#A94722',.75)
        paint(second,oval(273.5,107.15,1.52),gold(272,106,2,3))
        patch('M260 65 L261 58 Q275 48 285 54 L286 70 L261 71Z','#10050A')
        const bird=part('bird',273,70,{x:[0,-2,1.6,3.6,2.2,4,.7,-1,0],
            y:[0,1,-.5,-1,0,-1,.65,0],sy:[1,.74,.98,1.19,.87,1.2,.7,.81,1],r:[0,-6,2,6,.8,4,-4,0]})
        skin(bird,'M261 65 Q267 62 270 57 Q278 47 281 58 C285 74 264 72 261 65Z',
            [269,53,279,70,'#E4FFF8','#8EE3D9','#409693'],'#387870',.45)
        detail(bird,oval(277.5,57.2,1),'#1C1716')
        const wing=part('wing',274,62,{r:[0,7,26,5,41,2,30,-5,22,3,0],sy:[1,.78,1.24,.86,1]},bird)
        skin(wing,'M261 64 Q265 64 273 60 C278 64 267 71 261 64Z','#9ADFE0','#4E8A87',.5)
        detail(wing,'M262 64 Q267 67 272 62 M266 66 Q270 66 273 63',null,'#F4FCF2',.45)
        for(let i of [-1,1]){
            const bill=part(i===1?'lower':'upper',280.3,58.5,{r:[0,0,4,29,0,27,1,0,0].map(v=>v*i)},bird)
            paint(bill,'M280 58.5 L281 '+(58.5+i*1.63)+' L284 '+(58.5+i*1.6)+'Z',gold(281,56,3,2),'#BF7D25',.4)
        }
        for(const [i,x,s] of [[0,261,-1],[1,286,1]]){
            const door=part(i?'oakR':'oakL',x,68,{sx:[1,.98,.37,.9,.36,1,.69,1],delay:i*.03})
            const path=s<0?'M246 75 L246 47 Q256 46 261 55 L261 75Z':'M286 75 L286 55 Q290 47 301 47 L301 75Z'
            patch(path,[x,72,x+14*s,53,'#6E3816','#A15C2C','#874416'])
            skin(door,path,[x,72,x+14*s,53,'#975022','#E59242','#CE7B38'],'#884218',.59)
            detail(door,'M'+[x+8*s,70]+'L'+[x+6*s,55]+'Q'+[x+12*s,60,x+7*s,62,x+s,55,x+6*s,55],
                '#F2B766','#F6C87B',.51)
        }
    },
    typecase({describe,part,paint,skin,line,detail,oval,patch}) {
        describe('五个圆键依次压下，字杆飞起，在纸上敲出一串心形。扳柄回车，夹着花的信纸向上送出。','击键','留下心印','回车',[.177,.58,.85])
        const pink='#FEB2BC',dark='#231A16'
        const sheet=[245,31,261,110,'#FFF2DC','#F9ECDD','#F9EADD','#D8C9B7']
        const poppy=[260,55,266,73,'#E72D0D','#BE1811','#7E0C03']
        const beats=[.124,.238,.336,.491,.578]
        const rail=[[0,0]]
        for(let i=0;i<beats.length;i++){
            rail.push([beats[i]+.01,-3.6*i],[beats[i]+.055,-3.6*(i+1)])
        }
        rail.push([.712,-18],[.82,1.2],[.85,0],[1,0])
        patch('M211 28 L311 28 L312 97 L211 97Z',pink,-117,0)
        const carriage=part('carriage',262,100,{x:rail})
        const paper=part('paper',262,100,{y:[[0,0],[.725,0],[.817,-14],[.86,-13],[.91,-13],[1,0]],
            r:[[0,0],[.71,0],[.792,.71],[.85,-.12],[1,0]]},carriage)
        paint(paper,'M215 29.6 L308 29.6 L311 117 L212 117Z',sheet)
        skin(paper,'M215 29.6 L308 29.6 L310.5 96.3 L212.8 96.3Z',sheet)
        detail(paper,'M263 66 Q266 72 262 77 Q260 83 263 89',null,'#886027',.7)
        const flower=part('blossom',263,65,{r:[[0,0],[.33,1],[.43,-3],[.51,0],[.69,0],[.813,13],[.88,-5],[1,0]]},paper)
        skin(flower,'M253 64 C251 60 257 58 262 56 Q270 53 274 63 Q276 73 265 74 L262 70 Q252 76 252 65Z',poppy)
        for(let i=0;i<7;i++){
            const a=i*Math.PI*2/7,x=263+5.6*Math.cos(a),y=65+4.78*Math.sin(a)
            detail(flower,oval(x,y,4.9,4.36),i%2?'#DC3620':'#C71A0F','#EA5925',.32)
            detail(flower,'M263 65 L'+[x,y],null,'#93330C',.38)
        }
        detail(flower,oval(263,65,3.32),dark,brass,.72)
        for(let i=0;i<5;i++){
            const d=beats[i],x=261.8+i*3.6
            const heart=part('imprint'+i,x,105,{a:[[0,0],[d,0],[d+.015,.99],[.883,.96],[.956,0],[1,0]]},paper)
            paint(heart,'M'+[x,106]+'C'+[x-3,104,x-1.38,102.4,x,103.8,x+1.38,102.4,x+3,104,x,106]+'Z','#AE2323')
        }
        paint('root','M205 97 L318 97 L318 105 L205 105Z',[240,97,240,105,'#F5E6D7','#FCEDDF','#D4C4B1'])
        const roll=part('roller',262,101,{x:rail.map(([d,x])=>[d,x*.51])})
        paint('root','M202 99 L322 99 L322 102 L202 102Z',silver(237,98,0,4))
        for(const x of [226,302]) {
            paint(roll,'M'+[x-4,98]+'L'+[x+4,98,x+4,103,x-4,103]+'Z',
                [x,98,x,103,'#221514','#73665A','#131317'])
        }
        skin('root','M199 105 L232 105 L257 104 L263 104 L292 105 L329 105 L329 118 L199 118Z','#241B16')
        detail('root','M220 114 L259 111 L305 114',null,'#BF2216',3.24)
        for(const path of ['M196 107 L229 107 L220 118 L196 118Z','M290 107 L328 107 L328 118 L298 118Z'])detail('root',path,[220,108,221,118,'#BCDFB7','#8CB384'])
        skin('root','M256 111 L256 105 L259 102 L261 107 L262 107 L265 102 L268 105 L268 116 L257 117Z',
            silver(257,109,9,0),'#231915',.38)
        for(const [i,[x,y,hx]] of [[235.5,145.5,236],[275.2,154.2,278],[245.4,164.7,248],[296.4,145.5,288],[262.2,175,262]].entries()) {
            const d=beats[i],pulse=[[0,0],[d-.047,0],[d-.009,1],[d+.004,1],[d+.041,0],[1,0]]
            patch(oval(x,y+.74,4.85,3.61),'#2C221A')
            const press=part('key'+i,x,y,{y:pulse.map(([t,n])=>[t,n*3.55])})
            skin(press,oval(x,y+.83,4.61,3.64),silver(x,y-3,0,6.9),'#64504A',.49)
            detail(press,oval(x,y-.64,4.26,2.31),dark,'#FFF8E4',.4)
            const lever=part('hammer'+i,261.8,122,{r:pulse.map(([t,v])=>[t,(hx-262)*2.82*(1-v)]),
                sy:pulse.map(([t,v])=>[t,.51+v*.49]),a:pulse.map(([t,v])=>[t,Math.min(1,v*1.73)])})
            line(lever,'M262 125 L262 106','#403433',1.61)
            line(lever,'M262.2 125 L262.2 106','#DBBA9E',.88)
            paint(lever,'M260 104 L264 104 L264 108 L260 108Z',silver(260,105,4,1),ink,.46)
        }
        const handle=part('lever',195,91,{r:[[0,0],[.691,0],[.749,21],[.835,-4],[.92,0],[1,0]]})
        patch('M158 112 L159 101 L184 89 L198 87 L197 94 L185 95 L185 97 L168 112Z',pink,-93,0)
        skin(handle,'M161 110 C161 99 177 102 195 89 L197 92 Q174 99 167 109Z',silver(177,97,1,5),dark,.4)
        detail(handle,'M164 106 Q166 103 175 101 L195 90',null,cream,.53)
    },
    sewing({describe,part,paint,skin,line,detail,oval,patch}) {
        describe('脚踏机的手轮渐渐加速，曲柄带动机针。针尖离布时，送布牙才把红格布往前送一格。','起针','走线','收针',[.166,.47,.84])
        const iron='#361609',metal=[313,87,339,105,'#58200A','#9F5C1F','#DD9A47','#501A08']
        const angle=t=>2*Math.PI*5*(t-Math.sin(t*2*Math.PI)/(2*Math.PI))
        patch('M335 125 L353 126 L354 137 L333 137Z',[329,124,352,132,'#4F1F0D','#421605','#3C1907'],1,-11)
        paint('root',oval(328.5,106.5,13.64,32.7),[312,100,339,110,'#180906','#250E02','#3E1704'],'#8E4816',1.35)
        // Form a tilted circle by projecting the whole rotating spoke set, not by rotating an ellipse.
        const projection=part('wheelPlane',328.5,106.5,{sx:.412})
        const wheel=part('wheel',328.5,106.5,{r:t=>angle(t)*180/Math.PI},projection)
        let path=''
        for(let i=0;i<6;i++){
            const a=i*Math.PI/3+Math.PI*.21
            const p=(d,w=0)=>[328.5+Math.cos(a)*d-Math.sin(a)*w,106.5+Math.sin(a)*d+Math.cos(a)*w]
            path+='M'+p(3,-6)+'Q'+p(8,-2)+','+p(27,-2)+'L'+p(32,-4)+','+p(32,4)+'Q'+p(12,1)+','+p(3,6)+'Z'
        }
        paint(wheel,path,metal,'#D58B37',.58)
        line('root',oval(328.5,106.5,13.84,32.3),'#B0601F',1.31)
        line('root','M341 117 Q338 137 329 138 Q325 139 321 135','#8B480F',2.7)
        line('root','M341 117 Q338 137 329 138','#E49238',.76)
        skin('root',oval(329.2,106,5.1,7.12),gold(326,99,3,11),iron,1.11)
        const a0=.976
        const crank=part('crank',335.3,130.5,{x:t=>12.1*(Math.cos(angle(t)+a0)-Math.cos(a0)),
            y:t=>29*(Math.sin(angle(t)+a0)-Math.sin(a0))})
        skin(crank,'M334 126.9 L344 126.4 Q354 126.4 352 131.7 Q351 138 342 134 L333 133Z',
            [341,126,342,135,'#48200E','#CD8042','#5D2108','#270A01'],'#6D370D',.47)
        detail(crank,oval(335,130.5,1.52,3.42),gold(335,126,0,7))
        const spool=part('spool',286,70,{sx:t=>1+.035*Math.sin(angle(t)),y:t=>-.28*Math.sin(angle(t))})
        skin(spool,'M280.7 58 L293.5 58 L293.5 81 L280.7 81Z',
            [281,65,294,65,'#771D0B','#FF4913','#8A1104','#500400'])
        let winding=''
        for(let i=0;i<13;i++)winding+='M281 '+(59+i*1.66)+'L293 '+(58+i*1.66)
        detail(spool,winding,null,'#BD2C0C',.36)
        const thread=part('thread',230,82,{sy:t=>1+.093*Math.sin(angle(t)-.37)})
        line(thread,'M281 66 Q248 78 231 82 Q218 84 207 83','#DC490C',.42)
        const cotton=part('cotton',210,163,{x:t=>-2*(1-Math.cos(t*2*Math.PI))+.44*Math.sin(angle(t)),
            y:t=>.78*(Math.cos(angle(t))-1),r:t=>1.3*Math.sin(t*Math.PI*2)})
        const fabric='M114 200 Q135 180 149 180 Q164 176 170 170 Q181 160 194 165 L216 167 C195 167 209 202 189 202 Q167 211 114 200Z'
        skin(cotton,fabric,[174,166,188,202,'#D69465','#A33B1D','#E28656','#A44224','#F7A36C'])
        let checks=''
        for(let i=0;i<7;i++) {
            const x=125+i*10.2,y=201+(i<=4?i:4-i)
            checks+='M'+[x,y]+'Q'+[x+9,y-17,x+19+(6-i)*2,184-Math.min(i,4)*4.4]
        }
        detail(cotton,checks,null,'#AFFCC897',4.51)
        detail(cotton,'M125 193 Q155 199 196 193 M141 185 Q155 189 199 184 M164 176 Q178 174 203 178 M180 168 L208 171',null,'#ADFFD2A1',4.12)
        const sew=part('seam',207,167,{sx:t=>.02+.98*t,a:[0,.7,1,1,.9,.71,0]},cotton)
        line(sew,'M206 167 Q191 167 178 173 M176 174 L173 175 M172 176 L169 177','#FFF4AD',.53)
        patch('M203 137 L216 137 L216 157 L202 157Z','#210C01',-29,0)
        const needle=part('needle',207.4,148,{y:t=>3.92*(Math.cos(angle(t))-1)})
        skin(needle,'M203 136 L212 136 L212 146 L216 147 L216 151 L208 151 L208 156 L206 156 L206 151 L204 150Z',
            [203,141,214,143,'#743309','#DA9449','#59260E','#C07822','#5D2410'])
        line(needle,'M206.5 152 L206.5 166',cream,.73)
        detail(needle,'M203 148 L214 148',null,'#F4BB75',1.22)
        const tension=part('tension',205,157,{sy:t=>1-.48*(1-Math.cos(angle(t)))*.5})
        line(tension,'M205 145 L205 156 L207 163','#FF7319',.4)
        const toe=part('presser',207,159,{y:t=>.55*(Math.cos(angle(t))-1)})
        skin(toe,'M206.7 154 L209 154 L209 162 Q215 167 201 166 L201 163 L204 163 L204 160 L206 160Z',gold(204,158,2,8),iron,.6)
    },
    wheel({describe,part,paint,skin,line,detail,oval,patch}) {
        describe('陶轮旋起，木篦沿湿泥向上收坯。瓶肩站直，细颈拉长，泥浆的亮纹绕着瓶身转过。','起轮','修肩','收口',[.166,.454,.695])
        const cobalt=[230,21,321,121,'#021E85','#041F80','#021C79','#061B71']
        const clay=[221,99,330,102,'#C95427','#EB844E','#C65D30','#A33C16','#6D180A','#4D160B']
        const thin=[256,39,295,39,'#C25225','#E97545','#B2461C','#6B1D12','#47150B']
        const clayEdge=[276,17,277,24,'#D97552','#FAB086','#902C17']
        patch('M240 15 L311 15 L309 70 Q341 99 332 124 L360 117 L360 161 L329 166 L316 165 Q271 162 237 173 Q209 129 221 96 L246 73Z',cobalt,-163,0)
        patch('M296 167 L316 158 L362 147 L362 167 L325 171 L297 168Z',cobalt,-185,-15)
        skin('root','M321 171 Q338 172 348 180 L345 182 Q334 180 319 179Z',[328,169,329,187,'#74371B','#AF6031','#512311'])
        const disc=part('wheel',273,181,{sy:.167})
        const spinning=part('spin',273,181,{r:t=>720*(t-Math.sin(Math.PI*t*2)/(2*Math.PI))},disc)
        for(let i=0;i<6;i++){
            let a=i*Math.PI/3+.34
            let p=(d,r)=>[273+r*Math.cos(a+d),181+r*Math.sin(a+d)]
            paint(spinning,'M'+p(0,71)+'Q'+p(.22,72)+','+p(.48,71)+'L'+p(.32,69)+'Z',i%2?'#B4FFBD82':'#926E3F1E')
        }
        const body=part('throw',276,178,{sx:[1,1.025,1.04,1,.978,.986,1],
            sy:[1,.94,.865,.93,1.01,1.024,1.01,1]})
        skin(body,'M245 178 Q247 174 244 168 C212 132 210 109 247 80 Q259 68 259 58 L294 58 C296 80 330 85 330 118 Q332 144 303 174 L305 179 Q283 184 245 178Z',clay)
        detail(body,'M225 110 C239 100 257 74 263 63 L269 64 Q268 110 248 152 L239 145Z',
            [242,78,257,156,'#00F6B279','#48F9D7C2','#00F8A571'])
        const neck=part('neck',276,65,{sx:[1,1.04,1.16,.95,1.01,.937,1],sy:[1,.87,.75,1.03,1.14,1.02,1]},body)
        skin(neck,'M247 22 Q261 28 259 63 Q279 67 295 61 Q291 37 307 22Z',thin)
        const mouth=part('lip',277,22,{sx:[1,.94,.85,1.02,1.25,1.04,1],sy:[1,1.25,1,1.11,.92,1]},neck)
        skin(mouth,oval(277.5,21.6,30.56,3.32),clayEdge,'#C95A32',.46)
        detail(mouth,oval(277,21,27.8,2.11),[255,20,299,22,'#79240F','#9D3516','#CC6237'])
        const glaze=part('rimGlint',277,22,{x:[0,-19,3,-10,6,-8,0],a:[0,.8,.4,.95,.73,1,0]},mouth)
        line(glaze,'M280 22 Q289 22 294 21','#FFE1CF',.63)
        let spiral=''
        for(let j=0;j<17;j++){
            const y=63+j*6.77,w=[17,19,24,31,39,45,50,52,54,54,53,51,47,43,39,33,29][j]
            spiral+='M'+[276-w,y]+'Q'+[275,y+8,276+w,y-2]
        }
        detail(body,spiral,null,'#8C792A14',.84)
        let coil=''
        for(let y=32;y<64;y+=5)coil+='M260 '+y+'Q276 '+(y+3)+' 293 '+(y-1)
        detail(neck,coil,null,'#B16A2F1B',.73)
        paint(body,'M295 178 Q305 146 326 139 Q321 157 302 177Z',
            [302,151,316,159,'#662013','#5A170E','#55170C'])
        for(let i=0;i<4;i++){
            const x=[264,251,242,249][i],y=[58,89,117,139][i]
            const glint=part('wet'+i,x,y,{x:t=>[8,17,17,13][i]*Math.sin(t*Math.PI*4-i*.43),
                a:t=>Math.pow(Math.max(0,Math.cos(t*Math.PI*4-i*.43)),.7)*Math.sin(Math.PI*t)*.84,
                sx:[.57,1,.67,1,.52]},i?body:neck)
            let glints=''
            for(let k=0;k<5;k++)glints+=oval(x-2+k%2*2.44,y-4+2*k,2.53+k%3,.28+k%2*.19)
            paint(glint,glints,'#BCFFE6D4')
        }
        const hand=part('wrist',360,138,{x:[0,4,7,5,0],y:[0,-5.5,-22,-29,-13,-4,0],
            r:[0,1,9,7,-3,0],sx:[1,.95,.83,.9,1]})
        const skinTone=[341,124,348,139,'#EE9E69','#C75A2D','#90361A','#5F230D']
        skin(hand,'M327 143 Q347 123 360 119 L360 137 L339 146 L330 152Z',skinTone)
        paint(hand,'M331 144 L342 134 L339 150 L327 153Z','#893719')
        const rib=part('rib',331,151,{r:[0,-3,4,11,1,-6,0],sx:[1,.93,.83,.97,1]},hand)
        skin(rib,'M298 176 Q315 139 338 142 Q344 164 298 176Z',[311,151,326,166,'#D68247','#93441C','#632A14'],'#CE773A',.5)
        detail(rib,'M307 167 Q318 152 333 147 M320 161 L330 155',null,'#CC7645',.42)
        skin(hand,'M329 161 Q323 158 331 153 L360 134 L360 151 Q334 164 329 161Z',
            [343,143,350,155,'#FB9B58','#BF5935','#7A2E17'])
        detail(hand,oval(333,156.8,4,2.64),'#EA9263','#923517',.51)
        // A thread of slip curls off the turning foot as the rib comes away.
        const shaving=part('slip',218,176,{x:[0,0,-3,-9,-21],y:[0,0,8,34,44],r:[0,0,40,96,148],
            a:[0,0,.71,.97,0],delay:.22})
        line(shaving,'M221 176 C213 179 211 186 216 186 C222 186 222 180 217 181','#DB754F',1.62)
    },
    cinema({describe,part,paint,skin,line,detail,oval,patch}) {
        describe('老放映机带片起转。送片盘越转越快，收片盘逐渐放慢，齿孔掠过导轮，镜头透出一道暖光。','开机','走片','收光',[.136,.425,.756])
        const goldLeaf=[229,60,231,112,'#EFCC91','#F9E9BE','#F0D390','#E3A35E']
        const dark='#0B2022',copper='#AE6230'
        const start=t=>t-Math.sin(t*2*Math.PI)/(2*Math.PI)
        const time=t=>start(t)*.41+.59*(3-2*t)*t*t
        for(const [i,x] of [231,315.4].entries()){
            const y=85.8,r=38.49
            const disk=part('reel'+i,x,y,{r:t=>-360*(2*time(t)-(i?-1:1)*.24*Math.sin(Math.PI*time(t)))})
            skin(disk,oval(x,y,r),goldLeaf,'#C87940',.77)
            detail(disk,oval(x,y,r-1.32),null,'#FCDDA6',.4)
            const arcs=[]
            for(let k=0;k<5;k++){
                const a=k*2*Math.PI/5-Math.PI/2
                const u=x+22*Math.cos(a),v=y+22*Math.sin(a)
                detail(disk,oval(u,v,11.24),dark,'#B36F39',.56)
                // Circular film layers only show in the inner portion of each cut-out.
                const xy=(rad,da)=>[x+rad*Math.cos(a+da),y+rad*Math.sin(a+da)]
                for(let j=0;j<7;j++){
                    const radius=12+j*2.06
                    const span=Math.acos((radius*radius+484-106)/(2*radius*22))
                    arcs.push('M'+xy(radius,-span)+'Q'+xy(radius*(2-Math.cos(span)),0)+','+xy(radius,span))
                }
            }
            detail(disk,arcs.join(''),null,'#846E4A',.54)
            const edge=part('edge'+i,x,y,{r:t=>-360*time(t),a:[.02,.48,.18,.54,.12,.44,.1]})
            line(edge,'M'+[x-36,y+10]+'Q'+[x-42,y-19,x-15,y-34],'#FFECCD',1)
            skin('root',oval(x,y,6.12),gold(x-5,y-6,6,9),ink,.58)
            detail('root',oval(x+1,y+1,3.12),dark)
            detail('root',oval(x,y,2.15),gold(x,y,2,1))
        }
        const film=[[[218,122],[233,141]],[[234,137],[293,132]],[[296,136],[307,123]]]
        film.forEach(([[x,y],[x2,y2]],i)=>{
            const len=Math.hypot(x2-x,y2-y),dx=(x2-x)/len,dy=(y2-y)/len
            line('root','M'+[x,y]+'L'+[x2,y2],'#E2B060',2.05)
            const holes=part('teeth'+i,x,y,{x:t=>dx*2.6*(-.5+.5*Math.cos(10*Math.PI*time(t))),
                y:t=>dy*2.6*(-.5+.5*Math.cos(10*Math.PI*time(t)))})
            let path=''
            for(let p=3;p<len-.4;p+=2.86)path+='M'+[x+p*dx,y+p*dy]+'L'+[x+(p+.88)*dx,y+(p+.88)*dy]
            line(holes,path,'#40271C',1.18)
        })
        for(const [i,x,y,r] of [[0,234.2,140.7,3.73],[1,292.4,136,3.64],[2,256.7,158.1,6.61],[3,244.6,164,4.14]]){
            const pin=part('sprocket'+i,x,y,{r:t=>time(t)*360*(i<2?4:2)})
            skin(pin,oval(x,y,r),gold(x-r,y-r,r,2*r),copper,.6)
            line(pin,'M'+[x-.58*r,y]+'L'+[x+.58*r,y],'#74391C',.92)
        }
        const iris=part('iris',206,157.6,{sy:[1,.89,1.19,1.07,.87,1],a:[0,.2,.63,.73,.69,.75,.7,.74,.83,.56,0]})
        paint(iris,'M206 152 L145 144 L145 174 L206 164Z',[148,165,206,161,'#00FFF2A3','#28FFF1B5','#DEFFCF63'])
        paint(iris,oval(206.5,157.6,1.32,8.8),'#FFFBE3')
        const barrel=part('focus',211,157,{x:[0,-3.72,-1,-2,-1.1,0]})
        skin(barrel,'M206 149 L213 149 L214 166 L205 166Z',gold(209,149,1,17),'#7D4524',.57)
        detail(barrel,oval(206,157.6,1.43,8.91),dark,brass,.53)
        const flash=part('flare',206,157,{sx:[.4,.9,.35,.68,.56,1,.7,.93,.36],a:[0,.55,.51,.7,.54,.71,0]},barrel)
        paint(flash,star(206,157,7.3),'#FFF6CE')
    },
    squeezebox({describe,part,paint,skin,line,detail,oval,patch}) {
        describe('手风琴随三拍子呼吸。风箱从中间一折折合拢，贝母钮与琴键交替按下，重拍时琴身向上一提。','吸气','合箱','再展开',[.177,.39,.7])
        const pink=[179,66,298,191,'#FDD1C4','#FED6CA','#FED3CA','#FACCC1']
        const red=[197,71,228,194,'#87170C','#D12B1C','#AE1511','#7C130D']
        const bone=[197,94,203,100,'#FFFEDE','#FFE8BC','#E49E7B']
        patch('M162 89 Q166 64 244 52 L316 47 L357 61 L338 199 L299 198 L229 199 L186 199Z',pink)
        patch('M188 194 Q274 185 337 198 L329 203 Q249 198 188 202Z',[245,194,245,203,'#FDD2C8','#FBCEC4','#DA776E'])
        paint('root',oval(263,206,74,6.27),[259,199,259,213,'#FBC3BD','#942634','#73101A','#B43443'])
        const action=[0,-.155,.08,.94,.36,-.16,.12,.74,.02,-.157,0]
        const root=part('lift',258,190,{y:[0,-5,-2,-3,-6,-2,-3,-3,-2,-5,0]})
        // Each fold opens about the same virtual hinge. Radial thickness stays unchanged.
        const fan=(name,fraction)=>part(name,258,282,{r:action.map(k=>k*(6.85-12*fraction))},root)
        const bass=fan('bass',0),treble=fan('treble',1)
        const coords=[[207,77,237,192],[215,72,240,193],[224,68,245,193],[233,65,249,193],[242,62,254,193],[251,61,258,194],[260,60,262,194],[269,59,265,195],[278,59,269,195],[289,58,273,195]]
        for(let i=0;i<9;i++){
            const [x,y,u,v]=coords[i],[x2,y2,u2,v2]=coords[i+1]
            const p=fan('fold'+i,(i+.5)/9)
            const leaf=part('pleat'+i,(x+x2)/2,(y+y2)/2,{axis:Math.atan2(x-u,v-y)*180/Math.PI,
                sx:action.map(k=>1.14-k*.44)},p)
            skin(leaf,'M'+[x-1,y,x+3,y-5,x2+1,y2,u2+1,v2,u,v,u-1,v-4]+'Z',
                [x,y,x2,y,'#2C0E11','#430F11','#AB3823','#220F0D'])
            line(leaf,'M'+[x+3,y-4]+'L'+[u+.75,v],i%3?'#AA4D2B':'#EFB585',.78)
        }
        const left='M170 100 Q166 79 205 74 L238 193 Q192 207 188 182Z'
        skin(bass,left,red,'#721510',.78)
        detail(bass,'M196 77 L228 193 M206 79 L234 189 M180 97 Q180 88 189 91 Q188 85 199 89 M195 179 Q205 192 218 180',
            null,'#F3AC65',.94)
        detail(bass,'M201 93 Q208 107 209 116 L201 103 M222 166 Q214 150 218 146 L224 155 M208 132 Q210 136 213 136 L214 127 L217 132Z',cream)
        const right='M289 61 C294 45 326 58 348 63 Q354 65 353 73 L335 193 Q333 201 325 201 L270 195Z'
        skin(treble,right,red,'#891809',.83)
        detail(treble,'M314 64 L347 70 L330 195 L295 190Z','#FFECCC','#8D291E',1.5)
        let whites=''
        for(let i=1;i<17;i++)whites+='M'+[314-1.14*i,64+7.44*i]+'L'+[347-1.14*i,70+7.44*i]
        detail(treble,whites,null,'#994728',.42)
        detail(treble,'M282 188 L301 59 M304 92 Q295 99 295 110 L290 99 M293 127 Q299 126 296 119 L292 127 Q288 133 293 134 M287 155 L292 141 L294 151 M285 182 L290 169 L290 179',
            null,cream,1.25)
        for(const [p,x,y] of [[bass,214,201],[treble,306,203]]) {
            skin(p,oval(x,y,5.4,5),gold(x-5,y-4,6,10),'#6B291A',.72)
        }
        const press=[[0,1],[.1,1],[.14,.61],[.18,1],[.48,1],[.54,.66],[.61,1],[1,1]]
        for(let i=0;i<14;i++){
            const col=i%3,row=Math.floor(i/3),x=181.5+col*7.69+2.9*row,y=112+row*10.4+(col===1?-6.72:col===2?-3.6:0)
            const p=[1,6,11].includes(i)?part('bass'+i,x,y,{sy:press,delay:i*.021},bass):bass
            detail(p,oval(x,y,3.14,3.44),[x-1,y-3,x+1,y+3,'#FFF9DE','#FFDEB0','#CE9171'],'#822413',.73)
            if(p!==bass){
                skin(p,oval(x,y,3.02,3.19),bone)
                const pressLight=part('reflection'+i,x,y,{a:press.map(([t,a])=>[t,2*(1-a)]),delay:i*.021},p)
                paint(pressLight,oval(x,y,3.1),'#FFFDEB')
            }
        }
        for(const [i,[x,y]] of [[314,71],[313,79],[311,92],[310,101],[309,110],[306,124],[305,133],[303,146],[301,155],[300,162],[298,177],[297,186]].entries()){
            const p=i%3===1?part('piano'+i,x,y,{axis:7,sy:press,delay:i*.026},treble):treble
            if(p!==treble)paint(treble,'M'+[x-1,y-3,x+20,y,x+19,y+5,x-1,y+3]+'Z','#D9B794')
            const key='M'+[x-1,y-2.8,x+20,y-.33,x+19,y+4.4,x-1,y+2.09]+'Z'
            if(p!==treble)skin(p,key,ink)
            else detail(p,key,ink)
        }
    },
    tinbot({describe,part,paint,skin,line,detail,oval,patch}) {
        describe('发条转动，小铁人歪头醒来。手肘带着小钳子挥了两下，眨眼后，弹簧天线才停下来。','上弦','打招呼','眨眼',[.165,.398,.733])
        const blue=[191,96,331,107,'#97D4F0','#94D3EF','#91D0EE']
        const shell=[249,53,268,109,'#FF6140','#E22915','#9F150D','#BB2119','#550B08']
        const steel=[308,103,333,135,'#63432C','#FFDF9A','#94734F','#D2B78D','#523923']
        const warm=[246,72,268,108,'#FEF8E8','#F0E0C6','#E6CFB0','#B19371']
        const shadow='#612415'
        patch('M219 85 Q224 68 233 66 Q243 51 260 50 L267 12 L286 10 L280 50 Q299 56 302 74 L310 89 L296 109 L239 105Z',blue,-171,0)
        patch('M176 85 L185 70 Q218 66 214 99 L221 111 L219 127 L198 119 L190 101 Q176 97 178 85Z',blue,-103,0)
        patch('M296 121 L315 115 L317 99 L342 100 L342 149 L317 151 L297 136Z',blue,-180,0)
        patch('M300 132 L316 133 L327 167 L326 184 L297 182 L296 137Z',blue,-178,0)
        paint('root','M242 98 L289 101 L288 109 L243 106Z','#39221A')
        const key=part('windUp',300,125,{sy:t=>.103+.897*Math.abs(Math.cos(Math.PI*4*Math.min(1,t/.73))),
            x:[0,1.4,.1,1.3,.2,1.2,.8,0],axis:-1})
        skin(key,'M300 122 L312 121 L312 131 L300 132Z',steel,'#634B38',.55)
        skin(key,'M312 122 Q317 121 318 113 C318 100 338 101 338 115 Q335 125 338 133 C342 148 319 150 318 136 Q317 131 312 131Z',
            steel,'#66401F',.57)
        detail(key,oval(328,115,4.67),blue,'#5B402D',.91)
        detail(key,oval(328,135,4.67),blue,'#5B402D',.91)
        detail(key,'M318 117 Q320 103 332 106 M318 135 Q319 143 325 144',null,cream,.73)
        const other=part('secondArm',298,127,{r:[0,-4,8,-12,2,-7,5,-1,0]})
        skin(other,'M295 127 L301 124 L310 139 L304 145 L293 133Z',warm,shadow,.4)
        const lower=part('wristR',307,142,{r:[0,8,-21,6,-11,13,-4,0]},other)
        skin(lower,'M301 145 Q301 136 309 139 Q317 142 317 158 L304 161Z',warm,shadow,.45)
        skin(lower,'M302 156 L318 153 L318 161 L304 162Z',[303,156,318,161,'#8C1007','#E5361A','#8A1607'],shadow,.46)
        skin(lower,'M306 180 C295 174 298 160 311 160 C323 160 328 174 314 181 Q312 179 315 174 C318 165 301 164 307 174Z',[304,163,310,182,'#7F1703','#EE2B19','#95210E'],shadow,.5)
        detail(lower,oval(307.6,142,2.56),steel,shadow,.63)
        detail(lower,oval(311,164,2.37),steel,shadow,.57)
        const nod=part('nod',264,104,{y:[0,2,-.4,1,-.8,.46,-.9,1,0],
            r:[0,7,-10,-13,-7,2,-5,8,-3,0],x:[0,-1,1,-.5,0]})
        const spring=part('spring',269,51,{r:[0,-17,25,-8,14,-13,12,-16,9,-7,3,0],
            sy:[1,.81,1.08,.89,1.06,.89,1],delay:.052},nod)
        const antenna='M269 51 Q274 48 270 47 C262 42 281 49 272 43 C262 38 282 45 273 39 C263 34 282 41 274 35 C265 30 281 37 274 31 L275 27'
        line(spring,antenna,'#573521',1.01)
        line(spring,antenna,'#EBD2A6',.35)
        skin(spring,oval(276.8,22.4,6.46),[273,17,280,28,'#BFFAFF','#2088B0','#064066'],'#22546B',.5)
        detail(spring,oval(275.2,19.9,1.2),'#FFFFFF')
        skin(nod,'M263 54 L264 49 L275 49 L276 54Z',steel)
        for(const [x,y] of [[229,82],[300,90]])skin(nod,oval(x,y,6.38,11.4),shell,shadow,.62)
        skin(nod,'M231 88 Q234 48 270 52 Q301 55 299 89 Q296 108 286 106 L238 100 Q229 99 231 88Z',shell,shadow,.64)
        detail(nod,'M260 53 L278 53 L274 71 L256 69Z',warm)
        detail(nod,'M235 75 Q239 61 252 57 M283 62 L290 69',null,'#FFAF86',1.24)
        const front='M236 86 Q236 67 254 69 L278 72 Q296 75 288 94 Q286 104 273 101 L247 98 Q237 97 236 86Z'
        skin(nod,front,warm,'#6B4A35',1.1)
        for(const [i,x,y] of [[0,248.4,82.6],[1,278.3,85.9]]){
            const open=[[0,1],[.046,.08],[.089,.08],[.161,1],[.683,1],[.731,i?.84:.054],[.76,i?1:.08],[.807,1],[1,1]]
            paint(nod,oval(x,y,7.55,7.74),i?'#E2CFB5':'#EFE3D2')
            const eye=part('glass'+i,x,y,{sy:open,axis:6},nod)
            skin(eye,oval(x,y,6.9,7.11),[x-3,y-6,x+2,y+6,'#281914','#704F3D','#170D10','#212121'],'#755137',.75)
            detail(eye,oval(x-1.8,y-2.6,1.62),'#FFFCED')
            detail(eye,oval(x+1.7,y-3.4,.78),'#FFF9E8')
        }
        const arm=part('shoulder',226,119,{r:[0,-8,7,19,8,14,2,-2,0]})
        skin(arm,'M210 111 L224 115 L221 126 L206 121Z',
            [217,112,215,124,'#FFF2DA','#E3C499','#987956'],'#775332',.51)
        const elbow=part('elbow',209.8,116.4,{r:[0,-4,9,28,-19,26,-17,17,4,-4,0],delay:.09},arm)
        skin(elbow,'M196 105 L208 100 Q220 119 210 121 Q202 121 196 105Z',
            [200,107,213,112,'#CA9D6C','#FAEACC','#AD8050'],shadow,.52)
        skin(elbow,'M193 101 L207 95 L210 101 L196 107Z',
            [196,104,206,98,'#9C1C10','#EA4123','#922417'],shadow,.55)
        for(const [x,y] of [[209.8,116.4],[205.5,108]])detail(elbow,oval(x,y,2.3),silver(x-2,y-2,3,4),shadow,.54)
        const palm=part('hand',199,96,{r:[0,-7,5,-12,8,-13,9,-4,7,0],delay:.11},elbow)
        skin(palm,'M187 80 Q183 93 195 91 Q206 88 197 80 L196 75 C213 75 212 99 196 100 C183 100 178 87 187 80Z',shell,shadow,.76)
        detail(palm,'M186 82 L184 87 M198 77 L203 80',null,'#FFE1D8',1.12)
        detail(palm,oval(198.4,95,2.23),silver(197,93,3,4),shadow,.41)
        skin('root','M219 131 Q215 115 226 109 L234 110Z',[218,114,226,120,'#B01303','#FF5133','#7B1209'],'#722413',.72)
        const wink=part('glint',201,72,{a:[0,.1,.05,1,.03,.89,.15,0],
            sx:[.11,.08,.15,1,.3,.86,0],sy:[.43,.25,.07,.89,.12,1,.1]},palm)
        paint(wink,star(201,72,5.1),'#FFFCE0')
    },
    mobile({describe,part,paint,skin,line,detail,oval,patch}) {
        describe('两级铜杆绕悬点转动。太阳先荡出去，月牙侧过身，星星和小砝码先后回到平衡。','偏转','交错','平衡',[.213,.468,.745])
        const wire='#84391F'
        const paper=[186,68,344,79,'#F6E4CC','#F3DFC7','#ECD8BD','#EBD6BD']
        // The wall also contains the still shadows of the pendants, so replace the whole
        // swept area with a single uninterrupted sample of paper grain.
        const wall='M178 0 L360 0 L360 240 L178 240Z'
        patch(wall,paper,-178,0)
        paint('root',wall,[178,110,360,110,'#00EDCC99','#1A9A7347'])
        line('root','M270.5 0 L270.5 39','#8E6844',.5)
        const oscillate=(t,turns,offset=0)=>Math.sin(Math.PI*t)*Math.sin(2*Math.PI*t*turns+offset)
        const main=t=>4.3*oscillate(t,1.51,-.53)
        const upper=t=>5.4*oscillate(t,1.72,1.43)
        const lower=t=>6*oscillate(t,1.91,-1.3)
        const frame=part('copperBow',270.4,39.7,{r:main,sx:t=>1-.1*oscillate(t,.5)})
        const arc='M239 42 Q254 37 270 40 Q303 47 321 78 Q342 114 324 151 Q316 169 301 182'
        const reflected=part('bowShade',270,40,{x:19,y:17},frame)
        for(let k=1;k<4;k++)line(reflected,arc,'#0A764423',k*1.3)
        line(frame,arc,wire,1.29)
        line(frame,arc,'#913411',.57)
        line('root',oval(270.4,38,1.34,2.95),wire,.51)
        const high=part('topBeam',321,78,{r:upper,sx:t=>1-.22*oscillate(t,.5)},frame)
        const low=part('balance',324,151,{r:lower,sx:t=>1-.17*oscillate(t,.5)},frame)
        line(high,'M210.5 57 Q260 62 321 78',wire,1.1)
        line(low,'M241.5 163 L324 151',wire,1.05)
        const moon='M275 103 C301 109 298 148 263 138 C283 139 292 114 275 103Z'
        const wheel=(x,y,r1,r2,n)=>Array.from({length:n*2},(_,i)=>{
            const a=Math.PI/n*i,r=i%2?r2:r1
            return (i?'L':'M')+[x+r*Math.sin(a),y-r*Math.cos(a)]
        }).join('')+'Z'
        const shapes=[
            ['sun',210.5,57,100,high,wheel(210.5,100,19.1,9.2,16),gold(195,85,21,36)],
            ['moon',278,69.2,123,high,moon,[273,101,286,140,'#122965','#215C9D','#183365']],
            ['star',241.4,163,181.8,low,wheel(241.4,182,5.8,2.8,5),'#B92314'],
            ['counter',291,155.3,201.8,low,oval(291,201.8,7.51,12.96),'#261D1B']]
        const draw=[]
        for(const [i,[name,x,y,b,parent,path,fill]] of shapes.entries()){
            const sway=part(name+'Cord',x,y,{r:t=>-main(t)-(i<2?upper(t):lower(t))+12*oscillate(t,1.92+i*.11,.86-i*.68)},parent)
            const flat=part(name+'Plate',x,b,{sx:t=>1-(.38+.094*i)*Math.abs(oscillate(t,1.31,.32*i)),
                r:t=>(i===0?34:i===2?23:7)*oscillate(t,1.73,-.38*i)},sway)
            // Move each shadow with its own pendant. Three translucent silhouettes soften the edge.
            const shadow=part(name+'Shadow',x,b,{x:17,y:18,sx:.91,sy:.93},sway)
            for(let j=0;j<3;j++)paint(shadow,oval(x,b,[9.8,6.3,3.3,6.2][i]+j*2,[10,12.5,3.3,11][i]+j*1.9),'#1071503A')
            draw.push(()=>{
                line(sway,'M'+[x,y]+'L'+[x,b-(i===0?16:i===1?18:i===2?4:12)],'#8E6844',.44)
                line(sway,oval(x,y,1.12,1.15),wire,.45)
                skin(flat,path,fill,i===1?'#173967':'#81311B',i===3?.24:.38)
                if(i===0) {
                    detail(flat,oval(x,b,9),gold(205,95,10,14),'#C26B0D',.62)
                    detail(flat,'M203 93 L206 97 L208 96 L207 92Z','#FFE289')
                }
                if(i===1)detail(flat,'M275 103 Q305 118 279 140 Q303 125 275 103','#5E8FC0')
                if(i===3)detail(flat,'M290 191 Q286 202 290 212',null,'#664A36',.59)
            })
        }
        draw.forEach(fn=>fn())
    },
    glassrose({describe,part,paint,skin,line,detail,oval,patch}) {
        describe('琉璃花由内向外舒展。花尖悬着的水珠拉长、坠下，左叶接住它，轻颤两次才停。','舒瓣','珠落','叶颤',[.244,.534,.687])
        const night='#280018',amber='#FF8D26',golden='#FEBD4C'
        const fire=[247,52,259,117,'#5D020F','#CE250B','#98060A','#FF6C00','#FFED4C']
        const red=[260,80,277,122,'#66011C','#B4000B','#C22C02','#FF9C02','#FEEE8C']
        const green=[238,147,229,177,'#420B0D','#311816','#676022','#1E1A09','#BAA530']
        patch('M191 90 L211 45 L260 35 L278 9 L319 18 L338 39 L339 94 Q327 105 300 107 L277 125 L227 130 L222 141 L206 141 L205 102 L224 102Z',night,-179,0)
        patch('M191 172 Q188 146 243 149 Q260 150 268 195 L246 183 L217 169 L205 156Z',night,-164,0)
        patch('M282 171 Q300 112 343 110 Q353 153 308 162Z',night,-181,0)
        const left=part('leafL',266,187,{r:[[0,0],[.43,.5],[.56,0],[.606,-5.7],[.685,3.1],[.766,-1.98],[.856,.8],[1,0]]})
        const right=part('leafR',282,167,{r:[0,2,-6,2,-2,0],delay:.086})
        skin(left,'M195 169 C199 148 246 144 259 168 L268 192 C261 171 251 186 218 163 Q201 154 195 169Z',green,'#D8983C',.46)
        detail(left,'M197 163 Q222 144 264 179 M210 157 Q228 168 242 169 M234 166 L230 157',null,'#BA913B',.59)
        skin(right,'M279 178 C297 143 307 136 333 125 Q342 119 339 113 Q344 114 332 139 C326 165 296 148 279 178Z',
            [301,133,321,157,'#1B1B0E','#546526','#131A0A','#967F20'],'#D39437',.41)
        detail(right,'M284 165 Q329 147 339 122 M304 155 Q314 150 320 139',null,'#C8852E',.53)
        paint('root','M256 116 Q278 119 302 105 L289 118 L286 132 Q267 122 259 126Z',
            [277,116,282,130,'#FFC400','#80651C','#1A1005'])
        const bloom=part('bloom',279,119,{x:[0,.23,1,.21,0],y:[0,-.82,.24,-1,0],r:[0,-.47,1.2,-.46,0]})
        const petals=[
            [280,98,11,'M242 81 Q249 40 276 31 Q287 27 288 24 C295 17 311 33 303 53 L298 99Z',
                'M257 54 Q267 36 281 31 L288 25 Q300 18 303 41'],
            [277,107,-16,'M199 88 Q205 61 242 71 L267 106 L239 105 C216 110 220 79 199 88Z',
                'M200 85 Q214 65 248 97'],
            [279,106,14,'M281 111 L296 74 Q313 40 332 50 C314 55 339 96 291 112Z',
                'M295 96 Q314 45 331 50 M302 105 Q322 87 321 66'],
            [264,110,-9,'M253 105 Q221 77 232 54 Q243 32 269 44 L289 93Z',
                'M245 92 Q222 59 244 45 Q252 39 267 43'],
            [267,103,6,'M242 77 Q243 45 273 41 C284 38 284 54 298 75 L289 93 L264 104Z',
                'M246 56 Q272 29 282 51 Q289 66 297 72'],
            [255,96,-13,'M243 94 Q238 73 236 58 Q248 43 266 50 Q274 61 270 83 L250 99Z',
                'M241 58 Q242 76 262 66 Q276 48 254 53 C244 57 253 61 261 58'],
            [280,109,11,'M249 100 C240 72 277 69 272 46 Q281 62 298 77 Q294 111 262 114Z',
                'M251 94 C246 77 276 66 273 51 M283 66 L292 77']]
        paint(bloom,'M229 76 Q235 30 278 50 L310 75 L285 113 L246 109Z',fire)
        for(const [i,[x,y,rotation,path,edge]] of petals.entries()) {
            const p=part('petal'+i,x,y,{r:[0,-.42*rotation,.25*rotation,rotation,.87*rotation,.4*rotation,0],
                sy:[1,.97,1.04,.95,1],delay:.018*(6-i)},bloom)
            skin(p,path,i%2?red:fire,'#F96822',.43)
            detail(p,edge,null,i%2?amber:'#FFB476',.7)
        }
        const face=part('cup',286,110,{r:[[0,0],[.113,3.3],[.328,-3],[.474,-5.3],[.594,-4.8],[.766,-2.6],[1,0]]},bloom)
        skin(face,'M215 129 C203 122 211 104 229 106 C249 99 257 75 292 76 Q311 80 291 107 Q279 129 251 126 C239 125 224 111 215 129Z',red,'#F46420',.74)
        detail(face,'M215 128 C219 102 237 121 255 95 Q272 79 294 77 C268 87 253 118 235 114 Q221 115 215 128Z',
            [214,127,291,80,'#FF5D1A','#FFBE8D','#AA0509','#FFD68C'])
        detail(face,'M221 112 Q220 108 234 105 M263 122 Q295 122 295 90',null,golden,.68)
        detail(face,oval(273.2,101.1,2.7),'#AF3A02','#FFDE67',.59)
        const glint=part('sun',288,80,{x:[0,-17,-31,-48,-56],y:[0,4,14,24,32],a:[0,.85,.41,.96,0]},face)
        paint(glint,star(288,80,5.6),'#FFFBD9')
        const drop=part('drop',215.5,127,{sy:[[0,1],[.312,.8],[.46,1.25],[.489,.72],[.536,.64],[.581,.15],[.764,.05],[.856,.41],[1,1]],
            x:[[0,0],[.46,0],[.581,1.72],[.708,0],[1,0]],y:[[0,0],[.448,0],[.497,4.4],[.533,11],[.57,18],[.588,22],[.771,0],[1,0]],
            a:[[0,1],[.545,1],[.577,0],[.854,0],[1,1]]},face)
        skin(drop,'M215.5 127 Q222 139 215.5 139 Q209 139 215.5 127Z',
            [212,131,219,137,'#F2A336','#5F210B','#FFE497'],golden,.47)
        paint(drop,oval(214.2,137,.91,.56),cream)
        const bead=part('bead',216,154,{x:[0,0,0,-3,-7,-8],y:[0,0,0,-4.9,0,1],
            a:[[0,0],[.554,0],[.58,1],[.747,.92],[.853,0],[1,0]]},left)
        paint(bead,oval(216,154,2.3,2.14),'#A95915','#F8F3A2',.54)
        paint(bead,oval(215.4,153.2,.65),cream)
    },
    marblepath({describe,part,paint,skin,line,detail,oval,patch}) {
        describe('一颗红弹珠沿三道木轨逐渐加速，两次转弯，在出口拨动小风轮，跳进接球碗。','下坡','转向','拨轮',[.17,.505,.793])
        const wall='#FAD8AB',maple=[175,189,207,189,'#B95214','#F5B974','#F8DC96','#E59E60']
        const warm='#FFEBBD'
        patch('M311 40 Q311 21 331 27 L334 40 L313 46Z',wall,-98,-12)
        paint('root','M308 39 L334 33 L334 41 L308 46Z',
            [319,35,320,43,'#F9DAAE','#DE9A5D','#DA925E','#FDE2B2'])
        patch('M176 159 L188 153 L206 153 L214 165 L211 181 L207 192 L180 192 L175 179Z',wall,-57,0)
        skin('root','M190 154 L190 142 L207 139 L207 157 L194 158Z',wall)
        detail('root','M191 159 Q192 141 208 136 L209 143 Q199 144 198 158Z',maple,warm,.58)
        detail('root','M201 150 L207 145 L204 160Z','#AD5914')
        paint('root','M183 165 L185 165 L188 191 L183 193Z',
            [182,166,190,166,'#EA5D13','#AE3E11','#BC5318'])
        paint('root','M207 154 L215 154 L215 181 L209 182Z','#DD8855')
        // The channels have slopes -0.22, +0.19 and -0.20. Let gravity accelerate
        // each run and make both turnarounds behind the orange end pieces.
        const path=[
            [0,322.4,36.3,0],[.055,317,37.4,-36],[.128,293,42.7,-192],[.19,255,51.15,-431],
            [.24,217,59.5,-670],[.25,212,64,-711],[.275,213,77,-725],[.292,223,78,-654],
            [.369,251,84,-476],[.423,279,89.4,-294],[.48,317,96.8,-43],[.494,321,101,-7],
            [.518,318,110,-34],[.536,309,113.2,-84],[.605,278,119,-286],[.651,246,125.55,-498],
            [.704,207,133.6,-756],[.729,196,139.2,-823],[.752,193,149,-865],
            [.796,191.7,169,-946],[.826,194,190,-984],[.849,196,182,-1000],[.865,197,184,-1011],
            [.9,196,197,-1046],[1,196,197,-1046]]
        const pos=(i,k)=>path.map(p=>[p[0],p[i]-k])
        const red=[315,29,328,45,'#AF1E0B','#D61907','#980800','#650400']
        const drawBall=(group,n)=>{
            const mark=part('roll'+n,322.4,36.3,{r:pos(3,0)},group)
            paint(group,oval(322.5,44.6,9.1,2.28),'#54511410')
            paint(group,oval(322.4,36.3,9.19),red,'#8E1400',.34)
            line(mark,'M316 38 Q316 33 321 31','#5DEC604D',1.05)
            paint(group,oval(319.3,32.8,1.67,1.94),'#FFF1E4')
            paint(group,oval(321.2,33.5,.64),'#D79479')
        }
        // Each lip is drawn after the marble, only while it is behind that lip.
        const run=(i,t0,t1)=>{
            const marble=part('run'+i,322.4,36.3,{x:pos(1,322.4),y:pos(2,36.3),
                a:[[0,i?0:1],...(t0?[[t0,0],[t0+.002,1]]:[]),[t1,1],[t1+.002,0],[1,0]]})
            drawBall(marble,i)
        }
        run(0,0,.264)
        const lip=(p,c)=>{skin('root',p,c);line('root',p.split(' L').slice(0,2).join(' L'),warm,.66)}
        lip('M221 68 L336 41 L336 45 L221 72Z','#278B8E')
        detail('root',oval(329,50,4.35),'#FFCC28','#AE601D',.47)
        run(1,.264,.51)
        lip('M220 88 L322 106 L322 112 L220 94Z','#FCB21A')
        skin('root','M206 72 Q206 67 222 66 L222 103 L207 101Z','#F45316')
        detail('root',oval(214.1,76.1,4.26),'#FCBE0A','#BC4707',.51)
        run(2,.51,.9)
        lip('M208 145 L315 121 L316 125 L208 149Z','#368E8F')
        skin('root','M315 106 L327 109 L327 132 L315 135Z','#F75310')
        detail('root',oval(321.3,115.5,4.18),'#FCC831','#C24510',.47)
        const vane=part('vane',194.3,172.5,{r:[[0,0],[.749,0],[.78,-41],[.82,-120],[.882,-246],[.949,-337],[1,-360]]})
        for(let i=0;i<4;i++) {
            const a=(i-.5)*Math.PI/2
            const p=(d,r)=>[194.3+Math.cos(a+d)*r,172.5+Math.sin(a+d)*r]
            const w='M194.3 172.5 L'+p(-.45,17.8)+'Q'+p(0,20.1)+','+p(.45,17.8)+'Z'
            paint(vane,w,[...p(.43,11),...p(-.44,17),'#E48911','#FFC236','#F9DA50'],'#BF690C',.44)
        }
        paint('root',oval(194.3,172.5,3.11),'#FFB814','#B66B0A',.58)
        const catchCup=part('cup',194.4,210.5,{r:[[0,0],[.815,0],[.837,-2.6],[.866,1.7],[.91,-1.12],[.958,.51],[1,0]]})
        skin(catchCup,'M175 196 Q194 202 214 196 L214 209 Q193 213 175 209Z',maple,'#CA7123',.43)
        detail(catchCup,'M176 196 Q194 201 214 196',null,warm,1.12)
        const ready=part('next',322.4,36.3,{y:[[0,-26],[.845,-26],[.94,.3],[.966,-2],[1,0]],
            a:[[0,0],[.844,0],[.896,1],[1,1]]})
        skin(ready,'M315 43 C308 29 328 19 331 35 L331 40Z',red)
        detail(ready,oval(319.5,32.4,1.6,1.8),cream)
    },
}
