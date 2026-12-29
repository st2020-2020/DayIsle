// 观星。参考地平线、脚架和绳结确定运动的支点。
import {arc,field,ripple,shine,star,tau} from './stellar-light.mjs'
export default {
    stscope(api) {
        const {describe,part,patch,skin,paint,detail,oval,line}=api
        describe('镜筒绕黄铜支点仰起，调焦轮慢慢拧紧。晨星划过视场，在物镜上留下一抹青光。','转动镜架','调焦','追上晨星',[.23,.46,.71])
        const brass=[260,93,270,105,'#82532f','#f5d9a1','#926235','#452817']
        const steel='#131d35'
        patch('M187 61 Q187 46 200 40 L211 46 L239 63 L271 79 L268 102 L237 87 L235 83 L226 81 L200 67Z',[188,46,268,94,'#0d172e','#182649','#22335b'],-23,21)
        patch('M266 79 L282 86 L286 84 L272 78 L276 69 L310 89 L306 95 L300 92 L299 99 L324 114 L324 120 L321 124 L305 118 Q297 123 297 115 L275 104 L264 101Z',[270,91,325,106,'#2d3959','#525f89','#8377a5','#817ca6','#deb9bf'])
        field(api,null,202,66,rnd=>{const x=207+rnd()*110;return [x,48+(x-207)*.53+rnd()*16,.1+rnd()*.26]},['#a7f1ecff','#6acfcae9'])
        // Stationary crescent yoke is visible when the optical assembly tilts.
        paint(null,'M248 91 Q247 111 267 116 L274 116 L274 121 Q242 118 248 91Z',brass,'#5f432f',.55)
        const mount=part('altitude',269.4,97.7,{r:[0,-4.3,1.8,9.5,13.4,12.7,12.7,6.7,0]})
        const ivory='#f4d392'
        const barrel='M197 41 L208 46 Q211 47 211 50 L236 63 Q242 63 242 67 L281 87 L284 87 L302 98 L304 103 L296 113 L288 112 L280 108 L275 105 L269 100 L238 86 L235 82 L227 81 L206 69 L199 66 L188 60Z'
        skin(mount,barrel,[225,57,215,75,'#09152a','#60adad','#0e3e4b','#0b2938','#102333'],ivory,.45)
        detail(mount,'M194 43 L210 49 L206 62 L200 66 L189 61Z M235 62 Q238 75 226 79 L231 81 Q240 77 239 64Z M282 86 Q284 96 274 104 L278 106 Q287 98 286 89Z M297 96 Q299 108 290 110 L297 114 L304 102Z',brass,ivory,.45)
        detail(mount,'M207 51 L292 95 M211 54 L294 98 M238 83 L264 96',null,'#b2efdbb3',.55)
        const barrelTip='M188 60 C186 56 193 40 199 41 C204 42 195 64 188 60Z'
        skin(mount,barrelTip,[189,45,197,58,'#041527','#537599','#bfdeee','#081d33'],ivory,1.1)
        skin(mount,'M273 77 L276 71 L307 89 L305 93 L301 92 L297 99 L294 98 L297 91 L288 85 L285 92 L282 91 L285 84Z','#124052',ivory,.58)
        detail(mount,'M276 71 L281 74 L277 80 L273 78Z M306 88 L303 93 L298 90 L301 86Z',brass)
        const adjust=part('eyepiece',298,108,{axis:27,sx:[1,1,1.04,1.21,1.02,1.12,1.12,1.09,1]},mount)
        skin(adjust,'M295 111 L301 100 L323 116 Q325 119 320 123 L302 115Z',brass,ivory,.35)
        detail(adjust,'M319 113 L323 116 L321 122 L316 119Z',steel)
        const gear=part('fineFocus',300,111,{r:[0,0,39,167,194,163,125,18,0]},mount)
        skin(gear,oval(300,111,4.2),brass,ivory,.72)
        line(gear,'M298 109 L302 113 M298 113 L302 109','#e8c786',.7)
        paint(null,oval(269.4,97.7,5.3),brass,ivory,.6)
        paint(null,oval(269.4,97.7,2.4),'#504738',ivory,.46)
        const starlet=part('alignment',182.8,31.2,{x:[0,-3,-2,2,4,2,0],y:[0,4,-1,-4,-8,-2,0],a:[0,.18,.5,1,.25,.8,0]})
        shine(api,starlet,182.8,31.2,5.5,'#ffe9b6')
        const gleam=part('reflection',193,51,{x:[0,3,0,-3,-3],y:[0,-6,-1,7,7],a:[0,0,0,.1,.95,.65,.08,0]},mount)
        shine(api,gleam,193,51,4.9,'#d2ffff','#57e4ec')
    },

    stbeacon(api) {
        const {describe,part,patch,skin,paint,detail,oval,line}=api
        describe('菲涅尔透镜转向海面，金色灯束扫过浪尖。礁石旁的白浪扑上岸，星轨绕着北极星延伸。','灯塔转向','照亮白浪','浪花回落',[.2,.52,.79])
        const light='#ffedb0', glow='#efa449'
        const bearing=part('lens',300.6,65.6,{sx:[1,.3,1,.67,.89,1],x:[0,-12,-3,11,8,0]})
        patch('M291 57 L310 57 L310 71 L291 71Z',[291,60,310,60,'#a64b13','#df8428','#a44a1c'])
        skin(bearing,oval(300.6,65.6,7.3,6.6),[292,65,307,65,'#bc6017',light,'#fffbe0',glow],glow,.4)
        detail(bearing,oval(300.6,65.6,3.1),'#fffae1')
        const ray=part('sweep',300.6,65.6,{r:[0,-8,-3,-15,-29,-34,-22,0],sx:[.02,.74,1,1,.56,.04,.01,.01],sy:[.5,.65,.92,1,1.1,.6,.2,.2],a:[0,.26,.92,.83,1,.04,0,0]})
        paint(ray,'M302 63 L217 44 L211 73 L302 69Z',[210,65,300,65,'#00ffd984','#4cffcb70','#baffedb1'])
        paint(ray,'M299 64 L212 57 L213 68 L299 67Z',[209,65,301,65,'#00fff8d4','#37fff0cd','#ebffffe7'])
        const returnRay=part('sweepBack',300.6,65.6,{r:[0,0,0,0,1,29,6,-16,0],sx:[.1,.1,.1,.1,.1,.74,1,.83,.1],a:[0,0,0,0,0,.48,.9,.5,0]})
        paint(returnRay,'M300 63 L362 42 L367 76 L300 69Z',[301,66,365,66,'#d9fffce4','#47ffca70','#00ffe88e'])
        for (const x of [287.8,294,304.6,311])line(null,'M'+x+' 58 L'+x+' 72','#872e150a',.85)
        const flare=part('lensFlare',300.5,65.3,{a:[0,.1,.68,.1,1,.07,.28,.04,0],sx:[.9,.5,1,1.32,1]})
        shine(api,flare,300.5,65.3,13,'#fff8de','#ffc151')
        const wash=part('breaker',211,205,{x:[0,-4,-1,4,13,18,8,0],y:[0,2,-1,-7,-8,-1,0,0],r:[0,-9,-2,16,21,12,0],a:[0,.48,.86,1,.87,.5,.08,0]})
        skin(wash,'M184 215 C194 208 188 200 199 196 Q214 187 233 185 Q216 195 208 201 Q205 212 184 215Z',[210,191,196,214,'#ede6cd','#9ecbc1','#316677','#1f3949'])
        line(wash,'M191 206 Q197 193 207 194 Q217 191 228 189 M183 214 Q200 212 201 203','#e9e8d3',.79)
        for(let i=0;i<4;i++){
            const spritz=part('spray'+i,216+i,195,{delay:.24+.043*i,x:[0,4,11+i*3],y:[0,-16+i*2,12],a:[0,.9,1,.4,0]})
            field(api,spritz,19+i,11,rnd=>[207+rnd()*13,190+rnd()*12,.22+rnd()*.47],['#d7f9e4b8','#b1f4feee'])
        }
        const drift=part('arcs',336,22,{r:[0,-27,-47,-72,-89],a:[0,.61,.94,.53,0]})
        for(let i=0;i<8;i++){
            const r=8+i*7,u=1.5+i*.28
            line(drift,arc(336,22,r,r,u,u+.52+(i%4)*.39),i%2?'#b2ffa652':'#85ffeabe',.44+i%3*.19)
        }
    },

    stkayak(api) {
        const {describe,part,patch,skin,paint,detail,oval,line}=api
        describe('左桨压进湖里，小艇顺着划水的力道向前。手腕抬起时，桨尖拖出两串星光。','入水','提桨','余波散开',[.24,.52,.76])
        const jacket=[244,116,257,148,'#ffc061','#dc731c','#81351f']
        const lake=[195,144,197,180,'#4f4178','#282b5b','#29213e']
        patch('M183 172 Q184 156 215 150 L231 139 L239 147 L221 154 Q211 172 202 171 L185 173Z',lake,-29,0)
        patch('M282 111 L307 98 Q326 76 345 79 C353 82 336 103 311 103 L288 118Z',[324,80,314,110,'#995ab9','#ae70c0','#de91cd'])
        patch('M230 140 Q246 125 250 118 L262 108 Q256 86 272 86 Q281 86 282 111 L299 112 L306 128 L296 140 L309 156 L241 166 L231 150Z',[242,87,242,151,'#9259ae','#b877cc','#e797d8','#625797','#45457f','#4d3776'])
        patch('M231 149 L299 145 L308 154 L301 184 Q241 181 231 149Z',[289,151,293,184,'#4c4370','#7a494f','#3b2747'],56,2)
        const boat=part('keel',268,165,{x:[0,1,4,2,-2,-4,-2,0],y:[0,1,2,-1,-3,-3,0],r:[0,-1,-2.8,1,1.8,0]})
        const hull='M233 151 Q237 143 277 146 Q307 148 305 161 L298 182 Q228 174 233 151Z'
        skin(boat,hull,[270,145,274,181,'#5e1930','#e54742','#6f1326','#280d23'],'#f9a98c',.4)
        detail(boat,'M239 152 Q271 136 302 156 Q268 144 246 156Z M270 158 Q281 155 297 158 Q291 162 270 158Z','#101126')
        line(boat,'M257 160 Q268 163 293 162 L298 181 M242 158 Q245 151 280 149','#f47268',.7)
        paint(boat,'M246 151 Q270 141 299 151 C289 140 258 138 246 151Z','#2f1727')
detail(boat,'M249 151 Q267 144 298 150',null,'#b8302d',1.2)
const spine=part('shoulders',272,140,{r:[0,-4,-5,6,3,0],y:[0,2,1,0,-1,0]},boat)
        skin(spine,'M254 148 L250 123 L262 111 Q259 96 269 95 Q279 97 280 110 L290 114 L294 147 Q268 144 254 148Z',jacket,'#753319',.5)
        detail(spine,'M257 115 L265 126 L257 139 L255 138 L261 125Z M282 115 L290 142 L287 142Z M251 140 L293 139 L293 147 L251 146Z','#211932')
        const gaze=part('head',270,111,{r:[0,-4,-5,7,4,0]},spine)
        skin(gaze,'M258 111 Q260 106 260 97 Q268 81 277 91 Q281 95 280 110Z',[263,89,271,110,'#63516d','#29223f','#1d1429'])
        detail(gaze,'M260 100 Q271 103 280 100 L281 104 Q267 106 260 104Z','#372d43')
        skin(spine,'M258 114 Q268 102 286 111 L288 116 Q275 131 258 114Z',jacket,'#733619',.6)
        const reach=t=>Math.sin(Math.PI*t)*(-8*Math.sin(tau*t)+2.8*Math.sin(Math.PI*t))
        const dip=t=>3.7*Math.sin(tau*t)*Math.sin(Math.PI*t)
        const oar=part('shaft',266,126,{r:reach,y:dip},boat)
        // Solve the shoulder-to-grip vector for the 49 keys in the compiler.
        function arm(x,y,u,v) {
            const a=Math.atan2(v-y,u-x), d=Math.hypot(v-y,u-x)
            const grip=t=>{
                const r=reach(t)*Math.PI/180, c=Math.cos(r), s=Math.sin(r)
                return [266-x+(u-266)*c-(v-126)*s,126-y+dip(t)+(u-266)*s+(v-126)*c]
            }
            return {axis:a*180/Math.PI,r:t=>{const [X,Y]=grip(t);return (Math.atan2(Y,X)-a)*180/Math.PI},
                sx:t=>Math.hypot(...grip(t))/d}
        }
        skin(oar,'M185 171 Q187 155 220 151 Q211 171 199 170Z',[189,158,202,169,'#fc7951','#db2b2e','#901128'],'#ec775c',.7)
        skin(oar,'M309 101 Q329 78 342 81 C351 82 333 103 309 101Z',[320,81,328,101,'#ff8866','#b32330','#711125'],'#fc9979',.6)
        line(oar,'M216 153 L241 139 M285 115 L312 100','#211f32',2.9)
        line(oar,'M217 152 L241 138 M285 114 L311 99','#cbe2f5',.42)
        line(oar,'M188 169 L219 151 M309 101 L343 82','#ffad91',.6)
        // The elbows rotate from their sockets while the gloves stay fixed to the shaft.
        const near=part('leftElbow',255,121,arm(255,121,232,144),boat)
        skin(near,'M258 119 C249 109 244 133 232 139 Q229 147 236 150 Q247 149 256 136 Q262 130 258 119Z',jacket,'#782d22',.55)
        detail(near,'M235 139 L239 147 M242 136 Q243 141 248 141','#00000000','#f5a440',1)
        const far=part('rightElbow',288,125,arm(288,125,296,109),boat)
        skin(far,'M284 115 Q288 132 300 132 Q310 129 302 111 L295 112 L291 119Z',jacket,'#703222',.58)
        paint(oar,oval(232,144,3.9,4.1)+oval(296,109,4.9,4.5),'#201c30','#6e6086',.64)
        ripple(api,'ring',187,178,22,4,.12,'#ffdbae')
        ripple(api,'wake',285,184,41,6,.29,'#e99878')
        for(let i=0;i<3;i++){
            const drip=part('drops'+i,190,162,{delay:.4+.064*i,x:[0,-2,3,7],y:[0,-3,9,21],a:[0,1,.75,0]})
            field(api,drip,81+i,7,rnd=>[187+rnd()*13,159+rnd()*7,.24+rnd()*.55],['#f2dcff','#ffe2af'])
        }
        const gilt=part('reflection',252,196,{sx:[1,.55,1.15,.84,1],y:[0,-2,3,2,0],a:[0,.52,.75,.32,0]})
        for(let i=0;i<6;i++)line(gilt,arc(247+Math.sin(i)*5,188+i*4,16-i,2,.4,2.8),'#ddffb456',.74)
    },

    stglider(api) {
        const {describe,part,patch,skin,paint,detail,oval,line}=api
        describe('红伞迎风鼓满，侧倾越过雪线。飞行员压低一侧刹车，吊袋迟一步跟着转弯。','伞衣吃风','侧倾转向','收绳改平',[.2,.47,.74])
        const air=[192,88,348,39,'#101a43','#2b2755','#463563','#342558','#26214e','#151d41']
        patch('M196 109 C178 82 222 37 276 29 C318 23 359 40 352 72 C340 56 337 52 313 53 C270 55 214 80 196 109Z',air)
        field(api,null,943,100,rnd=>{const x=208+rnd()*132;return [x,40+(x-299)**2*.0038+rnd()*14,.1+rnd()*.33]},['#8ab8d3f6','#ebffa659'])
        patch('M252 181 Q251 177 266 164 L265 155 L268 160 L274 159 Q278 148 282 155 L285 153 L286 162 Q283 183 252 183Z',[264,153,266,182,'#584d77','#3b3a68'])
        // A bank is measured at the carabiners. All line ends share a single
        // projected wing span, including the pilot's asynchronous weight shift.
        const sail=part('carabiners',275,156,{
            r:[0,-2.8,-4.3,-.6,6.5,6.9,2.3,-1.1,0],
            x:[0,-4,-7,-8,-6,-1,1,0],y:[0,-3,-9,-7,3,4,0]
        })
        const foil=part('canopy',274,66,{axis:-13,sy:[1,1.07,1.12,.96,1.01,1.05,1],sx:[1,.98,.99,.966,1]},sail)
        const silk=[257,35,268,72,'#900b20','#fa3c17','#9f1127','#ff5121','#fff195']
        const leading='M196 106 C182 80 229 35 281 30 C322 26 357 45 350 68 C338 51 335 51 311 51 C266 53 213 78 196 106Z'
        skin(foil,leading,silk,'#ffb473',.56)
        detail(foil,'M194 101 C204 57 324 14 349 62 C313 19 205 65 194 101Z','#9e0a1f')
        const camber=[
            [196,84,201,98],[202,71,208,90],[209,64,217,83],[218,56,227,76],
            [227,49,237,70],[237,44,247,66],[248,39,259,62],[260,34,272,58],
            [272,32,284,55],[284,30,296,53],[296,30,307,52],[307,31,317,52],
            [318,33,328,53],[329,38,337,55],[338,43,344,61],[345,49,349,66]
        ]
        let cells='',lines='',threads=''
        for(let i=0;i<camber.length;i++){
            const [u,v,x,y]=camber[i]
            cells+='M'+[u,v]+'Q'+[u-4,v+6,x,y]
            const tie=i<8?267:282
            const s='M'+[x,y]+'L'+[tie,155]
            if(i%2)threads+=s
            else lines+=s
        }
        detail(foil,cells,null,'#a0ffc671',.73)
        const oldLines=[[198,100],[202,97],[206,93],[209,90],[214,87],[219,82],[224,80],[228,77],[235,74],[240,71],[248,67],[253,66],
            [299,53],[305,52],[315,52],[321,52],[325,52],[332,54],[339,56],[345,61],[348,65]]
        for (const [x,y] of oldLines){
            const right=x>270
            const tie=right?282.4:266
            const sky=right?['#ac392d54','#80745076','#9951446e']:['#ab1b214a','#9c25295b','#a035346b']
            line(null,'M'+[x,y]+'L'+[tie,154.8],[x,y,tie,155,...sky],.86)
        }
        line(sail,lines,'#bff4b796',.44)
        line(sail,threads,'#99da9682',.38)
        const pilot=part('sling',274,158,{r:[0,2.7,8,4,-2,-13,-7,-2,0]},sail)
        skin(pilot,'M253 177 Q263 169 268 164 L268 160 L275 159 Q275 151 280 154 L284 163 Q283 177 260 181 Q252 182 253 177Z',[267,157,274,181,'#1a1016','#000918','#082533','#02111c'],'#14162b',.47)
        detail(pilot,oval(278.3,156.7,2.74,3.3),'#161221','#efa453',.37)
        line(pilot,'M254 176 L268 165 L277 166','#d0955b',.54)
        const brake=part('brake',275,161,{r:[0,4,3,-18,-14,2,0],sy:[1,.83,1,1.32,1]},pilot)
        line(brake,'M275 161 Q268 164 267 155','#0b0d18',1.63)
        line(sail,'M267 155 L268 161 M282 155 L281 160','#131223',1.2)
        line(pilot,'M279 160 Q284 166 282 154','#130e19',1.73)
        const gust=part('gust',248,127,{r:[0,-4,-6],x:[0,-17,-35],y:[0,-4,-13],a:[0,.52,.34,0]})
        line(gust,'M322 140 Q307 137 306 129 Q307 123 312 127 C319 142 271 141 237 115 M302 148 Q271 150 251 138','#a5f8d7be',.45)
    },

    stswing(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('松枝下的秋千掠过花坡。两只脚一前一后踢起，裙褶与两道丝巾依次追上风。','荡向花坡','收腿回摆','裙摆落下',[.25,.56,.78])
        const blue=[275,79,275,198,'#0a3749','#0a3346','#0f4053','#155264','#34616a']
        const rose=[281,113,338,142,'#843339','#cf6947','#e88358','#b04f3a']
        const linen=[266,143,281,195,'#ffe0ac','#b59b8a','#ecd2b2','#9c887d','#efc18e']
        const gold='#e7ad73',honey=[232,103,241,132,'#ffe5ab','#d3976d','#904e33']
        const left='M225 166 L225 153 L232 150 L239 138 L256 132 L261 125 Q254 143 232 108 L232 98 L238 98 L252 117 Q251 98 265 97 Q259 76 274 71 Q286 68 294 95 L301 96 L305 97 L303 124 C325 121 333 93 355 115 L363 121 L363 157 Q348 157 334 145 Q329 138 323 142 L309 151 Q344 145 339 172 Q326 199 307 193 Q276 209 259 199 L249 192 L241 207 L230 204 L231 177 L234 164Z'
        patch(left,blue)
        patch('M233 11 L236.5 9 L236 154 L231 154 L234 111Z',[235,13,234,154,'#182b2e','#124459','#156478','#103f54'])
        patch('M299 6 L302 6 L302 153 L299 153Z',blue)
        patch('M229 194 Q247 187 274 195 L292 193 L279 204 L228 206Z',[233,191,278,201,'#0e3c4e','#174557','#2c605c'])
        field(api,null,404,130,rnd=>[229+rnd()*115,80+rnd()*112,.13+rnd()*.4],['#88e4eedd','#78edffec','#37aef3d4'])
        // Two equal ropes on separate pivots keep the bench level throughout its arc.
        const turn=t=>7.7*Math.sin(tau*t)*Math.sin(t*Math.PI)**.68
        const swing=t=>turn(t)*Math.PI/180
        for(const x of [235,300]){
            const g=part('rope'+x,x,7,{r:turn})
            line(g,'M'+[x,7]+'L'+[x,150], '#57391f',1.03)
            line(g,'M'+[x+.32,7]+'L'+[x+.32,150], '#f0c77e',.53)
            line(g,'M'+[x,112]+'L'+[x+(x<250?-4:4),154]+'L'+[x,158],gold,.59)
            paint(g,oval(x,153,2.1,2.3),'#64412a',gold,.5)
        }
        const plank=part('plank',268,158,{x:t=>-151*Math.sin(swing(t)),y:t=>151*(Math.cos(swing(t))-1)})
        const dancer=part('back',267,157,{r:t=>.89*turn(t)},plank)
        for(let i=0;i<2;i++){
            const leg=part('leg'+i,241+i*4,176,{delay:i*.065,r:[0,4,17,6,-13,-7,0]},plank)
            const foot=i?'M243 177 L249 178 L247 191 Q245 201 238 205 Q236 205 239 197 L243 189Z':'M237 174 L243 177 L240 189 L232 203 Q230 201 236 188Z'
            skin(leg,foot,[235,176,237,203,'#ae6d46','#e69d71','#713620'],gold,.45)
        }
        skin(plank,'M226 155 L305 152 L307 159 L226 162Z',[230,155,230,162,'#a98251','#33251f','#593520'],gold,.75)
        const skirt=part('skirt',265,138,{r:[0,1,5.7,1,-4.7,-6,1,0],delay:.075},plank)
        skin(skirt,'M236 155 L239 149 Q246 136 257 134 L261 125 L278 127 Q288 157 300 154 Q307 156 314 153 Q332 151 334 161 L338 164 Q338 174 329 175 Q326 195 308 190 C293 187 278 213 262 194 Q249 189 243 184 Q232 184 233 177 L238 159Z',linen,'#ffd99a',.64)
        detail(skirt,'M238 155 Q249 156 257 136 C240 164 274 150 277 181 Q289 149 311 179 Q326 148 335 166 Q326 153 311 167 Q288 151 283 148 Q302 172 266 156 Q253 146 264 132Z','#47fff8cf')
        detail(skirt,'M246 143 Q236 182 268 168 Q288 166 287 193 M265 130 Q265 158 291 158 Q307 158 317 176 M271 131 Q283 158 302 156 Q326 156 329 170 M252 167 Q260 172 260 188',null,'#ffe5b0',.9)
        skin(plank,'M226 155 L247 156 L251 162 L227 162Z','#54392c',gold,.53)
        skin(dancer,'M235 100 Q239 101 240 110 L252 122 Q257 109 257 103 Q258 98 271 98 L289 112 Q295 119 297 105 Q298 96 302 98 L303 103 Q297 123 290 126 L278 117 L279 139 L259 136 L260 116 Q258 125 253 130 Q245 129 234 106Z',honey,'#f5d495',.55)
        skin(dancer,'M260 100 L264 102 L265 114 L278 116 L282 143 Q265 136 254 142 Q264 134 260 119Z',linen,'#f2d29a',.4)
        detail(dancer,'M261 126 L277 127 M261 129 L275 130',null,'#836347',.68)
        const stream=part('trailingScarf',276,114,{r:[0,-5,2,4,-3,-6,0],delay:.05},dancer)
        paint(stream,'M357 123 Q367 127 374 119 Q372 122 369 125 L377 124 Q367 131 358 129Z','#bb674c')
        skin(stream,'M269 101 Q300 137 318 121 C332 111 343 101 353 120 Q357 125 360 124 L360 129 L352 127 C336 107 337 127 313 131 Q289 134 269 101Z',rose,'#db8152',.42)
        const ribbon=part('lowerScarf',280,118,{r:[0,-2,-5,-3,6,1,-2,0],delay:.13},dancer)
        paint(ribbon,'M357 144 Q368 144 372 139 Q369 143 367 147 L377 146 Q371 156 358 154Z','#b4614b')
        skin(ribbon,'M277 109 Q300 145 320 133 Q341 126 346 140 L360 144 L360 154 Q349 155 337 141 Q332 137 315 143 Q290 148 277 109Z',rose,'#f79d6c',.46)
        const hair=part('locks',274,102,{r:[0,-5,3,1,6,1,0]},dancer)
        skin(hair,'M266 96 Q261 86 268 80 Q274 68 283 78 Q288 80 290 96 Q296 101 291 113 Q287 116 282 112 Q285 127 289 130 Q273 126 266 96Z',[267,99,292,95,'#39231e','#191819','#432923','#714127'],'#b37946',.55)
        detail(hair,'M268 81 Q271 99 286 105 Q281 106 282 119 M270 76 Q285 78 284 92 Q282 95 291 99 M270 95 Q282 105 280 117',null,'#8a593c',.53)
        skin(dancer,'M265 96 Q275 109 292 121 Q271 118 265 96Z',rose)
        const fire=part('fireflies',208,210,{x:[0,-9,5],y:[0,-13,-19],a:[0,.9,.2,.75,0]})
        field(api,fire,101,26,rnd=>[179+rnd()*62,194+rnd()*32,.27+rnd()*.65],['#faed98','#fbf8dd'])
    },

    steruption(api) {
        const {describe,part,skin,paint,detail,line,oval}=api
        describe('火山口接连喷出两股熔岩，火山弹划过弧线坠落。亮纹沿山坡的三道弯流向海岸。','岩浆涌起','熔岩抛落','火河入海',[.21,.47,.79])
        const gold='#ffeb86'
        const mouth=part('caldera',274,135,{sx:[1,1.21,1,1.36,.94,1],sy:[.76,1.1,.9,1.3,1],a:[0,.49,1,.52,.9,.03,0]})
        paint(mouth,oval(274,133,24,10),'#3dfa7831')
        paint(mouth,'M256 136 Q268 126 285 132 L281 135 L269 132Z','#ffdc43')
        const jet='M275 136 Q257 93 234 86 Q249 85 269 110 Q265 88 251 80 Q269 86 277 118 L279 99 Q282 113 282 132Z'
        for (let i=0;i<2;i++) {
            const steam=part('jet'+i,277,134,{delay:i*.26,r:[0,8,12,-9,0],sx:[.76,.94,1.21,.88,1],sy:[.56,1.56,1.1,.63,.57],a:[0,.75,.93,.51,0]})
            skin(steam,jet,[253,84,274,135,'#75fb400d','#de4403','#ffa400','#fff279'])
            line(steam,'M278 132 Q272 95 251 82 M273 136 Q262 108 243 94','#b2ff9d1a',1.45)
            line(steam,'M279 132 Q272 112 267 111 L275 135',gold,1.18)
        }
        // Ballistic flight. Hide a fragment after it strikes the mountain.
        for(let i=0;i<9;i++){
            const throwX=[-47,-21,-64,26,33,-38,-63,46,-20][i]
            const top=[63,86,50,69,45,72,39,27,52][i]
            const size=1+(i%4)*.50
            const ash=part('lapillus'+i,276,132,{delay:i*.044,x:[0,throwX*.5,throwX],y:t=>-4*top*t*(1-t)+18*t,
                r:[0,i%2?-94:77,i%2?-167:162],a:[0,1,1,.85,.45,0]})
            paint(ash,oval(276,132,size,size*1.38),'#ff7519','#f24412',.43)
            paint(ash,oval(275.9,132,size*.83,size*.39),'#ffdc68')
            field(api,ash,128+i,10,rnd=>[276+(rnd()-.5)*11,134+(rnd()-.32)*11,.12+rnd()*.53],['#ffbc34','#fb6209'])
        }
        const bends=[[275,134],[282,148],[296,157],[314,164],[302,172],[275,181],[297,189],[319,197],[355,208]]
        for(let i=0;i<3;i++){
            const surge=part('lava'+i,275,134,{x:bends.map(p=>p[0]-275),y:bends.map(p=>p[1]-134),
                delay:.045+i*.12,r:[62,32,16,25,-24,-6,14,12,18],sx:[.48,.61,1,.92,.72,1.27,1],
                a:[0,1,.75,1,.88,.9,0]})
            paint(surge,oval(275,134,13,3),'#46ff7211')
            paint(surge,oval(275,134,9,1.4),'#bbffae13')
            line(surge,'M269 134 Q274 133 281 134','#fdeca7',.83)
        }
        const green=part('curtain',311,88,{x:[0,7,-6,-4,0],y:[0,-5,-7,1,0],r:[0,4,-5,0],a:[0,.39,.04,.58,0]})
        skin(green,'M283 122 Q304 99 324 93 C347 83 336 61 358 57 Q360 90 342 98 Q288 114 283 122Z',[343,58,332,107,'#00948ba0','#4974e1c5','#9872efc9','#005ab596'])
        detail(green,'M297 111 Q344 96 356 69',null,'#817bffc5',1.8)
    },

    stibex(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('北山羊曲起前膝，仰头望向山顶的星。弯角划过银河，一只耳朵朝星光轻轻转动。','屈膝','昂首听风','蹄尖点地',[.24,.5,.81])
        const hide=[222,59,255,83,'#b69d85','#564238','#322726','#1b151c','#59402e']
        const starlight='#f1d2a8',moon='#9a8869'
        patch('M209 63 L211 49 L237 45 L262 53 Q257 65 266 84 L257 97 L225 108 Q218 94 224 74Z',[215,47,231,99,'#1d284c','#212e50','#273661'],-35,1)
        patch('M234 48 C264 23 309 26 320 43 Q331 56 326 73 Q318 52 304 51 Q315 65 308 73 Q300 43 255 59 L244 64Z',[244,42,321,44,'#2e3a63','#424f80','#535d89','#3e477a'])
        field(api,null,675,69,rnd=>[228+rnd()*101,26+rnd()*49,.11+rnd()*.39],['#b5fbefdb','#77cad8fb'])
        patch('M234 124 L250 132 L249 140 L232 142 L241 164 L227 166 L221 134Z',[220,120,229,163,'#2b3b6e','#394f83'])
        const shoulder=part('thigh',246,125,{r:[0,8,19,15,5,-1,0]})
        skin(shoulder,'M235 122 Q235 128 225 131 Q221 140 227 141 L234 138 Q251 139 252 130Z',hide,moon,.39)
        detail(shoulder,'M238 126 L226 134 L226 137',null,'#b1815a',.8)
        const hoof=part('knee',228,136,{r:[0,13,28,14,6,0],delay:.066},shoulder)
        skin(hoof,'M224 135 L231 132 Q231 150 238 153 Q237 159 235 163 Q226 162 225 150Z',[226,148,236,146,'#624637','#271d1c','#100f18'],'#36262a',.4)
        detail(hoof,'M229 157 L236 155 L237 159 L236 166Z','#161321','#927b66',.48)
        const throat=part('neck',254,94,{r:[0,-5,-3,3,7.5,5.5,2,0]})
        skin(throat,'M222 84 L225 70 L242 53 L258 60 Q259 78 268 85 Q259 104 228 109Z',hide,moon,.62)
        detail(throat,'M229 76 L222 92 L228 89 L225 99 L233 95 L229 108 Q248 99 256 77 L242 94 L250 71 L238 83 L239 69Z','#714e38')
        detail(throat,'M227 89 L237 74 M236 95 L246 82 M234 102 L252 85',null,'#ba8b5e',.87)
        const head=part('poll',242,65,{r:[0,-4,0,5,2,-1,0],y:[0,1,0,-1,-.4,0]},throat)
        const horn=[279,32,281,51,'#e6c78c','#756552','#302821','#191417']
        skin(head,'M239 51 C262 23 312 25 309 71 C303 42 271 48 242 59Z',[265,35,269,52,'#c2a783','#523f32','#241f22'],moon,.41)
        skin(head,'M240 50 C285 12 336 39 325 71 C318 33 272 42 243 58Z',horn,starlight,.58)
        let grooves=''
        for(let i=0;i<14;i++){
            const t=.16+i*.163
            const x=285+40*Math.cos(t), y=66-33*Math.sin(t)
            grooves+='M'+[x,y]+'L'+[x-6*Math.cos(t),y+8*Math.sin(t)]
        }
        detail(head,grooves,null,'#e2bd8a',.74)
        skin(head,'M211 58 L213 50 Q230 51 243 46 L250 56 Q241 77 225 74 Q221 65 212 62Z',hide,'#755d4f',.6)
        detail(head,'M212 55 Q218 60 224 60 L221 64 L213 62Z','#171218')
        detail(head,oval(214.6,51.9,2.1,1.12)+oval(235.1,54.3,2.5,1.7),'#16131b','#b18a67',.34)
        paint(head,oval(235,54.1,.62,.51),'#f5d59d')
        const ear=part('ear',245,62,{r:[0,-6,-2,1,-18,6,-9,0],delay:.31},head)
        skin(ear,'M243 60 Q249 52 260 49 Q258 59 244 64Z',[249,53,255,60,'#dfc1a3','#5e4436','#372e2c'],moon,.46)
        detail(ear,'M246 61 L258 51 Q254 59 246 61Z','#2f2021')
        const north=part('star',204.7,30.7,{a:[0,.2,.93,.34,1,.25,0],r:[0,10,29,9,0],sx:[1,.43,1.13,.36,1]})
        shine(api,north,204.7,30.7,8.4,'#fff7c2')
    },

    stembers(api) {
        const {describe,part,patch,skin,paint,detail,oval,line}=api
        describe('火苗从两根松柴之间探头，一阵海风把它们吹向同一侧。余烬越过火尖，水中的倒影慢慢张开。','火舌分开','迎风高燃','火星升空',[.18,.45,.77])
        const gold='#ffde72'
        const fire=[251,56,250,164,'#90372022','#c5c04011','#e7e75105','#ffb421','#fff8a6']
        patch('M216 151 C196 120 226 111 228 88 Q257 90 243 60 Q219 31 273 32 C224 53 298 61 280 111 L306 75 Q291 101 305 126 L300 154 L256 163Z',[261,39,257,161,'#061123','#0a1526','#101d2e','#341d28','#992f15'])
        const tips=[
            [236,156,'M225 156 Q242 146 222 126 C209 109 247 99 246 89 Q220 117 245 130 Q253 144 241 159Z'],
            [262,160,'M245 163 C273 126 232 135 273 99 Q283 89 260 75 C284 83 285 90 276 109 Q300 141 265 162Z'],
            [286,155,'M274 158 C298 128 267 131 290 112 Q309 93 294 78 Q314 88 300 110 C283 125 316 138 288 154Z']
        ]
        for (let i=0;i<tips.length;i++){
            const [x,y,outline]=tips[i]
            const frame=part('tongue'+i,x,y,{delay:i*.035,r:[0,6,-7+i*4,14-i*3,-9,13,-3,2,0],
                sy:[1,.93,.71+i*.07,1.23,.76,1.04+i*.04,.84,1],sx:[1,1.24,.98,.86,1.1,.9,1]})
            skin(frame,outline,fire)
            detail(frame,'M'+[x-9,y]+'Q'+[x+8,y-25,x,y-39]+'Q'+[x+17,y-21,x+2,y+1]+'Z','#f2fc840d')
        }
        detail(null,'M226 151 L267 166 L257 181 L237 176Z','#f59919')
        const core=part('heart',248,163,{r:[0,-3,-8,11,14,-6,2,0],sy:[1,.73,1.13,.83,1.12,.79,1]})
        skin(core,'M227 158 C261 127 207 120 261 96 C299 70 205 68 268 35 C232 63 294 65 270 96 C234 129 301 131 261 164Z',fire)
        const plume=part('plume',248,126,{r:[0,11,-9,4,12,-6,0],sx:[1,.63,.74,.97,1],sy:[1,.75,.87,1.12,.89,1]},core)
        skin(plume,'M243 134 C216 92 313 102 245 55 Q256 68 267 84 C280 104 234 103 251 135Z',fire)
        line(core,'M241 155 C264 126 212 121 265 94 Q230 117 258 135 L250 151','#ffe875',1.02)
        skin(null,'M212 153 L316 182 L314 193 L210 163Z M238 170 L302 152 L304 162 L250 181Z',[231,159,239,179,'#2c1210','#782712','#351811','#170e0c'])
        detail(null,'M219 156 L302 181 M276 162 L296 156',null,'#af5322',1.7)
        for (let i=0;i<5;i++){
            const ember=part('ash'+i,251,131,{delay:.132*i,x:[0,-4,10-i*4,9,16-i*6],y:[0,-37,-73,-99-i*2],
                r:[0,4,-2,8],a:[0,1,.78,.9,0]})
            field(api,ember,240+i,11,rnd=>[221+rnd()*64,129+rnd()*26,.17+rnd()*.84],['#ffd07a','#ff661e','#d84217'])
        }
        for (let i=0;i<3;i++){
            const light=part('water'+i,257,217+i*6,{delay:.14*i,sx:[1,.61,1.72,.74,1.44,1],y:[0,1,3,6],a:[0,.56,.94,.62,0]})
            skin(light,oval(257,214+i*6,14,3),[240,215,274,215,'#aaef3e09',gold,'#aaea510a'])
            line(light,'M'+[245,215+i*6]+'Q'+[256,214+i*6,269,215+i*6],gold,.75)
        }
    },

    stviaduct(api) {
        const {describe,part,skin,paint,detail,oval,line}=api
        describe('蒸汽机车穿过群山，四个动轮牵着连杆一起转。汽笛吐出的白烟在夜空里化成繁星。','车灯亮起','连杆飞转','白烟化星',[.16,.43,.72])
        const lamp=part('headlight',199,155,{sx:[1,1.2,1.4,1.3,1.24,1],sy:[1,1.34,.93,1.3,1],a:[0,.95,.5,.84,.37,0]})
        paint(lamp,'M200 152 L144 135 L129 166 L200 159Z',[137,155,200,155,'#00ffb355','#6affa046','#fef8d594'])
        paint(lamp,oval(199,155,2.5,6.3),'#fffed2')
        line(lamp,'M196 155 L169 154','#d2ffebad',.86)
        const gold='#ffc66d',rod='#6d3016',steel='#120e15'
        const stroke=15.7
        const angle=t=>-stroke*(t-Math.sin(tau*t)/tau)
        // The crankpin and the two ends of the coupling rod have the same path.
        // Smaller leading wheels turn faster to cover the same distance.
        for(let i=0;i<5;i++){
            const x=[217,237,257,277,296][i], y=i?181:186, r=i?9.17:4.6
            const wheel=part('driver'+i,x,y,{r:t=>angle(t)*180/Math.PI*9.17/r})
            paint(wheel,oval(x,y,r),steel,'#c9a88a',.66)
            let spokes=''
            for (let k=0;k<16;k++) {
                const u=tau*k/16
                spokes+='M'+[x,y]+'L'+[x+r*.88*Math.cos(u),y+r*.88*Math.sin(u)]
            }
            line(wheel,spokes,i?'#b03621':'#4e2931',i ? .71 : .52)
            line(wheel,oval(x,y,r*.89),'#8b291e',.7)
            line(wheel,arc(x,y,r*.89,r*.89,-1.38,-.2),'#ecab62',.65)
            paint(wheel,oval(x,y,r*.18),'#5e3625',gold,.42)
        }
        const link=part('connectingRod',237,181,{x:t=>4.75*Math.cos(angle(t)),y:t=>4.75*Math.sin(angle(t))})
        line(link,'M229 181 L297 181',steel,2.27)
        line(link,'M229 181 L297 181','#a77547',1.42)
        line(link,'M229 180.6 L297 180.6','#f1bd6e',.61)
        for(const x of [237,257,277,296])paint(link,oval(x,181,2.03),rod,gold,.96)
        const piston=part('piston',219,181,{x:t=>4.75*Math.cos(angle(t)),r:t=>15.3*Math.sin(angle(t))})
        line(piston,'M217 181 L237 181',steel,2.2)
        line(piston,'M217 181 L237 181','#efbb74',1.1)
        const whistle=part('whistle',216,135,{sy:[1,.76,1.21,.94,1.06,.85,1],sx:[1,1.24,.82,1.08,1],a:[0,.93,.86,1,.66,0]})
        skin(whistle,'M211 134 C201 120 229 125 224 110 C231 119 233 102 245 104 C236 105 245 120 226 122 L218 135Z',[217,131,238,103,'#f8d9be','#dbcbc4','#9b9294','#efdfc7'])
        detail(whistle,'M214 133 C208 117 237 126 230 112 L242 107',null,'#fff0d1',.89)
        for (let i=0;i<6;i++) {
            const puff=part('plume'+i,216,130,{delay:.104*i,x:[0,8,22,41,63,82],y:[0,-15,-27,-32,-45,-60],
                r:[0,32,-18,26,43,72],sx:[.39,.9,1.1,1.7,1.9,2.4],sy:[.42,1,1.2,1.2,1.6,1.7],a:[0,.83,.72,.56,.34,0]})
            skin(puff,'M210 132 Q207 124 214 122 Q217 118 220 124 Q225 129 218 132 Q216 135 210 132Z',[209,126,222,130,'#7da49186','#fce8c9','#c2b29b'])
            line(puff,arc(216,128,6,4,.74,5.32),'#adfbead5',.55)
            field(api,puff,183+i,18,rnd=>[213+rnd()*11,121+rnd()*12,.1+rnd()*.54],['#ffdfa5','#fff9ec'])
        }
        const red=part('windows',332,160,{sx:[1,.86,1.15,.91,1.1,1],a:[0,.43,.26,.71,.54,0]})
        for (const x of [338,350])paint(red,'M'+[x-4,167]+'L'+[x-4,155]+'Q'+[x,149,x+4,155]+'L'+[x+4,167]+'Z','#8affcf78')
        const sparks=part('rails',256,191,{x:[0,40,101,141],a:[0,.85,.65,1,0]})
        field(api,sparks,370,35,rnd=>[187+rnd()*83,189+rnd()*3,.13+rnd()*.54],['#ffdc80','#ef7227'])
    },

    stdish(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('射电望远镜缓慢压低反射面，对准掠过夜空的彗星。接收器亮起红灯，三圈回波依次收拢。','寻找目标','捕捉信号','回波抵达',[.23,.49,.73])
        const steel=[236,107,264,154,'#f6ddcd','#ad8d7e','#694e41','#271a1c']
        const spar='#f6e1d8',rim='#c39e8e',dark='#3d2c31'
        patch('M196 156 Q202 135 227 117 L235 84 Q235 80 236 71 Q241 65 246 72 L252 80 L279 89 Q318 66 328 68 Q337 70 322 104 L305 139 L282 163 L209 164Z',[199,130,330,95,'#17162d','#17142c','#161328','#291e37','#3b2a47'])
        patch(oval(241,73,7,6),'#170e21',-19,0)
        patch('M319 108 Q330 95 333 74 L327 65 L308 82Z','#3c2847',23,-34)
        field(api,null,340,82,rnd=>[206+rnd()*126,75+rnd()*80,.1+rnd()*.35],['#7eefdcde','#9b969ce8'])
        const azimuth=part('declination',297,145,{r:[0,-5,-12,-12.4,-10,-4,1.28,0]})
        skin(azimuth,'M198 155 Q239 151 330 70 Q336 83 324 102 Q306 132 282 153 Q232 164 209 162Z',steel,dark,1)
        detail(azimuth,'M200 155 L210 162 L221 152 L239 161 L239 147 L255 158 L255 138 L275 151 L271 130 L284 138 L288 119 L306 130 L304 107 L316 112 L315 96 L327 101 L327 82 M203 158 Q290 148 331 77',null,'#d4ad95',.92)
        skin(azimuth,'M198 156 C190 144 320 56 330 70 C341 87 207 169 198 156Z',[244,104,266,139,'#bc9885','#efdace','#ac8371'],spar,.74)
        detail(azimuth,'M202 154 Q267 138 326 75 M218 134 L229 147 M233 121 L244 142 M246 110 L258 136 M263 102 L272 129 M281 90 L288 120 M300 82 L307 105 M316 73 L321 91',null,'#8e815e58',.4)
        const struts='M215 151 L241 80 L286 112 M232 142 L241 80 L304 99'
        detail(azimuth,struts,null,'#563a38',1.55)
        detail(azimuth,struts,null,spar,.94)
        line(azimuth,struts,[242,86,282,114,'#dac5b7','#aa8579','#f6e1d8'],1.12)
        skin(azimuth,'M235 87 L247 77 L256 95 L248 102Z',steel,rim,.85)
        detail(azimuth,'M240 93 L251 85 M245 99 L255 93 M239 89 L248 81',null,spar,1.12)
        line(azimuth,'M241 73 L242 84',rim,.73)
        const lamp=part('signal',241.1,73.3,{a:[.83,1,.58,1,.65,1,.82,1,.86],sx:[1,1.62,1,1.73,1]},azimuth)
        shine(api,lamp,241.1,73.3,3.45,'#ff462a','#ff100f')
        skin(null,'M274 179 Q286 167 285 144 Q292 128 305 138 L308 181Z',[284,151,303,157,'#4a3431','#dcc0b0','#d8bcb2','#977568'],rim,.53)
        paint(null,oval(297.7,145.3,7.1,9),[290,149,303,147,'#91735f','#f8ddce','#d0ae94'],dark,.6)
        detail(null,oval(297.7,145.3,5.8,7.5),null,'#be9785',.5)
        for(let i=0;i<3;i++){
            const response=part('wave'+i,241,73,{delay:.26+i*.122,sx:[1,.82,.03],sy:[1,.82,.03],a:[0,.73,.62,0]},azimuth)
            line(response,arc(241,73,51,51,3.61,4.65),'#bfadc6ff',.75)
        }
        const tail=part('ionTail',190,51,{x:[0,6,10,5,0],y:[0,-3.5,-6,-3,0],sx:[1,1.22,.88,1],sy:[1,.75,1.32,1],a:[0,.54,.92,.35,0]})
        paint(tail,'M190 51 Q244 15 307 8 Q243 26 190 51Z',[190,51,306,7,'#a2ffeff1','#32278cfb','#0096c4ff'])
        line(tail,'M190 51 Q218 37 239 31','#a9c4d6fb',.59)
        shine(api,tail,190,51,2.6,'#dbe6ff','#7ea3f5')
    },
}
