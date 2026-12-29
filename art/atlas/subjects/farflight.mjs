// 远航。把推进器、展开机构、人员和载荷分开，跟随各自的惯性。
export default {
    sfheliokite({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('长桁绕着金轴收拢，两张主帆沿折痕依次翻面。尾帆追上太阳风，航向微调后又一次张满。','折起主帆','转动尾桁','满帆',[.226,.457,.791])
        const voidBlue=[244,22,249,175,'#020c25','#010c29','#010e2c','#031336']
        const brass='#edab47',edge='#ffe6a1',wire='#c28038'
        patch('M178 27 L185 27 L266 72 L266 94 L262 98 L262 135 L267 138 L267 149 L230 180 L226 179 L232 151 L228 137 L203 147 L201 140 L207 137 L203 87Z',voidBlue)
        patch('M354 24 L358 29 L334 142 L336 145 L331 146 L316 133 L310 138 L315 179 L311 181 L274 149 L274 137 L278 135 L278 98 L274 93 L274 72Z',voidBlue)
        for(const [i,k] of [-1,1].entries()){
            const x=270.3
            const sail=part('mast'+i,x,92.6,{sx:[1,.83,.54,.62,.9,.97,.96,1],r:[0,-5*k,-15*k,-9*k,1*k,-2*k,0],delay:i*.027})
            const upper=part('high'+i,x,92.6,{sy:[1,.85,.51,.73,.82,1.05,.94,1],delay:.036+i*.027},sail)
            const lower=part('low'+i,x,92.6,{sy:[1,.93,.39,.54,.88,.93,1.08,1],delay:.077+i*.025},sail)
            const aft=part('trim'+i,270.8,140.8,{r:[0,-7*k,6*k,20*k,-13*k,8*k,0],axis:-12*k,sx:[1,.88,.72,.84,1.14,.84,1],delay:.11+i*.017})
            const path=d=>d.replace(/(-?[\d.]+) ([-\d.]+)/g,(_,u,v)=>(x+k*Number(u)).toFixed(2)+' '+v)
            const metal=[x+k*67,33,x+k*44,95,'#8d470a','#ffc24a','#fff5b0','#a36629','#fff178','#d17615']
            const fabric=[x+k*40,89,x+k*51,130,'#ffbd2d','#744017','#bc7118','#fbd86a','#e88a22']
            line(upper,path('M2 76 L85 32'),wire,.36)
            skin(upper,path('M4 92.9 L84 32 Q69 64 61 92.9Z'),metal,brass,.49)
            detail(upper,path('M83 33 L48 61 L36 76 L31 75 L5 92 L25 81 L23 89 L56 65Z'),'#a6874315')
            detail(upper,path('M64 54 L75 44 L49 75 L31 88 L60 79 L46 85 L62 91 L34 90 L42 83 L6 92 L34 78Z'),'#b8fff5a7')
            line(upper,path('M1 92 L88 29'),edge,.62)
            line(upper,path('M83 33 L50 60 L38 76 L19 83 L41 79 L64 60 L58 83 L16 91'),'#adfff3a0',.32)
            skin(lower,path('M3 92 L61 92 Q52 124 61 139Z'),fabric,brass,.52)
            detail(lower,path('M61 92 L40 112 L49 109 L60 137 L22 104 L46 101 L32 106Z'),'#7d653417')
            detail(lower,path('M4 93 L34 106 L49 105 L57 97 L47 109 L62 134 L36 110Z'),'#d3ffc044')
            line(lower,path('M2 93 L64 143 M8 95 L42 111 L54 114 M20 96 L31 100 L55 97'),edge,.43)
            line(sail,path('M5 92.5 L61 92.5'),brass,.34)
            line(aft,path('M2 141 L48 132 M3 145 L41 178'),wire,.63)
            skin(aft,path('M6 142 L39 134 Q31 148 40 175Z'),[x+8*k,141,x+37*k,169,'#f7b74e','#fff58f','#ad6419','#704323','#ffa31f'],brass,.53)
            detail(aft,path('M8 142 L30 145 L36 136 L32 153 L28 149 L36 170 L17 147Z'),'#9b764723')
            line(aft,path('M6 142 L20 145 L35 139 L27 149 L36 167 M6 142 L42 178'),edge,.49)
            const pulse=part('glint'+i,x+k*84,32,{a:[0,.66,.21,.13,.96,.19,0],r:[0,41,96,120,53,0],delay:.13*i},upper)
            paint(pulse,path('M84 24 L85 31 L90 32 L85 33 L84 40 L83 33 L78 32 L83 31Z'),'#fff3b9')
        }
        for(const [i,y] of [92.6,140.8].entries()){
            const hub=part('reel'+i,270.7,y,{r:[0,74,169,54,-39,0],delay:.117*i})
            paint(hub,oval(270.7,y,3.42),[268,y-3,272,y+3,'#feffa7','#f2941d','#96420e'],edge,.41)
            paint(hub,oval(270.7,y,2.12),null,wire,.8)
            line(hub,`M268 ${y} L273 ${y}`,edge,.73)
        }
        const thrust=part('thrust',271.1,174,{sx:[1,1.26,.83,1.62,1.04,1.48,1],sy:[1,1.38,1.6,2.68,2,1.14,1]})
        paint(thrust,'M269.5 174 Q269 178 271.2 181 Q273 178 272.5 174Z',[271,174,271,181,'#e2ffff','#1dd9ff','#002db6eb'],'#496495f8',1.36)
    },

    sffrostlander({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('救援舱亮起橙灯，在雪原上轻轻落脚。三只脚掌抵住冰面，支腿吸收冲力，蓝焰卷起一阵薄雪。','减速','触地缓冲','再次升空',[.2,.5,.777])
        const ice=[214,57,214,183,'#fcde84','#fcde85','#fcdf8b','#fce19c','#f9dfb6']
        patch('M246 42 L253 31 L264 31 L267 20 L284 17 L287 8 L297 6 L299 38 L314 65 L321 59 L336 65 L345 110 L335 128 L325 127 L338 138 L349 169 L359 175 L357 182 L323 182 L331 166 L321 143 L304 132 L286 157 L284 184 L257 182 L260 150 L236 138 L217 150 L210 168 L215 182 L181 182 L182 171 L194 165 L197 140 L212 125 L203 116 L209 69 L220 57 L233 64Z',ice,-178,0)
        const steel='#52302b',gleam='#fff0cc',coat='#ac2a1d'
        const descent=t=>41.5*Math.sin(Math.PI*t)**2
        const flex=t=>Math.min(0,33-descent(t))
        const body=part('descent',270,119,{y:descent})
        const shadow=part('shadow',268,214,{sx:[.65,.78,.98,1,.98,.78,.65],a:[.26,.29,.66,.9,.66,.29,.26]})
        paint(shadow,oval(268,214,88,3.8),'#49446c94')
        for(const [i,x] of [218,320].entries()){
            const pod=[x-9,94,x+17,99,'#66352b','#ffe4b8','#8b7773','#7c5245','#412424']
            skin(body,i?'M313 73 Q316 63 323 65 Q333 66 336 85 L341 107 Q341 127 324 121Z':'M236 75 Q231 59 220 68 L213 76 L208 104 Q205 127 222 122Z',pod,steel,.49)
            detail(body,i?'M316 82 L334 80 L335 85 L319 87Z':'M213 81 L231 82 L228 86 L212 86Z',coat)
            detail(body,i?'M321 105 L340 103':'M210 104 L225 106',null,steel,1.3)
        }
        const hull=[220,68,324,81,'#c2331c','#ff7033','#f13a18','#b8291f','#541f1f']
        skin(body,'M220 116 Q233 64 252 42 Q272 29 296 40 Q311 53 326 117 Q324 134 272 134 Q224 133 220 116Z',hull,steel,.64)
        detail(body,'M229 89 L243 56 Q272 44 305 57 L317 88 Q286 73 229 89Z',[260,49,267,88,'#141a26','#5f5961','#fdb16b','#353040','#1b1723'],steel,.6)
        detail(body,'M263 50 L248 80 L253 80 L266 49 M269 50 L256 79 L257 79 L271 50','#acfff8dc')
        detail(body,'M248 88 L260 86 L257 105 L244 107Z M288 84 L307 88 L309 105 L289 103Z','#792428',steel,.48)
        detail(body,'M220 117 Q270 100 326 117 Q323 134 272 134 Q229 132 220 117Z',[269,108,269,135,'#8e2112','#571919','#b84620'],steel,.44)
        detail(body,'M242 109 L249 88 M245 110 L251 87 M247 51 L258 40',null,'#ffe1ab',1.05)
        line(body,'M293.7 39 L293.7 9 M289.5 37 L289.5 19',steel,.68)
        paint(body,oval(273.3,29,6.1,6.27),[267,27,278,31,'#ce4c0e','#ff9814','#c35114'],steel,.53)
        paint(body,'M266 31 L281 31 L282 35 L265 35Z','#7f4531',steel,.48)
        const beacon=part('beacon',273,27,{a:t=>.08+.92*Math.sin(5*Math.PI*t)**4,x:t=>3*Math.sin(10*Math.PI*t)},body)
        paint(beacon,oval(273,27,8.4),'#45ffaf36')
        paint(beacon,oval(273,27,2.5),'#ffffcc','#74ffdc3a',2.9)
        const aluminum=(x,y)=>[x-4,y-4,x+5,y+4,'#644c4c','#fff0cc','#a6988e','#4e444a','#836046']
        const piston=part('piston',271,135,{sy:t=>1+flex(t)/37},body)
        paint(piston,'M266 133 L276 133 L274 173 L269 173Z',[266,156,276,156,'#352124','#e9dad3','#977572','#473a40'],steel,.57)
        paint(piston,oval(271,152,5,2.82),aluminum(271,152),steel,.66)
        line(piston,'M268 166 L274 166',coat,1.52)
        const pad=(g,x,y,w)=>{
            paint(g,`M${x-w} ${y+7} Q${x-w} ${y+1} ${x} ${y+1} Q${x+w} ${y+1} ${x+w} ${y+7}Z`,aluminum(x,y),steel,.71)
            paint(g,oval(x,y+7,w,.79),'#483134')
            paint(g,oval(x,y,3.29,2.56),aluminum(x,y),steel,.53)
        }
        const foot=part('shoe',271,172.8,{y:flex},body)
        pad(foot,271,172.8,10.3)
        // 两段连杆按脚掌和髋轴的距离求解。落地后脚掌高度保持不变。
        for(const [i,[x,y,u,v,h,j,k]] of [[235,122,208.5,146,198,171,-1],[309,122,330,145.7,341,171,1]].entries()){
            const a=Math.hypot(u-x,v-y),b=Math.hypot(h-u,j-v),dx=h-x
            const hip=t=>{
                const dy=j-y+flex(t),d=Math.hypot(dx,dy)
                return Math.atan2(dy,dx)-k*Math.acos((a*a+d*d-b*b)/(2*a*d))
            }
            const shin=t=>Math.atan2(j-y+flex(t)-a*Math.sin(hip(t)),dx-a*Math.cos(hip(t)))
            const deg=180/Math.PI
            const thigh=part('knee'+i,x,y,{r:t=>(hip(t)-hip(0))*deg},body)
            const leg=part('shin'+i,u,v,{r:t=>(shin(t)-shin(0)-hip(t)+hip(0))*deg},thigh)
            const shoe=part('ankle'+i,h,j,{r:t=>(shin(0)-shin(t))*deg},leg)
            const pipe=(g,x,y,u,v,r)=>{
                const rod=`M${x} ${y} L${u} ${v}`
                line(g,rod,steel,r)
                line(g,rod,[x,y,x+(v-y)*.29,y+(x-u)*.29,'#b2a59e','#f7dac2','#73553d'],r-1.5)
                line(g,`M${x+k*1.5} ${y-1.75} L${u+k*1.5} ${v-1.75}`,gleam,.77)
                paint(g,oval(x,y,r*.64),aluminum(x,y),steel,.78)
                paint(g,oval(x,y,r*.33),'#533538',gleam,.39)
            }
            pipe(thigh,x,y,u,v,7.9)
            pipe(leg,u,v,h,j,6.88)
            const cx=h*.59+u*.41,cy=j*.59+v*.41
            line(leg,`M${cx-2.6} ${cy+1.2*k} L${cx+2.6} ${cy-1.2*k}`,coat,1.62)
            pad(shoe,h,j,13)
        }
        for(const [i,x] of [249,272,296].entries()){
            paint(body,oval(x,132.4,i===1?13.23:6.5,3.5),[x-5,130,x,136,steel,'#59423c','#c9bdb8'],steel,.75)
            const blast=part('drive'+i,x,134,{sy:[1,1.49,1.97,.76,.37,.6,1.95,1.47,1],a:[.6,.73,.92,.53,.27,.5,.94,.79,.6]},body)
            paint(blast,`M${x-5} 134 L${x+5} 134 L${x} 157Z`,[x,134,x,157,'#ebffff','#70b6e4ff','#00bdeaff'])
            paint(blast,oval(x,134,3.92,.63),'#dcffff')
        }
        for(const k of [-1,1]){
            const snow=part(k===1?'rime':'mist',270,214,{x:[0,0,14*k,36*k,50*k,0],y:[0,0,-7,-13,-4,0],a:[0,0,.7,.49,0,0]})
            paint(snow,oval(270+13*k,214,11,3)+oval(270+23*k,213,8.1,2.7)+oval(270+36*k,209,2.6,1)+oval(270+24*k,207,1.5),'#d4fffff6')
        }
    },

    sfspindock({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('环港的三条接驳廊在玻璃穹顶下匀速交替。橙色客艇调头靠港，对接爪合拢，又放它驶往远处。','转向','停靠','离港',[.174,.454,.758])
        const x=290.1,y=90.1,rim='#b57635',metal='#693b20',rail='#ffdda1',lamp='#baffec'
        patch(oval(x,y,46.65),[248,76,333,84,'#190810','#200b12','#230c15','#310f19'])
        patch('M199 159 L220 146 L243 147 L242 159 L204 165Z',[198,152,240,156,'#1c0a10','#200c12','#1b0910'])
        const wheel=part('causeways',x,y,{r:t=>360*t})
        const points=[[290,43.55],[250,113.3],[330.8,113.3]]
        for(const [i,[u,v]] of points.entries()){
            const beam=`M${x} ${y} L${u} ${v}`
            line(wheel,beam,metal,2.97)
            line(wheel,beam,[x,y,u,v,'#643a32','#ffe6a3','#8a6433','#d6bc86'],1.6)
            let lane=''
            for(let j=0;j<10;j++){
                const l=.33+.068*j
                lane+=oval(x+l*(u-x),y+l*(v-y),.42)
            }
            paint(wheel,lane,rail)
            paint(wheel,oval(u,v,1.89),metal,rim,.57)
            const lift=part('lift'+i,x,y,{x:[0,u-x,0],y:[0,v-y,0],delay:i*.114},wheel)
            paint(lift,oval(x,y,1.85),'#51d7ffea')
            paint(lift,oval(x,y,.96),lamp)
        }
        skin(null,oval(x,y,13.38,12.53),[282,79,292,103,'#efd08a','#244349','#305357','#a67a3f','#371918'],rim,.54)
        detail(null,'M278 88 L302 88 M278 94 L302 94 M290 78 Q280 88 290 102 M290 78 Q300 88 290 102',null,rail,.53)
        detail(null,'M279 90 L301 90',null,'#ffd778',1.07)
        paint(null,'M286 101 L294 101 L292 104 L288 104Z',metal,rim,.49)
        for(const k of [-1,1]){
            const grab=part(k===1?'east':'west',290+4*k,102,{r:[0,-32*k,-42*k,6*k,5*k,-39*k,-22*k,0]})
            line(grab,`M${290+4*k} 102 L${290+4*k} 107 L${290+2*k} 109`,metal,1.4)
            line(grab,`M${290+4*k} 102 L${290+4*k} 107 L${290+2*k} 109`,rail,.61)
            const light=part(k===1?'starboard':'port',290+4*k,102,{a:[0,0,.1,1,.9,.1,0,0]})
            paint(light,oval(290+4*k,102,1.02),lamp,'#7045ebda',1.83)
        }
        const launch=part('berth',229,153.4,{
            x:[[0,0],[.146,29],[.267,52],[.368,61.2],[.547,61.2],[.61,59],[.71,45],[.79,20],[.839,3],[.85,-23],[.912,-17],[1,0]],
            y:[[0,0],[.146,-7],[.267,-23],[.368,-39.1],[.547,-39.1],[.61,-31],[.71,-45],[.79,-77],[.839,-99],[.85,5],[.912,4],[1,0]],
            r:[[0,0],[.167,-22],[.306,-58],[.368,-78],[.547,-78],[.61,-103],[.71,-128],[.79,-114],[.839,-107],[.85,3],[1,0]],
            sx:[1,.96,.92,.84,.86,.86,.86,.86,.56,.24,.14,.8,1],
            sy:[1,.96,.92,.84,.86,.86,.86,.86,.56,.24,.14,.8,1],
            a:[[0,1],[.722,1],[.78,.47],[.817,0],[.868,0],[.937,.82],[1,1]]
        })
        const tail=part('drive',219,156,{axis:-13,sx:[1,1.51,.08,.04,.03,.81,1.7,.76,.61,1],a:[1,.87,.31,.18,.01,.48,1,.79,.9,1]},launch)
        paint(tail,'M218 154 L198 161 L219 156 L199 163 L222 156Z',[219,156,199,162,'#efffff','#197eccff','#006fcaff'])
        skin(launch,'M218 154 L217 151 L222 151 L221 148 L228 150 Q238 146 241 152 Q238 158 222 159Z',[223,150,226,158,'#ffc057','#e67321','#713820','#411d14'],metal,.43)
        detail(launch,'M234 150 L238 150 L240 152 L235 152Z','#3d4d5b',rail,.34)
        for(let i=0;i<4;i++)detail(launch,oval(225+i*2.23,153.8-i*.43,.58,.73),rail)
        paint(launch,oval(219,155.3,.94)+oval(222,157,.88),'#8ef6fd')
    },

    sfcrystalwalk({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('航天员用两指接住蓝色晶体，屈肘举到面罩前端详。轻轻一松手，晶体又悠悠地转了起来。','轻轻捏住','举到眼前','松开手指',[.238,.517,.849])
        const space='#041325',ink='#0a162b',ivory='#fff3de',seal='#254b7d',copper='#f79423'
        const cloth=(x,y,u,v)=>[x,y,u,v,'#fff5e4','#c1b9b1','#9f9eab','#60677c','#373445']
        patch('M183 62 L187 49 L221 48 L255 70 L267 64 L274 64 L275 82 L264 88 L248 91 L225 81 L216 72 L198 69Z',space,-152,0)
        patch('M257 37 Q276 17 296 36 L294 52 L270 67 Q252 67 257 37Z',space,-128,0)
        patch('M298 141 L330 140 L331 137 L342 138 L349 165 L334 166 L326 157 L296 162Z',space,-185,0)
        const calf=part('calf',297,149,{r:[0,-6,8,15,7,-6,0]})
        const boot=part('toe',332,148,{r:[0,15,-7,9,-18,3,0],delay:.079},calf)
        skin(calf,'M298 142 Q320 140 332 144 L333 153 L306 159 L295 157Z',cloth(308,141,311,159),ink,.48)
        detail(calf,'M309 143 L311 158 M314 143 L316 157 M325 143 L327 154',null,'#f4e0c8',.69)
        skin(boot,'M330 144 Q338 134 342 146 C351 168 341 171 336 159 L331 153Z',cloth(339,141,330,163),ink,.57)
        detail(boot,'M338 141 Q347 153 344 164 L342 165 Q344 150 335 142Z',seal)
        skin(null,oval(297,150,8.88,6.99),seal,ink,.48)
        detail(null,'M291 146 Q299 151 305 146 M290 149 Q299 155 305 149 M291 153 Q300 158 303 152',null,'#41719f',.62)
        paint(null,'M272 65 L275 47 L295 47 L282 70 L270 74Z',seal)
        const head=part('visor',278,61,{r:[0,-9,-5,7,4,-8,0]})
        skin(head,'M259 43 Q261 33 274 30 Q292 28 295 44 Q294 55 269 66 Q257 63 259 43Z',cloth(270,32,281,62),ink,.66)
        detail(head,'M260 41 Q268 39 280 44 Q278 57 267 63 Q257 57 260 41Z',[260,40,276,59,'#ffd57e','#865425','#201618','#120c13','#bd8329'],ivory,.73)
        detail(head,'M264 43 L262 50 L268 43 M275 33 L269 36 L274 36',ivory)
        detail(head,oval(285,46.8,4.5),seal,copper,.89)
        detail(head,oval(285,46.8,2.81),ink,'#437db6',.48)
        const gleam=part('reflection',264.5,50.6,{x:[0,2,6,10,9,3,0],a:[0,.1,.31,.89,.24,.1,0]},head)
        paint(gleam,'M263 49 L266 49 L265 53 L262 51Z','#91fbff','#5e0bb7db',1.47)
        skin(null,oval(273.8,74,5.81,8.34),cloth(271,66,275,81))
        detail(null,'M274 67 L275 79',null,ivory,.74)
        const shoulder=part('shoulder',274,75,{r:[0,6,9,-10,-29,-23,-4,7,0]})
        const elbow=part('elbow',256,81,{r:[0,-7,-16,32,80,73,19,-14,0]},shoulder)
        const wrist=part('wrist',231,72,{r:[0,-4,6,-16,-39,-34,-16,5,0]},elbow)
        skin(shoulder,'M274 67 Q271 66 254 75 L256 88 Q268 87 274 82Z',cloth(264,70,267,85),ink,.46)
        detail(shoulder,'M266 71 L269 82 M263 73 L267 85',null,'#e1d8c5',.69)
        skin(shoulder,oval(256.5,81.3,6.91,7.1),seal,ink,.43)
        detail(shoulder,'M255 75 Q260 81 257 87 M258 75 Q263 81 260 86',null,'#4c74a0',.79)
        skin(elbow,'M231 68 L254 75 Q257 83 251 88 Q241 86 229 77Z',cloth(248,72,242,88),ink,.54)
        detail(elbow,'M245 72 Q247 78 240 82',null,copper,1.52)
        detail(elbow,'M247 73 Q249 78 242 83',null,seal,1.8)
        detail(elbow,'M252 75 L248 85 M249 74 L245 84',null,'#f3d9ca',.59)
        skin(wrist,'M231 68 L225 61 Q219 58 218 64 Q221 72 230 74Z',cloth(224,63,220,72),ink,.31)
        paint(wrist,'M228 67 Q231 66 234 70 Q234 76 229 76 L226 73Z',[228,68,232,77,'#527aa3','#163556','#10305a'],ink,.42)
        line(wrist,'M230 68 Q233 71 228 75','#90b1c7',.49)
        const finger=part('middle',221,63,{r:[0,-7,5,4,3,-7,0]},wrist)
        skin(finger,'M221 65 Q215 60 207 61 Q207 57 218 59 L223 62Z',seal,ink,.24)
        detail(finger,'M208 60 L214 59.7',null,ivory,.63)
        const stone=part('catch',197.5,59.7,{
            x:[[0,0],[.132,9],[.247,15.7],[.717,15.7],[.85,7],[1,0]],y:[0,-1,1.6,1.6,1.6,1.6,1.6,5,0],
            r:[0,42,71,66,61,68,66,35,0]
        },wrist)
        paint(stone,oval(197.5,59.7,7.88),'#1241c7ff')
        skin(stone,'M192.5 58 L197.2 55 L202.8 62 L201 64 L194 62Z',[193,55,199,65,'#e9fffa','#36f0ff','#1167b2','#16e7f4'],'#93ffff',.52)
        detail(stone,'M194 58 L198 58 L201.7 62 L197 61Z','#0284a5','#aefffb',.45)
        for(const [i,[x,y,s,k]] of [[221,59,'M224 61 Q220 56 209 54 L210 56 L218 59 L223 65Z',-1],[222,68,'M224 69 Q214 62 210 68 L211 69 Q217 66 223 71Z',1]].entries()){
            const grip=part('grip'+i,x,y,{r:[0,-9*k,10*k,12*k,11*k,9*k,12*k,-7*k,0]},wrist)
            skin(grip,s,cloth(x,y-3,x,y+2),ink,.28)
            detail(grip,i?'M214 66 L214 68 M218 67 L217 68':'M214 55 L214 57 M218 56 L217 58',null,seal,.63)
        }
    },

    sfpostpod({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('小橘子把太阳板抬高，合上邮舱又向你打开。盖着红蜡印的信飞出舱口，在空中翻了个身。','合上舱门','伸出舷梯','收到来信',[.274,.511,.698])
        const peach='#fcc6b0',bronze='#98501c',rim='#ffdb72',lime='#949d36'
        const brass=[255,159,290,162,'#613214','#ffc43b','#fff2b4','#eb950c','#632a0c']
        patch('M185 58 L202 34 L235 46 L237 61 L229 66 L219 75Z M306 50 L340 34 L358 47 L358 60 L320 75 L310 66Z',peach,-184,0)
        patch('M270 42 Q277 12 310 25 Q313 47 275 46Z',peach,-120,0)
        patch('M251 107 L292 107 L292 127 L250 127Z',[270,107,270,127,'#200c02','#300d02'])
        patch('M242 130 L307 130 L309 158 L304 166 Q280 174 246 168 Q238 164 241 154Z',[269,133,273,171,'#f9c697','#e9b48a','#ad7147','#884628'])
        const leaf=part('stem',273,42,{r:[0,-13,2,-14,9,-7,7,0]})
        skin(leaf,'M271 43 Q282 15 307 30 Q294 49 271 43Z',[288,26,290,42,'#c5d260','#6f8d27','#344417'],lime,.51)
        detail(leaf,'M272 43 Q287 32 307 30 M282 38 L292 41 M286 35 L289 29 M293 34 L299 36',null,'#41521e',.8)
        for(const [i,[x,u,v,s]] of [[234,211,-1,'M234 54 Q237 57 231 62 L222 68 Q216 70 191 57 Q188 55 191 51 L202 40 Q204 37 210 39Z'],
            [309.5,332,1,'M311 53 Q306 57 316 65 Q321 71 328 69 L353 57 Q357 54 351 49 L343 41 Q339 39 333 42Z']].entries()){
            const arm=part('panel'+i,x,62,{r:[0,-28*v,-12*v,3*v,-35*v,-21*v,0],axis:-23*v,sy:[1,.5,.94,.63,1,.77,1],delay:i*.032})
            skin(arm,s,[u,40,u,68,'#135562','#3a92a7','#21616c'],bronze,1)
            detail(arm,i?'M312 60 L348 45 M317 50 L331 67 M330 44 L343 61':'M195 45 L229 60 M215 43 L201 62 M226 48 L211 65',null,'#c0dcca',.83)
            paint(null,oval(x,62,2.4),[x-2,60,x+2,64,'#9a500b','#ffdf81','#914c0a'],bronze,.41)
            const glow=part('nozzle'+i,i?300:244,180,{a:[0,.2,.72,.2,.94,.53,0],sy:[1,.56,.9,1.53,.8,1.09,1],delay:i*.064})
            const p=i?300:244
            paint(glow,oval(p,183,9.7,8.3),[p,180,p,190,'#cbfaffff','#4c39dbff','#0027bbfe'])
        }
        paint(null,'M251 133 L297 133 L296 155 Q276 168 251 155Z',[258,132,262,162,'#ffdfb5','#efb174','#b87549'],'#b97246',.57)
        for(const x of [256,291])paint(null,oval(x,151,1.05),bronze,rim,.36)
        const close=part('hatch',274,128,{sy:[[0,.01],[.095,.01],[.249,1],[.329,1],[.427,.01],[1,.01]],a:[[0,0],[.08,0],[.094,1],[.42,1],[.438,0],[1,0]]})
        const ramp=part('ramp',274,128,{sy:[[0,1],[.112,.02],[.407,.03],[.532,1],[.687,.85],[.824,1],[1,1]]})
        const letter=part('dispatch',273.3,119.5,{
            r:[0,-5,0,0,0,4,16,7,-11,-3,0],a:[[0,1],[.083,1],[.136,0],[.382,0],[.413,1],[1,1]],x:[0,1,2,2,0,1,4,-2,-8,1,0],y:[0,0,0,0,0,-6,8,10,14,3,0],
            sx:[1,.84,.86,.86,.85,1.08,1.56,1.97,1.84,1.41,1],
            sy:[1,.84,.86,.86,.85,1.08,1.56,1.97,1.84,1.41,1]
        })
        const flap=part('paper',273.3,119.5,{sy:[[0,1],[.532,1],[.597,.06],[.654,1],[.761,.99],[.866,.08],[.92,1],[1,1]]},letter)
        const door='M246 129 L246 110 C246 80 300 74 300 111 L300 129Z'
        const mail='M257 109 L288 109 Q290 109 290 111 L291 127 L256 127 L255 111 Q255 109 257 109Z'
        paint(close,door,[253,85,288,130,'#ffb43b','#fb7620','#e8420c'],bronze,.81)
        paint(close,'M252 119 L252 100 L294 100 L294 119Z','#ffd68c',bronze,.74)
        line(close,'M252 100 L273 113 L294 100',bronze,.74)
        paint(close,oval(273,112,4),'#e22210',bronze,.46)
        skin(ramp,'M246 128 L299 128 L307 156 Q309 168 295 168 L253 168 Q238 168 243 151Z',[248,131,252,169,'#f47a12','#ff9e31','#de4c10','#f87d26','#af3105'],bronze,.76)
        detail(ramp,'M250 139 L297 139 M247 150 L300 150 M248 160 L299 160',null,'#ca4d13',1.8)
        detail(ramp,'M250 137 L297 137 M247 148 L300 148 M248 158 L299 158',null,'#ffc07b',1.06)
        paint(null,'M237 124 L242 124 L242 133 L237 133Z M304 124 L308 124 L308 133 L304 133Z',brass,bronze,.54)
        paint(flap,mail,[266,109,271,129,'#e9bf92','#fff0ce','#edc393'],bronze,.37)
        skin(flap,'M256 110 L289 109 L291 127 L256 127Z',[266,109,271,129,'#e9bf92','#fff0ce','#edc393'])
        detail(flap,'M255 110 L274 121 L290 110 M256 127 L272 119 M291 127 L276 119',null,'#cd8852',.43)
        detail(flap,oval(274.2,119.7,5.1,4.89),[272,115,276,124,'#b92517','#f64018','#a61607'],'#aa2d18',.47)
        detail(flap,oval(274.3,119.7,3.6,3.43),null,'#ee8467',.49)
    },

    sficecutter({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('艇尾的螺旋桨转起来。两只采样钳先探出，再托起翠绿晶石，送进观察舱下方的灯束里。','伸出探臂','合钳','举起晶石',[.167,.314,.538])
        const abyss=[212,135,220,190,'#001b29','#00222b','#00262b','#001b28']
        const brass='#d6a121',rim='#fff0ad',deep='#081e25',cyan='#76eff1'
        patch('M190 148 L210 132 L214 137 L229 138 L256 133 L262 124 L268 132 L264 146 L244 163 Q233 205 197 185Z',abyss)
        for(const r of [24,20,16,12])paint(null,oval(216,171,r),'#0707b4a0')
        patch('M322 83 Q339 74 345 91 L345 107 Q339 122 322 114Z','#02212d')
        const cage=part('projection',331.6,98.8,{sx:.686})
        const screw=part('shaft',331.6,98.8,{r:t=>720*t},cage)
        for(let i=0;i<4;i++){
            const a=i*Math.PI/2
            const point=(u,v)=>(331.6+u*Math.cos(a)-v*Math.sin(a)).toFixed(2)+' '+(98.8+v*Math.cos(a)+u*Math.sin(a)).toFixed(2)
            const blade='M'+point(1,-1)+' Q'+point(12,-12)+' '+point(17,-4)+' Q'+point(20,2)+' '+point(2,1)+'Z'
            paint(screw,blade,[331,94,341,110,'#16afbd','#064555','#13b3ba'],cyan,.36)
            line(screw,'M'+point(3,0)+' Q'+point(12,-1)+' '+point(14,-4),'#72c3eaf5',.53)
        }
        skin(null,'M316 89 L324 93 L328 96 L333 96 L335 101 L320 107 L317 108Z',[318,93,330,98,'#087889','#122b33','#144456'],deep,.54)
        line(null,'M321 88 Q344 64 348 98 Q346 131 319 111','#94730c',1.33)
        line(null,'M321 87 Q344 63 348 98',rim,.41)
        const plume=part('eddies',332,99,{x:[0,3,6,9,0],y:[0,-1,-14,-26,0],a:[0,.68,.46,0,0]})
        paint(plume,oval(344,90,.54)+oval(346,84,1.1)+oval(349,94,.62)+oval(341,80,.91),null,cyan,.41)
        const swing=t=>Math.sin(Math.PI*t)**2
        const dx=t=>5*swing(t)+4*Math.sin(2*Math.PI*t)
        const dy=t=>-20*swing(t)**2
        const crystal=part('emerald',216.5,169.36,{x:dx,y:dy,r:[0,-19,-46,-69,-29,-2,0]})
        for(const r of [16.5,12.3,9.3])paint(crystal,oval(216.5,169.36,r),'#1000f790')
        skin(crystal,'M210 171 L219 162 L223 168 L218 174 L213 176Z',[211,165,218,175,'#eaffc0','#32efac','#087d59','#5bffe7'],'#bdffd2',.54)
        detail(crystal,'M210 171 L215 171 L219 162 L219 169 L223 168 M215 171 L219 169 L218 174 L213 176Z',null,'#ecffd5',.61)
        const metal=(x,y)=>[x-3,y-3,x+3,y+3,'#dbcc93','#342c17','#1c4951','#091d21']
        // 前臂为液压伸缩杆，按钳口轨迹与肘轴的实时距离确定长度和角度。
        for(const [i,[x,y,u,v,h,j,k]] of [[212,136,199.5,148,203.7,157.5,-1],[264.9,127.8,260,142,235.8,157.1,1]].entries()){
            const deg=Math.PI/180
            const reach=t=>Math.min(1,swing(t)*1.78)
            const angle=t=>(i?30:15)*swing(t)+k*6*Math.sin(2*Math.PI*t)
            const joint=t=>{
                const p=angle(t)*deg
                const m=x+(u-x)*Math.cos(p)-(v-y)*Math.sin(p)
                const n=y+(u-x)*Math.sin(p)+(v-y)*Math.cos(p)
                const a=h+dx(t)+(216.5+7.62*k-h)*reach(t)-m
                const b=j+dy(t)+(169.36-3.87-j)*reach(t)-n
                return [a,b]
            }
            const dir=t=>{const [a,b]=joint(t);return Math.atan2(b,a)/deg}
            const len=t=>Math.hypot(...joint(t))
            const upper=part('upper'+i,x,y,{r:angle})
            const lower=part('piston'+i,u,v,{r:t=>dir(t)-dir(0)-angle(t),axis:dir(0),sx:t=>len(t)/len(0)},upper)
            const palm=part('palm'+i,h,j,{x:t=>dx(t)+(216.5+7.62*k-h)*reach(t),y:t=>dy(t)+(169.36-3.87-j)*reach(t),r:t=>k*28*reach(t)})
            for(const [g,a,b,c,d] of [[upper,x,y,u,v],[lower,u,v,h,j]]){
                const rod=`M${a} ${b} L${c} ${d}`
                line(g,rod,deep,3.6)
                line(g,rod,brass,2.42)
                line(g,rod,rim,.49)
                paint(upper,oval(a,b,3.1),metal(a,b),'#868655',.37)
                paint(upper,oval(a,b,1.66),deep,'#428588',.44)
            }
            for(const w of [-1,1]){
                const finger=part('jaw'+i+(w>0?'a':'b'),h,j,{r:t=>k*w*20*reach(t)},palm)
                const p=`M${h} ${j} L${h-k*(3+w*2.4)} ${j+3-w*3.6} L${h-k*(5.62+w*2.21)} ${j+5.35-w*3.6}`
                line(finger,p,deep,2.26)
                line(finger,p,'#9d9167',1.38)
                line(finger,p,rim,.41)
            }
            paint(palm,oval(h,j,2.42),metal(h,j),'#c2b27b',.41)
        }
        const scan=part('lamp',217,138,{a:[.26,.41,.56,.85,.6,.3,.26],r:[0,-9,-21,-12,4,0]})
        paint(scan,'M215 135 L220 135 L228 170 L207 170Z',[217,135,217,170,'#9affd392','#45ffe084','#00fff08a'])
        paint(scan,oval(217.5,136,2.87,.91),'#fffdd5','#7de8c763',1.95)
    },

    sfdeepmirror({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('六面金镜绕各自的轴转向星云。太阳能板停稳，一道星光沿着镜片走过，汇入正中的主镜。','收起副镜','逐面展开','聚焦',[.255,.562,.775])
        const cosmos=[273,24,273,150,'#060b3b','#070c3b','#070c3a','#070a37','#060d3c']
        const gold='#ffd382',brass='#774429',rim='#ffedba'
        patch('M202 90 C198 54 222 12 273 13 C327 14 345 60 344 90 Q347 146 293 155 L252 155 Q197 139 202 90Z',cosmos)
        paint(null,oval(228,47,.43)+oval(276,30,.45)+oval(309,48,.37)+oval(328,82,.37)+oval(311,117,.32)+oval(263,143,.32)+oval(221,124,.38)+oval(229,84,.29),'#97ffffec')
        patch('M197 169 Q200 149 240 156 L242 178 Q193 190 197 169Z M304 155 Q350 151 348 179 Q308 184 304 174Z',[233,153,233,181,'#050b39','#07103e','#060e39'])
        const tube=[263,119,284,119,'#2c2731','#c2996a','#fce6cc','#a46d42','#282544']
        paint(null,'M262 102 L284 102 L282 137 L293 155 L255 155 L264 136Z',tube,brass,.67)
        paint(null,'M268 102 L278 102 L278 153 L268 153Z','#332642',gold,.69)
        for(const i of [0,1]){
            const wing=part('array'+i,i?306:240,167,{sy:[1,.28,.83,1,.72,.87,1],r:[0,i?16:-16,0,i?-7:7,0],delay:.052*i})
            const s=i?'M307 159 L338 159 L345 174 L310 174Z':'M208 159 L240 159 L236 174 L201 174Z'
            skin(wing,s,[210,159,208,173,'#131345','#5668cf','#121946'],rim,.51)
            detail(wing,i?'M323 159 L327 174 M309 166 L341 166':'M223 159 L218 174 M205 166 L237 166',null,'#dbaf82',.57)
            detail(wing,i?'M315 159 L320 174 M331 159 L336 174':'M215 159 L209 174 M232 159 L227 174',null,'#937bb7',.37)
        }
        const panels=[
            [273.3,44.9,273.3,66.3,'#a83874','#ffe78e','#623265'],
            [312.8,67.7,293,78.9,'#efb685','#d76fa9','#5b3370'],
            [312.8,112.2,293,100.7,'#d46c7e','#eaaa4e','#067a7b'],
            [273.3,133.9,273.3,112.6,'#eba24b','#792557','#ffdc76'],
            [233.6,112.2,253.4,100.7,'#ec8791','#ffb075','#356c65'],
            [233.6,67.7,253.4,78.9,'#4e665b','#ffd079','#9e533a']
        ]
        for(const [i,[x,y,u,v,c,h,l]] of panels.entries()){
            const angle=i*60-90
            const delay=i*.046
            const mirror=part('glass'+i,u,v,{axis:angle,sx:[1,.74,.11,.09,.43,.93,1,1,1],delay})
            const path=`M${x-25} ${y} L${x-13} ${y-20.8} L${x+13} ${y-20.8} L${x+25} ${y} L${x+13} ${y+20.8} L${x-13} ${y+20.8}Z`
            const frame=[x-13,y-20,x+17,y+22,c,h,l,c]
            line(mirror,path,'#2f304fff',4.2)
            line(mirror,path,'#703e79ff',1.98)
            skin(mirror,path,frame,gold,.66)
            const q=(dx,dy)=>(x+dx)+' '+(y+dy)
            detail(mirror,'M'+q(-24,0)+' L'+q(-5,-7)+' L'+q(11,-20)+' L'+q(5,1)+' L'+q(-11,18)+' L'+q(3,0)+'Z','#7affefa2')
            detail(mirror,'M'+q(-13,20)+' L'+q(2,-3)+' L'+q(19,-7)+' L'+q(1,7)+' L'+q(17,5)+' L'+q(11,18)+'Z','#77482455')
            detail(mirror,'M'+q(-10,9)+' L'+q(-16,-11)+' L'+q(2,-2)+' L'+q(9,-17)+' L'+q(24,0)+' L'+q(-10,9),null,'#66ffec9f',.51)
            const shine=part('sun'+i,x,y,{a:[[0,0],[.496,0],[.592,.76],[.721,0],[1,0]],delay},mirror)
            paint(shine,path,[x-10,y-21,x+10,y+19,'#11ffe175','#f4ffefa8','#11ffab49'])
            paint(shine,'M'+q(-13,0)+' L'+q(-1,-1)+' L'+q(0,-16)+' L'+q(1,-1)+' L'+q(13,0)+' L'+q(1,1)+' L'+q(0,16)+' L'+q(-1,1)+'Z','#ffffe5')
        }
        skin(null,'M248 89.4 L261 68 L286 68 L299 89.4 L286 111 L261 111Z',[259,66,275,114,'#4a283a','#523370','#f4a4c3','#803657','#ffc063'],rim,.69)
        detail(null,'M253 96 Q268 92 288 72 L295 83 Q267 105 262 107Z','#77ffdc8d')
        for(const [x,y] of [[242,89],[257,63],[289,63],[305,89],[290,115],[258,115]]){
            paint(null,oval(x,y,2.38),[x-2,y-2,x+2,y+2,brass,rim,brass],rim,.39)
        }
        const peak=part('focus',273,90,{a:[0,0,0,0,0,.42,1,.12,0],r:[0,-12,-30,-60,-24,0]})
        paint(peak,oval(273,90,6.89),'#53fff5bb')
        paint(peak,'M272 89 L273 70 L274 89 L292 90 L274 91 L273 110 L272 91 L255 90Z','#fff9eb')
    },

    sfgasweaver({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('前后两轮在高空反向旋转。悬瓶摆进云层，又被绞盘慢慢收回，紫色样液仍在瓶里摇晃。','探入云层','收起悬瓶','样液回荡',[.184,.529,.768])
        const sky=[215,32,224,90,'#f1a78a','#f6ad8c','#fab490']
        const brass='#9b5c26',bright='#ffe994',wood='#512d26',blue='#1d1e3e'
        patch(oval(230,57.6,39.7,25.86),sky,-144,0)
        patch(oval(323.6,71.8,29.4,18.72),[310,53,310,90,'#f7ae8e','#fcb28e','#fdb991'],-176,0)
        patch('M260 149 L265 149 Q264 165 270 177 Q269 188 258 185 L254 179 L260 166Z',[263,150,263,186,'#f8b082','#f8b180','#ffc47d'])
        for(const [i,[x,y,r,ratio,j,h,k]] of [[230,57.5,37.9,.641,234.4,58,1],[323.5,71.5,27.4,.625,328,72.1,-1]].entries()){
            // 先在轮平面内转动，再投影到倾斜的椭圆平面。
            const frame=part('project'+i,x,y,{sy:t=>ratio+.036*k*Math.sin(t*2*Math.PI),r:[0,-3*k,3*k,-2*k,0]})
            const blades=part('rotor'+i,x,y,{r:t=>k*360*t},frame)
            const alloy=[x-4,y-r,x+4,y+r,'#342439','#63526a','#231e32','#655672','#291b32']
            paint(frame,oval(x,y,r),null,blue,2.51)
            paint(frame,oval(x,y,r-.44),null,alloy,1.41)
            for(let n=0;n<8;n++){
                const a=n*Math.PI/4
                const p=(u,v)=>[(x+r*(u*Math.cos(a)-v*Math.sin(a))).toFixed(2),(y+r*(v*Math.cos(a)+u*Math.sin(a))).toFixed(2)].join(' ')
                paint(blades,'M'+p(.02,.06)+' Q'+p(.64,-.21)+' '+p(.98,.11)+' L'+p(.97,-.19)+' Q'+p(.94,-.04)+' '+p(.77,-.09)+' Q'+p(.49,-.16)+' '+p(.02,-.05)+'Z',alloy,blue,.51)
                line(blades,'M'+p(.17,-.08)+' Q'+p(.83,-.24)+' '+p(.96,-.03),'#bc9195',.48)
            }
            const shaft=i?'M310 104 Q320 95 327 70 L331 74 Q319 97 323 108 L318 106 L322 88 L313 105Z':'M199 102 Q213 99 232 57 L238 59 Q225 91 226 100 L222 99 L225 81 L205 101Z'
            skin(null,shaft,[x-11,h-2,x+7,h+15,brass,'#fec458','#784126','#ffc349'],wood,.63)
            paint(null,oval(j,h,i?3.5:4.6),[j-2,h-4,j+3,h+4,bright,brass,'#562b15'],wood,.6)
            paint(blades,oval(x,y,2.84),brass,bright,.51)
            paint(null,oval(j,h,1.97),brass,bright,.53)
        }
        const winch=part('winch',262.4,149,{r:[0,-18,-34,-6,24,14,-6,-14,0]})
        const cable=part('cable',262.4,149,{sy:[1,1.88,2.16,1.29,.39,.53,.93,1.23,1]},winch)
        line(cable,'M262.4 149 L262.4 164',wood,.69)
        line(cable,'M262.2 149 L262.2 164',bright,.25)
        const clip=part('clasp',262.4,164,{y:[0,13.2,17.4,4.35,-9.15,-7.05,-1.05,3.45,0]},winch)
        paint(clip,oval(262.4,164,1.43,1.77),null,brass,.71)
        const bottle=part('flask',262.4,164,{r:[0,16,9,-12,-19,10,18,-5,0],delay:.048},clip)
        skin(bottle,'M260 167 L265 167 L265 172 C275 183 254 190 256.7 178 L260 172Z',[257,175,268,179,'#9c67ac','#ffdbef','#b68ac3','#6c3984'],'#955591',.45)
        paint(bottle,'M260 167 L265 167 L265 172 L260 172Z',[260,169,265,169,brass,bright,brass],wood,.51)
        const liquid=part('level',262.4,178,{r:[0,8,14,31,-27,-17,4,-6,0],delay:.026},bottle)
        paint(liquid,'M257.4 177 Q260 178 267.6 177 Q267.3 183.5 262 183.5 Q257 183 257.4 177Z','#97894aa7')
        line(liquid,'M258 177 Q262 178 267 177','#ffd8e3',.53)
        paint(bottle,oval(259.8,178,.62,1.56)+oval(264.7,181,.42),'#ffe9ef')
        const intake=part('inhale',181,118,{a:[0,.27,.78,.46,.07,.49,.18,0]})
        paint(intake,oval(180,117,8.1),'#46ffdb43')
        line(intake,'M175 116 L188 116 M175 118 L188 118 M176 120 L186 120','#ffefbe',.75)
    },

    sfpulsesled({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('疾梭先收起前翼，主翼沿圆轴向后掠，尾喷口亮起两束长焰。减速时黑色襟翼向外翻开。','掠翼','点燃加力','张开襟翼',[.228,.492,.768])
        const sky=[264,75,259,160,'#013739','#004245','#02484a','#014f50']
        const dark='#121923',fire='#e54911',ivory='#fff0d1',stripe='#f4ca8e'
        patch('M254 82 L255 73 L272 63 L272 76Z M291 64 L307 73 L308 82 L292 76Z',sky,-176,0)
        patch('M188 161 L194 139 L226 112 L261 98 L266 114 L258 141Z',sky,-148,0)
        patch('M300 116 L301 99 L329 115 L354 140 L359 159 L305 141Z',[331,105,336,158,'#024145','#02494b','#055457'],-170,0)
        for(const [i,[x,k,w,plane,bar,flap,dash]] of [
            [264,-1,272,'M256.5 80.5 L257.5 75.2 L271.4 65.5 L270 75Z',
                'M193 157.8 L199 146.3 L260 103.6 L266 117 L257.4 140Z',
                'M210 152 L221 143 L260.2 121 L254 140Z',
                'M198 155 L200 149 L262 115 L262 120 L217 146Z'],
            [298.7,1,291.5,'M291.7 65.5 L305 75.1 L306 80 L293 75Z',
                'M302 103.6 L354 146.3 L358 158 L306 140 L298 117Z',
                'M301 119 L339.5 144 L345 153 L307 140Z',
                'M300 116 L351 149 L354 156 L303 124Z']
        ].entries()){
            const fore=part('canard'+i,w,70.3,{r:[0,16*k,42*k,23*k,-7*k,12*k,0],delay:.021*i})
            skin(fore,plane,[w,66,w+8*k,80,'#ada58d',ivory,'#bbab8a'],dark,.41)
            detail(fore,i?'M293 70 L305 77':'M270 69 L258 76',null,'#816c5a',.39)
            const sweep=part('swing'+i,x,112,{r:[0,6*k,19*k,32*k,29*k,12*k,4*k,2*k,0],delay:.032*i})
            const axis=i?31:-26
            const brake=part('flap'+i,x+18*k,132,{axis,sy:[1,.89,.76,.58,.69,1.04,1.46,1.17,1],delay:.016*i},sweep)
            skin(sweep,bar,[x,113,x+48*k,157,'#9b2409','#e4490c','#ff7122','#bd3214'],dark,.72)
            detail(sweep,dash,ivory,dark,.39)
            detail(sweep,i?'M312 112 L352 146 M313 120 L330 134':'M258 106 L199 146 M252 114 L236 126',null,stripe,.64)
            skin(brake,flap,[x,117,x+27*k,150,'#0e1a27','#233847','#12202d'],dark,.56)
            line(brake,i?'M313 127 L318 143 M331 138 L336 148':'M247 128 L243 142 M222 142 L219 150','#cdb7a1',.34)
            line(brake,i?'M307 140 L345 153':'M254 140 L210 152',fire,.64)
            const pivot=part('hinge'+i,x,112,{r:[0,8*k,35*k,69*k,52*k,4*k,0]})
            skin(pivot,oval(x,112,5.54),[x-3,109,x+6,117,'#c1bfae','#4c5451','#15181f'],dark,.67)
            detail(pivot,oval(x,112,3.5),null,stripe,.45)
            detail(pivot,oval(x,112,2.22),dark)
            line(pivot,`M${x} 107 L${x} 109`,ivory,.61)
            skin(null,i?'M298 119 L306 144 L300 151 L297 149 L293 121Z':'M265 119 L258 144 L263 151 L266 149 L269 121Z',[x,118,x,149,fire,ivory,'#948777'],dark,.47)
            const u=i?290:273
            const turbine=part('thrust'+i,u,154,{sx:[.92,1,.84,1.48,1.41,.84,1,.92],sy:[.29,.61,.53,.98,1.16,.69,.38,.29],a:[.2,.13,.58,.9,.93,.31,.17,.2],delay:.021*i})
            paint(turbine,`M${u-4.7} 154 Q${u-3} 171 ${u} 222 Q${u+1.3} 182 ${u+4.7} 154Z`,[u,154,u,221,'#eaffb9','#8b75efb6','#002fe38f'])
            line(turbine,`M${u} 156 L${u-1} 170 L${u+1} 176 L${u} 190`,[u,156,u,188,'#ffffda','#00cff5c0'],1.54)
            const trace=part('sonic'+i,x,104,{a:[0,0,.13,.64,.08,.43,0],y:[0,5,31,48,56,79,0],delay:.101*i})
            line(trace,`M${x+40*k} 70 L${x+40*k} 112 M${x+44*k} 64 L${x+44*k} 79 M${x+51*k} 32 L${x+51*k} 71`,[x,34,x,117,'#0096ffda','#97e2f7'],.42)
        }
        const glass=part('visor',281.5,60,{a:[0,.1,.53,.8,.17,.03,0],x:[0,2,1,-1,0]})
        paint(glass,'M280 48 Q278 53 279 71 Q281 58 280 48Z','#adf7ff')
    },

    sfstreamark({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('方舟张开两面镂金尾舵。三座温室逐层升上甲板，露出一排排灯火，接驳艇轻掠过船腹。','升起花园','尾舵转向','接驳艇飞过',[.23,.497,.736])
        const gold='#f6c67c',brass='#b16c30',rim='#fff4bf'
        patch('M296 79 Q325 38 356 49 L355 54 L347 55 L333 71 L338 95 L316 98 L311 93Z',[316,41,323,95,'#230c21','#221023','#221123'])
        patch('M289 120 Q324 130 306 111 L330 114 Q334 139 357 133 L354 141 Q308 142 289 120Z',[319,111,320,141,'#23102a','#2f162e','#321831'])
        patch('M244 124 Q256 118 279 126 L274 130 L250 128Z','#2a1328')
        const fins=[
            [321.6,94,-1,'M298.5 77.8 C311 75 320 46 353 51 Q335 48 329 71 Q325 90 335 95 Q326 91 311 96 Q326 84 311 76Z',
            'M299 77 Q315 70 318 87 Q321 65 341 52 M316 95 Q331 78 329 68 Q323 84 333 93',
            'M315 79 L313 69 L319 75 L317 68 M321 75 L322 61 L327 66 M329 60 L336 54'],
            [314,108,1,'M292 122 C315 132 320 117 304 109 L328 114 Q319 140 352 136 C338 142 312 135 292 122Z',
            'M296 123 C308 131 318 123 313 112 Q320 128 327 133 M305 109 Q320 109 326 130 Q332 137 343 137',
            'M314 115 Q322 129 311 129 M314 121 L310 126 L316 123 M318 126 L324 133 L321 124']
        ]
        for(const [i,[x,y,k,fin,filigree,leaf]] of fins.entries()){
            const rudder=part('rudder'+i,x,y,{r:[0,13*k,23*k,7*k,-3*k,14*k,0],sy:[1,1.03,.83,.53,.84,1.09,1],delay:i*.064})
            skin(rudder,fin,[309,y,334,y+24*k,'#6e3b2a','#d2a77d','#442035','#301127','#a25b28'],brass,.51)
            detail(rudder,leaf,null,gold,.45)
            line(rudder,filigree,gold,.45)
        }
        const glass=[
            [238.2,88.7,26.05,12,'M212.7 86 C218 60 258 60 264 91Z'],
            [278,92.4,15.33,8.8,'M263 91 Q262 77 277 77 Q291 78 293 94Z'],
            [301.8,94.2,8.8,6.4,'M293 93 Q296 83 304 86 Q310 88 311 95Z']
        ]
        for(const [i,[x,y,w,lift,shape]] of glass.entries()){
            const set=[0,.56,1,.86,.98,.11,0]
            const delay=i*.085
            const floor=part('deck'+i,x,y,{sy:set.map(k=>.03+.97*k),delay})
            const dome=part('garden'+i,x,y,{y:set.map(k=>-lift*k),delay})
            const edge=(x-w)+' '+(y-w*.071),top=(x-w)+' '+(y-lift-w*.071),port=(x+w)+' '+(y+w*.071)
            paint(floor,`M${edge} L${top} L${x+w} ${y-lift+w*.071} L${port}Z`,[x-w,y,x+w,y,'#583224','#94562d','#3e2c2e','#572c1b','#a36940','#2e151d'])
            for(const ratio of [.3,.74]){
                let windows=''
                for(let a=x-w+1.5;a<x+w;a+=2.54)windows+=oval(a,y-ratio*lift+(a-x)*.071,.57,.84)
                paint(floor,windows,'#fdd388')
            }
            line(floor,`M${x-w} ${y-lift*.5-w*.071} L${x+w} ${y-lift*.5+w*.071}`,brass,.78)
            skin(dome,shape,[x-w,y-w,x+w,y,'#ffa656','#63412c','#303630','#2d2027'],gold,.42)
            for(const [p,r,q] of [[-.61,.14,.13],[-.07,.49,.24],[.48,.19,.17]]){
                const u=x+w*p,v=y-w*r
                detail(dome,`M${u} ${y-.41} L${u} ${v}`,null,brass,.61)
                detail(dome,oval(u,v,w*q,w*q*.81),[u,v-w*q,u,v+w*q,'#9cb01c','#435617','#133518'])
            }
            const towers=`M${x-.49*w} ${y-.5} L${x-.39*w} ${y-.33*w} L${x-.35*w} ${y-.18*w} L${x-.29*w} ${y-.25*w} L${x-.23*w} ${y-.57*w} L${x-.16*w} ${y-.22*w} L${x+.01*w} ${y-.28*w} L${x+.17*w} ${y-.13*w} L${x+.24*w} ${y-.29*w} L${x+.3*w} ${y-.13*w} L${x+.43*w} ${y+.11}Z`
            detail(dome,towers,[x,y-.44*w,x,y,rim,gold,'#84633e'],rim,.38)
            detail(dome,`M${x-w*.86} ${y-.27*w} Q${x-.51*w} ${y-.76*w} ${x-.19*w} ${y-.69*w}`,null,'#c6fff1c8',.61)
            detail(dome,oval(x-w*.32,y-.09*w,w*.024,w*.071)+oval(x-w*.12,y-.1*w,w*.036,w*.09)+oval(x+w*.03,y-.09*w,w*.034,w*.1),'#81471a')
            line(dome,`M${edge} L${port}`,gold,.76)
            line(null,`M${edge} L${port}`,brass,.77)
        }
        const core=part('engine',338,105,{sx:[1,1.29,.83,1.37,.66,1],sy:[1,.69,1.44,.88,1.22,1]})
        paint(core,'M337 101 L353 105 L337 109Z',[338,105,353,105,'#beffff','#6046c5f1','#001faade'])
        const ferry=part('tender',258,125,{x:[0,-6,-19,-31,-54,-62,-31,-3,0],y:[0,2,-5,-13,-15,-23,-35,-16,0],r:[0,-5,17,29,8,-22,26,14,0],sx:[1,.97,1.2,1.4,1.16,.72,.42,.61,1],sy:[1,.97,1.2,1.4,1.16,.72,.42,.61,1],a:[1,1,1,1,.92,.21,0,.63,1]})
        skin(ferry,'M250 124 Q256 121 267 125 L266 127Z',[257,123,257,128,rim,'#81351a','#321729'],gold,.38)
        line(ferry,'M256 124 L263 125',gold,.56)
        line(ferry,'M266 126 L279 129',[266,125,279,129,'#9dfcff','#0010b1fd'],.97)
    },
}
