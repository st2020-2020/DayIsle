// 机巧。尾节、拉杆和弹簧在绘制前求解，播放器只接收关节曲线。
export default {
    sfsnowsentinel({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('小萤虫掠过鼻尖，雪豹仰起头，一只耳朵朝前转。摆动从尾根传到尾尖，卷起一道雪白的弧。','鼻尖相遇','仰望','舒尾',[.25,.52,.76])
        const sky=[290,27,292,180,'#002c41','#003046','#023248','#06374f']
        const ivory=[231,64,242,88,'#d1e0ee','#f1fbff','#8996a4','#5d5a58']
        const copper='#aa6336',dark='#152334',eye='#89ffff'
        patch('M205 48 L255 51 L275 55 L274 84 L265 91 L264 97 L236 93 L209 85Z',sky,-145,0)
        patch('M301 65 L351 63 L352 182 L330 185 L323 136 L326 119 L325 95 L300 94Z',sky,-161,0)
        skin(null,'M333 183 Q342 178 338 173 Q344 170 344 177 Q343 185 335 193 L330 193Z',[330,182,345,177,'#8997a2','#b2d2ef','#648498'],'#bddbf8',.53)
        paint(null,oval(334.3,183.8,3.84),dark,copper,.66)
        paint(null,oval(334.3,183.8,2.43),'#bed2da',dark,.37)
        const links=[
            [338.4,172.3,-5.1,'M332 176 C332 158 332 156 336 156 Q347 158 344 178 Q338 169 332 176Z'],
            [336,158.1,-6.2,'M332 164 Q323 141 331.8 141.4 L339 146 Q338 153 343 160 Q337 155 332 164Z'],
            [331.8,142,6,'M327 146 Q324 134 335 122 Q348 120 338 146 Q331 137 327 146Z'],
            [336.8,124,-4.5,'M331 126 L339 107 Q345 103 348.2 113 Q348 119 342 130 Q338 119 331 126Z'],
            [343.2,107,-2,'M338 111 Q341 101 338 93 L340 88 Q354 90 349 113 Q344 100 338 111Z'],
            [340.3,88.4,15,'M338 96 Q338 88 330 81 Q330 71 339 77 Q348 82 350 96 Q339 85 338 96Z'],
            [331.4,78,29,'M331 82 Q326 79 318 79 Q316 69 323 69 Q336 69 340 76 Q331 74 331 82Z'],
            [318.5,74.8,26,'M320 70 Q317 74 320 78 Q313 80 310 84 Q304 86 307 77 Q312 70 320 70Z'],
            [309,82,22,'M307 78 Q308 84 312 83 Q309 94 304 89 Q300 84 307 78Z']
        ]
        let previous
        for(const [i,[x,y,bend,shell]] of links.entries()){
            const ring=part('tail'+i,x,y,{r:[0,.5*bend,bend,.3*bend,-.7*bend,-.39*bend,0],delay:i*.034},previous)
            const metal=[x-6,y,x+5,y+3,'#ecf8ff','#8a9aae','#cfdbe2','#768698']
            paint(ring,oval(x,y,i<6?4.66:3.59),dark,copper,.65)
            paint(ring,oval(x-.6,y-.3,i<6?2.74:1.56),copper,'#ffcd80',.48)
            skin(ring,shell,metal,'#c9ecff',.43)
            previous=ring
        }
        const neck=part('spine',252.8,104.6,{r:[0,-4,4,8.5,3,-5,0]})
        skin(neck,'M237.4 83 L264.7 81 L264 97 Q246 101 238 112Z',[238,87,260,101,'#efffff','#92a3b3','#1a2d42','#4b6370','#efffff'],dark,.43)
        detail(neck,'M238 91 L242 95 L263 84 M238 96 L241 100 L262 88 M239 101 L242 104 L263 93',null,'#d7e2eb',1.7)
        const head=part('skull',252,87.5,{r:[0,-8,-4,14,7,-6,0],delay:.016},neck)
        skin(head,'M224 72 Q225 65 236 66 L240 65 L245 64 L253.8 59.7 L255 65 Q265 68 263 80 Q260 90 248 89 Q243 91 238 94 Q236 84 226 82 Q222 80 224 72Z',ivory,'#c9edff',.38)
        detail(head,'M224.8 70.7 Q224 66 230 69 L226 71.4Z M239 70.5 Q245 66.2 251 72.4 Q245 70.5 239 70.5Z M225 73 L229 77 L236 79',dark,dark,.68)
        detail(head,oval(244.4,70.2,2.3,1.68),eye,dark,.44)
        detail(head,oval(244.8,70.1,.64,1.3)+oval(250.4,76.1,1.6,1.28)+oval(254,76.7,.81,1.42)+oval(251.6,80.3,1.24)+oval(253.6,70,1.08),dark)
        line(head,'M229 73 Q217 69 211 76 M229 73 Q218 73 213 84 M229 73 Q224 76 220 85 M232 73 Q245 75 248 83','#98edffff',.26)
        const ear=part('pinna',262,79.5,{r:[0,-14,8,6,16,-18,-5,0]},head)
        skin(ear,'M257 72 Q260 66 272.4 60.8 Q273 70 265.3 79 L259 80Z',[259,66,268,75,'#fff4db','#677e81','#99e0e1'],'#ffe4c4',.57)
        detail(ear,'M262 72 L271 63 L265 75Z','#6cb4ca','#653e1f',.62)
        paint(ear,oval(262,79.4,2.37),dark,copper,.68)
        paint(ear,oval(262,79.4,1.21),'#58aaba')
        const lid=part('blink',244.5,70,{sy:[[0,.02],[.229,.02],[.25,1],[.28,.02],[.76,.02],[.78,1],[.81,.02],[1,.02]]},head)
        paint(lid,oval(244.4,70.1,3.69,2.02),'#b3bec9')
        line(lid,'M241 70 Q244 72 247.7 70',dark,.46)
        const bug=part('firefly',220.6,59.3,{x:[0,-12,-8,15,26,8,-2,0],y:[0,2,7,-17,-22,-4,-10,0],r:[0,8,-23,-4,33,9,0]})
        for(const [i,path] of ['M221 59 C203 51 220 48 221 59Z','M221 59 C209 53 211 58 221 59Z'].entries()){
            const wing=part('elytron'+i,220.7,59.4,{r:t=>(i?1:-1)*33*Math.sin(12*Math.PI*t)},bug)
            paint(wing,path,'#9ac5effe','#d2f7fe',.41)
        }
        paint(bug,oval(220.7,59.5,1.47),dark,'#89e1ff',.38)
        paint(bug,oval(217.1,60.5,2.52,1.21),eye,'#5affffff',1.43)
    },

    sfamberwing({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('黄铜飞轮转了两圈，前后两对琥珀翅错开拍动。蜻蜓在白色草穗前悬停，尾节逐个弯起。','振翅','悬停','曲尾',[.22,.54,.78])
        const gold='#ca8030',brown='#894c1e',honey='#ffdc7d',dark='#22544b'
        const paper=[177,11,347,108,'#fee7af','#fee4ab','#fce0a4','#fddf9d','#ffdc99']
        const brass=[228,72,237,104,'#ffe475','#c1762a','#5f3e1c','#ebac56']
        const cleared='M220 51 Q235 5 249 23 Q277 -3 303 1 L288 40 Q351 14 357 40 Q347 60 311 81 Q348 84 348 112 L303 109 L330 137 L338 183 L327 184 L300 136 L274 116 Q284 155 264 150 L221 114 Q200 164 177 139 L165 68 L215 65Z'
        patch(cleared,paper,-162,0)
        patch('M320 33 Q352 22 357 40 L319 79 L348 89 L348 112 L318 110Z',paper,-205,0)
        paint(null,cleared,[172,6,357,105,'#00fce6ae','#12f6c177','#27ebb255','#3cefa74b'])
        const body=part('hover',232.5,87.4,{y:[0,8,19,14,9,2,0],x:[0,-3,-2,-1,-3,-3,0]})
        const phase=t=>Math.sin(4*Math.PI*t)**2
        const panels=[
            [222.7,62.5,-38,0,'M222 63 Q230 20 239 21 Q247 23 247 45 Q231 62 222 63Z','M223 62 Q234 45 240 26 M224 62 Q229 45 245 39 M226 56 Q233 51 242 49'],
            [263.6,81.7,-32,.041,'M264 80 Q335 82 344 103 Q347 108 324 107 Q289 104 264 83Z','M265 82 Q314 92 340 104 M265 82 Q324 86 340 104 M289 88 L299 102 M309 93 L321 106'],
            [255,71,34,.028,'M255 72 Q268 60 282 58 C317 35 351 26 354 38 C326 65 309 83 255 72Z','M255 72 Q285 54 348 37 M259 72 Q312 65 348 37 M281 65 L303 77 M302 58 L323 67 M323 49 L338 54'],
            [236.1,64.2,58,0,'M236 64 L249 45 Q275 -1 294 3 Q301 4 285 42 Q276 66 236 66Z','M236 65 Q260 41 294 10 M236 65 Q267 58 292 19 M249 53 Q268 49 277 60 M258 41 Q274 36 286 42 M260 34 L266 33']
        ]
        const flap=(i,x,y,r,delay,shape,veins)=>{
            const wing=part('wing'+i,x,y,{r:t=>r*phase(t),axis:i<2?-33:-23,sx:t=>1-.23*phase(t),delay},body)
            skin(wing,shape,[x,y,x+39,y-13,'#d7ffcd57','#77ffe19f','#b2ffb533'],gold,.53)
            detail(wing,veins,null,gold,.36)
            if(i===3)detail(wing,'M278 21 Q285 3 292 7 Q294 11 278 21Z',dark,brown,.46)
            if(i===2)detail(wing,'M333 39 Q340 35 349 36 Q353 41 333 39Z',dark,brown,.36)
            paint(wing,oval(x,y,2.13),brass,brown,.47)
        }
        line(body,'M222.7 62.5 L226 77 M236.1 64.2 L233 75 M255 71 L247 87 M263.6 81.7 L256 93',brown,2.12)
        line(body,'M222.7 62.5 L226 77 M236.1 64.2 L233 75 M255 71 L247 87 M263.6 81.7 L256 93',honey,.66)
        flap(0,...panels[0])
        flap(1,...panels[1])
        const keel=part('keel',219,100,{r:[0,8,-11,13,-12,0]},body)
        skin(keel,'M217 101 Q271 111 273 144 Q269 161 217 101Z','#95f6ca79',gold,.36)
        detail(keel,'M218 100 Q258 120 272 146 M229 106 Q258 113 270 139',null,gold,.38)
        let previous=body
        for(const [i,x,y,outline] of [
            [0,263,99,'M266 93 L293 108 L286 118 L260 105Z'],
            [1,289,113,'M293 109 Q308 117 317 132 L310 138 L286 118Z'],
            [2,313,135,'M316 131 Q328 142 330 156 L323 157 Q318 146 309 137Z'],
            [3,326,156,'M324 156 L330 154 Q338 177 330 177Z']
        ]){
            const tail=part('tail'+i,x,y,{r:[0,6-i,-6.5,-3,3,0],delay:i*.055},previous)
            skin(tail,outline,[x,y,x+4,y-6,'#385942','#286553','#115248','#75a678'],brown,.6)
            detail(tail,oval(x,y,3.33),honey,brown,.82)
            detail(tail,oval(x,y,1.38),dark,gold,.43)
            detail(tail,`M${x+2} ${y-1} L${x+10} ${y+8} L${x+3} ${y+3}`,null,honey,.72)
            previous=tail
        }
        paint(previous,oval(330.3,179.4,2.1),dark,gold,.49)
        for(const [i,x,y,k,u,v,w] of [[0,201,96,195.2,106,185,110],[1,204,96,203,110,190,117],[2,207,98,210,110,201,115],[3,212,100,223,113,209,123]]){
            const leg=part('tarsus'+i,x,y,{r:[0,9,16,-12,8,0],delay:i*.03},body)
            const limb=`M${x} ${y} L${k} ${u} L${v} ${w} Q${v-9} ${w+9} ${v-5} ${w+13}`
            line(leg,limb,brown,1.14)
            line(leg,`M${x} ${y} L${k} ${u} L${v} ${w}`,dark,.67)
            paint(leg,oval(k,u,1.2)+oval(v,w,.89),honey,brown,.46)
        }
        skin(body,'M201 85 Q206 64 229 68 Q247 69 266 93 Q267 102 261 106 Q222 107 201 96Z',brass,brown,.49)
        detail(body,'M206 86 Q212 70 232 70 Q222 77 206 86Z',dark,honey,.63)
        detail(body,oval(248,93,8),brown,gold,1.37)
        detail(body,oval(248,93,2.45),dark,honey,.86)
        const face=part('eye',202,88,{r:[0,-9,-12,7,-4,0]},body)
        skin(face,'M181 89 Q179 77 194 75 Q202 73 202 86 Q201 96 185 100Z',[184,77,194,95,'#fff2b2','#c49345','#72421d'],brown,.36)
        detail(face,oval(193,86,6.58,8.64),[191,79,199,90,'#eaffe4','#197760','#163d3b'],brown,.68)
        detail(face,oval(191,82,1.38),'#eefac3')
        line(face,'M187 83 Q180 73 167 77 M187 83 Q185 75 175 71',brown,.38)
        detail(body,oval(232.6,87.4,13.85)+oval(248,93,7.9),null,'#ffc363',.79)
        detail(body,'M210 85 L223 73 M239 101 L257 102 M240 74 L260 91',null,'#ffeaa4',.8)
        const rotor=part('wheel',232.6,87.4,{r:t=>720*t},body)
        paint(body,oval(232.6,87.4,14.2),'#82432212',brass,1.18)
        let spokes=''
        for(let i=0;i<5;i++){
            const a=i*2*Math.PI/5
            spokes+=`M232.6 87.4 L${232.6+13.58*Math.cos(a)} ${87.4+13.58*Math.sin(a)}`
        }
        line(rotor,spokes,brass,1.64)
        paint(rotor,oval(232.6,87.4,3.25),dark,honey,1.28)
        paint(rotor,oval(244,87.4,1.39),honey,brown,.37)
        flap(2,...panels[2])
        flap(3,...panels[3])
    },

    sfeverheart({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('水晶星落进掌心，指节从小指一侧依次合拢。拇指松开，五角星擦着指尖重新升起。','落星','合掌','托起',[.24,.47,.75])
        const purple=[182,9,276,141,'#2f0c28','#290821','#290820','#24061f']
        const copper='#ec935c',dark='#190d1a',glint='#ffdc94'
        patch(oval(240,62,65,60.9),purple,-156,0)
        patch('M163 100 L182 89 L246 98 L265 132 L252 138 L251 161 L231 167 L203 157 L166 126Z',purple,-146,0)
        patch('M282 66 L296 69 L328 116 L328 137 L317 129 L307 130 L286 97Z',purple,-201,0)
        skin(null,'M227 141 L239 139 L248 140 L258 138 L266 132 Q276 154 256 171 L235 166Z',[237,141,241,166,'#ffc683','#583235','#25151f','#401f24'],dark,.44)
        detail(null,'M245 144 Q247 139 256 139 L266 132 Q279 148 256 171 L236 165Z',[253,139,257,165,'#ffcc93','#422632','#160e17'])
        detail(null,'M233 149 L254 145 M234 159 L245 156 M243 152 L253 149',null,copper,.8)
        const flex=(v,d)=>({r:[[0,0],[.18,-v*.105],[.45,v],[.54,v*.91],[.75,-v*.115],[.88,v*.1],[1,0]],delay:d})
        const finger=(i,nodes,bends,radii)=>{
            let up
            for(let j=0;j<bends.length;j++){
                const [x,y]=nodes[j],[u,v]=nodes[j+1]
                const d=Math.hypot(u-x,v-y),a=(y-v)/d,b=(u-x)/d
                const tip=j===bends.length-1,w=radii[j]
                const hinge=part('link'+i+j,x,y,flex(bends[j],i*.011+j*.024),up)
                const p=(q,f)=>`${x+(u-x)*q+a*f*w} ${y+(v-y)*q+b*f*w}`
                const shell=tip?`M${p(.08,-.73)} Q${p(.51,-.84)} ${u} ${v} Q${p(.57,1.25)} ${p(.08,.88)}Z`:
                    `M${p(.01,-.61)} Q${p(.47,-1.1)} ${p(.94,-.74)} L${p(1,.52)} Q${p(.76,1.11)} ${p(.04,.69)}Z`
                const gold=[x-a*w,y-b*w,x+a*w,y+b*w,'#180e1b','#4b2c36','#76444a','#ffc181']
                skin(hinge,shell,gold,'#844d42',.43)
                detail(hinge,`M${p(.24,.5)} L${p(.67,.55)}`,null,glint,.56)
                paint(hinge,oval(x,y,w*.7),dark,'#94573c',.39)
                paint(hinge,oval(x,y,w*.38),'#4b2d2b',copper,.37)
                up=hinge
            }
        }
        finger(0,[[259,134],[238,129.4],[225,116],[213.4,100.4]],[38,32,36],[5.2,4.46,4.38])
        finger(1,[[235.2,146],[216,131.4],[201,112.4],[187.4,90.8]],[33,34,34],[5.61,6,5.86])
        const star=part('crystal',241.1,60.8,{
            x:[0,2,8,12,16,17,10,1,-3,0],y:[0,6,18,39,54,59,42,9,-5,0],
            sx:[1,.93,.74,.5,.48,.72,.9,1],sy:[1,.97,.78,.59,.5,.73,.97,1],
            r:[0,5,33,75,106,91,56,-9,0]
        })
        const shape='M247.5 17.6 L256 47.3 L283.8 54.2 L260.4 70.4 L262 98.6 L238 81 L211 90.6 L220.8 65.3 L202 44 L231 43.8Z'
        line(star,shape,'#0eff5626',16)
        line(star,shape,'#18ff7f25',9.3)
        line(star,shape,'#35ff7a28',4.67)
        skin(star,shape,[219,40,269,89,'#ffac66','#a9363f','#ffbd7c','#ffd562','#d74932'],glint,.7)
        for(const [x,y,u,v] of [[247.5,17.6,256,47.3],[283.8,54.2,260.4,70.4],[262,98.6,238,81],[211,90.6,220.8,65.3],[202,44,231,43.8]]){
            detail(star,`M241 61 L${x} ${y} L${u} ${v}Z`,[241,61,x,y,'#fff9c8','#e07747','#ffeeaa'])
            line(star,`M${x} ${y} L241 61 L${u} ${v}`,'#a8ffedb0',.53)
        }
        const glow=part('facet',241,61,{r:[0,32,15,56,0],a:[0,.12,.09,.18,0]},star)
        paint(glow,oval(241,61,19.62),'#fff4bd')
        finger(2,[[233.3,149.5],[209.2,136.5],[188.4,120],[168.1,103.7]],[44,39,33],[5.83,5.9,5.71])
        finger(3,[[233,159.5],[210.3,154.3],[191.6,142],[172.5,127.6]],[47,35,41],[5.67,5.48,4.81])
        finger(4,[[314.4,125.6],[304.8,103.6],[291,77.8]],[-26,-31],[9.4,8.55])
        const light=part('warmth',278,144,{a:[0,.08,.21,.1,0]})
        paint(light,'M245 152 Q270 128 282 135 Q302 139 311 124 Q295 136 304 147 Q274 157 245 152Z','#ffb047')
    },

    sfdockworker({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('吊臂把红箱送到地面，钳爪张开，蓝眼镜头点头确认。抓手再次收拢，把货物平稳提离码头。','落地','松爪','起吊',[.33,.5,.8])
        const sky=[242,4,221,146,'#6bb5f8','#70bbfa','#77c1fb','#7bc4fb']
        const black='#211b1d',yellow='#ffba16',metal='#a9a7a3',white='#ffdf72'
        patch('M179 90 L194 79 L193 46 L258 4 L279 7 L302 28 L306 53 L309 73 L280 73 L256 38 L226 66 L225 82 L237 95 L234 141 L182 140Z M222 50 L245 34 L256 35 L239 52 L225 55Z',sky,-151,0)
        const red=[188,108,225,130,'#ad3421','#ef7546','#b8361e','#7f2216']
        const smooth=v=>{const q=Math.max(0,Math.min(1,v));return q*q*(3-2*q)}
        const rise=t=>78*(smooth(t/.33)-smooth((t-.68)/.32))
        const lift=t=>rise(t)-24*(smooth((t-.399)/.096)-smooth((t-.503)/.094))
        // Solve the two rigid links for a vertical, level lift, with the elbow on the sky side.
        const angles=t=>{
            const x=-83,y=lift(t)-11.5,d=Math.hypot(x,y)
            const a=Math.hypot(29,45.5),b=Math.hypot(54,34)
            const turn=Math.atan2(-y,-x)-Math.PI+Math.acos((a*a+d*d-b*b)/(2*d*a))
            const lower=Math.atan2(y-a*Math.sin(turn),x-a*Math.cos(turn))
            return [turn*180/Math.PI,lower*180/Math.PI]
        }
        const start=angles(0)
        const shoulder=part('upper',292,67,{r:t=>angles(t)[0]-start[0]})
        const elbow=part('boom',263,21.5,{r:t=>angles(t)[1]-start[1]-angles(t)[0]+start[0]},shoulder)
        skin(shoulder,'M255 23 Q256 11 272 12 L302 51 L289 61 L292 71 L288 76 L273 56Z',[264,23,277,11,'#704313','#faa508','#efad1f'],black,.81)
        detail(shoulder,'M276 34 L298 68',null,black,7.8)
        detail(shoulder,'M278 37 L296 65',null,metal,3.63)
        line(shoulder,'M268 20 Q301 20 292 47',black,2.51)
        line(shoulder,'M269 19 Q299 22 292 46','#746967',.48)
        skin(elbow,'M199 60 L201 51 L215 36 L250 15 Q265 2 272 15 L269 25 L256 36 L221 57 L219 67 L201 68Z',[232,31,242,51,'#fff06d','#c4840a','#ec9f0d','#784107'],black,.75)
        detail(elbow,'M209 56 L260 25 M206 49 L251 16',null,black,4.4)
        detail(elbow,'M210 56 L260 25',null,yellow,7.55)
        detail(elbow,'M206 49 L251 16',null,metal,1.76)
        detail(elbow,'M213 39 L233 26',null,white,3.35)
        detail(elbow,'M217 55 Q237 54 256 31',null,black,1.76)
        paint(elbow,oval(263,21.5,5.39),black,yellow,2.13)
        paint(elbow,oval(263,21.5,3.05),metal,black,.69)
        const head=part('camera',307,67,{r:[0,-10,-24,-6,-22,-27,-18,0]})
        paint(null,'M290 61 L308 58 L319 69 L302 73 L289 66Z',black)
        paint(null,'M291 66 L320 55 L325 67 L295 79Z',black)
        skin(head,'M292 60 L317 51 L320 66 L295 72Z',[300,53,306,70,'#c3bfaf','#302f37','#1a161d'],black,.83)
        detail(head,oval(301,64,5.7),black,metal,.78)
        detail(head,oval(301,64,3.5),'#69e5ff','#2661b9',1.11)
        paint(head,oval(301.8,63.5,1.21),'#e4ffff')
        const shadow=part('contact',208,215,{sx:t=>1.5-rise(t)/150,a:t=>.1+.48*rise(t)/78})
        paint(shadow,'M184 213 L213 209 L235 214 L203 217Z','#452622')
        const load=part('cargo',209,106,{y:rise})
        skin(load,'M185.6 109 L213.4 102.8 L230.5 107 L230.5 133 L202 138 L185.6 135Z',red,black,.79)
        detail(load,'M185.6 135 L213.4 129 L230.5 133 L202 138Z M213.4 102.8 L230.5 107 L230.5 133 L213.4 129Z','#742418',black,.55)
        for(let i=0;i<7;i++)detail(load,`M${188+i*3.8} ${110-.79*i} L${188+i*3.8} ${133-.79*i}`,null,'#8f401f',.98)
        detail(load,'M218 105 L218 130 M221 106 L221 131 M226 107 L226 131',null,metal,.68)
        detail(load,'M186 109 L213 103 M186 134 L213 128',null,'#ffa457',.51)
        const wrist=part('grip',209,55.5,{y:lift})
        skin(wrist,'M201 65 L201 55 Q208 46 214.8 55 L219 81 L226 90 L193 94 L197 83Z',[202,75,217,75,'#493531','#b0a292','#281b20','#4c4043'],black,.67)
        detail(wrist,'M195 90 L222 90 M204 69 L198 83 M216 68 L221 83',null,black,3.64)
        detail(wrist,'M204 69 L198 83 M216 68 L221 83',null,metal,1.44)
        paint(wrist,oval(209,55.5,4.7),yellow,black,.88)
        paint(wrist,oval(209,55.5,2.3),metal,black,.73)
        for(const [i,x,side,shape] of [
            [0,201.3,1,'M202 87 L193 87 L182 99 L184 114 L187.5 120 L191 120 L193 102 L204 95Z'],
            [1,219.4,-1,'M218 88 L228 89 L235 99 L233 114 L230 120 L229 104 L217 97Z']
        ]){
            const grip=part('claw'+i,x,91,{r:[[0,0],[.33,0],[.395,22*side],[.54,29*side],[.599,18*side],[.65,0],[1,0]]},wrist)
            skin(grip,shape,[x,91,x,118,'#6b4a36','#ffb30e','#e79000','#353036'],black,.84)
            detail(grip,i?'M228 96 L232 99 M230 104 L234 106':'M184 105 L189 98 M185 111 L190 104',null,black,2.41)
            paint(grip,oval(x,91,3.26),black,metal,.51)
            paint(grip,oval(x,91,1.42),metal)
        }
    },

    sfhandpan({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('左槌敲低音，右槌接着打出两个短拍。手碟的音窝泛出一圈珠光，天线上的绒球还在摇摆。','左槌落下','右手双击','绒球回弹',[.19,.45,.72])
        const mint='#9edcba',berry='#761819',ivory='#fff4d8'
        const felt=[194,126,202,146,'#ff7e6d','#dc443d','#731215']
        const brass=[252,117,249,144,'#ed7561','#ca5045','#b54136']
        patch('M286 38 Q287 10 316 9 L331 10 L329 37 L306 37 L299 33 L293 39Z',mint,-154,0)
        line(null,'M299 45 Q289 43 281 43','#125557',5.75)
        const antenna=part('aerial',286.4,52.7,{r:[0,13,-9,6,-13,8,16,-8,8,-9,0]})
        line(antenna,'M286 52 Q288 36 294 32','#2a211c',4.46)
        line(antenna,'M285.4 52 Q287 36 293 32','#a78660',2.53)
        const tip=part('pom',294,32,{r:[0,11,-16,13,-10,21,-10,8,-14,0],delay:.031},antenna)
        line(tip,'M294 32 Q301 24 316 23.5','#49362c',4.85)
        line(tip,'M294 31 Q301 23 316 22.5','#b08652',2.43)
        skin(tip,oval(316,23.5,12),[313,13,316,35,'#fff28b','#ffca23','#bb730b'],'#fff499',.71)
        detail(tip,oval(313.7,16.8,6.8,1.8),'#ffe777')
        patch('M187 139 L188 145 L218 149 L223 133 L213 129 L208 135Z',mint,-112,0)
        patch('M218 134 L243 120 Q258 121 248 139 L221 149Z',brass)
        line(null,'M234 126 L232 132 M232 134 L230 141','#b0eb9482',.52)
        patch('M215 131 L228 127 L220 149 L209 146Z',mint,-116,0)
        patch('M279 153 Q296 147 312 149 L312 171 L298 168Z','#d05645')
        paint(null,'M285 145 Q285 136 297 144 L301 161 L293 162Z','#ddb78c')
        line(null,'M287 148 L289 154 M290 155 L292 159','#966543',.61)
        patch('M264 155 Q271 148 284 154 Q298 158 306 174 Q285 186 267 166Z',[269,171,294,156,'#798aa4','#68588b','#39324e','#4b445c','#5d4243'])
        paint(null,'M274 164 C277 158 293 171 288 175 Q279 176 274 164Z',[275,165,281,175,'#63506d','#a8889d','#e7addb','#3d4152'])
        line(null,'M275 152 Q290 155 306 173','#6f9e7c75',.71)
        line(null,'M277 164 L283 168','#baacc9e8',.76)
        const left=[[0,0],[.11,-18],[.19,32],[.27,-10],[.37,14],[.44,-4],[.54,32],[.63,-15],[.76,31],[.89,-14],[1,0]]
        const right=[[0,0],[.14,37],[.23,22],[.306,-4],[.37,23],[.45,-4],[.52,25],[.622,-3],[.71,32],[.83,-3],[.93,13],[1,0]]
        for(const [i,x,y,p,q,a,b,h,k,path,track] of [
            [0,201.4,137.4,243,129.7,192,143,193,111,'M191 134 Q195 123 207 128 Q218 135 211 145 Q196 155 191 134Z',left],
            [1,309,157.5,274.1,159.8,319,157,338,142,'M297 154 Q308 140 321 153 Q323 172 302 166 Q294 163 297 154Z',right]
        ]){
            const lift=part('wrist'+i,h,k,{r:track.map(([t,r])=>[t,r*(i?-.073:.09)])})
            const mallet=part('strike'+i,x,y,{r:track},lift)
            const ripple=part('ring'+i,p,i?165:153,{a:track.map(([t,r])=>[t,(i?r<0:r>23)?.62:0]),sx:track.map(([t,r])=>[t,(i?r<0:r>23)?.58:1.35])})
            line(ripple,oval(p,i?165:153,10,5),'#ffebbd',.88)
            line(mallet,`M${a} ${b} L${p} ${q}`,'#a77439',3.98)
            line(mallet,`M${a} ${b-.3} L${p} ${q-.3}`,ivory,3.01)
            skin(mallet,oval(p,q,7.11),[p,q-7,p-1,q+7,'#ffffff','#fff7dc','#a98b5f'],ivory,.56)
            skin(mallet,path,i?[308,148,309,168,'#fe7b69','#d9433c','#801720']:felt,berry,.41)
            detail(mallet,`M${x-6} ${y-2} L${x+7} ${y-2} M${x-2} ${y-2} L${x-3} ${y+8} M${x+4} ${y-2} L${x+3} ${y+7}`,null,berry,.66)
        }
        const visor=part('eyes',268,103,{y:[0,2,0,1,-2,0],sx:[1,.93,1,1.1,.99,1]})
        paint(null,oval(253,100,9,5)+oval(282,107,10.5,5),'#181c1d')
        line(visor,'M247 98 Q254 95 258 103 M275 108 Q281 102 288 109','#6c00e8e8',3.76)
        line(visor,'M247 98 Q254 95 258 103 M275 108 Q281 102 288 109','#6effff',1.51)
    },

    sforchard({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('园丁抬起水壶，探头看了看新芽。壶嘴再次压低，水珠落在叶片上，嫩叶轻轻一颤。','抬壶','探头','又一场雨',[.235,.48,.84])
        const olive='#929c57',dark='#654323',brass='#d39b48',cream='#fff9ca'
        const wall=[190,68,239,162,'#ccca8d','#ccca8f','#cfcd8f']
        const clear=(shape,dx)=>{
            patch(shape,wall,dx,0)
            paint(null,shape,'#123b4a00')
        }
        const bronze=[267,49,283,59,'#f9e1a2','#97733c','#584224']
        clear('M166 146 L179 125 L201 114 L217 92 L235 76 L257 90 L257 114 L241 138 L213 142 L201 132 L193 147Z',-123)
        clear('M230 69 L236 44 L266 41 L280 56 L281 77 L265 76 L260 62 L244 72Z',-142)
        const neck=part('neck',275.8,79.3,{r:[0,-7,14,4,-8,-5,0]})
        const face=part('eyes',274,64.6,{r:[0,11,5,-8,-4,5,0]},neck)
        line(neck,'M276 79 L274 65',dark,4.45)
        line(neck,'M275 79 L273 65',brass,1.43)
        line(face,'M274 65 L262 54 L245 60',bronze,4.1)
        for(const [x,y,r] of [[241,62,7],[256,56,8.2]]){
            skin(face,`M${x-r} ${y} Q${x-r} ${y-r-4} ${x+6} ${y-r-4} Q${x+16} ${y-r-4} ${x+15} ${y} Q${x+9} ${y+10} ${x} ${y+r} Q${x-r} ${y+r} ${x-r} ${y}Z`,[x,y-9,x+7,y+7,'#fff4c7','#b8b467','#746433'],dark,.42)
            detail(face,oval(x,y,r*.8,r*.89),'#372929',brass,1.23)
            detail(face,oval(x-1.6,y-2.9,1.66),cream)
        }
        paint(neck,oval(274,65,2.25),brass,dark,.66)
        patch('M257 98 L276 99 L275 111 L257 112Z',olive)
        const arm=part('shoulder',272.8,107.3,{r:[0,-2.7,11,16,13,13,0,-2,0]})
        const joint=part('elbow',240.7,86.1,{r:[0,6,-18,-21,-23,-11,-2,4,0]},arm)
        const can=part('can',224.1,98.1,{r:[0,2,20,36,47,23,2,-1,0]},joint)
        skin(arm,'M270 113 L237 91 L242 82 L277 104Z',bronze,dark,.65)
        detail(arm,'M266 104 L248 92',null,dark,2.56)
        skin(joint,'M219 95 L236 80 L244 89 L227 101Z',[225,88,232,97,'#fff1ae','#9d864b','#89721c'],dark,.41)
        for(const [g,x,y] of [[arm,273,107],[joint,241,86],[can,224.1,98.1]]){
            paint(g,oval(x,y,4.39),bronze,dark,.74)
            paint(g,oval(x,y,2.03),brass,cream,.34)
        }
        line(can,'M212 113 C202 93 231 92 235 122',dark,2.93)
        line(can,'M212 112 C202 93 231 92 235 122',brass,.94)
        skin(can,'M205 114 L225 104 L238 125 Q225 138 215 137 L212 133 L197 127 Q188 130 191 122 L197 123 L210 125Z',[209,112,233,134,'#f7bd75','#c2743c','#984a19'],dark,.43)
        detail(can,'M206 114 Q209 110 225 104 Q222 110 206 114Z',dark,'#f9c77d',.85)
        detail(can,'M217 135 L237 122 M227 124 L238 116',null,brass,1.76)
        detail(can,oval(194,126.7,4.4,5.2),'#d5984c',cream,.64)
        detail(can,oval(193,125,.64)+oval(195,127,.67)+oval(193,128,.62),dark)
        const leaves=part('shoots',187,175,{r:[0,-2,4,-1,2,0,-4,3,0]})
        clear('M155 169 Q150 144 169 145 L210 143 L218 161 L216 174 L184 174Z',-105)
        line(leaves,'M187 175 Q187 153 179 151 M187 175 L192 150 M187 174 Q183 164 177 164 M187 175 Q193 161 199 160','#667427',1.55)
        for(const path of ['M157 167 Q156 145 178 150 L186 155 Q164 162 157 167Z','M165 172 Q165 163 177 162 Q183 163 185 166 Q173 166 165 172Z','M192 158 Q189 142 210 151 Q201 152 192 158Z','M192 161 Q215 152 215 174 Q198 168 192 161Z']){
            skin(leaves,path,[180,150,187,167,'#b9be36','#9d9f17','#5f780f'],'#a8ad21',.57)
        }
        detail(leaves,'M159 165 Q164 158 179 153 M194 154 L204 150 M194 161 Q206 161 212 170',null,cream,.43)
        const arc=part('pour',193,127,{a:[[0,.82],[.075,.85],[.146,0],[.759,0],[.826,.97],[1,.82]],r:[0,3,0,-5,0],x:[0,-3,0,0,-2,0],y:[0,-3,0,0,1,0]})
        line(arc,'M193 127 Q178 134 176 150 M193 128 Q188 130 183 153 M193 128 Q191 135 191 150','#dbfffbe2',.59)
        for(let i=0;i<4;i++){
            const drop=part('dew'+i,193,127,{x:[0,-6,-10,-13,-15,0,-6,-10,-13,-15,0],y:[0,3,7,15,24,0,3,7,15,24,0],a:[0,1,.91,1,0,0,1,.91,1,0,0],delay:.095*i},arc)
            paint(drop,oval(193,127,.8,1.38)+oval(196,131,.57,.89),'#ffffee','#d1ca92',.26)
        }
    },

    sfechoeye({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('探测器交替抬起前足，沿矿晶探路。触须朝外展开，镜头的八枚叶片一同收拢，再打开对焦。','试探','光圈收束','重新对焦',[.214,.47,.74])
        const night='#000e1d',steel='#789aa8',ember='#f78b2e',aqua='#4ffff0',black='#030f15'
        const alloy=[160,172,170,178,'#283748','#8ca7b6','#2e475b','#081526']
        patch('M218 84 L222 55 L251 38 L251 46 L228 59 L224 83Z M292 65 L302 47 L320 30 L348 26 L348 35 L323 36 L307 51 L295 68Z',night,-180,0)
        patch('M157 204 Q158 144 189 122 L198 133 L222 143 L219 153 L193 142 L174 184 L162 204Z',night,-111,0)
        patch('M286 180 L292 151 L288 130 L300 118 Q316 121 313 159 L305 181Z','#031729')
        patch('M281 213 L289 174 L307 173 L288 213Z',[286,177,286,211,'#031729','#0b282b','#020d13'],28,-10)
        patch('M156 205 L160 187 L173 182 L164 205Z',[160,187,160,206,'#00131f','#031724','#061617'],-24,15)
        line(null,'M285 203 L293 201 M288 194 L297 192 M159 201 L165 200','#27509494',.76)
        paint(null,'M294 150 Q295 130 298 121 L309 125 L309 139Z',[300,123,295,139,'#05111d','#13293a','#07151d'])
        line(null,'M298 127 Q303 143 286 154 M302 133 Q308 146 314 142','#53616b',.92)
        line(null,'M301 128 Q303 134 301 138','#2f948d',1.63)
        const rays=part('laser',261.5,162.4,{r:[0,15,23,-9,-30,-19,16,-6,0],a:[0,.7,.65,.11,.56,.72,.48,0]})
        paint(rays,'M260 162 L264 163 L263 191 L235 192Z',[262,162,254,194,'#6700ffd0','#1afffacc'])
        line(rays,'M261 163 L249 192','#5200fbb1',.67)
        paint(rays,oval(249,192,14,1.53),'#74e7ffca')
        for(const [i,x,y,u,v,v1,v2,sign] of [[0,224.4,86,226,57,245.5,42,-1],[1,287.6,80,305,48,338,30.3,1]]){
            const stem=part('sensor'+i,x,y,{r:[0,16*sign,-3*sign,15*sign,-12*sign,0],delay:.071*i})
            const end=part('tip'+i,u,v,{r:[0,-34*sign,5*sign,21*sign,-7*sign,0],delay:.017*i},stem)
            line(stem,`M${x} ${y} L${u} ${v}`,black,2.18)
            line(stem,`M${x-.2} ${y} L${u-.2} ${v}`,'#a39683',1.26)
            line(end,`M${u} ${v} Q${(u+v1)/2-3} ${v2} ${v1} ${v2}`,'#b0c9d0',.93)
            paint(end,oval(u,v,1.25),black,'#decc9b',.36)
            paint(end,oval(v1,v2,1.17),aqua,'#4a00ffd4',2.21)
        }
        const pupil=part('lens',249.4,110.2,{x:[0,2,-2,0,3,-2,0],y:[0,-1.7,2,-1,0]})
        skin(pupil,oval(249.4,110.2,18.2,20.3),[236,93,264,123,'#66fff6','#005446','#021514','#00896b','#b8fff6'])
        detail(pupil,oval(252,110,10.23),'#001719','#15977e',.63)
        detail(pupil,oval(241.9,100.8,2.9,3.83),'#effffa')
        // Revolute shutters share a radius. Inner tips converge without moving the mounting ring.
        for(let i=0;i<8;i++){
            const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a)
            const at=(u,v)=>[249.4+u*c-v*s,110.2+u*s+v*c]
            const [x,y]=at(25.9,0)
            const blade=part('iris'+i,x,y,{r:[0,4,11,3,27,35,19,3,6,0]})
            paint(blade,`M${x} ${y} Q${at(27,15)} ${at(12,21.4)} L${at(4.6,20.8)} Q${at(20,17.2)} ${at(19.2,-2)}Z`,[...at(16.5,16.6),...at(24,4),'#293341','#9a9b9d','#fff5df','#535f68'],'#202a35',.32)
        }
        paint(null,oval(249.4,110.2,26.65),null,'#111b25',.91)
        const a=part('leftarm',222.1,148.7,{r:[0,14,28,2,-1,7,0,0]})
        const b=part('leftfoot',190.1,136,{r:[0,-8,-19,-2,2,-6,0,0]},a)
        skin(a,'M221 152 L187 140 L190 132 L224 145Z',[195,134,192,143,'#eefbf6','#384e55','#182928'],black,.66)
        skin(b,'M158 204 Q159 160 180 140 Q184 127 189 124 L193 139 L177 173Z',alloy,steel,.57)
        detail(b,'M189 140 L171 171',null,'#bac5c4',2.31)
        line(b,'M163.7 182 L160.7 192',aqua,1.2)
        const c=part('rightarm',281,151.1,{r:[0,2,0,-6,-19,-33,-7,0]})
        const d=part('rightfoot',294,128.3,{r:[0,-1,1,3,13,43,3,0]},c)
        skin(c,'M279 152 L293 125 L298 130 L284 155Z',[284,137,292,141,'#101c2b','#ece9de','#152f3f'],black,.64)
        skin(d,'M294 130 Q301 110 310 132 Q317 159 284 212 L292 168Z',[291,162,308,165,'#121d25','#546576','#13243c','#061421'],steel,.43)
        detail(d,'M303 126 Q308 138 306 146 Q298 144 303 126Z M291 172 L299 158 L287 200Z',black,steel,.43)
        line(d,'M293 186 L288 199',aqua,1.33)
        for(const [g,x,y] of [[a,222.1,148.7],[b,190,136],[c,281,151],[d,294,128]]){
            paint(g,oval(x,y,4.2),black,steel,.44)
            paint(g,oval(x,y,2.6),'#152c39',ember,.79)
        }
    },

    sfairmedic({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('两侧涵道风扇反向转动，镜头低头查看冰面。绞盘放下急救包，吊索绷紧，随风轻摆。','放绳','送到冰台','收索',[.215,.435,.784])
        const dark='#292232',peach='#fff6d9',steel='#a18a8a',strap='#363457'
        for(const [i,x,y,r,k,sky] of [[0,204.9,53.5,26.4,.523,'#d7b4d3'],[1,320.7,38.2,30.3,.51,'#bca8d3']]){
            const project=part('duct'+i,x,y,{sy:k})
            paint(project,oval(x,y,r),[x-r,y,x+r,y,'#8b7182',sky,sky,'#efcbc3'],'#836f86',.35)
            const spin=part('fan'+i,x,y,{r:t=>(i?-1:1)*1080*t},project)
            let blades=''
            for(let n=0;n<6;n++){
                const a=Math.PI*n/3
                const point=(u,v)=>`${x+r*(u*Math.cos(a)-v*Math.sin(a))} ${y+r*(u*Math.sin(a)+v*Math.cos(a))}`
                blades+=`M${point(.14,-.05)} L${point(.82,-.28)} Q${point(.97,-.31)} ${point(.96,.16)} Q${point(.93,.34)} ${point(.2,.17)}Z`
            }
            paint(spin,blades,[x-r,y,x+r,y,'#222531','#605061','#31293a','#423343'],dark,.45)
            paint(spin,oval(x+r*.78,y,r*.07,r*.14),'#9c574b')
            line(null,i?'M320 39 L320 59':'M204 55 L203 71',dark,4.92)
            line(null,i?'M319 39 L319 57':'M203 55 L202 70',steel,1.44)
            const shaft=`M${x-6} ${y} L${x-5} ${y+8} L${x+5} ${y+8} L${x+6} ${y}Z`
            paint(null,shaft,[x-6,y,x+6,y,'#493238','#ffe8d0','#755955','#5a454e'],dark,.56)
            skin(null,oval(x,y+5,6.3,4.5),steel,dark,.65)
            paint(null,oval(x,y,6.2,3.26),'#44343f','#ab959c',.71)
            paint(null,oval(x,y,3.39,1.84),steel)
        }
        patch('M226 99 Q227 86 246 87 L257 98 L239 108 L229 110Z',[230,90,241,108,'#d3b8d7','#cfb6d4'])
        const gimbal=part('lens',253.3,93,{r:[0,-19,-34,-4,-26,6,0]})
        skin(gimbal,'M228 97 Q233 83 252 88 L257 95 L242 104 Q230 112 228 97Z',[233,89,243,108,'#393541','#160d15','#72606a'],dark,.53)
        detail(gimbal,oval(234.4,100,6.3,7),'#120d1b',steel,.89)
        detail(gimbal,oval(234.3,100,3.73,3.94),'#73375d','#b7979a',.7)
        detail(gimbal,oval(232,97.7,1.54),peach)
        paint(null,oval(254.4,93.3,3.22,4.5),dark,steel,.54)
        patch('M269.1 108 L273 108 L277 143 L289 153 Q299 153 297 169 L297 185 Q272 188 245 184 L245 154 L256 154 L265 142Z',[274,107,269,185,'#cfb7d5','#d6b8d2','#c8b0d1','#bfabcb'])
        const pad=part('snow',271,207.6,{sx:[1,.8,.56,.62,1],a:[0,.16,.28,.09,0]})
        paint(pad,oval(271,207.6,42,3.65),'#967490')
        const height=[0,5,16,22.4,22.1,12,1,-10,-11,0]
        const rope=part('wind',271,105,{r:[0,7,-6,1,-.5,4,-9,8,-6,0]})
        const wire=part('cable',271,105,{sy:height.map(z=>1+z/36)},rope)
        line(wire,'M271 105 L271 141',dark,.82)
        line(wire,'M271.1 105 L271.1 141',peach,.36)
        const hook=part('carabiner',271,141,{y:height},rope)
        const packageHandle=part('sling',271,141,{r:[0,-4,3,-.3,0,-3,6,-2,0]},hook)
        paint(hook,'M269 141 L269 138 Q271 133 274 138 L274 141 L269 141',null,'#635554',1.18)
        line(hook,'M269 140 L269 137','#eb7640',1.22)
        skin(packageHandle,'M256 155 L270 141 L272 141 L285 155 L281 155 L271 143 L261 155Z',strap,dark,.35)
        skin(packageHandle,'M246 160 Q246 153 255 154 L286 154 Q296 154 296 161 L296 181 Q296 185 287 185 L255 185 Q245 185 246 180Z',[271,154,271,185,'#ffb17f','#f58053','#cc5229','#ae3b21'],dark,.36)
        detail(packageHandle,'M246 168 L296 168 M268 155 L268 184',null,strap,4.79)
        detail(packageHandle,'M266 165 L270 165 L270 175 L266 175Z',dark,steel,.62)
        detail(packageHandle,'M248 160 Q249 155 256 155 M282 155 L288 155',null,peach,.76)
        const reel=part('winch',270,103,{x:height.map(y=>-y*.162)})
        line(reel,'M269 101 L269 105 M271 101 L271 105 M273 101 L273 105 M275 101 L275 105','#d1b69c',.6)
    },

    sfsweeper({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('小管家弯起弹簧手臂，压低扫帚，把散落的红叶拢在一起。几片枫叶打着旋跳了出来。','压帚','扫拢秋叶','枫叶打旋',[.21,.46,.71])
        const ochre='#ad4e1a',gold='#ffc85b',dark='#58301f',paper='#fff2c0'
        const tint=[302,60,318,117,'#ffdd9d','#ffc182','#ffde9c']
        const wood=[290,184,290,218,'#cb6328','#ffc45d','#e99139','#feaf4b','#ee9145']
        patch('M310 79 L318 30 L328 30 L321 74Z',tint,13,-7)
        patch('M302 111 L310 85 L318 85 L310 133 L301 174 L288 174Z',tint)
        patch('M288 158 L303 158 L309 185 L283 185Z','#ffdc92',20,-18)
        patch('M280 185 L311 185 L320 198 L273 198Z',wood,38,0)
        for(const x of [276,295,313])patch(`M${x-1} 197 L${x+21} 197 L${x+21} 214 Q${x+10} 218 ${x-2} 216Z`,wood,335-x,0)
        detail(null,'M295 196 L328 196 M273 207 L353 207 M276 221 L333 221',null,'#ac512f',.57)
        detail(null,'M292 189 L342 189 M272 210 L306 210 M283 212 L332 212',null,'#eaad5b',.61)
        line(null,'M294 104 Q322 121 328 101 Q331 93 325 86',dark,9.65)
        patch('M283 122 L310 120 Q310 130 304 142 L285 139Z',[287,125,292,140,'#ffdfb9','#efbc87'])
        paint(null,'M295 116 Q298 121 294 142 L305 142 L311 120Z','#ffdd9d')
        line(null,'M294 117 L293 128 L291 138','#d6a258',.63)
        for(let i=0;i<9;i++){
            const a=(i-4)*.33
            const x=317+10*Math.sin(a),y=101+9*Math.cos(a)-i*.46
            line(null,`M${x} ${y} L${x+Math.sin(a)*3.46} ${y+Math.cos(a)*4.35}`,'#8f5a3b',.76)
        }
        patch('M298 118 L313 118 L305 158 L293 158Z','#ffe09d',17,-1)
        const angle=t=>16.4*Math.sin(t*Math.PI)**2-3*Math.sin(t*4*Math.PI)
        const descend=t=>{
            const a=angle(t)*Math.PI/180
            return 131*(1-Math.cos(a))+17*Math.sin(a)
        }
        const sweep=part('shaft',315.4,81.7,{r:angle,y:descend})
        // The lower glove follows the handle, the elbow compresses towards the elbow spring.
        const spring=part('bellows',245,112,{sx:t=>1-.004*angle(t),r:t=>.37*angle(t)})
        const glove=part('grip',303,131,{r:t=>-.54*angle(t)},sweep)
        skin(spring,'M240 114 Q239 104 248 108 Q257 127 286 125 L286 135 Q253 136 240 114Z',[258,118,254,132,'#402c23','#9f6a3e','#3e221a'],dark,.41)
        for(let i=0;i<8;i++){
            const x=247+4.45*i,y=112+18*(1-(1-i/7)**2)
            detail(spring,`M${x+3} ${y-4} L${x-1} ${y+3}`,null,dark,1.47)
        }
        for(const [i,x,y] of [[0,220,216],[1,284,218],[2,263,204]]){
            const leaf=part('maple'+i,x,y,{x:[0,4,7,-6,-32,-23,9,0],y:[0,0,-3,-14,-27,-5,0,0],r:[0,4,-18,77,124,260,335,360],delay:i*.072})
            const outline=`M${x} ${y-8} L${x+2} ${y-3} L${x+6} ${y-5} L${x+5} ${y} L${x+10} ${y} L${x+4} ${y+4} L${x} ${y+5} L${x-9} ${y+1} L${x-6} ${y-2} L${x-6} ${y-5} L${x-2} ${y-3}Z`
            paint(leaf,outline,i===1?'#ffbb42':'#d75512',ochre,.58)
            line(leaf,`M${x-2} ${y+7} L${x} ${y-5} M${x} ${y+2} L${x+6} ${y}`,ochre,.45)
        }
        skin(sweep,'M318 36 Q322 27 327 35 L318 82 L311 82Z M311 88 L316 88 L307 128 L301 128Z M298 139 L304 139 L301 164 L293 163Z',[310,72,317,74,'#733414','#c4772a','#99380d'],ochre,.47)
        line(sweep,'M314 82 L313 89 M305 126 L301 140',ochre,5.82)
        detail(sweep,oval(322.2,36.6,4.21),gold,ochre,.53)
        line(sweep,'M324 39 L298 159','#f6be69',.57)
        const dust=part('shadow',299,213,{x:t=>-2*angle(t),a:[.37,.28,.53,.45,.37]})
        paint(dust,oval(299,213,27,3.55),'#ab421d')
        const straw=part('bristles',297,164,{r:t=>-.69*angle(t)},sweep)
        skin(straw,'M291 165 Q292 157 302 161 L306 174 Q319 203 330 211 Q298 220 270 207 Q286 189 291 165Z',[279,181,317,190,'#8e3916','#e8962f','#ffdc71','#ce6711'],ochre,.71)
        for(let n=0;n<11;n++)detail(straw,`M${292+n} 169 Q${289+n*2} 190 ${274+n*5.2} ${208+Math.sin(n*.3)*5}`,null,n%2?ochre:gold,.72)
        detail(straw,'M291 171 L305 171 M289 180 L308 180',null,'#bd361c',1.39)
        for(const [g,x,y,d] of [[glove,298,131,1],[null,320,83,-1]]){
            const path=d===1?'M279 129 Q281 120 290 123 Q312 119 309 133 Q308 144 290 137 Q278 139 279 129Z':'M308 83 Q310 67 326 75 Q337 90 326 94 Q319 94 308 83Z'
            skin(g,path,[x,y-9,x,y+9,'#fff4d0','#fec87a','#89442a'],dark,.58)
            detail(g,oval(x-11*d,y,4.2,6.21),gold,dark,.49)
            detail(g,oval(x-11*d,y,1.84),ochre)
            detail(g,`M${x+4*d} ${y-1} L${x+9*d} ${y} M${x+4*d} ${y+2} L${x+8*d} ${y+4}`,null,dark,.76)
        }
        const eyes=part('smile',270,87,{sy:[1,.69,1.42,1,.6,1.31,1]})
        paint(null,oval(262,87,5.03,3.22)+oval(282,86,3.87,2.95),'#3a2015')
        line(eyes,'M258.3 88.7 Q262 83 265.5 88.2 M279.5 87 Q282 82 285 87',paper,1.82)
    },

    sffanbird({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('铜齿轮咬合，七根翡翠尾羽一片片收成窄扇。孔雀低头致意，起身时又展开一排蓝宝石。','合扇','颔首','开屏',[.25,.43,.73])
        const palace='#00130b',edge='#734310',gold='#ffcf6c',sapphire='#082a79'
        const copper=[273,115,277,125,'#fff6a7','#c48226','#7a4107','#edc365']
        const royal=[224,67,237,80,'#0d1340','#0545c6','#061b65','#080d20']
        patch('M253 51 L266 48 L275 31 L287 0 L330 0 L330 45 L334 69 L350 68 L357 100 L357 151 L312 151 L273 135 L268 106 L258 79 L251 69Z',palace,-180,0)
        patch('M211 66 L219 52 L231 42 L245 42 L243 76 L234 87 L226 81Z',palace,-90,0)
        paint(null,'M297 0 L329 0 L328 102 L272 111Z',[313,0,279,97,'#ab584018','#3f6a4f22','#0030270b'])
        paint(null,'M307 0 L268 89 L283 96 L323 0Z',[312,5,272,100,'#44ffcc63','#00f8d96c'])
        paint(null,'M319 0 L276 123 L288 123 L325 0Z',[321,3,272,117,'#24ffcc63','#00f8d96c'])
        for(const x of [258,265,299,304,331,337,354]){
            line(null,`M${x} ${x>322?52:42} L${x} 151`,x>320?'#483116':'#292415',.47)
        }
        paint(null,'M315 46 L328 21 L327 49 L314 66Z','#8b131d09')
        paint(null,'M331 64 L354 64 L354 152 L331 152Z',[331,39,354,39,'#0c2411','#0b1b0a','#071309'])
        line(null,'M331 65 L331 152 M337 64 L337 152 M354 62 L354 153','#594719',.71)
        const gather=t=>Math.sin(Math.PI*t)**2
        const rows=[
            [274.4,93.8,257.7,53.9,267,67.5,42,'M274.4 94 C272 79 252 70 258 53.9 Q285 51 274.4 94Z'],
            [285,86.1,277.5,37.5,283.4,54.2,29,'M285 86 C284 70 268 53 277.5 37.5 Q302 42 285 86Z'],
            [296.7,86.5,301.7,28.5,303.5,49.2,16,'M296.7 86.5 C300 71 288 44 301.7 28.5 Q325 37 296.7 86.5Z'],
            [305,95.4,329,47.7,322.4,66.4,-3,'M305 96 C314 79 308 52 329 47.7 Q343 66 305 96Z'],
            [305,109.8,348.5,71.4,334.3,87,-24,'M305 110 C324 98 320 72 348.5 71.4 Q352 96 305 110Z'],
            [302,124.3,353.5,101.8,336.7,113,-43,'M301 124.3 C314 125 336 92 353.5 101.8 Q352 129 301 124.3Z'],
            [293.6,136.3,350,134.1,330,139.1,-66,'M293.6 136.3 C311 139 333 120 350 134.1 Q343 159 293.6 136.3Z']
        ]
        for(const [i,[x,y,u,v,p,q,bend,shape]] of rows.entries()){
            const feather=part('plume'+i,274.4,120.1,{r:t=>bend*gather(t),delay:i*.014})
            const gem=[x,y,u,v,'#082609','#15623a','#0c442d','#127a66','#052012']
            const end=`M274.4 120.1 Q${(274.4+x)/2+1.7} ${(120.1+y)/2+4.5} ${x} ${y}`
            line(feather,end,edge,2.16)
            line(feather,end,gold,.96)
            skin(feather,shape,gem,gold,.73)
            detail(feather,`M${x} ${y} L${p} ${q} L${u} ${v}`,null,gold,.63)
            for(const s of [-1,1]){
                const nx=.13*(v-y)*s,ny=.13*(x-u)*s
                detail(feather,`M${.62*x+.38*p} ${.62*y+.38*q} Q${p+1.34*nx} ${q+1.34*ny} ${p+nx} ${q+ny} Q${p+nx} ${q+ny} ${u} ${v}`,null,gold,.46)
            }
            detail(feather,oval(p,q,4.6,4.39),[p-3,q-4,p+3,q+4,'#094ee9','#001348','#3387ff'],gold,.86)
            detail(feather,oval(p-1.6,q-1.8,.94),'#c1eaff')
            paint(feather,oval(x,y,2.08),edge,gold,.87)
        }
        const disc=part('crown',274.4,120,{r:t=>-103*gather(t)})
        paint(disc,oval(274.4,120,6.54),copper,edge,.57)
        let teeth=''
        for(let j=0;j<16;j++)teeth+=oval(274.4+5.44*Math.cos(j*Math.PI/8),120+5.44*Math.sin(j*Math.PI/8),.47)
        paint(disc,teeth,edge)
        paint(disc,oval(274.4,120,2.71),'#184a32',gold,.67)
        const gear=part('watch',239.1,121.3,{r:t=>187*gather(t)})
        paint(gear,oval(239.1,121.3,8.16),'#351b08',gold,1.19)
        line(gear,'M231 121.3 L247 121.3 M235 114 L243 129 M235 129 L242 114','#db9f46',1.37)
        paint(null,'M246 108 L260 113 L275 131 L274 139 L264 135Z','#071623')
        const wing=part('covert',240,109,{r:[0,7,13,-6,3,0]})
        skin(wing,'M235 108 Q244 99 261 112 Q271 118 279 141 Q231 125 235 108Z',[253,107,243,123,'#273bd5','#0687b5','#031038'],gold,.53)
        detail(wing,'M237 108 Q254 120 261 113 M243 110 L257 129 M248 113 L271 136',null,gold,.57)
        paint(null,oval(230,82.1,3.36),royal,gold,.38)
        const neck=part('bow',232,83.4,{r:[0,-5,-17,-37,-21,3,0],delay:.043})
        skin(neck,'M215 65 Q221 59 222 59 Q230 51 238 59 Q244 66 233 84 L226 81 Q237 69 229 65 L221 64Z',royal,gold,.54)
        detail(neck,'M215 65 L223 60 L225 63Z',gold,edge,.5)
        detail(neck,oval(227,59.7,1.91),sapphire,gold,.58)
        const crest=part('tiara',232,55,{r:[0,9,-11,24,-18,6,0]},neck)
        line(crest,'M231.6 55 Q234 50 233.4 44.8 M232 55 L237.8 44.9 M232 55 L241.3 48.1',gold,.36)
        paint(crest,oval(233.4,44.8,1.34)+oval(237.8,44.9,1.34)+oval(241.3,48.1,1.32),copper,gold,.37)
    },
}
