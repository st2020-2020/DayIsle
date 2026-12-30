import {arc,field,point,shine,star,tau,ripple} from './stellar-light.mjs'

export default {
    vxinkram(api) {
        const {describe,part,patch,paint,skin,detail,line,oval}=api
        describe('补云的小羊抬蹄送针，红线从卷轴上一圈圈抽出。针脚沿着云的裂口往上爬，系在耳边的红绳也跟着一跳。','引线','送针','收紧云角',[.19,.47,.71])
        const sky=[223,58,216,166,'#b2dbd8','#b6ded9','#b1dbd6'],red='#ac4224',gold='#a96018'
        const wool=[256,102,266,124,'#e4c7a1','#fcf6d6','#f7eacb','#f6e1bd']
        patch('M207 87L233 62L244 54L250 59L255 96L260 105L262 124L258 133L261 158L255 164L248 174L236 155L204 139Z',sky,-134,0)
        // A moving eye pulls two sections of thread. Both ends are fixed:
        // one to the spool, one to the backstitch on the cloud.
        const dx=[0,-5,5,0,9,1,0],dy=[0,6,-13,2,-18,1,0]
        const needle=part('sew',253,104,{x:dx,y:dy})
        const taut=part('string',248,175,{axis:90,sx:dy.map(y=>1-y/116),r:dx.map(x=>x*.49)})
        line(taut,'M246 59C223 86 199 107 220 136C231 151 255 149 248 175',red,1.18)
        line(taut,'M245 60C225 81 203 105 214 124','#ffe6c1',.38)
        patch('M244 109L260 108L262 123L266 130L260 142L259 158L252 164L245 133Z',sky,-124,0)
        line(null,'M249 174Q250 185 242 184',red,.91)
        const cinch=part('tension',245,49,{sy:dy.map(y=>Math.max(.15,(10+y)/10)),r:dx.map(x=>-x*3)})
        line(cinch,'M238 48Q246 49 246 61',red,1.02)
        line(needle,'M246 61L259 151',gold,2.13)
        line(needle,'M246.3 61L259.3 151','#f8d16c',.87)
        paint(needle,arc(246,58,1.44,5,0,tau,-.08)+'Z',null,gold,1.39)
        paint(needle,oval(246,57.6,.68,2.21),'#fde87e')
        // Recreate the two forelegs on either side of the moving needle.
        // Scale along the forearm axis with the elbow fixed inside the sleeve.
        const bridge=(name,x,y,offsetX,offsetY)=>{
            const vx=x-266,vy=y-131,tilt=Math.atan2(vy,vx)
            const angle=i=>Math.atan2(vy+offsetY[i],vx+offsetX[i])
            return part(name,266,131,{
                axis:tilt*180/Math.PI,r:offsetX.map((_,i)=>(angle(i)-tilt)*180/Math.PI),
                sx:offsetX.map((v,i)=>Math.hypot(vx+v,vy+offsetY[i])/Math.hypot(vx,vy))
            })
        }
        const far=bridge('farLeg',253,104,dx,dy)
        paint(far,'M248 105Q241 114 253 126L268 135L268 126Q258 113 257 105Z',wool,'#d7b785',.54)
        line(far,'M249 106Q246 107 247 114M248 106Q249 113 252 118M252 106Q251 113 256 120','#fffcdf',.53)
        line(needle,'M246 61L259 155',gold,2.04)
        line(needle,'M246 62L259 155','#ffe091',.56)
        skin(needle,'M246 105Q248 94 255 99Q261 99 257 108Q254 112 248 109Z',[248,99,257,105,'#392619','#92623a','#382313'])
        line(needle,'M249 105Q252 100 257 101','#43250e',.56)
        const nearX=dx.map((v,i)=>v-.079*dy[i]),nearY=dy.map(v=>v*.45)
        const near=bridge('nearLeg',254,124,nearX,nearY)
        paint(near,'M251 125Q257 123 265 125Q268 125 271 131L264 139Q257 137 251 128Z',wool,'#caa679',.38)
        line(near,'M253 126Q260 126 264 128M255 131Q260 136 267 135','#fff9dd',1.05)
        const hoof=part('hoof',255,124,{x:nearX,y:nearY,r:dy.map(y=>-y*.5)})
        skin(hoof,'M248 123Q249 114 258 119L262 127L260 130Q248 130 248 123Z',[247,120,259,132,'#352517','#886040','#bb8f63'])
        line(hoof,'M250 122Q254 120 258 122','#422819',.55)
        skin(null,'M265 128Q275 131 284 125L287 149L270 168Q256 151 265 128Z',[261,136,283,139,'#fff4d6','#274467','#1e2c49'])
        detail(null,'M274 132Q267 137 275 145Q267 153 277 160M273 135Q282 143 275 146Q283 152 275 154',null,'#e5c597',.77)
        for(const [i,x,y] of [[0,244,43],[1,248,36],[2,250,29]]) {
            const seam=part('cross'+i,x,y,{sx:[0,1.4,1,1,1],a:[0,1,1,.94,0],delay:.12+i*.18})
            line(seam,'M'+[x-3,y-1.8]+'L'+[x+3,y+1.8],red,1.3)
            line(seam,'M'+[x-2,y-1.3]+'L'+[x+1,y+.5],'#eab07a',.34)
        }
        const spool=part('spool',235,188,{sy:[1,.82,.96,.91,1],sx:[1,.9,1,.83,1]})
        skin(spool,oval(237,187,11.44,9.2),[225,186,248,186,'#b34422','#f38754','#be392b'])
        for(let j=0;j<4;j++)line(spool,'M226 '+(181+3*j)+'Q236 '+(189+2*j)+' 248 '+(182+3*j),'#e38461',.6)
        const ear=part('ear',295,87,{r:[0,-6,11,-9,5,0],delay:.12})
        skin(ear,'M291 84Q303 87 310 98L307 100Q294 97 291 84Z',wool,'#8f6358',.39)
        detail(ear,'M294 88Q302 89 306 98Q299 94 294 88Z','#edb3a2')
        const knot=part('loop',314,108,{r:[0,22,-12,8,-4,0]},ear)
        line(knot,'M314 109Q321 117 324 128M316 107L322 128',red,1.1)
    },
    vxpearling(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('梨子客栈醒了。窗里小鸮歪头眨眼，竹扇冲门口招两下。两扇花窗微动，檐下的灯穗悠悠回摆。','推开花窗','挥扇迎客','歪头眨眼',[.22,.49,.74])
        const cream='#ffe4ad',pine='#412113',dark='#2c110a',red='#ac4219'
        const ochre=[234,67,258,118,'#dba13c','#ffdc89','#9e5e22']
        const almond=[244,96,270,111,'#d19553','#ffe6aa','#ae6220']
        // The existing window frame masks the lower feathers as the owl
        // peeks up. The eyes are locked to the tilt of the skull.
        patch('M231 79Q252 66 281 81Q291 114 260 113Q211 117 231 79Z',[245,76,245,117,'#351107','#54230c','#7e411b'])
        line(null,arc(253,94,27,21,0,tau),'#904416',1.35)
        line(null,'M231 108Q248 116 267 112L283 108','#b85f27',1.53)
        const torso=part('owl',252,111,{y:[0,-3,-1,-4,0],sy:[1,1.13,.94,1.09,1]})
        skin(torso,'M238 94Q230 106 242 112L266 113L274 93Z',almond)
        detail(torso,oval(251,104,11,8),'#f6c98b')
        const head=part('head',253,99,{r:[0,-16,-3,17,-6,0],delay:.05},torso)
        skin(head,'M244 102Q238 100 239 89L235 74Q244 73 247 84L260 83L265 67Q270 74 265 90Q272 105 244 102Z',almond,pine,.55)
        const blink=part('winks',255,93,{sy:[[0,1],[.24,1],[.274,.05],[.305,1],[.68,1],[.713,.04],[.74,1],[1,1]]},head)
        for(const [i,x,y] of [[0,252,94],[1,261,90]]){
            paint(head,oval(x,y,4.9),cream)
            detail(head,'M'+[x-4,y-1]+'Q'+[x,y-6,x+4,y-1],null,'#9f621c',1.12)
            paint(blink,oval(x,y,3),dark)
            paint(blink,oval(x+.64,y-1,1),'#fff7d4')
            line(head,'M'+[x-4,y]+'Q'+[x,y+2,x+4,y],'#321914',.49)
        }
        paint(head,'M254 96L258 94L258 100Z','#b05a1c')
        const wing=part('wing',268,103,{r:[0,14,-19,18,-21,6,0]},torso)
        line(wing,'M268 101L281 82','#b17c2c',1.62)
        skin(wing,'M269 86Q278 68 291 83L285 88L279 86Z',[272,78,285,87,'#d4c75b','#9a911f','#b96e26'],pine,.5)
        for(let j=0;j<5;j++)line(wing,'M280 87L'+[272+j*4,82+Math.abs(j-2)],'#fada73',.45)
        skin(wing,'M265 97L281 86Q283 98 268 105Z',almond)
        detail(wing,'M268 100L273 99L277 95L280 89',null,pine,.97)
        for(const [k,x,u] of [[0,237,226],[1,286,295]]){
            const sash=part('lattice'+k,x,96,{sx:[1,.67,1.08,.86,1],delay:k*.095})
            patch(oval(u,95,10.88,19.72),ochre)
            skin(sash,oval(u,95,10.3,18.63),ochre,red,1.43)
            detail(sash,'M'+[u-6,92]+'L'+[u+6,92,u+6,99,u-6,99]+'Z',null,red,1.07)
            detail(sash,'M'+[u,77]+'L'+[u,114]+'M'+[u-8,87]+'L'+[u+8,87]+'M'+[u-7,105]+'L'+[u+7,105],null,red,1.17)
        }
        patch('M181 146L198 147L198 186L182 186Z','#f6d5a6',-82,0)
        const lamp=part('lantern',190,144,{r:[0,14,-18,14,-5,0],delay:.059})
        line(lamp,'M190 143L190 180',pine,.82)
        skin(lamp,'M187 150Q181 151 184 165Q191 171 197 165L196 153L192 150Z',[182,158,197,158,'#c05e1b','#ffdc75','#ffb546','#bb4917'],pine,.53)
        detail(lamp,'M188 150Q186 157 188 168M192 150Q194 158 192 168',null,'#ef8434',.43)
        const tail=part('fringe',190,170,{r:[0,-17,23,-10,7,0],delay:.13},lamp)
        paint(tail,'M190 167L192 183L188 183Z',red)
        const warm=part('light',190,160,{a:[0,.5,.16,.55,0]},lamp)
        paint(warm,oval(190,160,4,6),'#ffff96')
    },
    vxcloudmill(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('炉火一旺，笼里的云吞跟着探头。最先出笼的那一只顺着热气飞起，卷卷的尾巴绕开竹盖又绕回来。','炉火窜起','冲出蒸笼','回头一笑',[.16,.48,.77])
        const wall=[195,71,297,31,'#e0ae85','#d9a77f','#d29f77','#cd9a73']
        const gold='#d79758',snow='#fff1d2',dough=[272,19,279,58,'#fff8e7','#fed59c','#de9e5a','#f9d29e']
        patch('M202 54C214 37 238 35 254 36Q248 9 278 12Q300 5 315 14Q342 9 338 36Q327 70 289 72Q259 86 221 72Q200 71 202 54Z',wall)
        // The head is on a different track from each of the two steam curls.
        const cloud=part('lift',291,43,{x:[0,-13,13,-5,0],y:[0,19,-4,8,0],r:[0,-8,3,5,0],sx:[1,.94,1.06,.96,1]})
        const wisp=part('cloudlet',301,53,{r:[0,-10,11,-6,0],sx:[1,.74,1.12,.9,1]},cloud)
        const flourish='M300 51Q298 65 280 66Q267 88 245 76Q219 82 221 63Q224 51 234 51Q244 39 257 54Q277 66 287 51Z'
        skin(wisp,flourish,dough)
        detail(wisp,'M292 51Q286 69 265 63C275 76 252 77 253 69Q257 62 261 70M238 74C213 60 259 45 249 62Q243 71 239 65',null,snow,2.7)
        const tuft=part('curl',300,58,{r:[0,16,-12,8,0],delay:.122},cloud)
        line(tuft,'M279 65C302 52 305 71 316 60Q320 53 313 54Q310 55 312 58','#dfba83',3)
        const bun=part('dumpling',294,45,{sy:[1,.87,1.12,.97,1],delay:.065},cloud)
        skin(bun,'M251 45Q271 37 277 25Q289 4 307 15C328 19 332 47 302 53Q281 56 271 45Z',dough,'#e3a560',.44)
        detail(bun,'M255 44Q277 38 282 27Q294 10 300 21L285 37Q272 47 255 44Z','#eeaf75')
        detail(bun,'M288 30Q290 27 294 30M308 27L312 29',null,'#74361c',.93)
        detail(bun,oval(288,34,3,2.3)+oval(313,33,2,1.45),'#f49467')
        const giggle=part('laugh',301,31,{sx:[1,.6,1.2,.8,1],sy:[1,.4,1.31,.42,1]},bun)
        paint(giggle,'M298 30Q302 33 305 29Q304 37 300 34Z','#7a2a11')
        const whiskers=part('whiskers',294,31,{r:[0,-8,6,-4,0],delay:.09},bun)
        line(whiskers,'M289 31C278 32 271 44 263 36Q253 25 262 23Q268 24 262 28M309 25C329 35 331 20 321 23',snow,1.36)
        for(let i=0;i<2;i++){
            const x=244+i*38,y=127-i*5
            const peek=part('rise'+i,x,y,{y:[0,-6,1,-10,0],sy:[1,1.14,.87,1.01,1],delay:.14*i})
            skin(peek,oval(x,y,15.2,11.7),[x,y-10,x,y+12,'#fff3d6','#f9d7a8','#ce8a43'])
            detail(peek,'M'+[x-7,y-1]+'Q'+[x-5,y+2,x-2,y-1]+'M'+[x+1,y-1]+'Q'+[x+4,y+2,x+6,y-1],null,'#75401d',.68)
        }
        skin(null,'M232 145Q237 127 256 130Q272 125 277 145Z',dough)
        detail(null,'M250 138Q252 141 255 138M262 138Q259 141 257 138',null,'#864d23',.8)
        const steam=part('steam',260,122,{sy:[1,.9,1.07,.8,1],r:[0,-18,12,-8,0],a:[0,.74,.28,.85,0]})
        line(steam,'M262 115Q232 106 268 93C303 82 260 72 269 64','#80fff6db',2.76)
        const flame=part('fire',248,211,{sx:[1,.8,1.17,.94,1],sy:[1,1.12,.96,1.27,1]})
        paint(flame,'M239 212Q229 207 241 198L243 203L250 195Q259 200 266 207Q263 214 239 212Z',[248,195,248,213,'#a6cd3911','#edff7200','#e3fbc717'])
        paint(flame,oval(249,210,7,1.75),snow)
    },
    vxanglers(api) {
        const {describe,part,skin,patch,paint,line,detail,oval}=api
        describe('老船匠踩稳月牙，抡起木槌轻重各敲一次。铜补丁上迸出的火星变成小星，匠人的衣带和水中金色倒影接着摇曳。','蓄劲','落槌生星','轻敲收势',[.17,.38,.69])
        const night=[237,84,266,110,'#0a1c33','#0c1f36'],edge='#492b1f'
        const tan=[258,78,274,97,'#6f3b25','#c88747','#563525','#8e4c2e']
        const lapis=[249,106,264,112,'#1e3045','#193043','#1b253e']
        const flare='#ffdb6b'
        patch('M249 96L260 88L259 83L266 79L276 87L273 95L266 97L266 107L262 105L258 101L253 99L249 99Z',night,-126,0)
        patch('M234 106L239 102L238 111L234 111Z',night,-115,-10)
        paint(null,'M237 100Q240 99 244 103L247 102L244 112Q241 117 234 119Q238 117 237 100Z',[238,102,245,113,'#f0d8ae','#ceb188','#75563e'])
        line(null,'M237 104Q239 113 235 117M240 106Q241 111 238 116M238 103Q242 108 238 114M242 107Q244 111 240 114','#bde8d2ac',.42)
        line(null,'M238 104Q240 114 234 118M241 105Q243 113 238 117','#8d846344',.36)
        // Author-time two-handed grip. The front hand slides down the
        // handle on approach, and the elbow follows the hand, not the head.
        const beats=[
            [0,0,0,0,20],[.13,2,-6,-8,18],[.24,-2,-7,-78,13],
            [.319,1,-3,-148,10],[.352,2,0,-171,9],[.425,0,-3,-134,11],
            [.528,-1,-6,-78,14],[.65,2,0,-171,9],[.735,1,-4,-121,11],
            [.893,0,-7,-23,18],[1,0,0,0,20]]
        const samples=beats.slice(1).flatMap((end,i)=>{
            const begin=beats[i],n=Math.max(3,Math.ceil(60*(end[0]-begin[0])))
            return Array.from({length:n},(_,k)=>begin.map((v,j)=>{
                const f=k/n
                return v+(end[j]-v)*(j===0?f:.5-.5*Math.cos(f*Math.PI))
            }))
        }).concat([beats.at(-1)])
        const track=j=>samples.map(k=>[k[0],k[j]])
        const hammer=part('swing',239.5,106,{x:track(1),y:track(2),r:track(3)})
        const posed=samples.map(([t,x,y,r,h])=>{
            const ang=(r-33)*Math.PI/180
            const a=[239.5+x,106+y],b=[a[0]+h*Math.cos(ang),a[1]+h*Math.sin(ang)]
            const d=Math.abs(r)/171
            const nearElbow=[245+.7*x-2*d,116+.6*y-2*d]
            const farElbow=[b[0]*.59+256*.41+5*(1-d),b[1]*.52+102*.48+4]
            return [t,[251,105],nearElbow,a,[254,103],farElbow,b]
        })
        function segment(name,i,upper){
            let last=0
            const frames=posed.map(p=>{
                const [x,y]=p[i],[u,v]=p[i+1]
                let r=Math.atan2(v-y,u-x)*180/Math.PI
                while(r-last>180)r-=360
                while(last-r>180)r+=360
                last=r
                return [p[0],x,y,r,Math.hypot(v-y,u-x)/12]
            })
            const k=j=>frames.map(f=>[f[0],f[j]])
            const g=part(name,0,0,{x:k(1),y:k(2),r:k(3),sx:k(4)})
            if(upper){
                paint(g,'M-4 -3Q-1 -7 6 -4L12 -3.5Q15 0 12 3L4 5Q-5 6 -4 -3Z',[0,-5,0,5,'#30435a','#172744','#0e1d34'],'#111927',.38)
                line(g,'M-1 -3Q4 -4 8 -2M3 3Q8 3 11 1','#40506c',.54)
                paint(g,'M8 -3.3Q9 -5 12 -3L14 0L12 3Q10 4 8 3Q11 0 8 -3.3Z',[9,-4,9,3,'#efd3b2','#ba8e68','#70503c'])
            }else{
                paint(g,'M-2 -2Q1 -3.7 5 -2.1L12 -1.45L12 1.6L4 2.4Q-4 3 -2 -2Z',[3,-2.5,3,2.5,'#a36439','#e49f63','#97512a'],edge,.44)
                line(g,'M2 -1.6L9 -1.1','#f9c589',.4)
            }
        }
        segment('rearSleeve',4,true)
        segment('rearArm',5,false)
        const body=part('back',260,120,{r:[0,2,-3,1,-2,0]})
        skin(body,'M246 101L253 99Q260 99 266 111L265 115L251 120Q244 116 246 101Z',lapis)
        detail(body,'M249 103Q256 107 264 114Q259 118 252 117Z','#223e54')
        paint(body,'M242 103L251 97L253 99L244 105Z','#ad303852')
        const cloth=part('knot',262,116,{r:[0,-13,10,-7,6,0],sx:[1,.9,1.1,.97,1]},body)
        patch('M265 117L275 116L286 114L286 121L275 122L284 125L278 128L272 127Z',night,-124,-31)
        skin(cloth,'M255 115L266 114Q271 123 276 118Q283 114 285 119Q281 117 276 121Q269 126 263 117Q272 124 280 123Q282 123 282 126Q270 124 259 118Z',[266,116,270,125,'#396175','#152235','#0e2534'])
        line(cloth,'M255 118L265 114Q271 123 276 119Q281 115 284 118','#42748c',.87)
        segment('nearSleeve',1,true)
        segment('nearArm',2,false)
        line(hammer,'M236 108.5L268 87',edge,2.54)
        line(hammer,'M236 108.1L268 86.6','#bc8053',1.4)
        line(hammer,'M236 107.6L268 86.1','#efbd7d',.41)
        skin(hammer,'M261 85Q260 83 266 81L273 88Q274 91 269 94Z',tan,edge,.64)
        line(hammer,'M261 85L269 94Q268 91 273 88M263 84L269 90','#dda05d',.62)
        detail(hammer,oval(270,91,1.18,1.45),'#ab7041')
        const grip=part('sliding',239.5,106,{
            x:samples.map(([t,x,y,r,h])=>[t,h*Math.cos(33*Math.PI/180)]),
            y:samples.map(([t,x,y,r,h])=>[t,-h*Math.sin(33*Math.PI/180)])
        },hammer)
        for(const g of [hammer,grip]){
            paint(g,'M237 105Q239 101 242 104Q244 105 242 107L240 109Q237 110 237 105Z',[237,103,240,108,'#ffe1aa','#c88a55','#8e4928'],edge,.4)
            line(g,'M237.6 105L239 106M239 103.8L240.6 105.3M240.2 103L242 104.6','#8c4826',.41)
        }
        const plate=part('copper',214,121,{sy:[[0,1],[.332,1],[.35,.84],[.385,1.04],[.42,1],[.64,1],[.655,.86],[.7,1.02],[1,1]]})
        skin(plate,'M197 119L204 114L224 136L218 141Z',[201,118,218,139,'#873619','#eb8a31','#a44613'],edge,.5)
        for(const [i,x,y] of [[0,205,119],[1,217,134]])paint(plate,oval(x,y,1.22),flare)
        for(const [i,t] of [[0,.352],[1,.65]]){
            const light=part('impact'+i,213,121,{a:[[0,0],[.04,1],[.11,.4],[.4,0],[1,0]],delay:t})
            shine(api,light,213,121,8-i*2,'#fff1ab',flare)
            for(let k=0;k<5;k++){
                const flight=[[-11,-30],[-6,-45],[-2,-19],[7,-39],[14,-26]][k]
                const rise=part('spark'+i+k,213,122,{delay:t+.004*k,a:[0,1,.83,.08,0],
                    x:[0,flight[0],flight[0]*1.56+i*2],y:[0,flight[1],flight[1]*1.23,flight[1]*.66],r:[0,k*23,50+k*33]})
                paint(rise,star(213,122,1.1+k*.24,2.1+k*.33),k%2?'#ffd37a':'#fff7cf')
            }
            ripple(api,'glint'+i,232+i*39,214,40,2.6,t,'#9effbe63')
        }
    },
    vxsailshoe(api) {
        const {describe,part,patch,skin,paint,line,detail,oval}=api
        describe('一缕浓墨翻成江潮，把红帆送出砚池。船头顺着浪峰轻轻抬起，帆面吃满风，远山飞瀑落进云里。','墨浪抬头','红帆过峰','落进潮间',[.17,.46,.72])
        const ivory=[177,85,232,137,'#f5e8d9','#f3e6d5','#efe3cf']
        const blue=[201,125,200,143,'#56747c','#1b3a47','#628890','#e6dfbc']
        const tea='#5f3524',luster='#d4aa68'
        patch('M168 123L200 106L206 119L214 146L170 148Z',ivory,-108,0)
        patch('M208 124Q252 122 270 152L243 150L226 144L204 148L194 126Z',ivory,-139,-5)
        const crest=part('tide',260,151,{sy:[1,1.22,.88,1.08,1],sx:[1,.91,1.045,.95,1],r:[0,4,-3,2,0]})
        const surf='M266 154Q249 145 235 144Q219 138 204 144Q175 151 168 129Q183 142 202 132Q220 121 238 137L250 141Z'
        skin(crest,surf,blue)
        line(crest,'M173 132Q186 148 208 135Q218 127 232 133Q251 145 261 149','#e4ebda',.92)
        line(crest,'M196 144C229 130 232 141 249 146M212 136Q219 132 229 135','#b5d2d0',.74)
        const boat=part('hull',190,136,{x:[0,4,15,6,0],y:[0,1,-2,0,0],r:[0,4,-15,5,0]},crest)
        skin(boat,'M176 126Q191 133 201 134L197 139Q181 137 176 126Z',[186,129,185,137,'#bd804c','#442313'],tea,.65)
        line(boat,'M178 129L194 134',luster,.49)
        line(boat,'M190 132L190 116',tea,.71)
        const sail=part('sail',189,131,{r:[0,-8,8,-5,0],sx:[1,.77,1.14,.86,1]},boat)
        skin(sail,'M184 128Q184 117 199 111L201 118L199 132Z',[184,120,202,127,'#8b2618','#d95c32','#873622'],tea,.52)
        for(let i=0;i<4;i++)line(sail,'M'+[186-i*.69,121+i*2.2]+'L'+[198,115+i*4],tea,.47)
        const spray=part('foam',184,134,{y:[0,-6,-2,-7,0],a:[0,.8,.27,.9,0]},boat)
        field(api,spray,65,31,(r,j)=>[173+r()*9+j*.29,126+Math.sin(j*.24)*2+r()*3,.24+.68*r()],['#fffde6','#749298','#8a9081'])
        const river=part('plume',272,152,{a:[0,.73,.34,.79,0],sx:[1,1.1,.82,1.07,1]})
        line(river,'M270 155C269 146 289 148 278 122C277 105 295 109 285 84','#b5fbfbf0',1.4)
        for(let j=0;j<3;j++) {
            const water=part('fall'+j,280,71,{y:[-7,0,10,14],a:[0,.86,.5,0],delay:.12*j})
            line(water,'M'+[286+j*3,67]+'Q'+[276+j*5,73,274+j*6,88+j*3],'#d5fff9ed',.9)
        }
        ripple(api,'inkpond',275,156,21,3.31,.25,'#dffff1d9')
    },
    vxpepper(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('辣椒小火车烧开了第一壶水。大轮领着小轮转，连杆沿着三枚偏心销一起跑。烟囱一鼓一鼓，椒梗随车身颠两下。','点火','车轮起转','热气卷过屋檐',[.16,.42,.72])
        const brass=[249,137,280,174,'#9c3913','#fad776','#7e260b','#f4bc4e','#96380e']
        const cayenne=[213,134,215,172,'#e21f09','#990b01','#6b0504','#381410']
        const edge='#75330c',light='#ffe073'
        // The pins share an angular phase. The wheel rims roll through
        // the same distance, so the two smaller wheels turn faster.
        const distance=[0,8,51,93,161,232,257]
        const wheel=(name,x,y,r)=>{
            const g=part(name,x,y,{r:distance.map(d=>-d*180/(r*Math.PI))})
            skin(g,oval(x,y,r),brass,edge,1)
            paint(g,oval(x,y,r*.85),[x-r,y-r,x+r,y+r,'#46210c','#85331a','#3e1205'],'#f4c86f',1.1)
            let spokes=''
            for(let j=0;j<12;j++)spokes+='M'+[x,y]+'L'+point(x,y,r*.84,r*.84,j*tau/12)
            paint(g,spokes,null,[x-r,y-r,x+r,y+r,'#c37230','#f4cf74','#bf6f16'],1.28)
            paint(g,oval(x,y,r*.28),brass,edge,.74)
            let dots=''
            for(let j=0;j<12;j++)dots+=oval(...point(x,y,r*.7,r*.7,j*tau/12),.78)
            paint(g,dots,'#ffde88')
            line(null,arc(x,y,r-.93,r-.93,3.92,5.82),'#ffdc7d',.9)
        }
        wheel('front',217.2,179.2,14.6)
        wheel('drive',268.2,169.5,22.5)
        wheel('rear',310.4,175.2,15.1)
        const turn=part('crank',268,170,{x:t=>4.1*Math.sin(-4*tau*t*t*(3-2*t)),y:t=>4.1*(Math.cos(-4*tau*t*t*(3-2*t))-1)})
        const rods='M217 179L268 169L310 175'
        line(turn,rods,edge,3.37)
        line(turn,rods,'#dda448',2.23)
        line(turn,rods,light,.59)
        for(const [x,y] of [[217,179],[268,169],[310,175]]){
            paint(turn,oval(x,y,4),brass,edge,.58)
            paint(turn,oval(x,y,1.83),light,edge,.68)
        }
        patch('M326 107Q355 93 354 116L343 148L327 138L322 125L335 117Z','#fcd586',-192,0)
        const stalk=part('stalk',331,135,{r:[0,-8,4,-7,11,-9,6,0]})
        skin(stalk,'M326 126Q342 133 345 114Q345 101 336 110Q334 119 343 115L341 111C330 101 345 94 351 111Q355 126 337 140L332 151Z',[334,111,352,127,'#484704','#afaf16','#374305'],edge,.57)
        line(stalk,'M335 138Q352 116 344 108','#ffcd5b',.72)
        skin(null,'M327 132Q345 136 337 153L332 158Q339 145 327 132Z',cayenne)
        const pipe=part('stack',206,142,{sy:[1,.9,1.09,.94,1.08,.93,1.03,1]})
        skin(pipe,'M193 141L202 132L200 116L213 116L211 131L222 139L206 144Z',[196,124,217,137,'#89431d','#f2c467','#b37222','#f7d475','#804520'],edge,.61)
        line(pipe,'M200 117L213 117M201 128L212 128',edge,.88)
        for(let j=0;j<3;j++){
            const mist=part('steam'+j,207,115,{delay:.174*j,r:[0,8,16,-4],a:[0,.89,.63,0],x:[0,3,30,53],y:[0,-16,-31,-57],sx:[.6,1,1.4,2],sy:[.76,1,1.7,2.3]})
            paint(mist,'M201 116C197 112 201 107 205 107C209 97 219 105 216 110Q217 118 201 116Z','#c9fff6d4')
            line(mist,'M204 112C208 115 215 111 211 108Q207 106 207 110','#fffcec',.93)
        }
        const lamp=part('window',306,118,{a:[0,.65,.43,1,.36,.91,0]})
        paint(lamp,oval(306,119,8.5,8.5),'#5fffc425')
        shine(api,lamp,305,118,3.53,'#fffaae','#ff9624')
    },
    vxwritethewind(api) {
        const {describe,part,patch,skin,detail,paint,line,oval}=api
        describe('毛笔轻提，墨燕从一笔白练里抖开翅膀。两翼先压后扬，剪尾跟着转向，尾端的墨丝收细成珠，落回砚池。','运笔','按翼离墨','展尾滑翔',[.17,.4,.71])
        const sky=[190,108,325,132,'#113438','#123438','#16373c','#193b40']
        const black='#07111a',pearl='#fff4e5',mist='#77c1ca'
        const down=[194,123,210,102,'#5f7b83','#f3f6ee','#a3b8bc','#101d26','#070e12']
        const wing=[211,94,229,117,'#030c11','#26414d','#fcfbf3','#91b0b8','#10252c']
        patch('M164 90Q186 99 207 76L250 43Q238 92 273 65Q271 101 227 121L222 124Q257 133 276 151L300 161Q276 160 248 143L216 132L249 162Q245 166 219 145L187 131Q165 120 164 90Z',sky)
        patch('M263 146Q300 165 310 140L318 110L346 51L360 42L360 80L343 105L315 145Q301 169 269 154Z',[297,100,319,156,'#16383c','#183a40','#183b3f'])
        const pen=part('brush',360,52,{r:[0,-5,13,6,0],y:[0,5,-12,4,0]})
        skin(pen,'M314 141Q315 123 324 113L355 51L360 49L360 63L333 114Q330 129 314 141Z',[335,80,348,86,'#5d3320','#ffe0a5','#905831','#55301d'])
        detail(pen,'M323 106L334 83L345 88L332 113Z',black)
        detail(pen,'M323 106L332 113Q327 129 314 141Z',[320,111,319,141,'#b4c2bf','#ffe8d2','#72939b',black])
        line(pen,'M326 101L335 106M329 96L338 101','#d9cfaa',.7)
        const silk=part('ink',258,152,{sx:[1,1.06,.8,.98,1],sy:[1,.85,.4,1.18,1],r:[0,-3,-19,3,0],a:[.82,.61,0,.28,.82]})
        line(silk,'M211 125C261 128 281 189 314 141Q308 151 284 181','#dbf9f7eb',.63)
        const flight=part('lift',198,116,{x:[0,6,13,7,0],y:[0,-14,-29,-10,0],r:[0,4,-10,5,0]})
        const tail=part('fork',208,123,{r:[0,9,-14,13,-8,0],sx:[1,.8,1.08,.92,1],delay:.07},flight)
        skin(tail,'M202 112L239 145L270 154L219 131L247 159L232 146L206 131Z',[213,118,248,148,'#020f17','#284354','#ffffff','#a9c4c9'])
        line(tail,'M215 123Q244 147 265 151M213 126Q230 149 245 157',pearl,.83)
        paint(tail,oval(244,157,1.16),'#d5f9f3')
        const flap=[0,-19,31,-17,39,-14,29,-7,0]
        const back=part('farWing',191,108,{r:flap.map(v=>v*.87),sy:[1,1.04,.72,1.09,.76,1.07,.74,1.03,1]},flight)
        skin(back,'M186 106Q192 89 206 86Q235 78 245 51Q238 81 208 104L196 112Z',[212,82,224,98,black,'#617c8a',pearl,'#6d8996'])
        line(back,'M196 97Q235 84 245 52M203 100Q220 92 231 80','#fcfcf8',.74)
        skin(flight,'M169 95L190 99Q206 105 216 129Q179 129 175 105Z',down)
        detail(flight,'M169 95L191 100L195 110L177 101Z',black)
        paint(flight,oval(178,99,1,.76),pearl)
        paint(flight,oval(179,104,2,1.35),'#aa3b21')
        const near=part('wing',190,108,{r:flap.map(v=>v*1.17),sy:[1,1.16,.79,1.13,.72,1.08,.78,1.04,1],delay:.042},flight)
        const tip=part('primaries',223,104,{r:flap.map(v=>v*.21),delay:.099},near)
        skin(tip,'M211 102Q255 96 268 72Q261 93 242 102L255 100L237 108L239 111L223 115L216 118Z',wing)
        for(let j=0;j<5;j++)line(tip,'M'+[218,104+j*2]+'Q'+[249-j*4,97+j*3,264-j*6,81+j*7],j%2?'#dee8e4':'#839ca5',.59)
        skin(near,'M187 107Q199 97 224 99L229 113L206 121Q197 110 187 109Z',wing)
        line(near,'M189 107Q203 98 222 100',pearl,.61)
        const pearlDrop=part('pearl',314,140,{x:[0,-4,-9,-13],y:[0,5,18,43],a:[0,1,.87,0],delay:.16})
        paint(pearlDrop,oval(314,140,1.65,2.25),pearl)
        ripple(api,'ring',301,183,27,5,.7,'#f3fffff0')
        const glint=part('reflection',255,186,{sx:[1,.64,1.19,.85,1],a:[0,.85,.27,.81,0]})
        line(glint,arc(255,187,58,9,.21,3.23),'#c7f6f9f3',.79)
        shine(api,glint,249,184,3.35,'#fff6dd',mist)
    },
    vxteacircus(api) {
        const {describe,part,patch,skin,detail,paint,line,oval}=api
        describe('竹蜻蜓在壶盖上加速，叶片转到侧面便缩短。青花壶离开屋脊，藤篮跟着晃，红绸从提梁抖向梢头。','旋翼起动','青花离地','飘过瓦顶',[.17,.43,.71])
        const air=[176,118,357,129,'#bfd3e2','#bcd1df','#c1d5e4','#cbdff0']
        const gold='#bb7326',blue='#234489',amber='#90521b',white='#f6eee1'
        const red=[307,80,306,91,'#bf151b','#ee5030','#8a051a']
        const cane=[169,49,204,76,'#a06426','#efd7a2','#d8b574','#a56220']
        patch('M161 59Q202 43 239 47L324 21L350 25L338 48L266 59L262 69L276 73L278 145L281 168L201 171L193 117L179 96L216 91L232 71L162 76Z',air,-152,0)
        patch('M272 74Q348 68 360 69L360 140Q329 107 306 129L252 150Z',air,-224,0)
        const kettle=part('takeoff',243,123,{r:[0,2,-3,4,0],x:[0,4,-2,2,0],y:[0,6,-12,-7,0]})
        // Each silk tail flexes around its own stitched seam. Continue the
        // threads beyond the crop so the tips cannot break off mid-flight.
        const ribbon=part('scarf',287,88,{r:[0,12,-13,9,-8,0],sx:[1,.98,1.05,.98,1.08,1]},kettle)
        const flutter=part('end',317,84,{r:[0,-18,23,-24,17,-6,0],delay:.08},ribbon)
        const lower=part('drape',291,87,{r:[0,9,-15,7,-6,0],delay:.031},kettle)
        const lash=part('stream',318,109,{r:[0,-24,14,-16,18,-9,0],delay:.115},lower)
        const silk=[337,80,340,93,'#7a0b16','#d62a20','#f74729','#b00813']
        paint(flutter,'M312 79C329 75 331 97 345 86C359 75 375 62 392 78L392 84C371 72 365 87 344 92C328 96 321 82 312 84Z',silk)
        line(flutter,'M315 81C328 79 333 100 351 85Q368 71 387 79','#ff8558',.69)
        skin(flutter,'M311 79C330 75 328 97 345 86Q352 76 360 76L360 85C344 99 328 93 321 86L311 83Z',silk)
        paint(flutter,'M345 88C354 83 354 76 365 73L375 73L375 80C364 79 354 90 345 91Z',[353,79,359,87,'#c71e17','#ed4833','#a81416'])
        line(flutter,'M342 91Q348 91 357 83Q367 75 376 78','#ee5039',.61)
        line(flutter,'M344 90Q351 86 355 82Q364 73 370 76','#a41419',.58)
        skin(ribbon,'M284 91Q296 84 308 80Q316 76 323 81L317 85Q305 82 287 93Z',red)
        const dark=[334,108,342,121,'#80040e','#eb4a29','#9e0615']
        paint(lash,'M314 101Q322 118 337 112C357 104 367 135 393 115L392 128Q371 144 357 126C345 113 320 130 313 109Z',dark)
        skin(lash,'M312 102C328 123 337 102 352 112L360 124L355 124C347 113 327 131 311 108Z',dark)
        paint(lash,'M342 110C354 109 360 124 374 121L378 131Q366 136 355 122Q349 114 340 114Z',[349,113,357,125,'#930512','#bd1817','#9d0917'])
        line(lash,'M345 112Q350 113 359 122Q364 128 375 126','#ef4930',.67)
        line(lash,'M319 112Q327 118 340 115Q353 111 362 125','#ff6945',.58)
        skin(lower,'M288 89Q298 79 314 94Q324 109 322 114L315 111C307 104 310 90 288 89Z',red)
        line(lower,'M290 88Q307 81 318 108','#fb6746',.72)
        for(const [i,x] of [[0,220],[1,262]]){
            const basket=part('skid'+i,x,144,{r:[0,-14,13,-9,5,0],delay:i*.07},kettle)
            line(basket,'M'+[x-10,157]+'L'+[x,140,x+10,158],amber,.74)
            skin(basket,'M'+[x-13,156]+'L'+[x+12,156,x+8,166,x-9,165]+'Z',cane,amber,.66)
            detail(basket,'M'+[x-10,159]+'L'+[x+10,159]+'M'+[x-8,162]+'L'+[x+8,162],null,amber,.73)
        }
        skin(kettle,'M268 103Q275 83 291 86C312 90 313 124 275 137L277 131C307 118 298 92 288 96Q282 96 277 110Z',white,blue,.84)
        skin(kettle,'M204 131C192 125 197 111 185 102Q181 98 192 97Q199 100 206 109Q213 93 237 94L260 94C289 103 289 135 265 147Q265 154 223 152Q205 146 204 131Z',[216,99,270,146,'#ffffff','#b4c9dc','#fff8e5','#7690c8'],blue,.82)
        detail(kettle,'M189 102Q201 108 201 121M206 111Q207 129 215 134M273 103Q276 97 281 95M301 107Q303 119 288 126',null,blue,1.67)
        skin(kettle,'M280 89Q289 83 291 89L294 95Q284 98 283 95Z',red,amber,.48)
        detail(kettle,'M284 88L286 95M288 87L290 94',null,'#ff855b',.72)
        detail(kettle,arc(241,120,37,24,.36,2.78)+arc(242,125,38,23,.36,2.76),null,blue,1.72)
        for(let i=0;i<4;i++){
            const x=217+i*16,y=109+i%2*13
            detail(kettle,'M'+[x-7,y+3]+'C'+[x-6,y-11,x+14,y-8,x+5,y+2]+'Q'+[x-1,y+6,x-3,y,x,y-5,x+2,y],null,blue,1.55)
        }
        skin(kettle,'M219 91Q223 82 238 80Q237 74 245 73Q255 74 256 80Q268 83 269 95Q246 99 219 94Z',red,amber,.68)
        detail(kettle,'M239 81Q234 83 232 91M247 81Q243 85 242 92M253 82Q258 85 258 95M224 93Q244 96 266 95',null,'#ff8861',.77)
        line(kettle,'M247 75L247 52',amber,4.05)
        line(kettle,'M246 77L246 52','#ffdd82',1)
        // Compress the spinning disc in camera space. Invert the compression
        // below the rotor so frame zero uses the painted blades, unmodified.
        const plane=part('plane',247,54,{sy:.34,sx:.874,axis:-11},kettle)
        const spin=part('rotor',247,54,{r:[0,65,294,603,919,1049,1080]},plane)
        const back=part('restore',247,54,{sy:1/.34,axis:-11},spin)
        skin(back,'M165 65Q170 51 229 54L247 53L239 58C200 69 172 74 165 65ZM249 52C274 41 334 14 340 30Q342 49 250 55Z',cane,amber,.68)
        detail(back,'M251 53Q305 44 338 32Q328 47 251 53Z',[300,34,303,45,'#f8d595','#cb8f47','#a16525'])
        detail(back,'M168 64Q199 58 245 55M254 52L335 30M195 57L198 67M214 56L215 62M290 39L292 47M309 32L313 43',null,gold,.64)
        paint(kettle,oval(247,54,4.6,3.31),[247,51,247,58,'#e69523',white,amber])
        const breath=part('vapor',188,99,{sx:[.55,1.18,.74,1.03,.65],a:[0,.18,.6,.2,0]},kettle)
        line(breath,'M188 100C182 90 169 99 173 88Q176 83 179 88','#fffff0',2.75)
    },
    vxseedsong(api) {
        const {describe,part,patch,paint,skin,detail,line,oval}=api
        describe('笋壳里冒出来的小黄鹂吸足一口气。两只翅膀托起唢呐，趾尖轮番按孔。高音一响，几片竹叶朝天飞去。','鼓腮','扬起喇叭','落翅换气',[.18,.42,.72])
        const straw=[155,57,215,93,'#f8ddb6','#fadfb6','#f8dfb9']
        const brass=[185,57,174,76,'#b68121','#f8c965','#8f4a13','#ffd060']
        const chest=[254,114,244,150,'#e3ae36','#ffe865','#e7a92e']
        const outline='#623811',coal='#281e1d',ochre='#b0842d'
        // Low contrast leaves in the upper margin remain stationary.
        patch('M159 84L163 54L181 36L193 42Q186 55 210 66L225 75L257 90L253 101L231 103L203 105L193 89L184 83Z',straw,-134,0)
        const breath=part('chest',256,152,{sx:[1,1.09,.98,1.05,1],sy:[1,1.11,.92,1.04,1]})
        skin(breath,'M237 112L284 123Q270 137 252 157L239 149Z',chest)
        const horn=part('horn',258,95,{r:[[0,0],[.16,-9],[.38,14],[.52,8],[.64,13],[.82,-5],[1,0]]})
        const sleeve=[225,86,211,111,'#ffdf4b','#ecb42b','#574428','#392e28']
        paint(null,'M215 106Q229 119 252 124L252 131Q230 132 215 106Z',sleeve)
        skin(horn,'M205 83Q201 75 217 73L224 87L238 105L222 114Q206 108 205 83Z',sleeve,outline,.49)
        line(horn,'M194 69L256 97',coal,6.8)
        line(horn,'M195 67L253 95','#864825',2.24)
        skin(horn,'M166 81Q162 64 184 42Q192 43 190 53L200 67L195 78L184 76Z',brass,outline,.73)
        detail(horn,arc(177,62,6.9,19.1,0,tau,.49)+'Z',[171,46,177,71,'#784211','#743706','#cea33e','#f6d05b'],ochre,.86)
        line(horn,arc(177,62,7.4,20,0,tau,.49),'#ffc448',.88)
        line(horn,'M197 65L193 74M219 74L216 84M250 90L248 97','#fdcf6d',1.11)
        skin(horn,'M231 88L242 85Q242 101 272 116L277 130Q230 129 231 98Z',sleeve,outline,.73)
        detail(horn,'M238 94Q243 111 263 119L246 115L250 121L236 113L233 98Z','#a67329')
        for(let i=0;i<4;i++){
            const x=i<2?208+i*4:234+(i-2)*4,y=i<2?77+i*2:87+(i-2)*2
            const fingering=part('valve'+i,x,y,{r:[0,21,-11,25,-8,0],delay:i*.085},horn)
            line(fingering,'M'+[x-2,y+6]+'Q'+[x-4,y-3,x+2,y-4],outline,3.8)
            line(fingering,'M'+[x-2,y+6]+'Q'+[x-4,y-3,x+2,y-4],'#fed454',2.85)
        }
        skin(null,'M257 91Q264 90 266 97L256 101L249 96Z',[251,90,260,101,'#c8642b','#d38640','#843a1d'])
        const wink=part('squint',274,90,{a:[[0,0],[.29,0],[.36,1],[.49,1],[.56,0],[1,0]]})
        paint(wink,oval(274,89,4.61,4.37),coal)
        line(wink,'M271 90Q274 87 277 90','#e9b05d',.82)
        for(let i=0;i<3;i++){
            const note=part('leaf'+i,174,61,{x:[0,0,5+4*i,10+i*6],y:[0,-9,-24,-44],r:[0,55-i*42,106-i*34,188-i*26],a:[0,.9,.93,0],delay:.23+i*.075})
            paint(note,'M166 57Q175 58 179 67Q169 65 166 57Z',[170,58,175,64,'#425420','#9d9e36'])
            line(note,'M167 58L179 67','#cdb35b',.48)
        }
    },
    vxglowhare(api) {
        const {describe,part,patch,paint,skin,line,detail,oval}=api
        describe('小邮差迎着夜风赶路。灯笼脚下的两对铰链轮流屈伸，红靴一高一低，兔耳和飘带迎风翘起。','前靴落地','后腿跟上','提膝换步',[.18,.46,.74])
        const night=[228,146,225,217,'#0c1b30','#0a152b','#0b182a']
        const brass=[213,190,219,196,'#a35222','#ffd176','#ad5122','#773314']
        const boot=[218,195,220,211,'#ed4f21','#892316','#45110b']
        const fur=[250,47,266,59,'#f5c589','#ffe7bd','#e9aa74','#b67347']
        const dark='#592719'
        // The lamp is the reference: the knees describe offset loops. The
        // planted boot travels back along the road as the other comes forward.
        patch('M175 195L211 176L264 181Q292 195 282 219L256 218L236 211L183 215Z',[220,184,216,216,'#09172c','#0e1a2e','#132036','#192337','#64413a'])
        line(null,'M237 218L281 218','#bfc27722',1)
        const step=[0,-25,-37,-19,0,-25,-37,-19,0]
        for(let i=0;i<2;i++){
            const side=i?1:-1,hip=i?248:229,hinge=i?267:218
            const upper=part('hip'+i,hip,179,{r:step.map(a=>-a*side)})
            const shin=part('knee'+i,hinge,190,{r:i?[0,12,39,23,0,12,39,23,0]:[0,-15,-7,-36,0,-15,-7,-36,0]},upper)
            const end=i?[274,205]:[202,199]
            const calf=part('boot'+i,...end,{r:[0,side*13,-28*side,-22*side,0,side*13,-28*side,-22*side,0]},shin)
            const drawBar=(g,a,b)=>{
                line(g,'M'+a+'L'+b,dark,3.91)
                line(g,'M'+a+'L'+b,'#c58137',2.47)
                line(g,'M'+a+'L'+b,'#ffe089',.64)
                paint(g,oval(...a,3.34),brass,dark,.7)
                paint(g,oval(...a,1.34),dark)
            }
            drawBar(upper,[hip,179],[hinge,190])
            drawBar(shin,[hinge,190],end)
            const d=i?'M269 204L279 201L282 210L267 219L257 218Q270 213 269 204Z':'M179 196L198 201L203 194L209 201L194 212Z'
            skin(calf,d,boot,'#bc6435',.61)
            line(calf,i?'M268 205L278 202M260 217Q269 220 281 210':'M181 197L194 210L205 202M201 194L207 201','#e49648',.66)
        }
        const collar=part('lampRing',239,178,{r:[0,-4,4,-2,2,0]})
        skin(collar,'M212 166Q235 173 258 168L257 181L212 181Z',[214,171,256,178,'#61270c','#e4a94b','#5d2b13'],dark,.76)
        detail(collar,'M217 177L251 177M217 173L251 173',null,'#ffda83',.7)
        const fire=part('flame',231,159,{sy:[1,1.22,.85,1.46,.8,1.19,.86,1],r:[0,8,-5,9,-8,0],a:[.3,.8,.5,.9,.6,1,.34]})
        paint(fire,'M230 160Q225 154 232 144Q237 156 230 160Z','#fffad1')
        paint(fire,oval(231,155,12,11),'#28fff798')
        patch('M247 46L254 31L307 28L309 53L276 60L254 57Z',night,-156,0)
        for(let i=0;i<2;i++){
            const ear=part('ear'+i,248,54,{r:i?[0,-9,9,-11,6,0]:[0,-16,4,-11,5,0],delay:i*.093})
            skin(ear,i?'M243 47Q262 38 276 42Q297 49 303 42Q290 63 268 53Q260 50 243 54Z':'M241 51Q262 24 293 35Q304 36 283 40Q265 44 246 54Z',fur)
            line(ear,i?'M249 50Q273 43 293 49':'M248 50Q265 36 285 37','#efa97b',1.28)
        }
        patch('M264 62L303 51L332 51L351 62L323 80L289 75L274 69Z',night,-214,0)
        const silk=part('scarf',249,67,{r:[0,5,-6,8,-7,0],sy:[1,.85,1.29,.9,1]})
        const tail=part('tail',297,70,{r:[0,-10,7,-9,2,0],delay:.11},silk)
        skin(tail,'M289 71Q306 41 329 60Q344 69 350 59Q344 74 330 65Q312 58 303 73L325 78Q297 70 289 74Z',[290,60,324,69,'#164244','#5d6956','#1c3538'])
        line(tail,'M294 69Q312 47 327 60Q344 72 351 60','#e3aa57',.41)
        skin(silk,'M241 66Q258 59 278 65Q290 68 303 57L307 65Q290 80 271 67L246 72Z',[264,62,267,75,'#386453','#153939','#72925d'])
        line(silk,'M248 68Q259 60 275 65Q292 72 301 63','#debb75',.43)
        const blink=part('blink',241,52,{a:[[0,0],[.23,0],[.26,1],[.31,0],[1,0]]})
        paint(blink,oval(241,52,3.4,2.79),'#ffe3bd')
        line(blink,'M238 52Q241 54 244 51',dark,.69)
    },
}
