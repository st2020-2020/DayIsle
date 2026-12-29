// 城记，按画面里的木作、机械与角色，分别标明受力点。
export default {
    istanbul({describe,part,patch,paint,skin,detail,line,oval}) {
        describe('码头上的橘猫拨动蓝玻璃，爪子稍稍收回。视线追着护符，尾梢又扫了一下。','拨珠','收爪','甩尾',[.19,.37,.71])
        const paper='#ffefcf'
        patch('M207 0 L213 0 L212 55 Q231 69 221 96 L190 99 Q184 69 206 59Z',paper,-122,0)
        patch('M211 86 L229 85 Q245 112 259 112 L262 138 Q232 136 211 99Z',paper,-172,0)
        part('cord',210.3,-1,{r:[[0,0],[.04,1],[.195,14],[.355,0],[.476,-5],[.622,8.2],[.792,-2.6],[.925,1.2],[1,0]]})
        line('cord','M210.4 -3 L209 61','#9d1d0d',1.92)
        line('cord','M210 -2 L208.65 60','#f15b2c',.55)
        part('glass',209.4,60,{r:[0,2,-3,6,-4,3,0],sx:[1,.97,.79,1,.84,.96,1]},'cord')
        const blue=[193,68,221,91,'#062a7a','#166ce2','#0b3390','#031c58']
        paint('glass','M191 83 C192 60 216 52 221.3 72 C227 93 199 108 191.6 88Z',blue,'#042974',.7)
        for (const [x,y,r,c] of [[208.7,79.6,7.6,'#fff3d8'],[208.7,79.6,5.1,'#68c5cd'],[209,79.8,2.4,'#142443'],[209,67.4,1.4,paper],[209,58,2.1,'#ab2009']]) paint('glass',oval(x,y,r,r*1.16),c)
        line('glass','M195 74 Q197 69 203 65 M197 91 Q202 96 208 94.8','#97aee9ff',.87)
        line('glass','M209 66 Q212 65 209 57','#ad1e0b',1.68)
        const coat=[230,103,242,128,'#f5b555','#f28d15','#bb5607','#e89b3b']
        part('arm',259,124,{r:[0,-5,-12,10,-2,-7,6,-3,0]})
        skin('arm','M242 124 Q239 110 249 112 L259 113 L262 137 Q244 133 242 124Z',coat)
        part('forearm',248,122,{r:[[0,0],[.04,-6],[.23,9],[.38,24],[.484,8],[.553,-7],[.72,19],[.91,4],[1,0]]},'arm')
        skin('forearm','M220 97 L225 89 Q235 95 251.5 117 Q253 125 245 131 Q230 113 220 97Z',coat)
        detail('forearm','M237 120 Q244 115 244 109 M244 127 Q251 124 249 114',null,'#a23c06',2.9)
        part('toes',225,97,{r:[0,-13,9,23,3,-14,17,6,0],delay:.027},'forearm')
        skin('toes','M215.7 91.3 Q218 85.4 225 89.6 L231 96 L226 105 Q213.5 100 215.7 91.3Z',[221,88,219,101,'#fff1cc','#eda858','#b24608'])
        detail('toes','M218 97 Q216 89 223 90 M221 98 Q219 92 226 93',null,'#ac4a0d',.61)
        part('eye',256,81,{sy:[[0,1],[.33,1],[.36,.04],[.398,1],[.78,1],[.812,.1],[.86,1],[1,1]]})
        paint(null,'M252 83 Q255 72 260 81 L257 85Z','#cf6920')
        paint('eye','M253 83 Q254 73 260 80 Q257 86 253 83Z','#9fbc4d','#492719',.6)
        part('iris',256,81,{x:[0,-1,.6,-.76,.1,0]},'eye')
        paint('iris',oval(255.8,81,1.19,2.17),'#24201c')
        paint('iris',oval(256.7,80,.57),'#ffffff')
        patch('M314 107 Q308 70 349 77 L352 98 L329 98 L330 104 L354 126 L359 151 L350 176 L343 181 L341 146 L331 123Z',paper,-210,0)
        part('tail',341,179,{r:[0,-2,-6,-1,2,-4,-7,0]})
        const stripe=[335,122,353,127,'#ee942c','#a73c0b','#feaf39','#bf4703']
        skin('tail','M341 178 Q348 146 335 129 L345 121 Q367 149 345 180Z',stripe)
        part('curl',341,127,{r:[0,-8,-14,-4,3,-11,-22,-2,0],delay:.06},'tail')
        skin('curl','M335 130 C325 118 316 118 313 102 Q319 93 327 99 Q328 107 346 121 L348 128Z',stripe)
        part('tip',320,103,{r:[0,-7,-28,0,8,-9,-35,0],delay:.113},'curl')
        skin('tip','M314 106 C306 73 356 69 349 94 L346 96 Q333 80 326 106Z',[327,79,331,102,'#d9690c','#ffa627','#923207','#e98413'])
        detail('tip','M319 85 L326 93 M333 79 L335 88 M340 80 L338 88',null,'#9c3b09',2.6)
    },

    montmartre({describe,part,patch,paint,skin,detail,line,oval}) {
        describe('左手压低风箱，折页从肩带边依次收紧。右手在琴键间跳跃，两次长音之间轻轻换气。','合琴','舒展','第二拍',[.21,.43,.69])
        const sky='#ffcca8',dark='#31191b',cuff=[320,82,312,125,'#f8d6bf','#f9d3a7','#a56557']
        patch('M302 82 L311 81 L333 85 L336 119 L326 132 L319 140 L305 138.2 L303 128Z',sky,-162,0)
        paint(null,'M273 81 L310 80 Q317 85 323 110 L311 124 L302 131 L273 127Z',cuff,dark,.38)
        paint(null,'M275 124 Q300 120 305 135 L283 132 L270 129Z','#291819')
        const pulse=[0,2,14.8,6,1.8,8,11,16.2,5,1,0]
        // Each fold slides along the rail by its own fraction of the travel.
        const fold=(i,top)=>[top?271.5+i*3.85:275.1+i*2.44,top?80.6+i*(i*.029):127+i*.48]
        const mid=(a,b,y)=>[(a[0]+b[0])*.5,(a[1]+b[1])*.5+y]
        for(let i=0;i<12;i++){
            const a=fold(i,true),b=fold(i,false),c=fold(i+1,true),d=fold(i+1,false)
            const g=part('reed'+i,...a,{x:pulse.map(v=>-v*i/12)})
            const u=mid(a,c,1.85),v=mid(b,d,1.08)
            paint(g,`M${a} L${u} L${c} L${d} L${v} L${b}Z`,[...a,...b,'#e38c34','#ffcd68','#ee8817','#99430e'],dark,.63)
            paint(g,`M${a} L${u} L${v} L${b}Z`,'#a04a0a')
            line(g,`M${c} L${d}`,'#ffe3a0',.64)
        }
        const bass=part('bass',318,85,{x:pulse.map(v=>-v),r:[0,-1.2,1,0,.7,-1,1,0,.5,0,0]})
        skin(bass,'M318.2 83.7 L329.5 86.5 Q333.3 87.2 333.2 94 L333.5 107 Q339.3 119 325 128 L317 138.8 L302.3 133Z',[315,85,330,132,'#e7311f','#951519','#5b0c11','#b52d20'],dark,.88)
        detail(bass,'M321 90 L330 92 L317 131 L309 128Z','#7c2021',dark,.4)
        let buttons=''
        for(let col=0;col<4;col++)for(let row=0;row<12;row++)buttons+=oval(320+col*2.2-.84*row,98-col*.6+2.38*row,.74)
        detail(bass,buttons,'#ffe8bc')
        const flesh=[237,98,236,114,'#ffbf88','#cf7247','#ac5337']
        detail(bass,'M333 108 Q329 102 319 104 L318 107 L326 109 L317.6 108 L318 110 L325 113 L318.7 112 Q319 117 328 121 Q336 122 333 108Z',flesh,dark,.5)
        const ivory=[246,94,254,109,'#ffe2bb','#ddac82','#fff3ce']
        paint(null,'M243 92 L258.3 91 L260 114 L244.4 115Z',ivory)
        for(let i=0;i<7;i++) {
            line(null,`M244 ${95+i*3.28} L259 ${93.5+i*3.28}`,dark,.45)
            if(i!==3)line(null,`M251 ${93+i*3.28} L258 ${92.2+i*3.28}`,'#20181a',1.44)
        }
        paint(null,'M218 112 Q225 96 241 95 L244 95 L244 111 Q232 101 226 115Z',cuff)
        part('wrist',219,111,{r:[0,4,-9,1,8,2,-6,3,-5,5,0]})
        skin('wrist','M220 115 Q213 103 230 98 L244 95 L244 109 L232 106Z',flesh,dark,.43)
        const notes=[
            'M243 96 L249.7 94.6 L250 96 L246 98Z',
            'M242 97 Q253 97 254 101 Q252 102 242 100Z',
            'M242 100 L252.8 103 Q256 104.4 253 106 L242 104Z',
            'M241 103 L252 106 Q255 107 251 109 L241 105Z',
            'M241 105 L249.5 109 Q250 114 245 111 L240 108Z'
        ]
        for(const [i,path] of notes.entries()) {
            const finger=part('finger'+i,242,96+i*2.7,{r:[0,1,6.2,-5,2,7,-2,0],delay:i*.07},'wrist')
            skin(finger,path,[245,96+i*2.7,244,100+i*2.7,'#ffc08c','#e98a5b','#b85c37'],dark,.38)
        }
    },

    osaka({describe,part,patch,paint,skin,detail,line,oval}) {
        describe('小店屋檐上的机关蟹睁开眼，六条腿轮流抬起。两只大螯张开又咔哒合拢。','开步','合钳','挥螯',[.17,.47,.74])
        const dark='#01082a',gilt='#ffc853'
        // Mirror the red lacquer pincers. Legs below are asymmetric on the sign.
        for(const side of [1,-1]){
            const id=side>0?'port':'star',x=v=>side>0?v:548-v
            function shape(d) {
                let n=0
                return d.replace(/[0-9.]+/g,v=>n++%2?v:x(+v))
            }
            const glow=(a,b)=>[x(a),82,x(b),96,'#98150b','#ff4a08','#99210a','#ffab16']
            patch(shape('M208 110 L208 86 L230 60 L264 60 L264 84 L244 99 L241 118 L235 130 L233 136 L211 117Z'),dark,-177,0)
            const move=(arr)=>arr.map(v=>v*side)
            const lag=side>0?0:.115
            const arm=part(id,x(235),131,{r:move([0,-8,11,4,-8,9,-13,6,0]),delay:lag})
            skin(arm,shape('M214 116 L224 110 Q234 115 239 128 L233 135 Q221 130 214 116Z'),[x(219),123,x(231),116,'#ffa927','#f1460b','#b9120c','#ff9654'],gilt,.38)
            const hand=part(id+'Wrist',x(218.4),112,{r:move([0,-18,-31,-13,2,-9,-28,-7,0]),delay:lag},arm)
            skin(hand,shape('M212 113 Q203 98 223 79 Q232 83 236 90 Q237 102 221 111Z'),glow(210,229),gilt,.54)
            const hinge=move([0,-5,3,-2,6,8,-6,7,-1,0])
            const top=part(id+'Claw',x(228),84,{r:hinge,delay:lag},hand)
            skin(top,shape('M223 81 Q239 59 262 63 Q244 69 234 89Z'),[x(237),68,x(243),76,'#ff8a6e','#a31400','#ff9013'],gilt,.45)
            const jaw=part(id+'Thumb',x(235),92,{r:hinge.map(v=>-2.65*v),delay:lag+.02},hand)
            skin(jaw,shape('M235 89 Q252 86 262.5 76 Q255 91 231 102Z'),[x(249),83,x(252),94,'#ffe8ab','#ef6005','#ffb611'],gilt,.5)
            {
                const a=218.3,b=112.4
                paint(hand,oval(x(a),b,5.2),'#4c0d03','#f6830c',1)
                paint(hand,oval(x(a),b,2),[x(a),b-2,x(a),b+2,'#fff5ce','#812407','#e99c1c'])
            }
        }
        patch('M255 116 L252 103 L255 96 L263 96 L264 115Z M283 115 L283 98 L296 96 L294 116Z',dark,-111,0)
        for (const [p,x,y,s] of [['left',261,115,1],['right',285.6,115,-1]]){
            const eye=part(p,x,y,{r:[0,-31*s,13,2,-13,-32*s,22*s,-11,0],delay:.06})
            line(eye,`M${x} 116 L${x-3*s} 103`,'#d45f12',3.1)
            paint(eye,oval(x-3*s,103,4.36),[x-3*s,98,x-3*s,107,'#805441','#131225','#000005'],'#d76200',.43)
            paint(eye,oval(x-3*s-1,101,1.14),'#fff4ea')
        }
        patch('M171 124 L211 121 L231 140 L233 168 L202 187 L191 187 L171 149Z',dark,-130,0)
        patch('M313 137 L335 121 L359 123 L360 169 L343 186 L339 186 L337 182 L307 180 L307 151Z',dark,-196,0)
        const legs=[
            [231,143.6,201.5,128.2,174.8,152.5,1],[236,155,202.3,147.6,181,173.5,1],
            [244,163,209,163.6,193.4,186,1],[312,144,337.2,129.2,355,152.4,-1],
            [306,155,334.6,149,349.3,173.3,-1],[299,163,328.4,166.3,341,185.3,-1]
        ]
        for(const [i,[x,y,u,v,a,b,d]] of legs.entries()) {
            const lift=[0,17,-2,11,0,15,-1,0].map(r=>d*(i%3===2?r*.7:r))
            const up=part('leg'+i,x,y,{r:lift,delay:.041*i})
            const low=part('toe'+i,u,v,{r:lift.map(t=>-1.49*t),delay:.041*i+.021},up)
            const limb=[x,y-3.4,x,y+4,'#ff8e33','#bb1a01','#fe4100','#ffc82a']
            line(up,`M${x} ${y} L${u} ${v}`,limb,7.8)
            line(up,`M${x} ${y-2} L${u} ${v-2}`,'#ffad69',.66)
            paint(low,`M${u} ${v-3.5} Q${a-d*2} ${v+4} ${a} ${b} Q${a+4*d} ${v+11} ${u} ${v+4}Z`,[u,v,a,b,'#ad1208','#ee4500','#ffd561'],gilt,.5)
            paint(low,oval(u,v,3.8),'#8e2104','#fc8f0b',.52)
            paint(low,oval(u,v,1.64),'#fcb23b','#301804',.82)
        }
        // Retain the engraved mounting plate over the leg pivots.
        for(const [x,y] of legs) paint(null,oval(x,y,2.96),[x,y-3,x,y+3,'#e9862c','#250000','#d48210'],'#fa9726',.48)
    },

    marrakech({describe,part,patch,paint,skin,detail,line,oval}) {
        describe('手腕先压低壶嘴，再提壶拉起长长的茶线。薄荷被水柱打得轻颤，泡沫在杯口散开。','低斟','提壶','翻沫',[.258,.54,.775])
        const shade=[280,20,311,128,'#05271d','#021e19','#011d17']
        patch('M216 167 L216 88 L248 94 L244 27 L265 23 L279 47 L279 29 Q306 3 345 28 L340 58 L330 54 L321 112 L321 134 L273 143 L236 119 L222 110 L221 166Z',shade)
        const turn=[0,-2.7,-8,-5,3,6.45,2,4,0]
        const pour=part('hand',343,43,{r:turn})
        const shine=['#211c19','#936123','#fff7d8','#6c6257','#241815','#d49f60','#ffe3a7','#413521']
        const gold='#f7ba62',ink='#4c3215'
        const metal=[252,107,314,75,...shine]
        skin(pour,'M342 57 L325 46 L318 49 Q314 61 306 57 L291 51 L284 39 L281 39 Q280 33 295 21 Q301 11 345 31Z',[302,20,313,53,'#fbb374','#ce7536','#7e3c11','#5a2b09'],ink,.45)
        detail(pour,'M281 38 Q295 24 302 28 Q307 33 290 38 Q286 41 281 38Z',[295,27,298,38,'#ffd39c','#ca612c'])
        detail(pour,'M290 47 L300 39 M296 51 L307 42 M302 54 L310 47',null,'#682e0e',1)
        skin(pour,'M290 56 C264 35 320 19 316 59 Q311 70 321 75 L320 80 Q309 79 311 61 C318 30 278 35 293 55Z',[299,31,306,77,...shine],ink,.5)
        for(const [x,y] of [[284,136],[319,116],[252,30]])paint(pour,oval(x,y,2.23),[x-2,y-1,x+1,y+2,'#f9f2cc','#4d2e0d','#ad7127'])
        skin(pour,'M281 136 L276 127 L289 126 L286 136Z M312 114 L316 108 L320 116Z',[280,129,289,134,...shine])
        skin(pour,'M250 110 Q261 89 251 77 L287 61 Q289 68 299 70 C327 75 328 109 310 116 Q283 137 259 126Z',metal,ink,.7)
        skin(pour,'M250 78 Q243 77 250 65 L252 57 Q251 46 259 46 Q266 41 275 50 Q291 52 289 58 Q277 74 250 78Z',[262,47,275,76,...shine],gold,.46)
        skin(pour,'M255 49 L249 29 L252 27 L263 45Z',[252,28,259,46,...shine])
        skin(pour,'M267 126 Q249 134 239 111 Q234 100 220 106 Q225 87 247 102 Q256 109 263 105Z',[252,98,244,123,...shine],ink,.5)
        detail(pour,'M222 105 Q229 93 245 106 Q256 115 264 110 M247 74 Q272 69 286 54 M254 96 Q279 93 302 71 M267 124 Q294 132 315 107',null,'#ffe9be',1.12)
        detail(pour,'M222 105 Q223 99 230 96 Q227 104 222 105','#26160a')
        for(const [u,v,w] of [[291,104,10],[307,93,8],[275,109,8]]){
            detail(pour,oval(u,v,w,w*1.24),'#9a3e311a',gold,.55)
            detail(pour,`M${u} ${v+w} Q${u-13} ${v-5} ${u} ${v+1} Q${u+9} ${v-9} ${u} ${v+6} Q${u+4} ${v-7} ${u-3} ${v-9}`,null,'#ffedc6',.82)
        }
        patch('M221 151 L253 150 L254 166 L221 166Z',shade,-161,0)
        // The liquid has vertical acceleration in world space, irrespective of the wrist angle.
        const spout=turn.map(r=>r*Math.PI/180)
        const water=part('water',221,105,{
            x:spout.map(r=>122*(1-Math.cos(r))-62*Math.sin(r)),
            y:spout.map(r=>62*(Math.cos(r)-1)-122*Math.sin(r)),
            sy:spout.map(r=>(134-62*Math.cos(r)+122*Math.sin(r))/72),
            sx:[1,1.34,1.55,.9,.54,.18,.87,.49,1]
        })
        paint(water,'M220.8 104 L222.9 103.5 Q219.1 120 219.7 178 L218.7 178 Q218.3 118 220.8 104Z',[218,156,221,156,'#e3860a','#ffff93','#c48314','#efbb53'])
        const ripple=part('froth',220,178,{x:spout.map(r=>122*(1-Math.cos(r))-62*Math.sin(r)),sx:[1,2,1.3,2,1,.65,1.2,.96,1]})
        line(ripple,'M216 178 Q220 175 224 178','#f4efc9',1.4)
        for(let i=0;i<5;i++){
            const bubble=part('drop'+i,224,178,{x:[0,i*1.73-5,i*3-8,0],y:[0,-6-i,0,0],a:[0,.9,0,0],delay:.16+.085*i})
            paint(bubble,oval(224,178,.69),'#ffe693')
        }
        const mint=part('mint',235,168,{r:[0,-12,9,-7,11,-3,6,0],delay:.15})
        skin(mint,'M222 154 L233 156 L233 151 L238 155 L247 151 L244 162 L253 163 L235 169Z',[237,151,232,168,'#bdd440','#51740d','#1f4804'])
        detail(mint,'M235 168 L224 155 M235 167 L246 153 M235 168 L235 155',null,'#ecdf66',.48)
    },

    amsterdam({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('配重下沉，铁链牵着桥面抬起。红船从桥下穿过，船尾的浪花还未散去，桥面已轻轻落定。','牵链','过桥','落桥',[.24,.49,.835])
        const sky='#a0ddfa',white=[231,177,231,200,'#fffefe','#f7ede0','#e9e6da'],iron='#312f31'
        patch('M157 97 L285.2 97 L285.2 192 L278 201 L278 213 L157 213Z',sky,-147,-30)
        patch('M304 103 L353 103 L353 134 L316 134 L304 125Z',sky,-226,0)
        // Four-bar closure. Solve the counterweight pivot from the lengths
        // of the chain and the beam. The deck pin sits above its rotation axis.
        const d=Math.PI/180
        const travel=[0,2,15,34,41,41,41,40,28,10,.8,0,0]
        const hinge=[294.6,109.2], hook=[166.4,110]
        const samples=travel.map(r=>{
            const x=289.3-122.9*Math.cos(r*d)+3.8*Math.sin(r*d)-hinge[0]
            const y=193.8-122.9*Math.sin(r*d)-3.8*Math.cos(r*d)-hinge[1]
            const l=Math.hypot(x,y),b=Math.hypot(128.2,.8)
            const angle=Math.atan2(y,x)+Math.acos((b*b+l*l-80*80)/(2*b*l))
            const u=b*Math.cos(angle),v=b*Math.sin(angle)
            return [(angle-Math.atan2(.8,-128.2))/d,u+128.2,v-.8,Math.atan2(u-x,y-v)/d]
        })
        const beam=part('counter',...hinge,{r:samples.map(a=>a[0])})
        const deck=part('deck',289.3,193.8,{r:travel})
        const cable=part('chain',...hook,{x:samples.map(a=>a[1]),y:samples.map(a=>a[2]),r:samples.map(a=>a[3])})
        line(beam,'M163 112 L339 113','#3750735f',10)
        paint(beam,'M162 107 L341 107 L341 114 L162 113Z',[170,107,170,114,'#fffdfb','#fffcf0','#e0dacc'])
        skin(beam,'M321 114.3 L342 114.4 L342 122.6 L321 122Z',[323,115,323,122,'#fffdf5','#e0d7c4'])
        paint(beam,oval(337,111,1.13),'#fff4e0','#c0b39d',.35)
        line(deck,'M164 196 L288 196','#41425a63',9.8)
        skin(deck,'M162.6 190 L293 190 L293 198 L162.6 198Z',white,'#dfd3c0',.37)
        line(deck,'M170 178 L290 178 M170 185 L290 185','#fff6ea',2.35)
        for(let x=172;x<287;x+=23)paint(deck,`M${x-1.75} 178 L${x+1.75} 178 L${x+1.75} 199.5 L${x-1.75} 199.5Z`,white,'#c9b99d',.22)
        let links='',ties=''
        for(let i=0;i<10;i++){
            links+=oval(166.4,114+i*8.17,1.58,2.96)
            ties+='M166.4 '+(110+i*8.17)+'L166.4 '+(114+i*8.17)
        }
        line(cable,links+ties,iron,1.18)
        line(cable,links,'#76bfb993',.34)
        paint(cable,oval(166.4,110,1.75)+oval(166.4,190,1.75),iron)
        for(const [x,y] of [hinge,[289.3,193.8]]){
            const axle=part('pin'+Math.round(x),x,y,{r:travel})
            paint(axle,oval(x,y,3.72),'#fffefa','#b3afa1',.38)
            paint(axle,oval(x,y,2.12),iron)
            line(axle,`M${x-1.27} ${y} L${x+1.27} ${y}`,'#968a7b',.64)
        }
        patch('M14 197 L99 197 L99 223 L14 223Z',sky,100,-125)
        paint(null,'M13 220 L32 218.8 L42 221 L53 218 L67 220 L82 218 L93 220 L101 220 L101 228 L12 228Z','#0eb4bc')
        const launch=part('launch',64,223,{x:[[0,0],[.21,30],[.49,124],[.81,253],[.84,253],[.85,-108],[.87,-107],[1,0]],a:[[0,1],[.812,1],[.84,0],[.85,0],[.86,1],[1,1]]})
        const boat=part('hull',64,223,{y:[0,-1.1,.5,-.9,.8,-1.3,.56,-.7,0],r:[0,-3,2,-4,2,-2,2,0]},launch)
        skin(boat,'M38.4 214.4 L53 216 L53 208 L76.7 208 L76.7 215 L91 212 L85 225 L44 225Z',[61,208,61,224,'#fb9d47','#ffedc6','#eddbc0','#d92813','#ac1f0b'])
        detail(boat,'M57 212 L60 212 M63 212 L66 212 M69 212 L72 212',null,'#2c5e71',3.36)
        line(boat,'M40 216 Q64 224 90 214','#fff9da',1.27)
        paint(launch,'M17 225 Q23 222 27 224 Q32 221 35 224 Q41 219 46 224 Q55 221 59 225Z','#eefaff')
        paint(null,'M0 226 Q18 223 25 226 Q38 229 56 223 Q80 228 94 223 Q109 227 121 223 L132 226 L149 223 L177 227 L213 224 L240 226 L285 223 L283 227 L249 228 L218 226 L178 229 L149 226 L132 229 L106 226 L92 229 L54 225.5 L33 230 L0 228Z',[2,224,2,230,'#13b3ba','#079ea6'])
        skin(null,'M279 200 L360 200 L360 225 L279 225Z',[298,200,298,223,'#d0b09e','#8e6856','#ad6445','#85342a'])
        detail(null,'M279 206.5 L360 206.5 M279 211 L360 211 M279 216 L360 216 M279 221 L360 221',null,'#ddc8a4',.6)
    },

    london({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('夜色里金轮顺时针走过两格。座舱反向转动保持水平，河面接住每一束灯光。','离岸','升高','到站',[.2,.47,.78])
        const x=275.4,y=120.3
        const path=(angle,r)=>[x+r*Math.sin(angle),y-r*Math.cos(angle)]
        const u=Math.PI/6
        const ring=[254,62,289,183,'#ff9764','#da432d','#ffaf66','#d35741','#ffb942']
        const gradient=[268,57,274,187,'#27082b','#300831','#350b34','#491038','#862344']
        patch(oval(x,y,69.7,66.65),gradient)
        const turn=[0,2,8,15.5,23,30,37,44.5,52,58,60]
        const drum=part('wheel',x,y,{r:turn})
        let spokes='',frame='',dots=''
        for(let i=0;i<48;i++){
            const a=i*u/4
            frame+='M'+path(a,54.2)+' L'+path(a+u/4,59.3)+' L'+path(a+u/4,54.2)
            if(i%2===0){
                spokes+='M'+[x,y]+' L'+path(a,54.2)
                dots+=oval(...path(a,53.6),.6)
            }
        }
        line(drum,spokes,'#fd9755',.22)
        line(drum,frame,'#e66044',.47)
        line(drum,oval(x,y,54)+oval(x,y,59.65),'#7ecd3b3b',1.76)
        line(drum,oval(x,y,54)+oval(x,y,59.65),ring,.87)
        paint(drum,dots,'#ffcd76')
        const bright=[0,0,.97,.5,0,0]
        // A 60-degree index lands the wheel exactly two cabins further on.
        for(let i=0;i<12;i++){
            const [cx,cy]=path(i*u,63.2)
            const pod=part('pod'+i,cx,cy,{r:turn.map((v,j)=>-v+1.2*Math.sin(j*Math.PI/5+i*u)*Math.sin(j*Math.PI/10))},drum)
            paint(pod,oval(cx,cy,5.4,3.27),[cx,cy-3,cx,cy+3,'#fff4a8','#ffbd64','#76342e','#ffbf59'],'#ffe9aa',.34)
            line(pod,`M${cx-4} ${cy+1} L${cx+4} ${cy+1} M${cx-1.9} ${cy-2.65} L${cx-1.7} ${cy+.9} M${cx+1.9} ${cy-2.65} L${cx+1.7} ${cy+.9}`,'#fde4ab',.43)
            paint(pod,oval(cx-2.35,cy-1.5,1.17,.42),'#fffff2')
        }
        for(const d of [-1,1]){
            const foot=x+d*27.5
            skin(null,`M${x} 119 L${foot+d*3} 193 L${foot-d*3} 193Z`,[foot-3,193,foot+3,193,'#7d2732','#f8a241','#fb5535','#af2835'],'#ffac62',.65)
        }
        paint(null,oval(x,y,4.32),ring,'#ffa85b',.6)
        paint(drum,oval(x,y,2.76),[x,y-3,x,y+3,'#ffb354','#b92326'],'#ffc976',.4)
        paint(drum,oval(x+1,y-1,.8),'#fff0c5')
        for(let i=0;i<3;i++){
            const g=part('echo'+i,x,217,{x:[0,6,-3,4,0],a:bright,delay:i*.23})
            let ripples=''
            for(let j=0;j<10;j++)ripples+=oval(x+i*26-26+Math.sin(7*j)*6,209+2.7*j,11-j*.66,.41)
            paint(g,ripples,[0,209,0,235,'#deffce7e','#33ff564b'])
        }
    },

    himeji({describe,part,patch,skin,paint,detail,line}) {
        describe('第一阵风鼓起红鲤的鱼腹，折线传到分叉的布尾。蓝鲤跟着扬起，胸鳍翻出浅色的里衬。','迎风','扬尾','鱼鳍翻飞',[.17,.47,.79])
        const sky=[195,56,195,156,'#86b7d9','#96c0da','#a3c9df','#b2d1e4']
        patch('M150 66 L245 76 L289 53 L289 113 L267 114 L247 109 L215 112 L151 114Z',sky,-149,0)
        patch('M283 60 L306 56 L310 100 L289 112 L282 112Z',sky,-253,0)
        patch('M201 125 L268 126 L294 116 L310 118 L314 143 L299 154 L277 153 L232 151 L203 158Z',sky,-180,0)
        for(const small of [false,true]) {
            const tag=small?'azure':'rouge', cycle=(r)=>r.map(v=>small?v*.88:v)
            const k=small?.654:1
            // Each streamer starts at its own mouth ring. A pressure pulse
            // arrives latest at the two tapered tails.
            const i=small?.185:0
            const root=part(tag,small?307:295,small?129:79,{r:cycle([0,10,5,-2,8,11,0,-2,6,0]),delay:i})
            const waft=part(tag+'Hip',small?277:253,small?140:94,{r:cycle([0,7,-9,-4,12,0,-8,8,0]),delay:i+.068},root)
            const hues=small?['#324763','#5d7389','#1c354b']:['#cd3121','#e96643','#bf362d']
            const edge=small?'#223755':'#a63a2b',cream='#ffebcf'
            const base=small?[255,132,257,151,...hues]:[237,80,239,105,...hues]
            paint(null,small?'M301 119 L310 116 L315 139 L302 145Z':'M289 60 L309 56 L315 96 L291 104Z',base)
            const t=part(tag+'Stream',small?259:228,small?139:91,{r:cycle([0,13,-16,-4,17,6,-14,12,0]),delay:i+.131},waft)
            for(let n=0;n<2;n++){
                const fin=part(tag+'Point'+n,small?243:201,small?132+14*n:82+18*n,{r:cycle(n?[0,-18,4,-17,12,-8,22,0]:[0,23,-14,19,-11,20,-13,0]),delay:i+.165+n*.023},t)
                const basePath=small?(n?'M243 141 Q252 138 263 137 L262 144 L241 150Z':'M240 129 Q252 131 264 135 L262 141 L241 140Z'):
                    (n?'M196 94 Q220 89 231 88 L229 101 L197 109Z':'M197 72 L231 82 L229 92 Q196 94 196 86Z')
                const tipPath=small?(n?'M209 152 Q218 157 226 147 Q234 140 244 140 L244 149 Q236 151 229 150 Q213 156 209 152Z':'M205 134 Q211 136 216 132 Q224 125 244 129 L244 140 Q235 139 227 134 Q220 129 205 134Z'):
                    (n?'M167 109 Q173 107 179 102 Q189 94 201 92 L201 109 Q186 106 178 109 Q171 111 167 109Z':'M167 78 Q173 77 178 74 Q190 68 202 74 L202 91 Q195 90 190 83 Q183 77 176 79 Q171 80 167 78Z')
                skin(t,basePath,base,edge,.31)
                skin(fin,tipPath,small?[215,134,246,134,cream,cream,hues[1]]:[173,83,201,83,cream,'#ffd2b9',hues[1]],edge,.29)
                if(!small)paint(fin,n?'M165 109 Q171 108 179 102 Q174 110 165 109Z':'M165 77.5 Q171 79 179 73.8 Q174 79.8 165 77.5Z',[165,0,179,0,cream,'#f8c1a6'])
            }
            const trunk=small?'M256 135 Q267 135 278 127 L285 149 Q267 151 256 144Z':'M217 80 Q236 86 256 76 L264 109 Q250 110 233 102 Q221 100 217 104Z'
            skin(waft,trunk,base)
            const body=small?'M271 132 Q286 117 307 117 L313 139 Q298 152 277 151Z':'M247 81 Q265 60 289 58 L302 57 L311 99 Q277 112 252 109Z'
            skin(root,body,base)
            skin(null,small?'M306 118 Q300 135 315 143 L323 138 L317 117Z':'M303 57 Q295 84 314 96 L322 93 Q306 87 310 56Z',hues[0])
            detail(null,small?'M307 119 Q303 132 315 140':'M305 57 Q297 79 316 94 M300 58 Q294 83 311 96',null,cream,1.07*k)
            let scales=''
            for(let a=0;a<4;a++) for(let b=0;b<3;b++) {
                const x=small?281+a*7:259+a*11,y=small?133+b*6-2*a:82+b*10-3*a
                scales+=`M${x} ${y-k*4.6} Q${x-11*k} ${y} ${x} ${y+5*k}`
            }
            detail(root,scales,null,cream,k*1.24)
            const p=part(tag+'Fin',small?311:304,small?138:89,{r:cycle([0,-23,13,-16,9,-18,2,0]),sy:[1,.5,.82,1,.6,.9,1],axis:-31,delay:i+.036},root)
            skin(p,small?'M313 138 Q309 147 294 152 Q292 143 313 138Z':'M305 87 Q284 114 276 109 Q273 94 305 87Z',[small?298:283,0,small?312:304,0,cream,'#f8dbc4',hues[1]],edge,.43)
            detail(p,small?'M296 150 L310 139':'M278 107 L301 90 M282 106 L302 90',null,edge,.41)
        }
    },

    jaipur({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('木偶师交替提起左右两根丝线，手镯滑向肘关节。裙摆一层层荡开，金珠最后才落稳。','翻腕','换手','裙摆回旋',[.18,.47,.76])
        const sky='#fdcdbb',gold='#ffd25e',deep='#791728'
        patch('M183 172 L220 139 L230 136 L250 117 L296 119 L347 168 L347 196 L309 202 L279 211 L220 211 L185 190Z',sky,-180,0)
        patch('M185 66 L212 66 L226 0 L228 0 L214 74 L244 83 L243 96 L221 97 L187 82Z',sky,-145,0)
        patch('M305 96 L331 89 L322 0 L324 0 L333 86 L354 82 L355 96 L310 105 L303 104Z',sky,-243,0)
        const hem=[197,140,332,167,'#7c0513','#f75329','#990217','#e92411','#760615','#ee4324','#a00a12']
        const sash=part('silk',276,98,{r:[0,8,-3,-6,5,8,-3,0]})
        const tier=part('flounce',273,125,{r:[0,4,-7,4,2,-7,0],delay:.1},sash)
        const border=part('border',272,150,{r:[0,-6,8,-3,9,-5,0],delay:.13},tier)
        skin(border,'M199 160 L244 144 L311 139 L344 172 L333 188 Q257 230 185 178Z',hem,gold,.52)
        skin(tier,'M196 160 L233 133 L304 130 L333 157 Q288 195 196 160Z',hem,gold,.76)
        skin(sash,'M222 139 L268 97 L285 99 L316 141 Q283 163 222 139Z',hem,gold,.74)
        for(const [g,y,r,span,n] of [[sash,134,11,27,7],[tier,156,17,42,9],[border,177,23,57,12]]){
            let beads='',petals='',pleats=''
            for(let i=0;i<n;i++){
                const t=i/(n-1)*2-1,x=269+t*span,h=y+r*(1-t*t)*.71
                beads+=oval(x,h+6,1.7)
                pleats+=`M${x} ${h+3} L${x+2-4*t} ${h-10}`
                petals+=`M${x} ${h} Q${x-9} ${h-5} ${x} ${h-1} Q${x+8} ${h-7} ${x} ${h} Q${x-3} ${h-5} ${x+1} ${h-8}Z`
            }
            detail(g,pleats,null,'#617d0303',4)
            detail(g,beads,'#fff5c8',gold,.78)
            detail(g,petals,gold,gold,.46)
        }
        skin(null,'M239 85 L244 80 L248 84 L242 92 L239 93Z',[239,85,245,88,'#ffd07e','#a34915'])
        const pulse=[0,31,12,-13,9,38,0,-4,0]
        for(const [left,x,y,w,v,top] of [[true,238.6,89.4,214.4,83.2,226.6],[false,304.5,100.7,328.5,95.2,323]]){
            const id=left?'left':'right',d=left?1:-1
            const swing=left?pulse:[0,2,-7,-28,-46,-9,-19,-27,0]
            const delta=swing.map(theta=>{
                const t=theta*Math.PI/180,dx=w-x,dy=v-y
                return [x+dx*Math.cos(t)-dy*Math.sin(t),y+dx*Math.sin(t)+dy*Math.cos(t)]
            })
            const thread=part(id+'String',top,0,{r:delta.map(([px,py])=>Math.atan2(top-px,py)*180/Math.PI),sy:delta.map(([px,py])=>Math.hypot(top-px,py)/100)})
            line(thread,`M${top} -1 L${top} 100`,'#a25d26',.26)
            const arm=part(id,x,y,{r:swing})
            const wood=[x,y-3,x,y+4,'#ffc46c','#af5421','#efab46','#762710']
            skin(arm,left?'M238 87.3 Q239 94 234 93.7 L213 87 L216 78Z':'M304 97 L328 90 L330 99 L306 104Z',wood,'#9b450f',.44)
            paint(arm,oval(x,y,3.15),wood)
            paint(arm,oval(x,y,.9),'#451700')
            const wrist=part(id+'Hand',w,v,{r:[0,-22,4,15,-12,6,0].map(q=>q*d),delay:left?.057:.12},arm)
            skin(wrist,left?'M212 79 Q195 63 196.7 73 L190 70 Q187 82 212 84Z':'M331 91 Q337 85 347 84 L345 89 L353 85 Q353 96 333 96Z',wood,'#bc3f12',.38)
            detail(wrist,oval(w-d*10,v-5,2),'#c9320e')
            const bangles=part(id+'Bangles',w,v,{x:swing.map(r=>r*.066),delay:.036},arm)
            for(let i=-1;i<3;i++)paint(bangles,oval(w+i*2.44*d,v+i*.55,1.5,4.57),i%2?deep:'#146047',gold,.65)
        }
        const charm=part('tassels',278,100,{r:[0,7,16,-9,5,11,-13,4,0],delay:.05})
        paint(charm,oval(278,99,4.38),deep,gold,.94)
        for(let i=-1;i<2;i++){
            const x=279+i*3,h=113-Math.abs(i)*3
            line(charm,`M${x} 102 L${x+1} ${h}`,gold,.78)
            paint(charm,oval(x+1,h,1.6),[x,h-1,x,h+2,'#fffddd','#efc45c','#840d09'])
        }
    },

    dubai({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('猎隼俯身望向沙丘，迅速眨眼，昂起喙鸣叫。双肩舒展，长飞羽依次放松落下。','俯视','昂首','抖羽',[.185,.49,.68])
        const umber='#503526',deep='#241a17',ochre='#f8bd46'
        const feathers=[224,40,265,23,'#ffeed6','#ffdb9d','#6a4b39','#302929','#5f4939']
        patch('M210 11 L268 9 L279 43 L269 50 L231 49 L214 43Z',[220,8,220,45,'#f4c68a','#f8ce93'],-182,0)
        paint(null,'M233.8 54 Q234 27 255 27 Q268 24 281 46 L275 56 L249 58Z',[236,44,276,48,'#fff2d9','#ffdeab','#a87850','#503d31'])
        skin(null,'M233 59 L234 43 L246 41 Q268 47 276 39 L284 53 Q259 66 233 59Z',[236,47,278,47,'#ffedc7','#e6b684','#ab8055','#463934'])
        skin(null,'M258 32 Q272 29 283 47 L271 49Z','#4f4031')
        const turn=part('neck',253,46,{r:[0,-12,-26,-14,6,13,8,10,-6,2,0],x:[0,-4,-4,.5,2,0],y:[0,1,2,0,-1,0]})
        skin(turn,'M223 25 Q228 15 246 14 Q265 12 274 31 L279 44 Q269 52 258 49 Q255 53 247 50 L242 54 L234 51 Q234 44 224 38Z',feathers)
        detail(turn,'M228 23 Q238 14 255 21 Q268 25 267 34 Q250 26 246 46 L225 34Z','#3c2e26')
        detail(turn,'M231 21 Q244 11 259 19 M236 21 Q252 12 266 24',null,'#b58a58',.57)
        detail(turn,'M238 42 Q249 55 259 44 L264 31 Q259 34 256 33 L247 47Z',[250,36,253,49,'#ecc092','#fff1c2','#eeb271'])
        const eye=part('eyelid',238,24.7,{sy:[[0,1],[.237,1],[.261,.06],[.276,.06],[.298,1],[.71,1],[.74,.04],[.77,1],[1,1]]},turn)
        paint(turn,oval(238,24.7,4.33,4.13),'#66462a')
        paint(eye,oval(238,24.7,3.8,3.42),[238,22,239,28,deep,'#58351f','#99702c'],ochre,.58)
        paint(eye,oval(238,24.7,2.7),deep)
        paint(eye,oval(238,23.68,.62),'#fff3dc')
        const jaw=part('bill',232.4,33.7,{r:[[0,0],[.405,0],[.45,-22],[.54,-27],[.57,-4],[.598,-16],[.66,0],[1,0]]},turn)
        paint(jaw,'M232 33 Q224 41 217 37 L221 32Z',[220,33,221,39,'#572e1f','#eaa850','#622f12'],umber,.4)
        skin(turn,'M218.4 41.6 Q211 31 225 24 L236 34 Q218 32 218.4 41.6Z',[219,40,226,28,deep,'#7c5333','#f2b12a','#ffc640'],umber,.24)
        detail(turn,oval(224.5,28.9,1.14,.86),deep)
        const far=part('farWing',232.2,69,{r:[0,2,0,4,28,15,25,6,0],delay:.16})
        skin(far,'M234 65 Q211 73 242 124 L251 131Z',[226,89,238,90,'#59422e','#ecb975','#9d6c3f'],umber,.38)
        detail(far,'M228 71 Q225 86 241 119 M229 72 L236 105',null,'#654331',.96)
        const shoulder=part('shoulder',275.7,64.4,{r:[0,0,-2,-4.6,-1,-3,0],delay:.15})
        const tip=part('primaries',305,114,{r:[0,-2,-3,0,-3.2,-.5,0],delay:.36},shoulder)
        const wing=[284,115,328,85,'#382b29','#96755b','#4c3933','#8d6a4f','#331f15']
        skin(tip,'M277 95 L315 84 Q335 118 342 191Z',wing,umber,.39)
        let shafts=''
        for(let i=0;i<7;i++)shafts+=`M${291+4*i} 100 Q${314+i*2} 140 ${340-i*1.15} ${187-6*i}`
        detail(tip,shafts,null,'#dcb281',.48)
        skin(shoulder,'M257 62 C264 38 314 69 329 115 L325 123 Q275 97 257 69Z',wing)
        let scallop=''
        for(let row=0;row<3;row++)for(let j=0;j<5;j++){
            const x=267+j*7+row*5,y=60+j*3.9+row*9
            scallop+=`M${x} ${y} Q${x+3} ${y+13} ${x+8} ${y+4}`
        }
        detail(shoulder,scallop,null,'#dfae79',.69)
    },

    xian({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('长安月下，卫士提枪斜执，右手抬至胸前行礼。红缨与盔顶的马尾在风中交错。','提枪','行礼','归位',[.225,.51,.78])
        const blue='#0e1d33',gold='#d0974e',ink='#180f14'
        patch('M230 1 L240 1 L240 40 L249 53 L248 65 L239 64 L239 72 L244 79 L254 84 L253 95 L241 85 L239 87 L239 189 L234 189 L234 84 L230 81Z',blue,-127,0)
        patch('M235 189 L238.8 189 L239 224 L235 224Z',[238,189,238,224,'#68402e','#f6b765','#652912','#7b311a','#431b0a'],-6,0)
        const round=[0,4,13,21,24,22,23,16,0,-2,0]
        const salute=part('lift',252.2,89,{r:round})
        const metal=[243,81,250,93,'#43353b','#161824','#76502a','#181417']
        skin(salute,'M237 82 L242 79 Q248 83 253 84 Q256 89 251 94Z',metal,gold,.48)
        const shaft=part('lance',236.5,78,{r:round.map(r=>-r*2.08)},salute)
        line(shaft,'M235.5 39 L237.5 222','#170f17',3.23)
        line(shaft,'M235.5 39 L237.5 222','#6e4029',2.14)
        line(shaft,'M235 39 L237 222','#c0945f',.38)
        skin(shaft,'M235.4 3.3 L238.6 23 L237.6 35 L238.4 44 L233.8 44 L232.8 23Z',[232.7,13,239,13,'#6c5955','#d1c0a6','#574945','#edd097'],gold,.36)
        detail(shaft,'M235.4 3.3 L235.4 24 M234 33 L238 33 M234 39 L238 39',null,gold,.74)
        skin(shaft,'M235.3 209 L239.1 209 L239.4 224.1 L235.6 224Z',[235,217,240,217,ink,gold,ink],gold,.35)
        const tuft=part('tuft',236,43,{r:[0,-30,-13,-25,-45,-36,-22,-12,0],delay:.08},shaft)
        skin(tuft,'M236 42 Q240 50 247 54 L244 65 Q238 60 236 42Z',[236,47,244,59,'#b94726','#57121c','#9c190b'])
        line(tuft,'M237 44 Q238 47 245 54 L248 59 M236 45 Q241 58 244 61','#dd5e25',.3)
        skin(salute,'M232 76 Q234 72 238 73 Q241.3 73 242 80 Q241 84 237 82 Q232 82 232 76Z',[236,73,236,83,'#ffc586','#a86b44','#683423'],ink,.39)
        detail(salute,'M232 76 L237 75 M232 78 L237 77 M233 80 L238 79',null,'#532711',.51)
        // Rebuild the waist plates hidden by the gauntlet before it rises.
        paint(null,'M281 96 L298 95 L308 92 L316 97 L300 107 L284 104Z',[300,95,301,107,'#20141b','#371521','#461e25'])
        paint(null,'M281 96 L295 96 L302 112 L286 110Z',[282,96,299,102,'#423436','#654a39','#100d13'],gold,.27)
        line(null,'M285 96 L289 110 M289 96 L293 110 M293 96 L297 110','#201417',.83)
        const arm=part('arm',311,94.6,{r:[0,0,7,39,65,61,59,35,5,0,0]})
        skin(arm,'M297.5 99 L310 91 Q317 95 313 99 L300 106Z',[303,97,307,102,'#43322c','#2e2a2f','#1f1822','#301b0e'],gold,.51)
        detail(arm,'M299 99 L302 104 M300 98 L303 103',null,gold,.51)
        const hand=part('fist',299,103,{r:[0,6,-15,-23,-12,8,0],delay:.13},arm)
        skin(hand,'M283.6 100 L287 97 L296.6 98 L300 104 L297 106 L287 104 L284 105Z',[289,97,289,106,'#e2a065','#9f5531','#56281e'],ink,.36)
        detail(hand,'M285 100 L290 99 M285 102 L291 101 M285 104 L292 103',null,'#652e19',.45)
        patch('M286 23 L304 21 L321 41 L333 52 L332 65 L315 61 L300 51 L294 32 L286 29Z',blue,-148,0)
        const plume=part('plume',288,29,{r:[0,-9,8,-22,-5,-14,9,-3,0]})
        const lock=part('lock',303,43,{r:[0,-13,12,-31,16,-6,8,0],delay:.074},plume)
        const red=[0,25,0,55,'#c33929','#3c1017','#8c251c','#54111c']
        skin(plume,'M286 29 Q294 16 309 39 L303 49 Q296 29 286 29Z',red)
        skin(lock,'M300 41 L305 36 Q313 46 321 44 Q331 46 332 62 Q325 49 322 62 Q306 52 300 41Z',red)
        line(lock,'M304 40 C311 52 328 40 331 57 M303 44 C311 54 319 47 323 58','#b04822',.31)
    },
}
