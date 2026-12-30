import {arc,field,point,shine,star,tau,ripple} from './stellar-light.mjs'

export default {
    // Striking heel stays planted. The two arms, the heel behind the dress
    // and three separate fabric masses follow different accents of the beat.
    vxcarmine(api) {
        const {describe,part,patch,skin,line,detail,paint,oval}=api
        describe('足跟击地，手腕拈花。提裙的手臂先抬，后浪和前襟两层荷叶边错开半拍翻起，再轻落到脚踝。','提起裙角','翻出裙浪','回腕落踵',[.19,.44,.73])
        const rouge=[216,104,236,158,'#ff5a1e','#a10908','#5c0006','#d81906','#340309']
        const fire=[310,73,339,118,'#870301','#fb390e','#680000','#e31204','#4b0607']
        const shadow=[215,163,229,182,'#31080a','#6a0606','#1b0508','#910b05','#1a090b']
        const sand=[246,59,251,73,'#ffbe78','#d38448','#832c16'],rim='#ff9e51',dark='#330307'
        const hand=part('castanet',280,13,{r:[0,-9,13,-6,9,-16,7,0],sy:[1,.92,1,.85,1,.91,1]})
        patch('M289 14L282 20L268 15L269 1L282 3L294 12Z','#200706',-80,0)
        skin(hand,'M291 15L283 16L280 15Q276 21 278 14L279 12L273 10L278 10L281 9L278 5L283 9L290 12Z',sand,rim,.45)
        line(hand,'M287 14Q282 9 280 16M284 10L280 13',rim,.45)
        const beat=part('shoe',291,169,{r:[0,-14,4,-12,6,-3,0]})
        patch('M279 159L305 161L318 180L314 207L302 205L293 187L280 175Z','#160504',-147,0)
        // Extend the calf under the loose lace so the ankle can never detach.
        paint(beat,'M276 148Q291 150 303 176L300 183L278 162Z',[287,160,298,176,'#220409','#8d3919','#c9814a'])
        skin(beat,'M288 169L294 164L303 174L313 178L308 179Q316 192 309 201Q306 189 301 186Z',[294,174,309,187,'#5f1a0f','#da8a4e','#72110b','#5c0308'],'#41100b',.7)
        line(beat,'M302 187L307 184M309 199Q313 194 310 188','#be281c',.85)
        const hem=part('hem',252,125,{r:[0,1.5,-4,2.1,-1,0],sx:[1,.95,1.04,.98,1],sy:[1,.93,1,.95,1]})
        const tail=part('backLace',278,133,{r:[0,3,-9,1,-4,0],sx:[1,.89,1.03,.92,1],sy:[1,1,.88,1.05,.96,1],delay:.13},hem)
        // Remove only the airborne part. The warm wooden floor and the
        // planted leg stay in the base, even through the skirt's backswing.
        patch('M289 92L295 69L303 65L302 56L324 38L341 43L358 55L360 81L360 118L346 154L312 171L295 172L293 190L274 205L268 218L209 218L214 206L222 176L244 146Z',[304,40,316,214,'#220707','#230403','#160305','#180509'],-194,0)
        patch('M188 92L201 92L253 118L253 191L211 202L195 201L189 183L182 173L189 154L181 145L177 120Z','#210507',-137,0)
        paint(null,'M201 209L209 184L218 188L207 210Z',sand)
        const flounce='M206 116Q195 139 185 144L198 155L187 171L197 183L195 196Q212 202 216 203Q240 219 260 214L271 203L269 195L298 173L317 165L324 140L276 116Z'
        skin(hem,flounce,shadow,'#6d0a07',.8)
        detail(hem,'M196 191L230 164L213 193Q236 192 262 172L253 194L286 176L271 192L269 202Q229 210 196 191Z',rouge)
        for(let i=0;i<5;i++) {
            const x=211+i*12
            line(hem,'M'+x+' 199Q'+[x+6,203+i,x+10,200+i],'#a91e0b',.7)
        }
        const train='M247 161L255 141L297 104L310 88L299 81Q304 62 318 72L307 63L315 55Q325 36 336 51Q356 54 351 71Q360 91 355 110Q349 114 350 121Q350 137 333 140L328 159Q314 170 300 168L285 188L257 199Z'
        skin(tail,train,fire,dark,.9)
        for(let i=0;i<4;i++){
            const x=306-i*8,y=75+i*25
            detail(tail,'M'+[x,y]+'Q'+[x+21,y-21,x+42,y-6]+'Q'+[x+34,y-9,x+32,y-1]+'Q'+[x+23,y-9,x+1,y+10]+'L'+[x+4,y+2]+'Z',i%2?'#6c0103':'#390202','#d42908',.6)
        }
        line(tail,'M308 63Q312 55 319 56Q325 40 333 49M302 80Q312 66 318 72','#ff6b27',.78)
        // The hand and front seam share a fixed point on the shoulder.
        const lift=part('arm',255,67,{r:[0,10,3,7,-2,0],sx:[1,1.03,1,.98,1]})
        patch('M191 102L186 92L197 78L223 67L248 57L254 76L226 89L207 91L202 105Z','#1d0505',-134,0)
        skin(lift,'M257 62Q250 58 241 65L226 72L200 82L193 90L192 95L195 92L196 97L200 96L201 89L205 85L228 81L249 73L257 78Z',sand,'#7f3019',.5)
        line(lift,'M255 62Q251 58 239 66L225 73L202 82L195 89',rim,.75)
        const wave=part('front',197,95,{r:[0,-5,5,-4,2,0],sy:[1,1.07,.97,1.04,.97,1],sx:[1,.93,1.02,.98,1]},lift)
        const silk='M197 94L210 102Q244 125 265 114Q286 104 298 103Q321 97 333 79L337 82Q334 95 323 106Q318 116 310 115Q286 119 279 142Q275 144 261 152L254 167L245 164L236 155Q225 160 212 151Q196 148 188 136L194 118L184 111Z'
        skin(wave,silk,rouge,'#950d06',.65)
        detail(wave,'M202 102Q239 137 280 112Q246 145 202 102M198 98L208 145L201 140Z','#630508')
        detail(wave,'M265 138Q278 114 300 108Q326 99 331 89L318 112L283 130Z',fire)
        line(wave,'M197 94Q228 117 249 118Q269 117 283 108M194 98L185 109M195 98L198 126','#ff8842',.7)
        line(wave,'M202 105Q215 134 239 135M261 143Q267 119 287 112M294 110Q315 106 327 91','#fe4818',.65)
        const flash=part('step',205,223,{sx:[.3,1,.2,1.25,.2],a:[0,.8,.1,.7,0]})
        paint(flash,oval(205,223,13,1.15),'#96ff962e')
    },
    vxmime(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('默剧演员将吹泡棒送到嘴边，屏息一吹，新泡泡在金属环上鼓起、脱离。两颗大泡泡一前一后躲开。','举起皂环','鼓出新泡','追着风走',[.15,.42,.73])
        const paper=[170,0,265,95,'#ffe9ac','#ffedb0','#ffe5a4']
        // Keep the first bubble away from the text as the larger one catches it.
        patch(oval(202.7,29.9,29.8,29.8)+oval(191,72.5,17.5)+oval(235.5,60,11.3),paper,-135,0)
        const ring=part('glove',261,99,{r:[0,7,3,-8,-3,4,0],x:[0,1,1,-3,-1,0]})
        patch('M239 57L258 54L261 61L260 77L266 85L254 93L239 83Z',paper,-145,0)
        paint(ring,'M254 84L260 82L264 99L259 104Z',[254,91,262,89,'#b77453','#f2bf8d','#ffdeab'])
        skin(ring,'M255 90L251 86Q237 78 246 73L249 69L254 68L259 74L258 82L262 87Z',[244,75,256,86,'#fffcf2','#ffebd6','#cabca7','#fff8d9'],'#715245',.6)
        line(ring,'M252 74L252.8 65','#735850',1.2)
        paint(ring,oval(252.8,62,2.1,3.4),null,'#836455',.79)
        detail(ring,'M244 79Q243 73 252 75M246 80L253 78L248 77M257 72L255 75Q249 73 251 79M253 88L260 85',null,'#715245',.58)
        const puff=part('breath',252,62,{sx:[.01,.3,.78,1,1.07,1.14],sy:[.09,.56,.82,.91,1,1.12],x:[0,1,1,-5,-16,-22],y:[0,1,-1,-3,-5,-7],a:[0,.69,.89,.93,.7,0],delay:.15},ring)
        const soap=[238,56,253,67,'#a4ffa8b9','#90a6d7f5','#9dfff9de','#8ecac1ff','#acdfffb3']
        paint(puff,oval(245.3,62,7.3,6.3),soap,'#fdf2c9',.58)
        line(puff,arc(245.3,62,6,5,3.7,4.5),'#fffefd',1.6)
        // Parallax and tiny oscillations in the membrane suggest lightness.
        for(const [i,x,y,r,motion] of [
            [0,202.8,29.7,27.8,{x:[0,8,15,6,0],y:[0,-2,-5,-1,0],sx:[1,.96,1.07,.93,1],sy:[1,1.06,.93,1.02,1]}],
            [1,190.9,72.7,15.4,{x:[0,1,11,7,0],y:[0,10,4,3,0],r:[0,-19,7,23,0],sy:[1,1.12,.92,1.04,1]}],
            [2,235.7,60,10,{x:[0,-7,-10,-1,0],y:[0,4,11,7,0],sx:[1,.92,1.14,.93,1],sy:[1,1.1,.89,1.06,1]}]
        ]){
            const g=part('drift'+i,x,y,motion)
            skin(g,oval(x,y,r),[x-r,y-r,x+r,y+r,'#ffcbd4','#b5c7ed','#ffd8ae','#a4dad7','#fae1ff','#fff1a7'],'#fff8df',.82)
            detail(g,arc(x,y,.89*r,.88*r,2,4.1)+arc(x,y,.87*r,.9*r,5.1,6.7),null,'#adb476bd',.8)
            detail(g,arc(x,y,.78*r,.79*r,.3,2.1),null,'#7fffed97',r*.2)
            const flash=part('soap'+i,x,y,{r:[0,-26,22,-21,0],a:[.3,.95,.45,.8,.3],delay:i*.08},g)
            line(flash,arc(x,y,.76*r,.73*r,3.7,4.2),'#fffef2',r*.105)
            line(flash,arc(x,y,.89*r,.89*r,.63,1.29),'#fffffd',r*.071)
            paint(flash,oval(x-.45*r,y-.44*r,.088*r),'#edfffcea')
        }
        const blink=part('blink',275,54,{a:[[0,0],[.32,0],[.36,1],[.39,0],[1,0]]})
        paint(blink,oval(275,54,2.8,2.2),'#ffe8cd')
        line(blink,'M272 54Q275 56 278 53','#4a342f',.62)
    },
    vxodissi(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('左臂托起掌心圆月，月轮离手而起。右手指尖向外送，腰间金褶扇开，落花随手势打旋。','运腕','托月舒臂','收拢裙褶',[.18,.48,.7])
        const night=[205,9,216,109,'#03282e','#032630','#01222a']
        const gold='#f5ca71',edge='#74471e',bronze=[222,41,238,49,'#d58c48','#b85c2e','#77311a']
        patch('M217 23L226 6Q240 -2 249 10L254 24L244 41L236 34L223 34Z',night,-100,0)
        patch('M294 93L303 88L321 97L342 88L358 103L348 117L323 120L300 108Z',night,-195,10)
        const cradle=part('leftElbow',225,60,{r:[0,-6,7,-2,0],y:[0,.25,-.36,.3,0]})
        patch('M219 20L228 26L243 30L235 52L230 63L220 62L227 40L234 34L220 28Z',night,-93,0)
        paint(null,oval(226,60,4.8,3.3),bronze)
        skin(cradle,'M221 60Q225 48 234 35L229 30L223 26L223 22L227 26L238 29Q244 32 239 41L231 60L230 63Z',bronze,edge,.51)
        line(cradle,'M233 38L240 41M232 40L239 43',gold,1.7)
        line(cradle,'M223 22L225 25L230 29','#dc3720',1.45)
        const moon=part('luna',238,19,{x:[0,-1,4,1,0],y:[0,-1,-5,-2,0],r:[0,18,62,79,0]},cradle)
        const glow=part('halo',238,19,{a:[.2,.39,.95,.38,.2]},moon)
        for(const r of [18,15,13])paint(glow,oval(238,19,r),'#24ffbd51')
        skin(moon,oval(238,19,8.95),[231,11,244,27,'#ffeead','#fbdb82','#fffcd9','#f4b94e'],'#ffeeb0',.55)
        detail(moon,oval(241,21,2)+oval(239,15,1.2)+oval(233,17,2.1),'#64c5914d')
        const send=part('rightElbow',302,98,{r:[0,14,-29,9,-12,0]})
        paint(null,oval(300,98,4.9,4.8),bronze)
        skin(send,'M296 101L300 93L315 101L331 108L329 115Q311 110 296 101Z',[308,98,304,106,'#e9a55b','#c36b36','#71341d'],edge,.55)
        const mudra=part('mudra',329,111,{r:[0,19,-17,26,-10,0]},send)
        skin(mudra,'M327 113L329 108Q335 114 339 105L341 110L348 109L345 105L350 108L343 112Q339 118 327 114Z',bronze)
        line(mudra,'M347 109L343 105M340 102L346 100L350 97M344 104L351 104','#cd381e',1.1)
        for(let i=0;i<3;i++)line(send,'M'+[328+i*1.6,107+i*.55]+'L'+[325+i*1.6,114+i*.52],i===1?'#fff3cb':gold,1.2)
        const pleats=part('sari',258,110,{r:[0,-3,1.5,-2,0],sx:[1,1.065,1.123,1.09,1],sy:[1,1.03,1.05,1.02,1]})
        const fold='M253 109Q269 124 302 138Q279 186 259 193Q243 202 225 193L248 156Z'
        skin(pleats,fold,[237,182,296,141,'#df9024','#fbce76','#bd5e12','#ffbf34','#9c470b','#e79436'],edge,.63)
        for(let i=0;i<12;i++){
            const p=point(230,132,68,63,.14+i*.132)
            detail(pleats,'M257 114L'+p,null,i%2?gold:edge,i%2?1.35:1.7)
        }
        line(pleats,'M228 191Q279 203 299 141','#ffe0a2',.83)
        skin(pleats,'M249 112Q246 155 223 191L256 192L262 115Z',[228,160,259,166,'#0c5739','#0b3136','#b78025','#21333b'],gold,.76)
        const flash=part('belt',254,101,{a:[0,.53,.3,1,0]})
        shine(api,flash,255,104,4,'#fff7d0',gold)
        for(const [i,x,y] of [[0,186,201],[1,263,212],[2,318,204]]) {
            const petal=part('swirl'+i,x,y,{r:[0,-58,24,95,0],x:[0,-3,8,12,0],y:[0,-11,-19,-4,0],a:[0,.7,1,.9,0],delay:.055*i})
            paint(petal,'M'+[x-4,y]+'Q'+[x,y-4,x+4,y]+'Q'+[x,y+2,x-4,y]+'Z','#f3a322')
        }
    },
    vxparasol(api) {
        const {part,describe,skin,patch,line,paint,detail,oval}=api
        describe('手中纸伞略微压低，红球依着伞沿从左滚向右。手腕翻转送回红球，伞骨和抬起的手一起找回平衡。','压低伞沿','滚到另一头','反腕接球',[.2,.52,.77])
        const paper=[224,0,243,61,'#ffd4b6','#ffd0af','#ffd4b5']
        patch('M199 27L204 22L201 0L235 0L237 17L300 10L323 17L312 31L281 40L260 45L261 57L253 58L253 45L201 47L195 39Z',paper,-184,0)
        // Lower the canopy before rolling the ball. Its centre follows the
        // camber above each spoke and rotates through travel / radius.
        const turn=[0,4,11,13,11.5,9,5,3,0],drop=[0,5,11,13,13,12.5,10,6,0]
        const shaft=part('stem',258,59,{y:drop,r:turn})
        const canopy=part('shade',258,30,{sy:[1,.93,1,.95,1]},shaft)
        const ochre='#8c421e',rust='#bd481a',bamboo='#e0a84e'
        line(shaft,'M255 27L259 59',ochre,2.8)
        line(shaft,'M255 27L259 59',bamboo,1.35)
        const top=arc(258,29.5,58.7,12,0,tau,-.14)+'Z'
        skin(canopy,top,[254,15,259,44,'#de6225','#ffedbf','#edcc97','#ed8446'],ochre,.61)
        detail(canopy,arc(258,29.5,54,10,0,tau,-.14)+'Z','#ffe0ad','#da682a',2.4)
        let spokes=''
        for(let i=0;i<32;i++)spokes+='M256 34L'+point(258,29.5,58.5,12,i*tau/32,-.14)
        detail(canopy,spokes,null,'#8d511d',.4)
        detail(canopy,oval(256,33,2.1,1.4),bamboo,ochre,.44)
        // The ball starts on the real paper. It rolls up per degree of
        // tilt and reverses without changing spin direction mid-arc.
        const travel=[0,4,22,54,73,59,33,10,0]
        const ball=part('lacquer',218.8,14.8,{x:travel,r:travel.map(d=>d*180/(Math.PI*14.4)),y:travel.map(d=>-.255*d+.00155*d*d)},shaft)
        skin(ball,oval(218.8,14.8,14.6),[209,3,227,26,'#feaf80','#ea330a','#b31c07','#641808'],'#701b0c',.78)
        detail(ball,arc(218.8,14.8,13,13,-.4,2),null,'#641407',.66)
        detail(ball,arc(218.8,14.8,11.5,11.5,3.42,4.75),null,'#ffdaba',1.4)
        const gleam=part('glow',218.8,14.8,{r:travel.map(d=>-d*180/(Math.PI*14.4)),a:[0,.76,.3,.9,0]},ball)
        paint(gleam,oval(212.5,8.5,2.3,1.25),'#f9fff3de')
        const balance=part('fingers',331,99,{r:[0,-15,-28,15,4,0],delay:.06})
        patch('M331 93L344 89L359 96L358 109L337 111L330 102Z',paper,-192,9)
        skin(balance,'M329 95L343 93Q352 95 357 100L350 98L354 104L349 100L350 105L345 99L341 102L342 97L329 102Z',[339,92,342,103,'#f8d0a6','#ffdfbe','#eeb782'],'#613226',.54)
        line(balance,'M341 97Q347 95 350 99','#7e3a23',.45)
    },
    vxwindmill(api) {
        const {describe,part,skin,patch,line,detail,paint,oval}=api
        describe('单手撑地，腰胯扭转。后膝先收再蹬，前腿跟着甩向外侧，鞋带和两道亮色笔锋一起回旋。','收膝','反向蹬腿','并步换胯',[.18,.42,.71])
        const night=[218,42,226,124,'#010237','#010738','#000738']
        const lime=[239,96,257,122,'#d9ff39','#a8ce16','#699011','#304810']
        const fern=[297,75,315,94,'#e3f837','#a7ce19','#749201','#344b0a']
        const ink='#0a152a',light='#73f6ff'
        patch('M204 88L217 70L277 52L290 51L276 76L263 86L288 87L312 40L344 45L342 83L327 88L293 126L280 127L263 139L257 150L231 138Z',night,-182,0)
        const hip=part('pelvis',270,131,{r:[0,8,-11,9,-3,0],y:[0,2,-3,3,0],x:[0,2,-2,0]})
        const back=part('backThigh',265,124,{r:[0,20,-25,17,-12,0]},hip)
        const tuck=part('knee',247,108,{r:[0,38,-13,36,-17,0]},back)
        const ankle=part('lacing',226,96,{r:[0,-26,11,-12,6,0]},tuck)
        const front=part('longLeg',268,119,{r:[0,5,-23,22,-13,0],delay:.04},hip)
        const heel=part('flex',311,70,{r:[0,21,-32,23,-7,0],delay:.04},front)
        // Boot cuff overlaps the sock throughout the kick.
        paint(tuck,oval(227,96,6,6.8),'#d99b58')
        skin(ankle,'M229 92L224 99L212 94L221 81Q226 73 233 77L228 88L236 90Z',lime,ink,1)
        detail(ankle,'M224 91L231 94L228 99L223 96Z','#b4ee54')
        line(ankle,'M214 95Q215 87 228 77L233 77',light,.81)
        detail(ankle,'M222 96L227 83L222 88Z',ink)
        skin(tuck,'M256 108Q253 94 241 95L231 93L222 106L229 118L247 124Z',lime,ink,.7)
        line(tuck,'M225 103Q231 91 245 96',light,.82)
        paint(back,oval(250,108,10,9),'#80a211')
        skin(back,'M267 118Q259 111 257 101Q245 87 234 103L235 121L240 129L242 135L257 146L272 130Z',lime,ink,.9)
        detail(back,'M246 123L244 108L259 112L249 109L256 102L241 106Z',ink)
        line(back,'M256 146L243 135L241 129L235 124',light,.9)
        paint(front,oval(314,69,5.7,6.5),'#e2a876')
        skin(heel,'M307 64L314 59L316 50Q323 42 332 56L338 66L333 70L318 65L321 76L311 64Z',fern,ink,.9)
        detail(heel,'M312 61L314 55L318 60L318 66L312 69Z','#a5c917')
        line(heel,'M316 50Q324 42 336 61L337 68',light,.92)
        detail(heel,'M316 54Q323 56 329 62L319 60L318 65L312 60Z',ink)
        const loose=part('lace',320,63,{r:[0,31,-38,22,-14,0]},heel)
        line(loose,'M320 63Q326 66 324 71Q319 72 320 63L322 76','#d6ed54',.79)
        paint(hip,oval(269,128,16,11),'#6a9208',ink,.6)
        skin(front,'M255 139L264 116L280 112Q306 73 308 69L315 67Q323 70 315 95L307 98L304 107L300 116L292 117L284 128Q270 120 255 139Z',fern,ink,.75)
        line(front,'M264 117L289 105M287 104L307 82M304 105L300 114L291 117',ink,1)
        line(front,'M277 113L306 73L310 69L316 69',light,.74)
        detail(front,'M285 109L304 81L303 94L296 101L309 101L306 107Z','#597112')
        skin(null,'M256 142Q269 117 289 129L291 136L266 154Z',[265,123,280,150,'#d294ff','#63219a','#230c58'],ink,.74)
        line(null,'M256 143Q268 119 285 127','#adceff',1.12)
        for(const [i,r,c] of [[0,49,'#e3fa3f'],[1,55,light]]){
            const flick=part('streak'+i,266,123,{r:[0,32,-38,39,0],a:[0,.8,.2,1,0],delay:i*.12})
            line(flick,arc(266,123,r,r+8,4.25,4.8),c,1.28-i*.45)
        }
    },
    vxconductor(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('指挥棒高举后落下一拍，空出的手先握拢再托起。金线只在棒尖切过时出现，跟随尾音收束。','抬腕','下拍','收住余音',[.21,.4,.7])
        const parchment=[198,35,236,148,'#cfbdab','#d9c8b6','#d6c4b3']
        const ink='#45362c',wax='#f7e6d4',graphite=[273,83,283,72,'#726558','#332d27','#231f18','#64594a']
        const flesh=[206,104,190,117,'#f8e6d0','#c6a993','#867367','#44382b']
        // Together these make one complete upbeat and two unequal beats.
        const pulse=[[0,0],[.18,11],[.36,-37],[.54,3],[.69,-18],[.82,5],[1,0]]
        const cue=part('rightWrist',268,70,{r:pulse,x:[0,-4,2,-3,0],y:[0,2,7,2,0]})
        patch('M194 18L204 18L249 45L262 46L272 62L273 71L265 78L249 64L246 54L196 25Z',[217,19,250,65,'#cfbca9','#cdb8a6'],-149,0)
        const baton=part('baton',254,52,{r:[[0,0],[.2,-5],[.39,-12],[.55,5],[.7,-15],[.89,3],[1,0]]},cue)
        line(baton,'M200 22L260 54',ink,.7)
        line(baton,'M239 42L260 54','#292723',1.13)
        line(baton,'M200 22L238 42','#594e3a',.49)
        const tip=part('staccato',200,22,{a:[0,.2,.98,.21,.89,.16,0]},baton)
        shine(api,tip,200,22,2.6,'#fff6d3','#efae52')
        field(api,tip,813,19,(r,i)=>[201+(r()-.5)*(i*.31+1),22-r()*i*.74,.3+r()*.49],['#ffe49e','#fffee9','#dbb074'])
        paint(cue,'M257 61L268 57L276 70L266 79Z',[262,61,269,69,'#9a8271','#eedecb','#776b61'])
        skin(cue,'M263 68L254 61L251 57L254 54L251 51Q256 45 263 49L272 66Z',[254,52,266,64,'#776054','#fce6ce','#685345','#bdac97'],ink,.4)
        detail(cue,'M255 50Q258 55 262 53M255 54Q257 60 264 58M260 50L265 55',null,ink,.58)
        skin(null,'M271 65Q276 66 285 78L286 101L267 85L266 78Z',graphite)
        line(null,'M264 77Q268 68 273 68',wax,2.9)
        const left=part('lift',236,144,{r:[0,-11,25,-5,18,0],x:[0,1,-4,2,0]})
        const fingers=part('shapePhrase',205,127,{r:[0,-21,12,-8,10,0],sx:[1,.76,1.13,.86,1]},left)
        patch('M191 105L201 97L216 104L220 116L211 121L239 135L234 158L203 146L198 129Z',[207,99,221,149,'#d0bcab','#d1beaa','#ceb8a3'],-129,0)
        paint(null,'M229 139L242 134L253 129L258 140Q248 157 230 156Z',[237,134,245,151,'#352e29','#261f1c','#403a30'])
        skin(fingers,'M210 129L202 134L194 109L197 103L198 108L203 100L206 99L203 106L210 105L213 108L205 110L200 115L205 118L216 113L219 114L209 122Z',flesh,ink,.45)
        line(fingers,'M198 112Q202 110 205 112M205 121L210 118M200 108L203 103','#544435',.43)
        skin(left,'M202 137Q204 123 211 124L239 136L241 156L208 147Z',[222,132,215,148,'#63594d','#322c26','#242221'],ink,.6)
        line(left,'M205 137Q205 128 212 126',wax,4.4)
        line(left,'M216 131Q228 136 239 136','#a18f7f',.8)
        line(left,'M231 137Q235 139 237 142','#855f48',.5)
        for(const [i,from,to,alpha] of [[0,.3,1.56,[0,.25,.88,.16,0]],[1,-1.63,-.25,[0,.78,.08,.74,0]]]){
            const sweep=part('echo'+i,265,54,{a:alpha,r:[0,-11,12,-5,0],delay:i*.17})
            field(api,sweep,829+i,62,(r,j)=>[...point(266,54,77+r()*7,37+r()*6,from+(to-from)*j/62),.14+r()*.55],['#ffffd1','#dfb568','#fffcea'])
        }
    },
    vxstilts(api) {
        const {describe,part,skin,patch,detail,line,paint,oval}=api
        describe('踩实左边高跷，向前提右膝。右肩先沉，双旗向两边挥开，丝带慢半拍回到原处。','试步','迈右跷','挥旗谢幕',[.17,.48,.78])
        const air=[191,14,191,169,'#a9d7df','#abd7df','#acd8e0']
        const red='#b51c1a',ochre='#9d5322',cream='#fff1c0'
        const pole=[274,151,284,150,'#cf8b50','#fff9c9','#e69e5b']
        patch('M269 108L281 101L293 119L300 217L292 217L275 135L269 115Z',air,-197,0)
        patch('M291 216L300 216L301 225L295 226L291 225Z','#c6d2cb',-154,0)
        const stride=part('knee',274,106,{r:[0,-5,9,-6,0],x:[0,-1,1,0],y:[0,2,-11,-2,0]})
        const wood=part('pole',283,131,{r:[0,4,-2,-2,0]},stride)
        // One foot stays on the ground while its partner draws an arc.
        skin(wood,'M278 131L288 127L298 222L294 224Z',pole,ochre,.63)
        for (let i=0;i<5;i++){
            const x=279+i*3.1,y=142+i*17
            detail(wood,'M'+[x,y]+'L'+[x+8-i*.73,y-10,x+9-i*.73,y,x+1,y+9-i]+'Z',red)
        }
        paint(wood,oval(296,223,3.4),[293,220,298,227,'#ff7642','#bd1711','#721618'])
        line(wood,'M276 134L289 131',ochre,3.3)
        line(wood,'M276 132L289 129',cream,.88)
        paint(null,'M267 91L279 103L285 118L279 119L268 109Z',ochre)
        skin(stride,'M272 103L278 103L289 124Q284 135 275 131Q273 126 280 122Z',[273,110,284,132,'#f0c05d','#f66f43','#be1710','#760800'],ochre,.7)
        detail(stride,'M274 107L281 105M277 114L284 111',null,cream,3.78)
        detail(stride,oval(279,126,3,1.45),'#ffe1ac')
        const jacket=part('breathe',263,69,{sx:[1,1.05,.97,1.025,1],sy:[1,.93,1.02,.97,1]})
        skin(jacket,'M252 62Q260 68 272 62Q274 73 282 83Q284 94 266 94L246 90Q237 84 252 62Z',[245,72,279,84,'#40a894','#80cdb4','#065d67','#39b09a'],'#286c62',.46)
        for(let i=0;i<3;i++)detail(jacket,oval(261-i*1.5,68+i*8,3.4),[256,68+i*8,263,70+i*8,'#b9720e','#fff352','#ec9115'],ochre,.38)
        patch('M181 49L215 16L221 5L255 20L245 36L226 54L201 62L181 59Z',air,-137,0)
        patch('M303 67L318 32L347 48L359 70L350 86L307 69Z',air,-196,0)
        skin(null,'M233 49L244 53L238 63L229 58Z',[230,51,242,56,cream,'#fffceb','#309b90'])
        for(const [i,x,y,x2,y2,clr] of [[0,230,49,225,11,'#ffa50e'],[1,307,68,321,38,'#ec4536']]){
            const wave=part('wrist'+i,x,y,{r:i?[0,-20,18,-15,8,0]:[0,24,-16,16,-8,0],delay:i*.05})
            const banner=part('flag'+i,x2,y2,{sy:[1,.57,1.13,.62,1],sx:[1,.81,.91,.69,1],delay:.05},wave)
            const sheet=i?'M321 39L343 50L316 55Z':'M225 13L252 21L228 30Z'
            line(wave,'M'+[x,y]+'L'+[x2,y2],ochre,2.1)
            skin(banner,sheet,clr,ochre,.37)
            paint(wave,oval(x2,y2,2.14),[x2-1,y2-2,x2,y2+2,cream,'#ffc744',ochre])
            for(let j=0;j<2;j++){
                const a=i?316:228,b=i?55:29
                const ribbon=part('ribbon'+i+j,a,b,{r:[0,15,-16,9,-4,0],sx:[1,.84,1.09,.86,1],delay:.07+j*.05},wave)
                const tail=i?(j?'M316 55Q322 67 337 68Q345 69 350 76':'M316 55C333 68 323 69 335 70Q346 73 348 81'):
                    (j?'M228 29C211 48 205 55 194 55':'M228 29C214 39 209 25 186 49')
                line(ribbon,tail,j?cream:clr,2.26)
            }
            skin(null,oval(x,y,4.6,5.15),[x-3,y-4,x+3,y+4,'#ffdf96','#efa450','#7e431a'])
        }
    },
    vxshamisen(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('左手沿琴颈滑按，右手捻拨，玳瑁拨片先压后挑。琴弦依次颤动，鬓边的细坠轻轻摇响。','滑按','挑弦','细坠回落',[.21,.43,.68])
        const flesh=[226,91,233,112,'#ffd9ae','#e7a578','#a9643f']
        const gold='#e4b977',wood='#522016',shell='#ffdfb1'
        const blouse=[287,134,316,178,'#651322','#3d040d','#75162e','#240709']
        patch('M218 91L223 86L234 92L240 101L234 106L237 118L222 112L219 105Z','#1d020b',-116,0)
        line(null,'M205 71L296 165','#4a1c0d',4.6)
        line(null,'M204 70L292 164','#30110b',2.3)
        // Gold strings run below the tips of the fingers.
        for(let i=0;i<3;i++){
            const d=i*1.53
            line(null,'M'+[205+d,71-d]+'L'+[298+d,170-d],i===1?gold:'#a07637',.48)
            const voice=part('string'+i,262,130,{sx:[.99,1.03,.98,1.02,1,.99,1.03,1],axis:-44,
                a:[0,.76,.21,.64,.13,.92,0],delay:.12+i*.09})
            line(voice,'M'+[234+d,102-d]+'Q'+[263+d-2,137-d,298+d,170-d],'#ffdc91',.57)
        }
        const bend=[0,-3,4,1,-4,1,0]
        const hold=part('slide',230,116,{x:bend,y:bend.map(v=>v*1.07),r:[0,-4,3,0,-4,0]})
        paint(null,'M228 125L221 100L233 103L236 119Z',flesh)
        skin(hold,'M228 118L223 109Q220 106 223 91L228 89L234 93L236 99L231 97Q224 104 237 116L233 122Z',flesh,'#72341c',.48)
        line(hold,'M224 95Q229 90 234 94M226 97Q230 94 235 97M226 100Q231 97 236 100',wood,.49)
        skin(null,'M224 110Q237 112 240 119L237 146L230 154Z',blouse,gold,.6)
        // Repaint only the tiny area of the soundboard revealed under the pick.
        patch('M295 149L315 140L321 146L312 161L302 169L298 165L289 158Z',[301,146,313,163,'#eba769','#ffcf92','#994920'])
        paint(null,'M300 146L317 141L317 152L300 157Z',blouse)
        paint(null,'M283 160L294 147L307 157L298 172Z',[283,156,303,166,'#e2aa6a','#e9c493','#d99e62'])
        const play=part('flick',319,144,{r:[[0,0],[.16,-15],[.22,13],[.36,-13],[.43,10],[.48,12],[.6,-8],[.69,16],[.83,-8],[1,0]]})
        const plectrum=part('ivory',299,161,{r:[0,11,-18,9,-11,13,0]},play)
        skin(plectrum,'M285 161L300 160L289 170Z',shell,'#b07437',.57)
        skin(play,'M321 142Q312 143 303 150L296 159L298 164L304 165L313 156L323 151Z',[307,145,313,161,'#f3cca1','#fcd4ac','#a9603e'],'#774331',.4)
        line(play,'M303 156L298 163M306 157L301 164M309 158L305 164','#934c24',.5)
        line(plectrum,'M286 162L289 168','#fff7cd',1.2)
        const ornament=part('drop',292,54,{r:[0,-12,8,-6,9,-3,0]})
        for(let i=0;i<7;i++){
            paint(ornament,oval(293+Math.sin(i*.6),54+i*3.6,.75,1.52),i%2?'#edb882':'#ffeed9')
        }
        const glints=part('moon',318,41,{a:[0,.48,.13,.74,.33,.68,0]})
        shine(api,glints,296,48,3.5,'#ffebc7','#fb963e')
        shine(api,glints,324,25,2.1,'#fff8e2','#dca261')
    },
    vxtango(api) {
        const {describe,part,patch,skin,paint,line,detail,oval}=api
        describe('握在一起的手轻压一拍，两人一起弯肘，后脚点地挪步。红缎长裙从腰间甩向脚踝，压出一层波浪。','沉肩','斜步带裙','点地回身',[.18,.46,.71])
        const sand=[222,146,210,213,'#fbbb8e','#f8b588','#f4a173']
        const velvet=[184,160,223,196,'#d54836','#ffa080','#c94031','#911e1d','#f27b5a','#a62622']
        const skinTone=[302,38,317,61,'#fec69b','#f7ad75','#b55637']
        const shade='#791622',blush='#ffbf95'
        // The upper hand moves in a narrow arc shared by the two partners.
        patch('M313 15L334 13L342 37L330 38L311 32Z','#f6b587',-173,0)
        const up=part('lead',305,53,{r:[0,6,-6,4,-2,0],x:[0,1,-2,2,0],y:[0,1,-1,1,0]})
        paint(null,'M317 45L329 31L342 40L347 55L340 60Z','#292632')
        skin(up,'M317 24Q316 17 327 18Q332 18 334 27L339 36L330 45L322 32L312 42L302 48L293 49L316 28Z',skinTone,'#884629',.4)
        line(up,'M318 23Q327 20 327 26M318 26L324 25M323 30L328 36','#77351e',.74)
        detail(up,'M327 22L329 19L339 37L331 39Z','#8e4526')
        detail(up,'M328 38L339 33L341 40L330 44Z','#fff4d5')
        skin(up,'M299 48L321 28L324 34Q317 50 297 60L287 58Z',skinTone)
        const slide=part('heel',302,177,{x:[0,-6,3,-2,0],y:[0,-3,-4,-2,0],r:[0,5,-6,2,0]})
        patch('M274 166L283 156L304 163L335 195L341 200L340 215L299 215L294 206L302 202L278 181Z',sand,-254,0)
        patch('M297 214L360 213L360 217L298 221Z',[320,214,320,221,'#f9b483','#ee9c72','#ed986d'])
        paint(slide,'M271 163L290 154L330 201L313 207Z','#211e2b')
        skin(slide,'M296 185L305 166L332 194L326 206L311 204Z',[308,174,315,193,'#38323e','#191523','#27212e'],'#1c1824',.54)
        skin(slide,'M328 198L337 202L338 217L305 219L303 214Q318 210 328 198Z',[326,203,327,217,'#100e16','#3a2d31','#130d12'],'#1a0d11',.7)
        line(slide,'M307 217L336 215M312 213L324 207','#b28c6d',.53)
        const waist=part('bias',250,117,{r:[0,2.6,-3.5,1,0],sx:[1,1.03,.94,1.01,1]})
        const hem=part('satin',224,154,{r:[0,3,-7,4,-2,0],sy:[1,.94,.91,.98,1],delay:.065},waist)
        const gown='M257 107L278 110L257 151L246 177Q234 192 230 216L211 220L187 218L179 211L166 205L155 190L178 170L203 159L225 140Z'
        skin(waist,gown,velvet,shade,.5)
        detail(waist,'M176 176Q241 165 260 127L206 195Z',[215,151,231,174,'#fa7e57','#861e22','#ee7255'])
        skin(hem,'M194 164Q223 161 255 145Q222 184 211 211Q202 221 185 216L170 203L159 191Q172 170 194 164Z',velvet)
        line(hem,'M164 185Q181 158 200 166Q229 166 250 151','#ffad88',.72)
        line(hem,'M178 175Q196 179 206 201M196 165Q223 176 241 159M197 212Q232 195 239 166','#ffa283',.63)
        const flash=part('satinSheen',213,176,{a:[0,.6,.12,.75,.23,0]},hem)
        paint(flash,'M174 176Q195 155 222 165Q189 164 174 176M196 204Q227 189 230 176Q211 195 196 204','#ffb783')
        line(flash,'M204 214Q219 209 221 197','#ffe8bf',.74)
    },
    vxequilibre(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('风从云海吹来，走索人脚尖压稳细索。长杆往左下沉，抬起的小腿向右回勾，红围巾沿着风向逐段起伏。','试探重心','压杆屈膝','逆风站稳',[.2,.48,.74])
        const sky=[288,70,288,158,'#103867','#164171','#204878']
        const cloth=[306,86,310,99,'#ce291f','#ff5e2b','#8c1725','#dd371f']
        const blue=[266,128,274,139,'#101e40','#232f50','#1c2847']
        patch('M274 93L303 68L360 62L360 107L303 106L277 101Z',sky,-202,0)
        patch('M183 122L213 115L231 114L256 100L257 83L269 76L280 81L278 97L294 107L313 109L355 120L355 129L312 121L275 118L279 130L311 138L313 155L282 148L266 134L254 130L254 119L217 123L183 130Z',sky,-175,0)
        const balance=part('core',266,120,{r:[0,-7,5,-3,1,0],x:[0,-1,1.6,-1,0]})
        const bend=part('thigh',267,128,{r:[0,11,-22,11,-6,0]})
        const boot=part('leg',282,140,{r:[0,-8,-19,-2,8,0]},bend)
        paint(bend,'M262 128L269 122L287 139L282 145Z',blue)
        skin(boot,'M277 136L291 138L300 141L298 146L278 142Z',blue)
        skin(boot,'M296 140L305 141L310 152L305 150L300 146L296 145Z',[297,140,305,151,'#dc391d','#891219','#5f131c'],'#581024',.53)
        line(boot,'M298 141L305 142L309 148','#ef633f',.51)
        skin(null,'M263 117L275 119L270 135L259 156L253 163L258 135Z',blue)
        const scarf=part('muffler',264,98,{r:[0,-11,9,-7,3,0],sy:[1,1.12,.8,1.06,1]},balance)
        const tip=part('ribbon',302,91,{r:[0,-10,13,-8,5,0],delay:.09,sx:1.17},scarf)
        paint(tip,'M352 74Q373 61 411 69L412 88Q391 81 356 94Z',cloth)
        skin(tip,'M296 89Q306 86 312 83Q321 79 337 82Q352 73 360 69L360 93Q341 106 321 99L307 98L294 99Z',cloth)
        line(tip,'M300 92Q315 79 333 84Q351 82 360 72','#ed6547',.61)
        skin(scarf,'M264 94Q284 96 297 88L312 83Q298 96 289 98L270 99Z',cloth)
        line(scarf,'M271 96Q286 96 303 88','#f75630',.55)
        const jacket=[263,100,278,120,'#ecae30','#db7b12','#ffc142','#995014']
        skin(balance,'M259 98L271 92L280 102L302 111L298 115L277 107L278 121L261 122L256 125L258 106L229 119L230 114L249 107Z',jacket,'#793819',.46)
        detail(balance,'M262 99L268 102L273 119L262 121Z','#edcf9a')
        detail(balance,'M261 106L257 124L266 118L264 104Z','#ac5611')
        skin(balance,'M258 99L260 93L257 90L260 84L266 82L271 90L268 98Z',[259,86,266,94,'#c78341','#a1592d','#4c261b'])
        skin(balance,'M260 84Q262 76 273 80Q283 87 272 95L264 93L264 87Z',[262,80,272,94,'#834921','#3e1a11','#281318'])
        detail(balance,oval(260,87,.8,.5),'#371515')
        line(balance,'M261 85L258 89L260 89','#f4a05f',.58)
        line(balance,'M260 99L272 95','#ac201d',3.7)
        const bar=part('bamboo',266,115,{r:[0,1,-1.3,.6,0]},balance)
        const rod='M186 127C230 109 307 110 353 126'
        line(bar,rod,'#614532',2.4)
        line(bar,rod,'#efca89',1.33)
        for(const [x,y] of [[231,116],[300,114]]){
            paint(bar,oval(x,y,3.5,2.34),'#bd773e')
            line(bar,'M'+[x-2,y-1]+'L'+[x-1,y+1]+'M'+[x+1,y-1]+'L'+[x+2,y+1],'#ffbd75',.48)
        }
    },
}
