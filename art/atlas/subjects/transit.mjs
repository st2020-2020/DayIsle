// 乘风。驾驶操作、推进机构和随行物件分别运动。
export default {
    biplane({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('木桨加速，尾舵上偏，双翼机顺风爬升。飞行员抬头，金色围巾在机后翻出两道弧。','加速','爬升','改平',[.155,.45,.77])
        const sky=[300,75,224,193,'#54a9ea','#57abeb','#5caeed','#61b1ef','#6eb6f0']
        patch('M179 70 L197 70 L226 62 L326 62 L326 139 L245 139 L233 166 L194 166 L177 156Z',sky)
        patch('M324 70 L358 70 L358 134 L324 134Z',sky)
        const body=part('flight',242,112,{x:[0,-2,-4,-6,-4,0,-3,0],y:[0,5,-6,-23,-21,-6,-2,0],r:[0,-2,6,9,3,-3,1,0]})
        const scarlet=[225,98,225,132,'#ff8464','#e72114','#9a1517','#520f0d']
        const dark='#6c150e',cream='#ffe6c3'
        for(const [i,x,y] of [[0,210.6,151.2],[1,223,153.4]]) {
            line(body,`M209 129 L${x} ${y} L${x+16} 130`,dark,2.58)
            skin(body,oval(x,y,9.1),[x,y-9,x,y+9,'#51443f','#151413','#38292a'])
            detail(body,oval(x,y,5.1),scarlet,'#392421',.92)
            paint(body,oval(x+.5,y,.93),'#e5ad78')
        }
        const pitch=part('rudder',326,109,{sx:[1,.76,.95,.7,1,.9,1]},body)
        skin(pitch,'M312 110 Q323 110 326 101 Q333 83 347 91 Q355 98 350 121 L333 127 L319 124Z',[340,89,338,127,'#fa3620','#c51610','#821815'],dark,.42)
        detail(pitch,'M337 90 L335 116 M326 105 L351 108 M331 101 L350 103',null,dark,.53)
        skin(body,'M190 116 Q190 95 199 95.7 L248 99 L262 106 L279 102 L337 112 L336 126 L249 135 L200 131 Q188 128 190 116Z',scarlet)
        detail(body,'M211 97 Q219 113 213 132 M198 96 Q208 111 200 131',null,dark,1.16)
        detail(body,oval(195,113,4.7,13.7),'#232124','#efc19e',.62)
        detail(body,'M216 105 Q259 109 329 113',null,'#f07b5b',.66)
        const elevator=part('elevator',338,115.6,{r:[0,7,-14,-18,-8,5,9,0]},body)
        skin(elevator,'M311 113 Q316 110 357 117 Q349 121 311 115Z',[338,112,338,119,'#ffb1a8','#ef210d','#571211'])
        const head=part('pilot',270,104,{r:[0,-8,5,12,-3,3,0]},body)
        skin(head,'M262 92 Q266 83 274 89 L277 107 L262 106Z',[266,90,270,105,'#884525','#f9bc72','#6f3319'])
        detail(head,'M263 92 Q268 84 275 91 L274 96 L263 94Z','#522f1a')
        detail(head,oval(266,91.4,1.73),'#93c1c3',cream,.4)
        let g=head
        for(const [i,x,y,path] of [
            [0,268,101,'M265 101 Q278 92 288 92 L292 95 Q281 99 265 103Z'],
            [1,289,94,'M286 93 Q297 80 313 86 L318 93 Q308 97 300 92 L289 97Z'],
            [2,314,90,'M310 86 Q321 70 336 76 L348 74 L338 80 L349 84 L331 83 Q324 94 312 94Z']
        ]){
            g=part('scarf'+i,x,y,{r:[0,-8,9,-13,4,-8,8,0],delay:.03+i*.101},g)
            skin(g,path,[x,y-6,x,y+4,'#fff5b3','#ec9709','#ffcf36'])
            detail(g,`M${x} ${y+.5} Q${x+8} ${y-6} ${x+19} ${y-4}`,null,'#ffe992',.58)
        }
        line(body,'M210 82 L215 99 L224 80 M219 107 L226 76 L242 121 M244 79 L258 121',dark,2.47)
        line(body,'M226 77 L258 122 M244 78 L222 123','#422532',.43)
        skin(body,'M198 84 L231 67 Q246 61 267 69 Q281 73 259 82 Q219 94 198 86Z',[226,65,232,87,'#fa6351','#a21410','#5b0f11','#e85342'],dark,.39)
        skin(body,'M216 124 Q242 117 269 122 Q311 130 254 134 Q218 135 216 124Z',[228,122,228,134,'#ff9082','#b4160d','#511313'])
        const face=part('axis',187.6,112.3,{sx:.129},body)
        paint(face,oval(187.6,112.3,41.3),'#21e8dbbd')
        const rotor=part('prop',187.6,112.3,{r:[0,157,431,798,1150,1466,1692,1800]},face)
        paint(rotor,'M179 112 C174 91 179 70 187 70 Q200 70 193 112 C200 136 196 154 187 154 Q176 154 179 112Z',[173,94,202,123,'#683916','#efaf54','#9a501b','#ffcb74'])
        line(rotor,'M181 124 L191 89','#ffe0a9',.83)
        paint(body,oval(185.7,112.2,5.63,5.24),[184,106,186,118,'#f9f7df','#e5a044','#4b2c19'])
    },

    cablecar({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('黄缆车顺着绳索滑下雪线，滑轮滚过弯处，吊臂下的车厢向前轻荡，再缓缓牵回。','下行','入站','返程',[.22,.476,.774])
        const paper='#c6eee3',iron='#19252e',sun='#ffcc17',snow='#f8f3d2'
        patch('M224 128 L224 91 L256 71 L267 4 L327 5 L341 0 L347 0 L320 56 L343 76 L341 190 L334 200 L224 201 L224 137Z',paper,-193,0)
        patch('M173.8 228.5 L225 127 L236 127 L178 228.5Z',paper,-114,0)
        const move=[0,.1,.39,.78,1,1,.82,.5,.12,0]
        const walk=part('carriage',285,28,{x:move.map(t=>-23*t),y:move.map(t=>31*t)})
        // Two taut spans meet at the pulleys. Endpoints never slide on the axle.
        for(const [i,[x,y,dx,dy]] of [[174.7,229.5,99.7,-182.7],[377,-24,-61,45]].entries()){
            const span=part('rope'+i,x,y,{
                r:move.map(t=>Math.atan2(dy+31*t,dx-23*t)*180/Math.PI),
                sx:move.map(t=>Math.hypot(dx-23*t,dy+31*t)/100)
            })
            line(span,`M${x} ${y} L${x+100} ${y}`,iron,i?1.56:.78)
        }
        for(const [i,[x,y]] of [[280.6,38.8],[308.7,21.8]].entries()) {
            const axle=part('wheel'+i,x,y,{sx:.79},walk)
            const wheel=part('spoke'+i,x,y,{r:move.map(t=>t*-251)},axle)
            paint(wheel,oval(x,y,9.43),[x-7,y-7,x+7,y+7,'#c4bca4','#182432','#23313f'],iron,.58)
            let spokes=''
            for(let k=0;k<8;k++)spokes+=`M${x} ${y} L${x+7.6*Math.cos(k*.7854)} ${y+7.6*Math.sin(k*.7854)}`
            line(wheel,spokes,'#7b7971',1.52)
            line(wheel,oval(x,y,7.7),snow,1.36)
        }
        line(walk,'M275 46 L306 22 M289 25 L289 45',iron,4.28)
        skin(walk,'M285 22 L292 22 Q314 44 307 83 L312 90 L297 87 L268 87 L269 78 Q304 79 295 49Z',[282,50,308,47,'#80868a','#132635','#3d4953','#152531'],iron,.48)
        detail(walk,'M273 80 L295 80 Q309 70 295 30',null,'#dde0cb',.55)
        line(walk,'M288 43 L288 72 L272 78',iron,1.68)
        let spring=''
        for(let j=0;j<10;j++)spring+='M286 '+(54+j*1.34)+' L290 '+(54+j*1.34)
        line(walk,spring,iron,1.07)
        const cab=part('cab',276,84,{r:[0,3,5,2,-4.6,-1.8,2.3,-5,1.1,0],delay:.044},walk)
        line(cab,'M260 96 L271 82 L313 94 M264 95 L264 88 M272 85 L272 94 M301 90 L307 96 M312 92 L311 98',iron,2.33)
        skin(cab,'M227.5 155 C228 95 241 98 256 93 Q331 81 338 123 L340 163 Q334 193 324 193 Q282 203 242 192 Q231 188 227.5 155Z',[287,91,287,198,'#ffe068','#ffbc02','#fff4a5','#ffca05','#a15e03'],'#72532d',.59)
        detail(cab,'M228 155 L232 110 Q287 90 337 114 L340 161 Q282 146 228 155Z',[242,106,278,153,'#0e384e','#0189b3','#6eddde','#00486c'],iron,.77)
        detail(cab,'M231 146 Q265 137 331 144 L335 158 Q282 145 231 153Z','#a75128')
        detail(cab,'M254 105 L252 152 M305 103 L306 154 M317 108 L317 155',null,sun,1.68)
        detail(cab,'M229 158 Q287 145 340 161 M235 185 Q292 178 332 187',null,'#eeead7',1.27)
        for(const x of [237,281]){
            detail(cab,oval(x,170,5.25),snow,iron,.69)
            const lamp=part('lamp'+x,x,170,{a:[0,.17,.65,.2,0],delay:.177},cab)
            paint(lamp,oval(x,170,4.33),'#fff9be')
        }
        const skis=part('skis',322,157,{r:[0,2,-1,2,0,-2,.5,0],delay:.165},cab)
        skin(skis,'M316.8 183 L324 90 Q325 81 332 81 L322 183Z M323 183 L332 89 Q336 82 340 82 L327 184Z',[322,127,334,127,'#950015','#e03221','#ae1106'])
        line(cab,'M315 157 L331 159 M313 177 L328 180','#beb395',2.33)
    },

    outrigger({describe,part,patch,paint,skin,detail,line,oval}) {
        describe('划手两次俯身探桨，双手转动桨杆，收肘把水往后送。桨叶离水时，头巾也向前一扬。','拉桨','出水','再入水',[.175,.343,.82])
        const sky='#f9b669',ink='#251b13',rim='#fff1a4',wood='#a84d16'
        patch('M195 171 L216 139 L258 81 L319 82 L321 142 L308 147 L278 150 L256 139 L209 172Z',sky,-142,0)
        patch('M215 140 L253 106 L273 112 L271 141 L257 148 L235 150 L211 161Z',sky,-135,0)
        patch('M169 193 L181 172 L210 172 L205 196 L170 196Z','#053834',53,0)
        paint(null,'M182 171 L216 171 L213 174 L178 174Z','#024039')
        for(let j=0;j<3;j++)detail(null,`M${178+12*j} 188 Q${183+12*j} 172 ${190+12*j} 188Z`,null,'#299580',1.7)
        patch('M272 137 L309 136 L311 157 L285 154Z',sky,-155,0)
        line(null,'M174 171.8 L218 171.8',rim,.64)
        const rad=Math.PI/180
        function pose(t) {
            const angle=4*Math.PI*t
            const u=(1-Math.cos(angle))*.5
            const lift=Math.max(0,-Math.sin(angle))
            const r=9*u-14*lift
            const ax=243+10*u-6*lift,ay=119.5+4*Math.sin(angle)-25*lift
            const turn=-46*u+2*lift
            const dir=(127+turn)*rad
            return {r,ax,ay,turn,bx:ax+32*Math.cos(dir),by:ay+32*Math.sin(dir)}
        }
        // Inverse kinematics keeps both palms fixed on the same rigid shaft.
        function arm(t,near) {
            const p=pose(t),a=p.r*rad
            const x=near?-8:-22,y=near?-35:-36
            const sx=294+x*Math.cos(a)-y*Math.sin(a),sy=155+y*Math.cos(a)+x*Math.sin(a)
            const dx=(near?p.bx:p.ax)-sx,dy=(near?p.by:p.ay)-sy
            const h=Math.hypot(dx,dy),l=near?34:19
            const bend=Math.acos(Math.min(1,h/(2*l)))
            const q=Math.atan2(dy,dx)-bend
            return [sx,sy,q/rad,2*bend/rad,Math.max(1,h/(2*l))]
        }
        function limb(near){
            const l=near?34:19,tag=near?'close':'far'
            const shoulder=part(tag,0,0,{x:t=>arm(t,near)[0],y:t=>arm(t,near)[1],r:t=>arm(t,near)[2],sx:t=>arm(t,near)[4]})
            const elbow=part(tag+'Bend',l,0,{r:t=>arm(t,near)[3],sx:t=>arm(t,near)[4]},shoulder)
            for(const [i,g] of [shoulder,elbow].entries()){
                const x=i*l,r=near?(i?4.2:6.2):3.95
                paint(g,`M${x} ${-r} Q${x+l*.5} ${-r-1} ${x+l} ${-r*.62} Q${x+l+6} 0 ${x+l} ${r*.76} Q${x+l*.33} ${r+2} ${x} ${r} Q${x-7} 0 ${x} ${-r}Z`,[x,-r,x,r,ink,'#823610','#d2661e','#ee9648'],ink,.61)
                line(g,`M${x+1} ${r} Q${x+l*.43} ${r+1.9} ${x+l} ${r*.79}`,rim,.54)
                let hatch=''
                for(let j=0;j<4;j++)hatch+=`M${x} ${-r+j*1.45} Q${x+5} ${3+j*.5} ${x+l-1} ${j*.54}`
                line(g,hatch,'#981d1e19',.32)
            }
        }
        limb(false)
        const trunk=part('torso',294,155,{r:t=>pose(t).r})
        skin(trunk,'M264 105 Q265 85 282 90 Q294 94 288 108 L285 110 Q305 117 308 160 L277 153 L268 134 L268 113Z',[279,91,296,150,'#211c19','#743613','#eabc6d','#fff8b7','#efc374'],ink,.51)
        detail(trunk,'M265 99 Q262 85 284 91 L290 106 L276 107 L274 101Z',ink)
        detail(trunk,'M266 94 L285 98',null,'#df2813',2.35)
        detail(trunk,'M264 105 L271 97 L280 101 L275 111 L266 112Z',wood,ink,.29)
        detail(trunk,'M267 101 L270 101 M267 109 L269 108',null,ink,.57)
        detail(trunk,'M277 136 Q292 144 306 143 M279 152 L306 149',null,'#303320',.85)
        detail(trunk,'M268 102 L266 107 L269 108 M274 108 L278 115 M276 112 Q284 105 289 114',null,ink,.68)
        detail(trunk,'M274 107 L278 103 M275 100 L279 98',null,'#e8ae55',.77)
        const scarf=part('band',286,99,{r:[0,19,-25,13,-17,12,-18,4,0],delay:.06},trunk)
        skin(scarf,'M284 98 Q303 92 312 99 L289 100 L309 102 L309 109Z','#c22e15',ink,.22)
        limb(true)
        const stick=part('oar',243,119.5,{x:t=>pose(t).ax-243,y:t=>pose(t).ay-119.5,r:t=>pose(t).turn})
        const blade=part('wetBlade',223.7,145,{axis:127,sx:t=>{const p=pose(t);return Math.min(1,(198-p.by)/(75*Math.sin((127+p.turn)*rad))) }},stick)
        line(stick,'M243 119.5 L223 146',ink,3.27)
        line(blade,'M223.7 145 L198 179',ink,3.27)
        line(blade,'M223.6 145 L197.4 178.5','#d46d1c',1.1)
        paint(blade,'M205 167 Q180 180 166 199 L182 210 Q200 188 205 167Z',[178,184,193,197,'#d27814',wood,'#702d0d'],rim,.48)
        line(blade,'M204 169 L172 205 M201 173 Q188 181 170 200','#e98822',.55)
        skin(stick,'M237 120 Q241 111 248 119 L247 124 L241 124Z M217 149 Q218 137 230 145 L227 151Z',wood,ink,.74)
        skin(null,'M151 196 L269 196 L278 202 L155 205Z',[178,196,178,203,'#073c31','#e49737','#035851','#094f4d'])
        const foam=part('wake',183,196,{x:t=>pose(t).bx-223+36*(1-Math.cos(4*Math.PI*t))*.5,a:t=>Math.min(1,Math.max(0,.81+Math.sin(4*Math.PI*t)))})
        let spray=''
        for(let i=0;i<28;i++)spray+=oval(161+1.45*i,196-Math.sin(i*5)*1.4,.83,.54)
        paint(foam,spray,rim)
        line(foam,'M159 197 Q179 194 196 198 M186 197 L225 196',rim,.69)
    },

    submarine({describe,part,patch,paint,skin,detail,line,oval}) {
        describe('螺旋桨减速，机械臂伸入贝壳。弯爪沿珍珠两侧扣紧，在灯下端详片刻，又把珍珠送回原处。','合爪','举珠','归还',[.275,.49,.717])
        const brass=['#3e2716','#8e5018','#fbc74c','#fff5bd','#9b671c','#2a1b0b']
        const gold='#ffdb7f',dark='#021e28'
        patch('M208 146 L209 131 L226 111 L233 117 L223 136 L272 165 L268 188 L244 183 L222 153Z',[210,128,264,169,dark,'#04262a','#162d29'])
        patch('M333 66 L349 66 L349 106 L334 106 L329 84Z','#021923',-224,0)
        const disc=part('plane',335,87,{sx:.36})
        const fan=part('screw',335,87,{r:[0,252,389,432,500,566,620,743,894,1080]},disc)
        paint(fan,'M335 87 C312 45 379 83 335 87 C355 129 292 91 335 87Z',[328,69,341,106,...brass],gold,.69)
        line(null,'M328 87 L336 87','#ca8e39',5)
        paint(null,oval(336,87,3),[334,84,335,90,...brass])
        const light=part('lamp',261,130,{a:[0,.25,.63,.28,.15,.6,.8,.24,0],r:[0,-20,9,12,-12,0]})
        paint(light,'M257 129 L267 129 L296 196 L243 196Z',[262,130,262,190,'#f5ffb748','#00ffb748'])
        paint(null,'M265 195 Q269 171 286 177 Q304 184 303 200 Q283 207 263 195Z',[271,179,297,200,'#183630','#166760','#55c3ad','#f4ca79'])
        line(null,'M278 182 Q291 187 298 197 M285 178 L300 196 M293 180 L301 192','#9ad5bf',.49)
        paint(null,'M260 195 Q266 190 276 193 Q283 189 298 194 L309 198 Q289 204 267 200Z',[277,192,277,201,'#024344','#0c9394','#afe5cd','#f3e7be'],gold,.54)
        line(null,'M263 195 Q281 204 304 196 M275 193 L289 197','#fff3b9',.54)
        const at=[0,.11,.23,.285,.401,.505,.593,.694,.74,.916,1]
        const keyed=v=>v.map((w,i)=>[at[i],w])
        const x=[0,3,17,17,7,1,11,17,17,1,0],y=[0,-4,15,15,-6,-18,-8,15,15,-3,0]
        const shoulder=[0,-10,-41,-41,-19,-4,-15,-41,-41,-11,0]
        const wrist=part('wrist',247.6,161.6,{x:keyed(x),y:keyed(y)})
        const elbow=part('elbow',229,117,{r:keyed(shoulder)})
        skin(elbow,'M225 113 L233 117 L217 140 L210 137Z',[217,119,225,125,...brass],gold,.37)
        // The screw drive adjusts the second link's length to reach the
        // commanded tool position without rotating the gripper.
        const dx=32.8,dy=25.2,axis=Math.atan2(dy,dx)*180/Math.PI
        const arm=shoulder.map((r,i)=>{
            const a=r*Math.PI/180
            const vx=18.6+x[i]+14.2*Math.cos(a)+19.4*Math.sin(a)
            const vy=44.6+y[i]+14.2*Math.sin(a)-19.4*Math.cos(a)
            return [Math.atan2(vy,vx)*180/Math.PI-axis-r,Math.hypot(vx,vy)/Math.hypot(dx,dy)]
        })
        const tube=part('rod',214.8,136.4,{axis,r:keyed(arm.map(t=>t[0])),sx:keyed(arm.map(t=>t[1]))},elbow)
        skin(tube,'M211 138 L216 132 L251 158 L246 166Z',[229,145,223,153,...brass],gold,.51)
        detail(tube,'M218 143 L222 137 M230 154 L236 147 M239 160 L244 153',null,'#462c11',1.87)
        paint(tube,oval(214.8,136.4,4.75),[212,133,216,141,...brass],gold,.38)
        paint(tube,oval(214.8,136.4,1.89),'#472e11',gold,.45)
        const pearl=part('pearl',284,191.7,{x:keyed(x.map((v,i)=>i>2&&i<7?v-17:0)),y:keyed(y.map((v,i)=>i>2&&i<7?v-15:0))})
        paint(pearl,oval(284,191.35,12.75),[278,180,290,202,'#fffce9','#ffeec2','#f1d0be','#bddbae','#fffbbe'],gold,.64)
        paint(pearl,oval(281,185,4,3),'#ffffffff')
        paint(pearl,'M272 193 Q282 199 296 190 Q291 201 279 202Z',[274,194,296,195,'#9fe8c0e2','#aaffdd62','#abdffcca'])
        const open=[0,1,1,.64,.64,.64,.64,.64,1,.93,0]
        const upper=part('upper',247.6,161.6,{r:keyed(open.map(v=>-38*v))},wrist)
        const lower=part('lower',247.6,161.6,{r:keyed(open.map(v=>11*v))},wrist)
        skin(upper,'M247 159 Q269 156 269 176 Q263 164 249 166Z',[256,159,254,167,...brass],gold,.37)
        skin(lower,'M244 162 Q235 179 261 185 Q255 178 251 176 Q247 174 250 166Z',[240,171,249,171,...brass],gold,.37)
        paint(wrist,oval(247.6,161.6,3.5),[246,159,249,165,...brass],gold,.48)
        skin(null,'M256 201 Q265 199 280 202 Q301 202 311 200 L310 204 L260 205Z',[277,201,277,204,'#fce798','#087360'])
    },

    scooter({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('小柯基在海边停车，歪头吐吐舌头，耳朵抖了两下。风吹动围巾，圆车灯亮起。','歪头','抖耳','亮灯',[.21,.47,.72])
        const sky='#fee498',fur=[273,67,305,94,'#fff0d9','#f5b25f','#be6615'],black='#372122'
        patch('M229 55 L274 19 L327 20 L327 69 L311 95 L290 97 L259 98 L255 91 L234 92Z',sky,-203,0)
        patch('M297 93 L318 81 L356 83 L350 117 L312 117 L300 106Z',sky,-202,0)
        patch('M308 127 L318 127 L320 144 L313 146 L307 146Z',sky,-200,0)
        const tail=part('tail',307,142,{r:[0,-18,20,-15,19,-27,13,-19,16,-9,0]})
        skin(tail,'M306 136 Q315 127 317 132 Q318 143 306 146Z',[307,144,315,133,'#aa550f','#ffe2c0','#ffeed3'])
        const bend=part('nod',274,95,{r:[0,6,-12,-8,7,5,-3,8,2,0],y:[0,1,2,-1,1,-2,0]})
        const coral=[311,36,325,51,'#ef922b','#f7c7a4','#d57a25']
        const far=part('far',291,46,{r:[0,17,-18,5,-16,9,0]},bend)
        skin(far,'M281 41 Q293 18 302 28 Q304 42 295 49Z',[298,28,292,43,'#feb85f','#a54e1a'])
        const ear=part('ear',301,57,{r:[0,15,-9,11,20,-10,6,0],delay:.077},bend)
        skin(ear,'M294 45 C324 16 337 43 307 68Z',coral)
        detail(ear,'M299 47 Q328 19 309 60Z','#ffd5bd')
        skin(bend,'M232 63 Q233 56 244 61 L256 63 L264 51 Q292 45 302 72 L294 98 L259 99 Q256 90 245 91 L251 78 Q234 78 232 63Z',fur)
        detail(bend,'M233 65 Q259 59 270 73 Q246 86 233 65Z','#ffe8cb')
        detail(bend,oval(238.6,64.3,5.64,4.22),[237,59,239,68,'#4f423b','#1b1718'])
        const eye=part('eye',264.5,63.6,{sy:[[0,1],[.225,1],[.249,.04],[.274,1],[.67,1],[.699,.06],[.72,1],[1,1]]},bend)
        paint(bend,oval(264.5,63.6,3.89,4.5),'#e28f2c')
        paint(eye,oval(264.5,63.6,2.95,3.58),'#fff8e6')
        paint(eye,oval(263.6,63.6,2.47,3.23),black)
        paint(eye,oval(263.3,62.6,.87),'#ffffff')
        paint(bend,'M249 78 Q258 77 263 74 Q261 83 246 88Z',black)
        const tongue=part('tongue',254.1,79.7,{r:[0,-8,6,-17,12,-9,21,-11,0],sy:[1,.78,1,.65,1,.74,1]},bend)
        skin(tongue,'M258 79 Q239 96 241 87 Q243 81 255 78Z',[247,80,252,89,'#a12836','#ff8974','#ff9e80'])
        const helmet=[263,41,307,87,'#9decda','#53bbae','#288d88','#1b6f6e']
        skin(bend,'M258 54 Q255 48 263 46 C293 22 324 69 304 91 Q272 89 277 74 Q290 52 265 50Z',helmet)
        detail(bend,'M258 54 Q258 43 277 52 Q287 57 279 74 Q276 87 302 90',null,'#fff4dc',2.86)
        detail(bend,oval(289,74.5,3),[289,71,289,77,'#fff8ee','#856d51'])
        line(bend,'M282 83 L258 97',black,3.32)
        line(bend,'M273 87 L275 91','#d0a673',2.5)
        for(const [i,path] of [
            'M300 97 Q322 80 337 87 L353 87 Q348 98 340 98 Q320 93 300 102Z',
            'M301 98 Q340 96 345 111 Q336 108 320 114 Q311 113 301 98Z'
        ].entries()){
            const scarf=part('scarf'+i,300,99,{r:[0,-16,12,-23,6,-21,7,0],delay:.11*i})
            skin(scarf,path,[320,87+i*12,320,100+i*12,'#fdb800','#ffdc25','#c3640a'])
        }
        skin(null,'M255 103 Q258 96 281 95 Q303 93 307 105 Q286 101 255 103Z',[271,95,271,104,'#ffbe13','#da7d0a'])
        patch('M219 117 L224 94 L235 94 L235 109 L225 112 L223 118Z',sky,-140,0)
        const mirror=part('chrome',221,119,{r:[0,0,1,-6,3,-1,0]})
        line(mirror,'M221 119 L226 105','#a18b71',1.82)
        skin(mirror,oval(229.8,101.9,5.1,6.98),[227,95,229,109,'#ffeadc','#eeeae3','#716354'])
        const beam=part('beam',208,126,{a:[0,0,0,0,.15,.91,.45,.89,0]})
        paint(beam,'M208 119 L122 96 L122 164 L208 136Z',[208,119,160,119,'#edfffdcb','#00fffacb'])
        paint(beam,oval(208,127,4,8.8),'#fffde5')
    },

    camper({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('顶篷缓缓支起，暖光漫进帐下。小狗支起耳朵，在格子毯上歪了歪脑袋。','撑开顶篷','探头','收拢篷布',[.28,.52,.84])
        const sky='#071e38',fabric=[241,93,245,127,'#795231','#bc8b58','#e2bf94','#bd8b62']
        patch('M228 85 L329 85 L329 129 L233 127 L231 120 L226 118Z',sky,-163,0)
        const lift=t=>(1-Math.cos(2*Math.PI*t))*.5
        const roof=part('roof',324,127,{r:t=>13*lift(t)})
        // The upper canvas slides over a pleated lower panel, opening around a single rear hinge.
        const panel=part('pleats',324,127,{sy:t=>1+1.16*lift(t)})
        paint(panel,'M240 114 L324 127 L231 127Z',fabric)
        line(panel,'M236 121 L308 125 M235 123 L284 126','#bc8552',.65)
        line(panel,'M237 122.4 L309 126','#ebca96',.5)
        skin(roof,'M236.7 96.2 Q280 109 324 127 L233 126.4Z',fabric)
        line(roof,'M241 98 L237 125 L266 125 M238 124 L248 120','#90603c',.38)
        detail(roof,'M245 122 Q245 103 254 106 L275 113 Q278 115 277 122Z',[257,107,254,122,'#653b1e','#d87c17','#efae32'],'#734621',1)
        const shine=part('shine',257,115,{a:[0,.15,.65,.72,.38,.25,0]},roof)
        paint(shine,'M246.5 121 Q246 104.7 254 106.5 L273.9 113.7 Q277 115.5 276.6 121.5Z',[253,106,262,122,'#42cf742a','#faffbc40'])
        skin(roof,'M231 99 Q233 88 238 90 C256 95 300 112 322 120.5 Q325 122 326 127.7 Q263 102 236 96.7 Q231 96 231 99Z',[280,102,277,112,'#fff3dc','#e0c39b','#a5815e'])
        line(roof,'M231 99 Q232 94 243 98 Q279 109 326 127.7','#453730',.75)
        for(const [i,x] of [296,315].entries()) {
            const angle=t=>13*lift(t)*Math.PI/180
            const dx=t=>324-16.6*Math.cos(angle(t))+5*Math.sin(angle(t))-x
            const dy=t=>-16.6*Math.sin(angle(t))-5*Math.cos(angle(t))
            const bar=part('stay'+i,x,127,{r:t=>Math.atan2(dy(t),dx(t))*180/Math.PI,sx:t=>Math.hypot(dx(t),dy(t))/10})
            line(bar,`M${x} 127 L${x+10} 127`,'#4a3627',1.8)
            line(bar,`M${x} 126.75 L${x+10} 126.75`,'#d2c5af',.66)
            paint(bar,oval(x,127,1),'#dac9b4','#4f3826',.6)
        }
        paint(roof,oval(307.4,122,1.03),'#e8ceb5','#604733',.65)
        skin(null,'M231 121 L234 127 L327 128 L328 130 L230 130Z','#ebd1aa')
        patch('M250 154.5 L264 154.5 L265 165 L258 169 L249 167Z',[251,155,252,168,'#80491e','#372111','#bd8b59'])
        paint(null,'M248 166 Q251 160 259 161 L262 168 L251 168Z',[252,163,259,168,'#e7c291','#855038'])
        const pup=part('pup',257,168,{r:[0,0,-9,8,13,-6,7,0],y:[0,0,-2,-6,-5,-1,-4,0]})
        for(const [i,x,d] of [[0,253,-1],[1,261,1]]) {
            const ear=part('ear'+i,x,160,{r:[0,0,d*35,d*6,d*43,0,d*32,0],delay:.06*i},pup)
            paint(ear,`M${x-3} 161 Q${x+3*d} 149 ${x+3} 161Z`,'#a35b37','#efd3a5',1)
        }
        skin(pup,'M250 164 Q252 157 257 157.5 Q263 157 264 165 L262 168.7 L252 168.7Z',[254,157,256,169,'#fff5db','#e6bb7d','#986644'])
        detail(pup,oval(257,165.7,3.48,2.6),'#f9d799')
        for(const x of [255.1,259.9]) detail(pup,oval(x,162.7,.85),'#281b18')
        detail(pup,oval(257.6,165.55,1.23,.89),'#261c1a')
        skin(null,'M249 169 Q252 165 255 168 L261 168 Q264 164 266 169 L266 171 L249 171Z','#d2a16a')
        const wick=part('lantern',227,197,{a:[0,.25,.75,.3,.88,.5,.7,.27,0],sy:[1,1.25,.85,1.2,.93,1]})
        paint(wick,oval(227.45,197.3,2.8,3.2),'#fff8ba')
    },

    moonbuggy({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('双目镜随桅杆俯身勘测月土，再抬头取景。碟形天线转向地球，光伏板也展开一扇。','俯身勘测','镜筒上仰','天线对准地球',[.26,.49,.7])
        const sky='#000009',silver=[231,76,239,76,'#545355','#faf7f4','#868689','#201a18']
        patch('M216 54 L250 54 L250 130.9 L226 130.9Z',sky,-116,0)
        patch('M261 100 L296 100 L296 126 L262 129Z',sky,-115,0)
        const mast=part('mast',236,133,{r:[0,-11,-23,-28,-19,-5,5,13,9,-3,0]})
        skin(mast,'M232.6 131 L232.6 74.4 L241 74.4 L241 131Z',silver)
        for(const y of [80,94,120,128]) detail(mast,`M232.6 ${y} L240.5 ${y}`,null,'#afa599',1.9)
        detail(mast,'M239 76 Q241 101 239 119 L241 131',null,'#bf9c64',.55)
        const telescope=part('elevator',236,95,{y:[0,5,12,4,-9,-12,-7,0]},mast)
        paint(telescope,'M234 95 L234 73 L238.2 73 L238.2 95Z',silver)
        skin(telescope,'M229 72.3 L240.8 71 L240.8 76 L238 80 L233 80 L229 76Z',[229,73,241,77,'#e7e3da','#393538','#998777'])
        const camera=part('camera',235,73.7,{r:[0,-15,-8,22,34,14,-12,0]},telescope)
        skin(camera,'M220 63 Q234 59 245 60 L247 62 L247 69 Q239 72.2 225 72.7 Q219 71 220 63Z',[227,61,230,73,'#fffdfa','#bdbbbc','#67605e','#2c2826'])
        for(const [x,y] of [[225.3,67.35],[234.25,65.1]]) {
            detail(camera,oval(x,y,4.15,4.5),'#151313','#9c9898',.78)
            detail(camera,oval(x+.4,y,2.16,2.9),[x,y-3,x,y+3,'#292f60','#020314','#122b5e'])
            const iris=part(x>230?'port':'starboard',x,y,{x:[0,-.8,.25,-.66,.9,-.3,0],y:[0,.71,.6,-.5,.36,0]},camera)
            paint(iris,oval(x+.6,y-.7,.65),'#87beff')
        }
        skin(null,'M230 131 L243.3 130.7 L243.3 139 L230 139Z',[230,132,243,132,'#fefefa','#bab6b8','#4c4644'])
        paint(null,oval(236,134.55,1.8),silver)
        const dish=part('dish',282,122.5,{r:[0,-9,3,30,67,81,59,13,-6,0],delay:.06})
        line(null,'M280 130 L280 122','#90847c',4)
        line(dish,'M282 122 L278.5 116.5','#897960',2.5)
        skin(dish,'M266 120 C269 123 289 123 291.5 106 Q292 101 270 114 Q265 117 266 120Z',[277,107,283,121,'#fafaf6','#aa9680','#332e2b'])
        detail(dish,'M266 120 C264 116 288 101 291 105 Q286 114 266 120Z','#eae4d9')
        line(dish,'M271 118 L272.7 105.6 L285 112 M273 106 L279 116','#977743',.65)
        paint(dish,oval(273,105.8,1.56),silver)
        paint(null,oval(282,122.5,2.33),silver)
        // Remove only the tilted outer solar leaf; the dark stack and chassis stay in their photograph.
        patch('M259 130.5 L342 118 L344 128 L338 132 L260 136Z',sky,-194,0)
        paint(null,'M259 135 L334 131 L340 134 L259 137Z','#282522')
        const wing=part('wing',260.6,134.1,{r:[0,0,-2,-9,-13,-11,-4,0]})
        skin(wing,'M259.8 135 Q259.5 130.6 263 130.2 Q311 123.4 336.5 121.5 L342 126 L337 129 L263 136Z',[264,132,328,124,'#605539','#1b3166','#14205b','#656476'])
        for(let i=0;i<14;i++) {
            const x=266+i*5.15,y=130.4-i*.642
            detail(wing,`M${x} ${y} L${x+2} ${y+4.3}`,null,'#7788a5',.39)
        }
        detail(wing,'M262 135.65 L338 128.75 M260 130.8 L336.6 122',null,'#d2cec1',.72)
        paint(null,oval(261.5,133.8,1.55),silver)
    },

    dogsled({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('雪橇犬压低肩膀，前后爪交替蹬地，蓬松的尾巴越过牵绳，橇板卷起新雪。','前足蹬地','腾空收腿','后足落雪',[.106,.274,.85])
        const snow=[160,109,160,180,'#e6bbe5','#e8bee1','#ecc3e1']
        patch('M145 112 L274 111 L274 157 L268 164 L271 177 L252 176 L236 178 L209 181.8 L156 182 L146 168Z',snow,-138,0)
        patch('M234 142 L292 152 L292 158 L243 153Z',snow,-164,-1)
        const angle=t=>4*Math.PI*t
        const rise=t=>-2.65*(1-Math.cos(angle(t)))
        const surge=t=>1.75*(1-Math.cos(angle(t)))
        const trunk=part('bound',209,149,{x:surge,y:rise})
        const white=[198,155,201,172,'#a47c6d','#f0d3b7','#fffaf1']
        const ink='#31252e',red='#b6170c'
        // The four paws follow separate stride curves while elbows and hocks stay joined.
        function leg(label,root,knee,foot,fore,near,topPath,legPath) {
            const [x,y]=root,[kx,ky]=knee,[fx,fy]=foot
            const l=Math.hypot(kx-x,ky-y),m=Math.hypot(fx-kx,fy-ky)
            const alpha=Math.atan2(ky-y,kx-x),beta=Math.atan2(fy-ky,fx-kx)
            function walk(t) {
                const a=angle(t),f=(1-Math.cos(a))*.5,s=Math.sin(a)
                const dx=fx-x+((fore?1:-1)*(near?41:fore?35:-28))*f
                const ground=near?179.65:178.5
                const support=Math.max(0,(fore===near?1:-1)*s)
                const reach=fy+(ground-fy)*support-f*(1-support)*(near?10:7)
                const dy=reach-y-rise(t)-Math.max(0,(fore===near?-1:1)*s)*(near?5:3)
                const h=Math.min(l+m,Math.max(Math.abs(m-l)+.5,Math.hypot(dx,dy)))
                const bend=(fore||!near?1:-1)*Math.acos(Math.min(1,Math.max(-1,(h*h-l*l-m*m)/(2*l*m))))
                const upper=Math.atan2(dy,dx)-Math.atan2(m*Math.sin(bend),l+m*Math.cos(bend))
                return [(upper-alpha)*180/Math.PI,(bend+alpha-beta)*180/Math.PI]
            }
            const upper=part(label,x,y,{r:t=>walk(t)[0]},trunk)
            const lower=part(label+'Paw',kx,ky,{r:t=>walk(t)[1]},upper)
            const fur=near?white:[x,y,kx,ky+7,'#6f5860','#c6ab9d','#f4dbc5']
            if(near) {
                skin(upper,topPath,fur)
                skin(lower,legPath,[kx,ky-1,fx,fy,'#e1c1a7','#fffaf0','#e2bfad'])
            } else {
                paint(upper,topPath,fur)
                paint(lower,legPath,[kx,ky,fx,fy,'#be9a88','#ffefde'])
            }
            line(lower,`M${fx-1.76} ${fy-.2} Q${fx-1.6} ${fy+1.5} ${fx} ${fy+.76}`,ink,.63)
        }
        leg('backFar',[225,154],[229,169],[218.5,179],false,false,
            'M219 152 Q216 161 227 171 Q234 174 232 166 Q228 151 230 151Z',
            'M227 167 L219 175 Q213 177 216 180 Q220 182 223 178 L232 170 Q233 165 227 167Z')
        leg('frontFar',[182,155],[169,164],[157,170],true,false,
            'M180 150 Q175 158 167 161 Q164 166 170 167 Q181 166 187 159Z',
            'M167 161 L157 167 Q152 168 154 171 Q159 174 162 170 L171 166 Q173 161 167 161Z')
        const tail=part('plume',235,142,{r:[0,13,-17,6,-13,19,-12,14,-6,0]},trunk)
        skin(tail,'M233 135 Q234 111 252 114 Q265 111 263 128 L259 136 Q255 143 236 144Z',[239,126,259,134,'#fff6f3','#483a39','#413a3b','#eacdb4','#f9ebb9'])
        detail(tail,'M235 136 Q237 120 250 117 Q242 126 242 136 M239 141 Q248 132 260 133 Q245 141 239 141Z','#ffdcb0')
        detail(tail,'M234 139 Q248 134 251 120 M236 140 Q247 134 258 128',null,'#473639',1.35)
        skin(trunk,'M175 147 L182 126 L198 130 Q202 134 208 134 Q233 134 243 137 Q249 140 251.5 157 Q240 162 227 158 Q207 164 205 165 Q195 166 184 162Z',[214,133,211,164,'#262331','#544145','#201c28','#c5aca2','#fff0d9'])
        leg('hind',[235,151],[250,163],[265.5,174.3],false,true,
            'M227 150 L244 147 Q247 156 254 160 Q256 166 248 167 Q232 166 227 150Z',
            'M250 160 Q256 159 260 166 Q271 172 266 176 Q262 177 253 167 Q243 165 250 160Z')
        leg('fore',[195,156],[182.5,169],[169,179.2],true,true,
            'M190 151 Q190 159 181 165 Q176 169 184 172 Q202 169 203 155Z',
            'M180 165 L170 175 Q164 176 166 181 Q171 182 174 178 L185 171 Q186 166 180 165Z')
        skin(trunk,'M177 147 L203 132 L213 134 L221 134 L234 144 L232 147 L215 152 L207 164 L201 165 L208 151 L197 148 L184 162 Q176 156 177 147Z',red)
        detail(trunk,'M179 151 L184 154 L204 136 M195 145 Q215 155 230 145 M214 135 L205 164',null,'#fed2aa',1.65)
        let embroidery=''
        for(const [cx,cy,r] of [[182,154,2.75],[203,146.2,3.05],[219,145,2.42]]) {
            for(let i=0;i<8;i++) {
                const a=Math.PI*i/4
                embroidery+=`M${cx} ${cy} L${cx+r*Math.cos(a)} ${cy+r*Math.sin(a)}`
            }
        }
        detail(trunk,embroidery,null,'#fff1cc',.98)
        const head=part('ears',189,141,{r:[0,-7,10,7,-8,4,9,-7,0]},trunk)
        skin(head,'M158 134 L165.5 130 L171 122 Q174 110 177 121 Q181 111 184 122 Q195 123 201 133 L184 149 L174 148 L173 144 L165 145 L168 140 Q158 141 158 134Z',[177,120,167,142,'#282433','#453941','#fff8e7','#ffe6d8'])
        detail(head,'M177 124 L181 119 L182 127 M174 123 L174 119 L176 122Z','#facda3')
        detail(head,oval(171.5,130.58,1.12),'#97daff',ink,.88)
        detail(head,oval(160.2,136.1,1.88,1.43),ink)
        detail(head,'M164 140 L174 136 Q173 143 166 145Z',ink)
        const tongue=part('pant',171,139,{r:[0,21,-11,16,0,14,-12,23,0]},head)
        paint(tongue,'M171.2 139 Q164 148 163 145 Q162 142 171.2 139Z','#f87f77','#ac332c',.3)
        const tow=part('tow',295,155.6,{r:t=>Math.atan2(-10.8+rise(t),-61.8+surge(t))*180/Math.PI+170.088,sx:t=>1-surge(t)/87})
        line(tow,'M232 144.6 L296 155.7','#741c15',2.52)
        line(tow,'M232 144 L296 155','#d6301e',.91)
        paint(trunk,oval(233,144.8,2.35),'#4a1915','#cc8c44',1.1)
        const parcel=part('parcel',330,134,{r:[0,1.6,-2.8,.5,-2.2,3,-1.8,.8,0],y:[0,-1.37,.2,-1.22,.4,-.92,0]})
        patch('M312 130 L314 111 L347 111 L348 132 L332 134Z',snow,-194,0)
        skin(parcel,'M314 131 L314.6 123 Q318 120 345 122 Q348 124 346 134 L328 133Z',[322,120,322,134,'#ffbe5d','#dc8e2b','#a3450c'])
        detail(parcel,'M316 124 L344 125 L344 131 L315 129Z',null,'#f7d783',.62)
        line(parcel,'M330 133 L330 121 C317 121 321 110 330 121 C336 110 346 119 330 121',red,1.44)
        const spray=part('powder',252,179,{x:[0,11,21,0,12,24,0],y:[0,-7,1,0,-6,1,0],a:[0,.8,0,0,.8,0,0]})
        paint(spray,oval(240,177,1.6)+oval(246,176,.93)+oval(235,179,1)+oval(266,176,1.3),'#fff6fe')
    },

    riverboat({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('两面燕尾旗先后翻卷，烟囱喷出两缕蒸汽。明轮的木桨轮流入水，在船尾激起白浪。','旗尾翻起','明轮击水','蒸汽散开',[.18,.46,.78])
        const paper='#fde9cb',ink='#542518',white='#ffe6b9'
        for(const [i,x,y,cloth] of [[0,196.25,109.6,'#d44532'],[1,319.8,101.9,'#246560']]) {
            patch(`M${x+.47} ${y-5} L${x+30} ${y-5} L${x+28} ${y+6} L${x+.47} ${y+6}Z`,paper,-137,-13)
            const flag=part('flag'+i,x,y,{r:[0,-10,4,-9,8,-10,0],delay:i*.147})
            const billow=part('billow'+i,x+14,y+1,{r:[0,-14,12,-13,10,-8,7,0],delay:.1+i*.125},flag)
            const contours=i?[
                'M319.85 99 Q324 98.5 328 100 Q331 100 334 101 L334 106.1 Q328 104 320 105.3Z',
                'M333.2 101 Q340 103.5 344 103.5 L350 107 Q343 104 342 105.1 L350 110 Q338 105.7 333.2 106.4Z'
            ]:[
                'M196.6 106.7 Q202 106.5 204 109 L211 109 L211 113 Q204 114 200 112 L196.5 113Z',
                'M210.5 109 Q216 111 225 110.6 L214 112 L225 114.8 Q216 113 210.5 113Z'
            ]
            skin(flag,contours[0],cloth)
            skin(billow,contours[1],cloth)
            detail(flag,`M${x+.3} ${y-1} Q${x+8} ${y-1} ${x+12} ${y+.5}`,null,'#89ffe3b2',.5)
        }
        patch('M231 72 L233 61 L271 61 L271 72Z',paper,-160,0)
        for(let i=0;i<2;i++) {
            const mist=part('steam'+i,233.4+15*i,72.5,{x:[0,1,5,12,21],y:[0,-3,-8,-15,-21],a:[.03,.73,.52,.24,0],delay:i*.24})
            const x=233.45+15*i
            const wisp=part('wisp'+i,x,73,{r:[0,-7,14,-16,12,-7,0],sy:[1,1.31,1.15,1.44,1],delay:i*.16})
            line(wisp,`M${x} 73 Q${x+2} 66 ${x+6} 67 Q${x+10} 68 ${x+13} 65`,'#8399794c',.67)
            const path=i?'M248 73 C251 59 257 73 269 64 Q264 69 257 67 Q252 65 248 73Z':'M233 73 Q236 66 240 67 Q243 68 248 64 Q244 68 238 68Z'
            skin(mist,path,'#99784e')
            line(mist,path,'#ac7f4b',.45)
        }
        const cx=332.24,cy=172.45
        patch('M319 140 L358 140 L358 179 L319 179Z',paper,-166,-80)
        paint(null,'M319 178 L325 185 L354 180 L360 178 L360 192 L317 192Z',[329,178,329,192,'#bda96f','#7e7138','#cfa560'])
        paint(null,'M304 151 L320 143 L332 143 L326 192 L307 193Z',[305,161,321,165,'#291d14','#8e4824','#45221c'])
        // An axle turns in its own plane before the wheel is projected into the engraved side view.
        paint(null,'M314 151 Q321 141 333 143 L333 158 L318 162Z',[318,142,325,158,'#bd4727','#6d1d15','#c7663e'],ink,.41)
        const plane=part('projection',cx,cy,{sx:.77})
        const wheel=part('paddle',cx,cy,{r:[0,-35,-99,-162,-228,-297,-360]},plane)
        let planks='',spokes='',edges=''
        for(let j=0;j<18;j++) {
            const ang=(j*20+3)*Math.PI/180
            function p(r,u=0) {
                return `${(cx+r*Math.cos(ang)-u*Math.sin(ang)).toFixed(2)} ${(cy+r*Math.sin(ang)+u*Math.cos(ang)).toFixed(2)}`
            }
            planks+=`M${p(27,-2)} L${p(30.7,-2)} L${p(30.7,2)} L${p(27,2)}Z`
            spokes+=`M${p(2,-.65)} L${p(29,-1.03)} L${p(29,1.03)} L${p(2,.65)}Z`
            edges+=`M${p(8,-.3)} L${p(28,-.61)} M${p(30.2,-1.5)} L${p(30.2,1.5)}`
        }
        for(const r of [19.4,24]) {
            line(plane,oval(cx,cy,r),ink,2.72)
            line(plane,oval(cx,cy,r),'#ba3720',1.68)
        }
        paint(wheel,planks,'#c43522',ink,.61)
        paint(wheel,spokes,'#ad2618',ink,.4)
        line(wheel,edges,'#ee5737',.53)
        paint(wheel,oval(cx,cy,5.1),'#fff1ce',ink,.55)
        skin(null,'M302 143 L329 141 L329 142 Q305 144 305 173 L307 186 L302 186Z',white)
        skin(null,'M296 175.9 L328 171 Q334 164 336 174 L336 176 L331 176 L312 186 L308 185 L326 174 L296 178Z',white)
        detail(null,'M296 176 L334 172 M311 185 L331 174',null,'#bf8d5d',.85)
        paint(null,oval(333.2,172.6,1.8),white,ink,.39)
        skin(null,'M308 194 L321 190 L327 191 L336 188 L352 190 L360 186 L360 196 L352 197 L347 205 L340 205 L335 207 L327 205 L319 205 L314 197 L308 196Z',[313,188,312,205,'#ffe6c4','#ffebbe','#745637','#b2512b','#b97542'])
        detail(null,'M310 194 L324 194 M326 194 L345 194 M339 192 L351 192',null,'#987440',.43)
        for(let j=0;j<6;j++) {
            const y=196.8+j*1.55
            detail(null,`M${315+j} ${y} L${329+j} ${y} M${332+j*1.25} ${y} L${350-j} ${y}`,null,j%2?'#c05a32':'#efbc86',.61)
        }
        for(let i=0;i<2;i++) {
            const wave=part('froth'+i,332+8*i,194,{x:[0,4,8,0,5,10,0],y:[0,-4,0,0,-5,0,0],a:[0,.98,0,0,.98,0,0],delay:.115*i})
            paint(wave,'M316 194 Q320 190 323 191 Q327 184 330 191 Q334 186 338 188 L347 194Z','#fff2d4')
            paint(wave,oval(330,185,.83)+oval(323,184,.7)+oval(340,186,.97),'#fffbe9')
        }
    },

    helicopter({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('旋翼掠过山雾，尾桨跟着加速。绞车提起物资箱，吊索在阵风里荡了一回，再慢慢放低。','绞车收线','摆过山谷','放低物资',[.21,.48,.83])
        const sky='#eae3dc',orange='#ec6c07',ink='#403e37'
        patch('M177 28 L267 24 L355 21 L354 28 L305 33 L270 34 L177 36Z',sky,-173,-5)
        const mastX=266.4,mastY=30.45
        const rotor=part('shaft',mastX,mastY,{r:-3.03,sy:.062})
        const rotorHead=part('mainRotor',mastX,mastY,{r:[0,230,528,836,1150,1440]},rotor)
        paint(rotor,oval(mastX,mastY,86,86),'#1c5d554a')
        paint(rotorHead,'M266.4 24 L208 10 L180 14 L181 41 L244 42 L266 36 L291 18 L352 18 L352 40 L326 44 L266 39Z',[180,28,352,28,'#61574f','#39352f','#767678','#363431'])
        paint(rotorHead,'M180 14 L194 13 L194 40 L181 41Z M338 18 L352 18 L352 40 L338 42Z',orange)
        paint(rotorHead,'M181 41 L244 42 L263 31 Q225 64 198 86Z M352 18 L266 33 L322 -32Z','#45312e2e')
        line(null,'M266.6 39 L266.6 30.5','#423730',2.72)
        line(null,'M267.4 39 L267.4 30.5','#b3a385',.52)
        skin(null,'M253 29 L263 27 L272 27 L277 30 L274 32 L253 33Z',[253,31,277,31,'#615444','#251b17','#ae976a','#49463c'])
        paint(null,oval(266.2,28.3,2.35,.85),'#82633f')
        const tx=341.95,ty=51.35
        patch(oval(tx,ty,13.08,13.66),sky,-182,0)
        const fin=part('tailRotor',tx,ty,{r:[0,-406,-853,-1309,-1765,-2160]})
        for(let j=0;j<4;j++) {
            const theta=(15+j*90)*Math.PI/180
            const p=(r,d)=>`${tx+r*Math.cos(theta)-d*Math.sin(theta)} ${ty+r*Math.sin(theta)+d*Math.cos(theta)}`
            paint(fin,`M${p(1,-.7)} L${p(12,-1.3)} L${p(12,1.3)} L${p(1,.74)}Z`,'#6a6762',ink,.28)
            line(fin,`M${p(11,-1.1)} L${p(11,1.1)}`,orange,.92)
        }
        line(null,oval(tx,ty,13.27,14),'#bb591c',.92)
        skin(null,'M323 50 L341 51 L339 55 L324 58Z',orange)
        paint(null,oval(tx,ty,2.28),ink,'#bf9d77',.59)
        paint(null,oval(tx,ty,1),'#baa585')
        const valley=[260,172,268,196,'#eae3dd','#e3ded8','#d4d0ca','#d3cec9']
        patch('M264 95 L266.2 95 L266.2 164 L281.5 179 L283.3 191 L281 195.2 L271 196.2 L263 195.5 L254.3 196.4 L250 193.7 L250.85 182.1 L264 164Z',valley,-132,16)
        const spool=t=>(1-Math.cos(t*Math.PI*2))*.5
        const swing=part('pendulum',265.1,89,{r:[0,4,13,9,-6,-15,-8,4,7,0]})
        const cable=part('winch',265.1,89,{sy:t=>1-.624*spool(t)},swing)
        line(cable,'M265.1 89 L265.1 166','#393834',.63)
        const hook=part('hook',265.1,166,{y:t=>-48.05*spool(t)},swing)
        paint(hook,oval(265.1,167.15,1.3,2.25),null,ink,.7)
        const cargo=part('crate',265.1,169,{r:[0,-2,-10,-3,8,10,2,-5,-2,0],delay:.044},hook)
        line(cargo,'M255 182 L265.1 169 L273 182 M279 182 L265.1 169 L259 182','#775f32',.75)
        skin(cargo,'M252 182 Q253 179.7 258 180.4 L278 180 Q281 180 281 183 L280 194 Q268 195 253 194Z',[265,180,265,194,'#7d8859','#455534','#2d3824','#323924'],ink,.39)
        detail(cargo,'M253 184.8 L280 184.8',null,'#20281e',1.31)
        detail(cargo,'M256 180 L256 194 M273 180 L273 194',null,'#b78c42',1.66)
        detail(cargo,'M254 182 L279 182 M260 184 L260 188 L262 188 L262 184',null,'#c8ba90',.54)
        const shadow=part('shadow',268,200,{sx:t=>1+.32*spool(t),a:t=>.48-.44*spool(t)})
        paint(shadow,oval(268.5,200,16,1.02),'#452e21')
    },
}
