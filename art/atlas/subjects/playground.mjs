// 拾趣。把玩具的轨迹与手、足的支点分开，按每一次触碰的时刻接回去。
function turn(x,y,u,v,r){
    const a=r*Math.PI/180
    return [x+(u-x)*Math.cos(a)-(v-y)*Math.sin(a),y+(u-x)*Math.sin(a)+(v-y)*Math.cos(a)]
}

// 非均匀的停顿、蓄势和收势。相连的关节共用这条时间曲线。
function motion(t,keys){
    for(let i=1;i<keys.length;i++){
        const [p,a]=keys[i-1],[q,b]=keys[i]
        if(q>=t){
            const u=Math.min(1,Math.max(0,(t-p)/(q-p)))
            return a+(b-a)*u*u*(3-2*u)
        }
    }
    return keys[keys.length-1][1]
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

function link(part,id,start,end,parent){
    const [x,y]=start(0),[u,v]=end(0)
    const theta=Math.atan2(v-y,u-x),d=Math.hypot(u-x,v-y)
    const span=t=>{
        const [a,b]=start(t),[c,e]=end(t),h=c-a,k=e-b
        return [Math.atan2(k*Math.cos(theta)-h*Math.sin(theta),h*Math.cos(theta)+k*Math.sin(theta))*180/Math.PI,Math.hypot(h,k)/d]
    }
    return part(id,x,y,{x:t=>start(t)[0]-x,y:t=>start(t)[1]-y,axis:theta*180/Math.PI,r:t=>span(t)[0],sx:t=>span(t)[1]},parent)
}

// 按落足点反推髋、膝和踝。支撑腿长度以原画为准，远腿从画面深处向前跑时按透视展开。
function step(part,id,[x,y,u,v,p,q],target,depth=()=>1,parent){
    const a=Math.hypot(u-x,v-y),b=Math.hypot(p-u,q-v)
    const sign=Math.sign((u-x)*(q-y)-(v-y)*(p-x))
    const bend=t=>{
        const [c,d]=target(t),h=c-x,k=d-y,l=Math.hypot(h,k)
        const m=Math.max(depth(t),l/(a+b))
        const dist=(l*l+(a*a-b*b)*m*m)/(2*l)
        const side=Math.sqrt(Math.max(0,a*a*m*m-dist*dist))*sign
        return [x+(dist*h+side*k)/l,y+(dist*k-side*h)/l]
    }
    const high=link(part,id+'thigh',()=>[x,y],bend,parent)
    const low=link(part,id+'shin',bend,target,parent)
    const foot=part(id+'shoe',p,q,{x:t=>target(t)[0]-p,y:t=>target(t)[1]-q,r:t=>target(t)[2]??0},parent)
    return [high,low,foot]
}

export default {
    vttossvase({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('先屈肘收矢，出手时袖口轻轻一荡。竹矢在空中翻转，点中壶口又弹了一下。','敛袖瞄准','指尖送矢','叮然入壶',[.162,.449,.668])
        const tea='#ac5e37',paper='#eed1ae',gold='#efb14a',cream='#ffeaca',red='#99250f',ink='#38322a'
        const white=[276,69,289,87,'#cf9971','#ffeccd','#faf0dd','#d6ac8d','#ac663f']
        const sleeve=[293,64,300,81,'#ed9b4e','#c52d19','#7d190c','#a42d14']
        const arm=[262,61,270,55,'#d6885e','#f6c5a1','#ffdfc5','#e4a67d']
        patch('M233 49 L255 46 L260 44 L282 43 L283 46 L266 49 L265 57 L277 69 L284 68 L287 76 L280 87 L270 78 L253 54 L233 53Z',paper,-112,0)
        patch('M269 77 L286 66 L295 64 L297 86 L296 89 L287 92 L271 91Z',paper,-138,0)
        patch('M326 34 L331 34 L331 52 L326 52Z',[328,34,328,52,'#ecc59f',paper,paper],-133,0)
        const reach=t=>motion(t,[[0,0],[.163,-5],[.347,15],[.462,10],[.64,4],[.774,-2],[.935,0],[1,0]])
        const fore=t=>motion(t,[[0,0],[.162,21],[.347,-33],[.431,-44],[.621,-21],[.815,3],[.936,0],[1,0]])
        const wrist=t=>motion(t,[[0,0],[.166,7],[.347,8],[.446,-31],[.622,-13],[.805,6],[.936,0],[1,0]])
        const cast=t=>{
            const [u,v]=turn(302,63,278,77,reach(t)),[m,n]=turn(278,77,261,58,fore(t)),[x,y]=turn(261,58,258,48,wrist(t))
            return [x+m-261+u-278,y+n-58+v-77,wrist(t)]
        }
        const upper=part('shoulder',302,63,{r:reach})
        const elbow=part('elbow',278,77,{r:t=>fore(t)-reach(t)},upper)
        const hand=part('hand',261,58,{r:t=>wrist(t)-fore(t)},elbow)
        const fingers=part('fingers',261,52,{r:[[0,0],[.312,0],[.376,38],[.431,53],[.778,15],[.913,0],[1,0]]},hand)
        const cuff=part('cuff',282,75,{r:[0,-2,-6,6,11,-4,3,-4,1,0],delay:.05},upper)
        const hairpin=part('tassel',328,34,{r:[0,-4,6,10,-8,5,-4,3,-1,0],delay:.08})
        const [x0,y0]=cast(.347)
        const fly=t=>{
            if(t<=.347||t>=.854)return cast(t)
            if(t<.641){
                const u=(t-.347)/.294
                return [x0+(216.54-x0)*u,y0-75*u+(179-y0)*u*u,8-91*u*u*(3-2*u)]
            }
            return [216.54,motion(t,[[.641,104],[.673,112],[.708,108],[.812,134]]),motion(t,[[.641,-83],[.678,-79],[.721,-86],[.812,-83]])]
        }
        const dart=part('shaft',258,48,{x:t=>fly(t)[0]-258,y:t=>fly(t)[1]-48,r:t=>fly(t)[2],a:[[0,1],[.726,1],[.811,0],[.88,0],[.972,1],[1,1]]})
        skin(hairpin,'M326.8 34 L329 34 L330.5 50.7 L326.7 50.3Z',[327,34,328.5,47,'#e19a39',cream,'#efa93c'])
        detail(hairpin,'M327.2 34 L327.7 49 M328.6 34 L329.2 48',null,tea,.22)
        detail(hairpin,oval(327.7,49.7,.75)+oval(329.5,49.9,.48),'#75a08e',gold,.34)
        skin(upper,'M306 56 Q296 61 293 64 L285 68 Q283 74 286 89 Q296 91 300 76 L303 68Z',sleeve,'#9e3016',.3)
        detail(upper,'M290 68 Q295 70 297 73 L292 72 M297 63 L302 62 L299 69 L297 67 L298 65 M298 61 Q299 65 303 65 M291 79 L294 83',null,gold,.54)
        skin(cuff,'M272 78 Q275 70 279 69 Q284 68 285 66 Q293 65 294 78 Q292 89 287 91 Q280 89 277 88 Q272 87 272 78Z',white,tea,.23)
        detail(cuff,'M283 68 Q294 71 287 90 Q293 90 294 76 Q291 64 283 68Z M280 80 Q275 84 275 75 Q271 94 282 85Z',red)
        detail(cuff,'M282 68 Q290 79 282 89 M280 71 Q289 76 281 86 M284 68 Q294 74 287 85',null,tea,.47)
        skin(elbow,'M258 55 L264 55 Q267 62 278 70 Q281 74 279 81 Q276 84 268 72 L259 59Z',arm,tea,.24)
        detail(elbow,'M264 59 Q269 68 278 73',null,'#ffe3c8',.8)
        skin(hand,'M258 57 L257 53 L258 50 L261 47 Q266 47 264 59Z',arm,tea,.26)
        paint(fingers,'M261 52 Q258 54 257 53 Q254 52 255 50 L258 48 L259 48 L257 50 Q258 50 261 49Z',arm,tea,.24)
        line(fingers,'M255.4 50.7 L258 49.4 M255.7 52 L258 50.7 M257 53 L258 52',tea,.24)
        const stick=[257,47.22,257.21,49.04,'#f6b972','#cb4121','#8d140c','#4f1008']
        paint(dart,'M234 50 L281.6 44.3 L281.7 45.6 L234.2 51.4Z',stick,'#77311a',.2)
        line(dart,'M237 49.9 L280 44.8','#ffc999',.19)
        paint(dart,'M234 50.1 L240 49.4 L240 50.7 L234 51.4Z M276 45 L281.4 44.3 L281.5 45.6 L276.1 46.2Z',[237,49,237,52,cream,gold,'#90460d'],tea,.25)
        paint(hand,'M264 52 Q264 49 261 46 Q260 44.8 257 46 L255.4 46.6 Q255.5 47.6 257 47 L259 47 Q258 48 257.5 47.6 Q257.1 48.1 259 49.1 Q260.6 52 261 54Z',arm,tea,.23)
        line(hand,'M257.8 47.8 L259.8 47.1 L262 48.8',tea,.24)
        const rim=part('rim',216.5,127,{r:[[0,0],[.628,0],[.661,1.6],[.689,-1],[.73,.59],[.756,0],[1,0]]})
        skin(rim,'M206.6 127.5 Q216.3 130.2 226.9 127.5 Q222 134 222.3 159 L211 159 Q211 134 206.6 127.5Z',[211,141,222,141,ink,'#51523a','#806b3b','#454d36','#333426'],ink,.28)
        detail(rim,'M207 128 Q216 130 226 128 M209 131 Q216 133 224 131 M210 132 Q216 134 223 132 M211 152 Q216 153 222 152',null,'#dba551',.49)
        detail(rim,'M216 150 L216 135 L214 137 L216 138 L218 137 L216 135 M214 140 L212.4 138 L213 144 L215 147 M218 140 L220 138 L219.5 144 L217 147',null,'#b78b49',.38)
    },

    vthooprun({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('男孩交替蹬地，手腕微微一转，把铁环扶回正轨。细钩贴着环缘走，身后两角红领巾翻出一层亮红。','前脚蹬地','铁环赶步','迎风腾空',[.139,.493,.829])
        const air=[230,58,266,173,'#bdebc6','#b9e8c2','#bceac4']
        const ink='#273345',lace='#faf3dd',blue='#445d91',red='#b01e0e',shadow='#476fa2'
        const shorts=[272,126,300,136,'#1f3350','#4d6fa8','#273a64','#15284b']
        const thigh=[267,140,280,149,'#c25a2e','#ff995d','#ffca82','#e17a42','#b2461e']
        const sock=[244,178,253,190,'#fff6dd','#f5ecdc','#bfb7b5','#eee0c2','#ba9362']
        const flesh=[270,89,266,100,'#ffc46d','#f88e4a','#db632f','#a74621']
        const scarlet=[281,77,292,83,'#b61c12','#f34313','#c41e06','#8b1709']
        const tee=[278,92,297,119,'#fff5d9','#fffbef','#dadee0','#c8c8cf','#f5e7cd']
        patch('M239 95 L248 56 L280 55 L294 63 L328 62 L330 90 L327 122 L298 123 L265 122 L222 136 L222 126 L237 113Z',air,-177,0)
        patch('M245 111 L306 105 L340 119 L339 146 L317 146 L307 155 L280 155 L258 184 L241 184Z',air,-211,0)
        patch('M244 174 L262 175 L253 197 L229 194 L229 180Z',[242,180,244,197,'#bdedcc','#b9e9c4','#f7e6c9','#fce7bc','#a09ba1'],-155,7)
        patch('M196 152 L225 126 L233 128 L201 158Z',air,-119,0)
        patch('M146 170 Q147 137 177 138 Q206 138 206 173 L202 189.2 L149 192Z',air,-100,0)
        patch('M149 190.7 L204 188.2 L196 201 L155 201Z',[176,189,176,200,'#f0d8af','#fff0d2','#f9dcaa','#fbe8c5'],-76,3)
        line(null,'M134 201 Q164 198 188 198 L211 195 M223 197 L253 196 L264 193',shadow,.82)
        const bob=t=>3.7*Math.sin(Math.PI*4*t)
        const trunk=part('trunk',289,122,{y:bob})
        const head=part('head',271,87,{r:t=>3.5*Math.sin(4*Math.PI*t)},trunk)
        const scarf=part('scarf',278,82,{r:[0,6,9,5,-7,-8,-4,5,9,2,-4,-6,0]},trunk)
        const tip=part('tip',298,73,{r:[0,-9,-5,10,13,5,-14,-6,3,0],delay:.037},scarf)
        const tail=part('tail',281,81,{r:[0,-5,-8,1,8,4,-3,-6,-7,1,8,4,0],delay:.048},trunk)
        const far=part('swing',285,89,{r:t=>43*Math.sin(Math.PI*t)**2},trunk)
        const bend=part('bend',306,89,{r:t=>31*Math.sin(Math.PI*t)**2,delay:.033},far)
        const stride=t=>motion(t,[[0,0],[.213,1],[.5,0],[.751,-1],[1,0]])
        const shift=t=>-2.83*stride(t)
        const ring=part('ring',176.45,170.2,{x:shift,y:t=>.19*stride(t),r:13,sx:.9})
        const tire=part('tire',176.45,170.2,{r:t=>-720*t},ring)
        const hook=t=>[199.9+shift(t),151.7+.19*stride(t)]
        const palm=t=>{
            const [x,y]=turn(199.9,151.7,230.3,127.1,10*Math.sin(Math.PI*t)**2+2.5*stride(t))
            return [x+shift(t),y+.19*stride(t)]
        }
        const rod=link(part,'rail',hook,palm)
        const target=t=>{
            const [x,y]=palm(t)
            return [x,y-bob(t),11*Math.sin(Math.PI*t)**2]
        }
        const [upper,lower,grip]=step(part,'reach',[266,95,251,111,230.3,127.1],target,()=>1,trunk)
        const pass=(t,x,y,angle)=>[motion(t,x),motion(t,y)-bob(t),motion(t,angle)]
        const front=t=>pass(t,
            [[0,253],[.11,275],[.25,304],[.365,317],[.505,314],[.69,284],[.877,250],[1,253]],
            [[0,181],[.113,184],[.225,178],[.41,144],[.53,145],[.705,155],[.86,164],[1,181]],
            [[0,0],[.13,-19],[.25,-42],[.419,-116],[.544,-95],[.82,-22],[.942,3],[1,0]])
        const rear=t=>pass(t,
            [[0,323],[.21,286],[.429,254],[.495,257],[.612,275],[.78,308],[.926,320],[1,323]],
            [[0,134],[.18,153],[.424,167],[.519,185],[.627,187],[.774,169],[.941,134],[1,134]],
            [[0,0],[.16,68],[.376,138],[.511,137],[.626,120],[.812,62],[.963,2],[1,0]])
        const [hip,knee,shoe]=step(part,'front',[289,127,267,151,253,181],front,()=>1,trunk)
        const [thighFar,legFar,footFar]=step(part,'rear',[293,126,304,148,323,134],rear,t=>1+.29*Math.sin(Math.PI*t)**2,trunk)
        const shade=part('shade',250,196,{x:t=>front(t)[0]-253,sx:[1,.85,.48,.31,.35,.57,1],a:[.82,.75,.31,.12,.2,.41,.82]})
        paint(shade,oval(248,195.6,15,1.49),'#aa406188')
        const echo=part('echo',253,194,{x:t=>rear(t)[0]-253,sx:[.3,.48,.96,.87,.42,.3],a:[0,.1,.68,.86,.12,0]})
        paint(echo,oval(248,194.6,16,1.44),'#bb476895')
        line(tire,oval(176.45,170.2,28.66),'#483424',1.36)
        line(tire,oval(176.45,170.2,28.65),[147,151,204,178,'#f3d1a4','#6c5842','#704326','#8e989e','#37251c'],.84)
        line(tire,'M151.4 156.3 Q154.3 151 158.9 147.6 M198.5 188.6 Q200.7 185.7 202.1 182.6 M148.1 165.8 L148.7 162.6',lace,.87)
        line(tire,'M177 141.1 L177 142.3 M178.5 141.1 L178.5 142.1 M187 197 L187 196','#f4ac45',.78)
        line(rod,'M200 149.3 Q195 150.2 198.3 154.2 Q202.8 156 203 151 L235.8 123.9','#3d2928',1.18)
        line(rod,'M200 149.4 Q197 150 197.8 152.7 M203 151 L235.8 123.9','#aec1c7',.46)
        skin(thighFar,'M286 132 L300 132 L308 147 Q307 154 301 152 L289 142Z',thigh)
        skin(legFar,'M301 148 Q302 152 306 152 Q319 138 325 136 L321 130 Q310 137 301 148Z',[306,138,314,146,'#ffa869','#ec8344','#be4e2c'])
        skin(thighFar,'M291 123 L299 122 L306 132 L303 138 L291 142 L288 135Z',shorts)
        detail(thighFar,'M290 135 L302 128 L299 136 L290 140Z',ink)
        skin(footFar,'M318 132 L323 129 Q323 125 326 123 Q330 122 336 133 Q340 140 334 141 L326 136 L321 138Z',sock,'#bd8a56',.27)
        detail(footFar,'M324 125 Q326 133 332 136 L327 134 M320 131 L323 134 M327 125 Q336 137 335 140',null,'#a77a55',.73)
        skin(knee,'M261 149 Q257 166 252 176 L258 180 Q268 165 271 151Z',[257,161,267,165,'#d35d2f','#ffb374','#f4a15d','#b7592e'])
        skin(hip,'M277 131 L262 148 Q259 155 267 155 L291 136 L291 130Z',thigh)
        detail(hip,'M278 135 L269 147 L266 149',null,'#ffcd8d',1.28)
        skin(shoe,'M253 175 L260 179 L255 187 L252 196 Q244 195 232 184 Q231 179 238 181 L247 182 L251 180Z',sock,'#b97d51',.22)
        detail(shoe,'M233 183 Q240 189 253 193 L252 196 Q241 192 233 185Z','#a77954')
        detail(shoe,'M240 184 L248 188 L249 184 L253 187 L255 183 M255 177 L253 180 M257 178 L255 181',null,'#8a746a',.61)
        detail(shoe,'M239 181 L243 185 M241 181 L245 185 M244 181 L247 186',null,lace,.8)
        paint(trunk,'M276 131 L278.5 119 L296 116 L301 127 L297 136 L282 136Z',shorts)
        paint(hip,'M276 127 L282 118 L292 119 L295 132 L289 142 L281 138 L273 134Z',shorts)
        skin(hip,'M282 121 Q275 131 273 134 Q283 137 291 144 Q303 134 301 122 L298 115Z',shorts)
        detail(hip,'M275 132 Q284 134 293 140 M298 120 L289 136 M279 127 L291 124 L283 130',null,'#6980a4',.64)
        skin(trunk,'M278 118 L284 113 L299 112 L302 125 L299 131 L288 130 L277 125Z',shorts)
        detail(trunk,'M281 121 L296 119 M283 124 L290 120 M292 125 L298 121',null,blue,.67)
        const tan=[246,108,254,118,'#ec9758','#ffc87f','#ed8245','#b75833']
        skin(upper,'M257 101 L247 109 L251 114 L265 104Z',tan)
        skin(lower,'M249 109 L234 121 L230 124 L233 128 L254 112Z',tan)
        detail(lower,'M235 123 L249 111',null,'#ffce8c',.86)
        skin(grip,'M235 120 L237 124 L233 129 L226 132 L225 130 L228 124Z',[229,124,234,131,'#ffbc68','#e48045','#bd602d'],'#af502e',.3)
        detail(grip,'M227 131 L229 127 M229 131 L231 128 M232 129 L233 127',null,'#974124',.52)
        skin(upper,'M267 89 L253 103 L264 109 L273 101Z',tee)
        detail(upper,'M256 102 L265 106 M260 101 L264 103',null,'#c4b9ac',.69)
        skin(trunk,'M265 91 Q278 78 287 82 L295 94 L302 109 L299 113 Q284 117 276 119 L269 104Z',tee)
        detail(trunk,'M291 89 L294 109 L281 115 L290 111 L283 110 L291 106 L286 98Z M268 94 L277 107 L279 116Z','#bbc1cf')
        detail(trunk,'M282 113 L298 105 M289 107 L293 103 M273 96 L281 110',null,'#fff8eb',.89)
        skin(far,'M298 85 L309 87 L311 91 L297 93Z',[302,86,303,93,'#ffb365','#e87b44'])
        skin(bend,'M304 91 Q311 97 316 106 Q314 111 320 114 Q325 112 324 107 L321 104 Q314 90 309 87Z',[320,94,312,101,'#ffcd88','#ff964f','#c24a23'])
        detail(bend,'M317 109 L319 112 M319 108 L321 112 M321 108 L323 110',null,'#9b4425',.46)
        skin(far,'M281 83 L288 82 L303 85 L300 96 L289 94 L284 91Z',tee)
        detail(far,'M285 86 L298 95 L295 91 L301 91 L296 86 L289 89Z','#dfdbd0')
        skin(head,'M267 86 L261 87 L260 84 L257 83 L257 81 L254 79 L256 76 L255 68 Q265 58 278 68 L276 80 L279 85 L271 91Z',flesh)
        skin(head,'M254 70 L252 66 L254 66 Q258 58 272 58 L274 56 L275 58 L281 61 L279 62 L283 69 L281 68 L278 78 L276 81 L272 77 L272 73 L267 75 L260 66Z',[268,61,271,76,'#413d35','#1e1f25','#242432','#503027'])
        detail(head,'M255 69 Q259 63 271 63 L263 66 L269 62 L275 67 L273 61 L278 64 M280 65 L279 73',null,'#66625b',.72)
        detail(head,'M256 74 L258 73 L260 74 L257 74 L258 75Z M257 81 L261 80 L259 84Z',ink)
        detail(head,'M257.6 81.2 L260.4 80.6',null,lace,.78)
        detail(head,oval(270,74,1.59,2.16),'#ef9049','#efae75',.52)
        skin(tail,'M276 82 Q302 73 312 77 Q320 79 326 84 Q319 80 307 81 Q292 82 276 83Z',scarlet)
        detail(tail,'M279 82 Q299 78 312 79 L300 81Z',red)
        skin(scarf,'M270 91 L279 80 Q291 75 299 70 L302 73 L288 79 L274 92Z',scarlet)
        skin(tip,'M293 74 Q301 67 307 69 L317 65 L308 72 L296 73 L291 77Z',scarlet)
        line(tip,'M298 72 L306 70 L312 69','#f86527',.57)
        skin(trunk,'M267 87 L271 91 L279 83 L273 93 L287 102 L280 100 L282 106 L271 97 L266 93Z',scarlet)
        detail(trunk,'M270 93 L271 91 L273 93 L272 95 L270 94Z','#ff6f20')
    },

    vtpingpong({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('掌心一托，小球升到路灯下。拍面在球落下的一刻侧转摩擦，球擦台弹起，橙色倒影也从桌面滑了过去。','抛球引拍','腕部发力','擦台弹起',[.316,.493,.692])
        const navy='#011c5e',edge='#271332',black='#080d2b',cream='#ffefc8',light='#ffb568',orange='#f45a15'
        const red=[193,111,201,135,'#ff4008','#d72806','#be1e0a']
        const arm=[203,162,198,176,'#ffde9e','#ff9e53','#ff8746','#f26a26']
        const hand=[213,132,214,149,'#fff2c6','#ffac65','#ff7331','#af3011']
        patch('M223 133 L236 143 L259 150 L251 181 L198 184 L160 163 L162 154 L175 152 L175 140 L194 140Z',navy,-149,0)
        patch('M178 119 Q183 98 205 106 L217 116 L217 131 L226 131 L233 137 L231 156 L197 152 L179 130Z',navy,-138,0)
        patch('M160 161 L216 136 L235 151 L242 144 L259 151 L270 161 L287 161 L266 196 L256 201 L236 194 L196 169 L161 164Z',navy,-136,0)
        patch('M282 81 L314 77 L333 88 L331 117 L307 112 L288 104Z',[292,79,323,104,'#413357','#2a2c5c','#172354','#071849'])
        const hair=part('hair',285,87,{r:[0,4,6,3,-4,-9,-7,2,7,1,-4,0],delay:.048})
        skin(hair,'M278 73 Q292 84 308 81 Q327 77 332 95 Q324 83 312 87 Q327 93 326 110 Q324 98 316 99 Q325 114 315 116 Q321 105 311 100 Q316 111 290 104 Q284 102 279 95Z',[287,93,309,80,black,'#081033','#112468','#0b122e'],edge,.3)
        detail(hair,'M281 79 Q296 86 309 82 Q326 80 331 93 M304 87 Q326 94 319 111 M286 95 Q293 107 311 105',null,'#ff650f',.65)
        detail(hair,'M286 83 Q290 92 308 97 M294 86 Q316 90 319 103 M288 93 Q294 101 305 102',null,'#172253',.86)
        const draw=t=>motion(t,[[0,0],[.218,-6],[.345,-10],[.467,-14],[.509,-7],[.575,10],[.655,2],[.741,-3],[.823,-3],[1,0]])
        const stroke=t=>motion(t,[[0,0],[.188,7],[.344,3],[.419,-9],[.493,-34],[.568,-42],[.703,-18],[.863,4],[1,0]])
        const snap=t=>motion(t,[[0,0],[.226,7],[.345,2],[.424,-8],[.493,-51],[.559,-71],[.62,-46],[.79,-11],[.9,4],[1,0]])
        const shoulder=part('back',250,142,{r:draw})
        const elbow=part('elbow',241,162,{r:t=>stroke(t)-draw(t)},shoulder)
        const grip=part('grip',216.5,141.2,{r:t=>snap(t)-stroke(t)},elbow)
        const blade=part('bat',211,135,{axis:-39,sx:[[0,1],[.25,.84],[.386,.92],[.51,.49],[.678,.76],[.862,.91],[1,1]]},grip)
        skin(shoulder,'M244 142 L259 149 Q250 170 243 172 L236 166 L240 153Z',[240,146,251,150,'#ffd699','#fa813d','#e8541d'],edge,.37)
        detail(shoulder,'M243 144 L240 161 L239 155Z',cream)
        skin(elbow,'M222 136 Q233 150 241 153 Q249 165 243 172 Q236 173 223 151 L218 146Z',[224,153,235,144,'#ff6e2e','#ff9850','#ffe0a1'],edge,.34)
        detail(elbow,'M223 139 L232 152 L243 158 L237 151Z',cream)
        detail(elbow,'M239 154 Q245 157 245 165 Q243 158 239 154Z','#9c2111')
        skin(null,'M244 131 Q247 134 253 139 L262 150 Q248 151 242 141Z',[247,137,260,149,'#eb410d','#611320','#130d29'],edge,.28)
        skin(grip,'M208 134 Q210 131 220 133 Q226 134 226 144 L222 150 L214 149 L207 140Z',hand,edge,.3)
        paint(grip,'M204 134 L210 130 L225 151 L221.5 154Z','#151128',black,.43)
        line(grip,'M210 132 L223 151 M207 136 L220.8 153','#d96122',.43)
        skin(blade,'M184 114 Q191 100 204 108 Q217 115 215 126 Q211 132 203 137 Q192 139 185 129 Q181 122 184 114Z',red,edge,.32)
        line(blade,'M214.5 119 Q210.5 107.5 198.5 106 Q184 106 183.5 120 Q183 138 202 137',cream,.51)
        detail(blade,'M207 111 Q215 119 214 126 L204 135 L209 126Z','#de290b')
        skin(grip,'M212 138 Q214 132 219 134 L224 136 L225 141 Q221 140 217 137 Q212 141 212 138Z',hand,edge,.23)
        skin(grip,'M206.5 136 L211 138 Q218 137 219 140 Q222 141 221 146 Q215 153 210 147 Q207 145 208 141 Q206 140 206.5 136Z',hand,edge,.31)
        detail(grip,'M207 140 Q215 142 219 139 M208 143 Q214 145 221 142 M210 146 Q215 147 220 144',null,edge,.39)
        const lift=part('guide',274,156,{r:[[0,0],[.151,6.2],[.365,-13],[.497,-17],[.684,-9],[.807,2.9],[.9,-2],[1,0]]})
        const flat=part('level',255.5,187,{r:[[0,0],[.173,1.7],[.329,-1],[.488,-5],[.706,-3],[.836,3],[.904,1],[1,0]]},lift)
        const palm=part('palm',203,164,{r:[[0,0],[.14,6],[.219,13],[.337,3],[.51,-1],[.66,9],[.82,-2],[1,0]]},flat)
        skin(lift,'M266 154 L287 157 Q270 190 257 198 Q248 200 246 190 L253 179Z',[256,178,272,188,'#ffdfa1','#ffa259','#ff9152','#ed611e'],edge,.28)
        detail(lift,'M267 155 L271 155 L255 183 L251 183Z',cream)
        detail(lift,'M261 195 L285 160 Q274 185 261 195Z',orange)
        skin(flat,'M201 159 Q228 175 254 179 Q267 189 257 198 Q242 199 198 167Z',arm)
        detail(flat,'M204 162 Q228 175 254 179 L256 183 Q231 180 204 162Z',cream)
        detail(flat,'M212 174 Q255 199 262 191 L256 198 Q246 197 212 174Z','#f36a22')
        skin(palm,'M164 162 Q164 157 185 159 Q188 152 201 157 L207 163 L203 169 Q196 167 186 167Z',[187,155,185,167,cream,'#ff974b','#f6681b'],edge,.26)
        detail(palm,'M165 161 L177 162 L187 166 M169 159 L185 162 L198 162 M187 159 L196 161 L200 163 M188 156 L189 159',null,'#ad3211',.42)
        skin(null,'M266 151 L282 149 L296 160 L297 162 Q281 158 265 156.4Z',[268,151,289,160,'#f24308','#db2007','#9b1613'],edge,.23)
        const blink=part('blink',231,106,{a:[[0,0],[.605,0],[.625,1],[.648,.9],[.68,0],[1,0]]})
        paint(blink,'M228 105 Q231 105 235 105 L234 109 L229 109Z','#ff9955')
        line(blink,'M228.5 106 Q231 108 234.5 105.8',black,.68)
        const fly=t=>{
            if(t<.148)return [182.65+2.6*(t/.148)**2,150.39-12*(t/.148)**2]
            if(t<.493){
                const u=(t-.148)/.345
                return [185.25-3.68*u,138.39-261*u+281.8*u*u]
            }
            if(t<.684){
                const u=(t-.493)/.191
                return [181.57-59.57*u,159.19+34*u+20*u*u]
            }
            if(t<.881){
                const u=(t-.684)/.197
                return [122-102*u,213.19-98*u+55*u*u]
            }
            if(t<.91)return [20-379*(t-.881),170.19+(t-.881)*60]
            return [182.65,150.39]
        }
        const ball=part('ball',182.65,150.39,{x:t=>fly(t)[0]-182.65,y:t=>fly(t)[1]-150.39,a:[[0,1],[.865,1],[.889,0],[.931,0],[.996,1],[1,1]],sy:[[0,1],[.66,1],[.684,.81],[.711,1],[1,1]]})
        paint(ball,oval(182.65,150.39,4.09),[182,146.4,183,154.4,cream,'#fffde4','#ffcb94','#ff8545'],cream,.28)
        paint(ball,oval(181.52,148.65,1.35,.89),'#fff9d9')
        const reflection=part('reflection',121,220,{x:t=>fly(t)[0]-121,sx:[.8,1,1,.97,.76,1.39,1.1,.8],a:[[0,0],[.565,0],[.659,.29],[.684,1],[.746,.2],[.803,0],[1,0]]})
        paint(reflection,oval(121,220,6.5,1.9),'#ffb663')
        line(reflection,'M116 223 L125 223 M119 225 L123 225','#baffab6e',.67)
    },

    vtbamboofly({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('两掌错开轻轻一搓，竹蜻蜓转着钻进叶影里。小姑娘仰眼追着它，等它摇摇晃晃落回手心。','搓动竹柄','旋入叶影','伸手接住',[.176,.521,.836])
        const light='#fff7c3',wood='#9c5314',brown='#b76934',pink='#ef9667'
        const sky=[199,82,255,141,'#f6f7bc','#f1f4b9','#eff3b7','#eaf1b6']
        const palm=[221,131,236,153,'#ffc39c','#f5ae7d','#ffc991','#ea975e']
        const warm=[243,136,239,165,'#ed9963','#ffc899','#ffdaae','#f4ae73']
        const rod=[226,95,229,95,'#88400d','#ffb73d','#ffe18d','#d18316','#ac540c']
        patch('M188 82 Q193 77 222 79 Q230 79 259 75 Q268 78 262 84 L233 85 L189 87Z',sky,-128,0)
        patch('M224 78 L231 77 L232 127 L237 130 L231 148 L224 132Z',sky,-119,0)
        patch('M217 131 L220 120 L236 120 L247 135 L251 161 L256 170 L247 180 L239 173 L224 177Z',sky,-138,0)
        const left=part('left',230,174,{r:[[0,0],[.085,-4],[.198,5.5],[.367,-8],[.528,-10],[.736,-4],[.874,-1],[1,0]]})
        const far=part('far',231,162,{r:[[0,0],[.085,-3],[.189,3.2],[.349,-11],[.53,-14],[.683,-7],[.851,-3],[1,0]]},left)
        const right=part('right',251,174,{r:[[0,0],[.092,4.8],[.192,-5.6],[.371,9],[.61,8.3],[.802,3.5],[.907,2],[1,0]]})
        const near=part('near',241.5,160,{r:[[0,0],[.071,1.4],[.169,-1.9],[.386,12],[.55,9],[.684,5],[.854,1.9],[1,0]]},right)
        skin(left,'M226 159 L236 159 L238 176 Q231 184 223 178Z',palm)
        paint(far,'M223 125 Q223 122 225 123 L227 132 L228 124 Q230 121 231 125 L233 136 L237 133 Q240 133 238 138 L236 151 L237 164 L227 166 L223 150Z',palm)
        skin(far,'M221 125 Q220 120 224 122 L228 129 L228 146 L229 158 L228 164 L222 151 L219 133 L221 133Z',palm)
        line(far,'M227 132 L228 124 Q230 121 231 125 L233 136 L237 133 Q240 133 238 138 L236 151 L237 161 M233 136 L233 143 M229 146 Q232 147 233 153 M222 147 Q224 158 227 163','#cc8052',.39)
        line(far,'M229 125 L230.2 132 M230 140 L231 144','#ffd5a1',.61)
        detail(far,'M221 126 L225 143 M224 123 L229 142 M220 133 L223 147 M229 146 Q225 151 225 157 M226 144 L231 140',null,'#cf734c',.4)
        line(far,'M227 132 L228 124 Q230 121 231 125 L233 136 L237 133 Q240 133 238 138 L236 151 L237 161 M233 136 L233 143 M229 146 Q232 147 233 153 M222 147 Q224 158 227 163','#cc8052',.39)
        line(far,'M229 125 L230.2 132 M230 140 L231 144','#ffd5a1',.61)
        detail(far,'M221 126 L222 128 M220 134 L220.5 136 M223 122 L224 124',null,'#ffe7ca',.74)
        skin(null,'M222 173 Q224 183 233 180 L238 175 L238 181 Q230 189 221 181Z',[223,178,236,183,'#d9d888','#8ca566','#c2c883','#95ae6e'])
        detail(null,'M223 178 L223 181 M226 180 L226 183 M229 181 L229 184 M233 181 L233 182',null,'#768b4e',.53)
        const hop=part('hop',227.9,81.5,{
            x:[[0,0],[.149,.4],[.291,-4.62],[.505,-9.48],[.69,-4.24],[.822,1.42],[.915,0],[1,0]],
            y:[[0,0],[.137,-1.5],[.245,-23.1],[.432,-59.5],[.521,-63.7],[.616,-60],[.743,-37],[.88,0],[.904,1.13],[.942,-.5],[1,0]],
            r:[[0,0],[.126,-.5],[.207,-4],[.319,1.3],[.507,5.5],[.649,-3.2],[.744,-4.1],[.839,1.71],[.892,-.8],[1,0]]
        })
        paint(hop,'M226.7 81 L229 81 L231.3 151 Q230.2 153 229.2 151Z',rod,wood,.27)
        line(hop,'M227.6 84 L229.84 150','#f5cb6f',.46)
        line(hop,'M228 112 L230 112 M228 113 L230 113 M228 138 L230.5 138',wood,.37)
        // 以倾斜椭圆投影旋翼盘，竹片远端小幅上下交替，轴心始终扣在握杆上。
        const disc=part('disc',227.9,81.5,{r:-3.65,sy:.178},hop)
        const rotor=part('rotor',227.9,81.5,{r:[[0,0],[.082,-31],[.175,115],[.429,1360],[.647,2222],[.836,2798],[.903,2880],[1,2880]]},disc)
        const bamboo=[225,67,227,96,'#e59a33','#ffe18b','#f6c364','#eca333','#ac5d1a']
        paint(rotor,'M228 78 Q191 47 190.7 83 Q191 109 228 85 Q264 111 264.2 78 Q263 51 228 78Z',bamboo,wood,.59)
        line(rotor,'M192 78 Q199 63 225 79 M232 79 Q250 69 261 74','#fff4c6',2.14)
        line(rotor,'M193 87 Q205 94 222 85 M232 85 Q252 95 262 84 M230 83 L257 80 M200 84 L226 83','#c17921',1.36)
        const hub=part('hub',227.9,81.5,{r:[0,2,-7,8,-2,0]},hop)
        skin(hub,'M225 79 L230 79 L230.3 84 L225.4 84Z',[225,79,230,85,'#b15c0a','#d68d2f','#663810'],wood,.27)
        line(hub,'M225.7 79.8 L229.6 83.4 M225.7 83.6 L229.4 79.8',light,.32)
        skin(right,'M237 157 L247 157 L256 170 L245 181 L238 168Z',warm)
        skin(near,'M228.5 135 Q229 132 231 134 L230 127 Q230 125 231 126 L232 123 Q234 122 235 125 Q238 122 242 139 Q242 134 245 135 L247 152 L247 161 L238 165 Q230 158 228.5 135Z',warm)
        line(near,'M238 164 Q230 158 228.5 135 Q229 132 231 134 L230 127 Q230 125 231 126 L232 123 Q234 122 235 125 Q238 122 242 139 Q242 134 245 135 L247 152 L247 160','#be7747',.29)
        detail(near,'M231 134 L234 146 M231 127 L236 143 M234 124 L239 141 M236 125 L242 141 M242 139 L245 147',null,'#e1844e',.48)
        detail(near,oval(233.4,124.9,.78,1.2)+oval(231.6,127.7,.84,1)+oval(229.8,135.2,.78,1.31),'#ffdabe','#e49670',.21)
        skin(null,'M244 180 Q248 171 255 169 L260 172 L247 185Z',[245,180,254,174,'#6e9758','#cfcc83','#759560','#dce7ab'])
        detail(null,'M245 180 Q250 173 254 171 M248 178 L250 180 M251 175 L253 178',null,'#ebebbb',.63)
        const eyes=part('eyes',291,106,{x:[0,0,.23,-.36,-.11,.11,0],y:[0,-.21,-.68,-1.03,-.51,-.28,0]})
        skin(eyes,oval(282.4,104.45,2.59,1.67)+oval(298.4,106.7,2.86,1.96),'#433626','#3b1e13',.22)
        paint(eyes,oval(281.7,104.1,.58)+oval(297.6,105.98,.64),'#fff5cd')
        detail(eyes,oval(283.5,105.3,.48)+oval(299.6,107.3,.53),'#976e39')
    },

    vtcuju({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('靴尖连颠两次，皮鞠先高后低地落回脚边。屈膝卸力，双臂压住重心，绣带与发梢慢半拍才回落。','靴尖挑鞠','收膝接球','再起一脚',[.209,.496,.613])
        const sky=[203,67,318,75,'#6f0106','#660105','#620105','#640005']
        const gold='#f9bd54',cream='#fff1bb',black='#170e0e',rust='#952010',brown='#8c4a20'
        const blue=[315,58,307,77,'#506080','#2e4166','#223359','#0b1428','#132743']
        const sleeve=[248,53,256,70,'#2b426b','#182848','#102449','#1e2741']
        const red=[300,101,288,139,'#bb4926','#88160e','#bd3417','#710e0a','#a82d13']
        const pants=[228,68,232,91,'#906654','#492c25','#2c191b','#1f1111']
        const leather=[210,75,215,89,'#875a34','#381e19','#231312','#10090a']
        const warm=[233,43,232,52,'#ffe9b2','#ebad79','#b46237']
        patch('M180 56 L182 46 L204 45 L208 68 L235 64 L258 76 L260 104 L234 91 L183 97Z',sky,-147,0)
        patch('M221 42 L278 47 L279 65 L260 63 L228 57Z',sky,-155,0)
        patch('M311 54 L344 69 L359 80 L359 94 L339 92 L314 78 L306 73Z',sky,-198,0)
        patch('M294 19 L298 11 L351 11 L354 38 L331 50 L306 50 L303 40 L300 26Z',sky,-156,0)
        patch('M281 92 L323 107 L351 102 L351 134 L341 135 L337 160 L314 161 L302 138 L290 118 L282 110Z',sky,-186,0)
        const kick=t=>motion(t,[[0,0],[.073,8.7],[.21,-14],[.333,-25],[.45,-8],[.5,0],[.566,7.1],[.71,-10],[.83,-23],[.95,-7],[1,0]])
        const knee=t=>motion(t,[[0,0],[.075,3.7],[.25,-19],[.389,-12],[.5,0],[.58,1.7],[.721,-12],[.84,-16],[1,0]])
        const thigh=part('thigh',259,94,{r:knee})
        const boot=part('boot',236.5,75,{r:t=>kick(t)-knee(t)},thigh)
        const toe=part('toe',196,87,{r:[0,4,-4,-7,-6,0,3,-2,-6,-5,0]},boot)
        const ball=part('ball',192.1,56,{x:t=>8.34*Math.sin(Math.PI*2*t)**2+1.56*Math.sin(4*Math.PI*t),y:t=>{
            const u=(2*t)%1
            return 1.36*Math.sin(Math.PI*t)**2-4*(t<.5?38.7:30.2)*u*(1-u)
        },r:t=>720*t})
        const lift=part('balance',279,57,{r:[0,-4,6,13,9,-2,-3,3,10,6,0]})
        const wrist=part('wrist',255,54,{r:[0,5,9,3,-6,-3,4,5,-7,-4,0],delay:.031},lift)
        const arm=part('arm',309,61,{r:[0,8,18,12,2,3,10,16,11,4,0]})
        const lower=part('lower',323,71,{r:[0,-4,-9,-7,4,5,-1,-5,-2,4,0],delay:.016},arm)
        const bun=part('hair',298,20,{r:[0,-5,-7,4,9,0,-5,-6,7,5,0],delay:.05})
        const curl=part('curl',322,30,{r:[0,5,4,-8,-13,-2,4,1,-6,-8,0],delay:.093},bun)
        const lace=part('lace',283,96,{r:[0,-9,-14,-8,3,6,-3,-10,-7,1,0],delay:.03})
        const end=part('end',310,115,{r:[0,-5,8,14,10,-8,-6,7,12,3,0],delay:.07},lace)
        const flag=part('flag',281,95,{r:[0,-6,-16,-14,-2,6,3,-13,-11,-1,0],delay:.093})
        const tail=part('tail',310,134,{r:[0,12,17,-5,-14,-8,4,16,8,1,0],delay:.12},flag)
        skin(bun,'M298 19 Q299 10 312 14 L319 19 Q328 26 336 15 Q332 26 318 22 L329 31 L324 35 Q316 34 309 25 L301 21 Q303 37 312 41 Q322 39 323 45 Q303 43 301 23 L296 22Z',[306,11,301,29,'#a96433','#4f2917','#1a0e0b','#150608'])
        detail(bun,'M298 17 Q309 11 320 20 Q326 24 333 19 M298 20 Q305 14 315 23 L322 31',null,'#c87d46',.51)
        line(bun,'M299 21 Q304 27 305 33 Q308 39 315 40 Q325 40 325 46 L323 44','#d14d21',.58)
        detail(bun,'M299 20 Q306 25 309 37 Q311 42 322 44 L312 39 L303 22Z',rust,gold,.24)
        skin(curl,'M315 28 Q328 32 338 22 Q348 18 350 26 Q345 19 334 29 Q348 25 348 38 Q345 30 336 31 Q348 36 335 41 Q345 37 334 32 Q321 39 315 28Z',black)
        detail(curl,'M318 31 Q329 32 337 25 Q347 17 349 25 M321 34 Q329 34 336 30 Q346 28 347 36',null,'#a26736',.44)
        skin(null,'M293 20 L298 17 L303 22 L302 27 L295 28Z',[295,17,300,24,rust,'#d94620',black])
        skin(wrist,'M225 43 L239 45 L243 47 L240 50 L234 50 L229 52 L232 48 L224 48 L230 46Z',warm,brown,.21)
        detail(wrist,'M229 47 L234 46 M233 48 L239 48',null,cream,.41)
        skin(wrist,'M239 46 L259 48 L259 61 L239 51Z',sleeve)
        detail(wrist,'M243 45 L245 51 L243 57 L246 55 L246 49 L251 45 L248 46 L245 49Z',rust,gold,.36)
        detail(wrist,'M241 46 L240 50 M248 48 L246 53 M250 49 L248 54 M253 48 L251 56',null,gold,.48)
        skin(lift,'M253 50 L258 47 L275 51 L283 50 L279 66 L260 61 Q250 58 253 50Z',sleeve,black,.27)
        detail(lift,'M257 49 Q257 57 265 60 M264 50 Q258 53 265 55 Q275 57 268 51 Q267 57 271 57 L277 55',null,gold,.59)
        detail(lift,oval(265.5,53.2,2.1,1.46),rust,gold,.48)
        skin(thigh,'M258 81 Q245 72 240 68 Q230 64 230 78 L240 92 L252 104 L263 99Z',pants,black,.41)
        detail(thigh,'M236 71 Q240 76 243 90 L245 81 L250 96 M240 72 L247 80 L253 95 M238 77 L242 87',null,'#6c4833',.64)
        skin(boot,'M217 76 Q235 63 241 69 L238 84 L225 88 L218 88Z',pants)
        detail(boot,'M220 78 Q228 78 235 70 M224 85 L235 75 M229 85 L235 80',null,'#815945',.51)
        skin(boot,'M190 84 L218 74 L221 88 L192 92Z',leather,black,.29)
        detail(boot,'M219 88 L218 74 L216 75 L218 88 M212 85 Q218 87 214 80 Q212 77 211 81 C208 87 215 83 212 82 M208 84 Q202 81 200 85 Q199 88 196 85',null,gold,.48)
        skin(toe,'M190 65 L193 79 L199 84 L197 92 L188 95 Q186 94 185 82 Q182 69 190 65Z',leather,black,.34)
        detail(toe,'M190 65 Q182 69 185 82 L188 95 L190 94 L186.5 81 Q184 71 190 66Z',gold)
        detail(toe,'M190 75 Q187 74 188 78 L190 81 L188 88 M193 78 L191 82 L194 85',null,gold,.39)
        skin(null,'M255 76 Q261 85 270 87 L276 87 Q263 103 253 104 Q251 97 255 76Z',blue,gold,.52)
        detail(null,'M256 77 Q255 96 253 103 L256 102 Q255 92 258 80Z',rust,gold,.43)
        detail(null,'M259 86 Q265 91 262 95 Q258 98 258 94 Q259 89 264 94 L270 87',null,gold,.54)
        skin(ball,oval(192.1,56,8.25),[191,48,194,64,cream,'#ffc876','#ca782e','#995113'],gold,.28)
        detail(ball,'M191 51 L196 53 L195 57 L191 59 L188 56Z M191 51 L189 48 M196 53 L200 53 M195 57 L199 60 M191 59 L192 64 M188 56 L184 56',null,brown,.86)
        detail(ball,'M191 50.5 L196 52.5 M195.5 57 L191 59.5 M187.5 55.5 L184 55.5 M192 60 L193 63 M188 49.7 L190 51.2',null,cream,.45)
        skin(arm,'M302 54 Q310 50 318 62 L326 65 L326 79 Q305 73 301 65Z',blue,black,.3)
        detail(arm,'M303 55 L307 69 L310 70 M306 56 Q312 62 317 61 L316 66 Q310 70 307 64 Q307 61 312 60',null,gold,.5)
        detail(arm,oval(311,64,2.4,3.2)+oval(313,61.6,2.5,1.9),rust,gold,.47)
        skin(lower,'M320 65 Q330 62 335 71 L343 78 L341 83 L329 79 Q318 81 317 74Z',blue,black,.27)
        detail(lower,'M322 66 L326 74 L332 69 M321 74 L327 72 L330 76 L334 74',null,gold,.56)
        detail(lower,'M328 72 L334 70 L339 76 L341 78 L334 82 L335 86 L332 83 L335 75Z',rust,gold,.44)
        skin(lower,'M343 78 L352 83 L358 84 L351 85 L358 90 L352 87 L356 92 L348 86 L346 91 L341 84Z',[348,79,346,87,cream,'#ebaf79','#c16c3a'],brown,.23)
        detail(lower,'M344 80 L349 85 M350 84 L355 87',null,cream,.48)
        skin(lace,'M280 91 Q293 107 316 114 L310 117 Q292 111 280 91Z',red,gold,.32)
        skin(end,'M306 112 Q317 115 328 109 Q349 107 348 120 L349 133 L337 120 Q330 114 312 118Z',red,gold,.36)
        detail(end,'M314 116 Q320 117 326 112 Q336 107 339 116 L346 122 M321 116 Q327 110 330 114 Q332 117 324 116 M339 116 Q345 114 346 119 Q343 125 340 120Z',null,gold,.58)
        skin(flag,'M277 91 Q287 106 295 117 L309 126 L316 128 L313 136 Q301 135 293 117 Q279 109 277 91Z',red,gold,.33)
        skin(tail,'M303 124 Q332 127 335 142 Q332 151 325 150 L317 159 L322 138 Q310 137 303 124Z',red,gold,.45)
        detail(tail,'M306 127 Q315 135 325 135 L334 141 M313 131 Q318 125 321 131 Q317 137 314 132 M324 141 Q334 147 323 150 Q318 146 327 143Z',null,gold,.61)
    },

    vtrubbertwist({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('鞋尖勾住皮筋，踏下去再带着它腾空。两脚换位，绷紧的粉线随着脚跟一弹，辫梢和围巾还在往上翘。','脚尖勾线','腾空换脚','屈膝落地',[.157,.432,.732])
        const sky=[239,24,250,181,'#ffc9be','#fbcac2','#ffcac1','#ffccbd']
        const green=[277,74,289,111,'#809970','#5c835e','#3f6c53','#547950']
        const arm=[293,66,289,84,'#8ca77b','#6d905d','#447553','#355b49']
        const dark=[233,136,249,146,'#646080','#424567','#373855','#292e46']
        const hair=[254,29,253,55,'#483031','#71473b','#422e31','#2b2327']
        const ink='#52332c',rope='#bf5562',rose='#ffabb8',cream='#fff0de'
        const flesh=[248,52,260,67,'#ffcfac','#ffb694','#e87a65']
        const yellow=[284,85,273,70,'#eda841','#f8cc72','#d99838']
        const shoe=[222,172,217,188,'#ebc1b0','#feeada','#fff4e4','#c3997c']
        patch('M233 56 L232 44 L245 28 L260 26 L277 30 L278 42 L299 38 L300 51 L290 55 L297 69 L251 71Z',sky,-182,0)
        patch('M213 69 L253 66 L287 55 L329 69 L352 67 L353 86 L297 87 L295 118 L249 116 L252 90 L214 89Z',sky,-205,0)
        patch('M226 108 L292 98 L293 125 L265 148 L282 169 L271 182 L243 172 L230 189 L215 178 L216 147Z',sky,-151,0)
        patch('M204 183 L211 173 L232 169 L234 191 L223 193Z',sky,-138,0)
        patch('M267 178 L277 166 L290 171 L283 204 L267 203Z',sky,-178,0)
        patch('M179 192 L223 185 L274 185 L335 190 L335 195 L275 189 L224 189 L179 194Z',sky,-148,-36)
        patch('M179 198 L334 195.6 L334 199 L179 201Z',sky,-160,-34)
        paint(null,'M279 169 Q280 165 284 166 Q284 163 289 165 Q295 167 292 174 L287 176 L285 174 L283 175Z',[288,163,286,177,'#91c2b28f','#b399a78a','#95ad8659'])
        line(null,'M283 173 Q289 175 301 175 M291 177 L307 177','#91879577',.72)
        const rise=t=>motion(t,[[0,0],[.153,12.11],[.259,5],[.43,-13],[.562,-7],[.728,10.5],[.809,7],[1,0]])
        const drift=t=>motion(t,[[0,0],[.16,-2],[.44,-9.1],[.732,-4.2],[1,0]])
        const body=part('jump',273,118,{x:drift,y:rise})
        const chest=part('chest',273,112,{r:[0,-2,-4,-1,1.4,2,0,-2,-3,-1,0]},body)
        const head=part('head',267,61,{r:[0,1,-4,2,5,3,-1,-3,-5,1,0],delay:.04},chest)
        const plait=part('plait',269,40,{r:[0,-11,-17,4,17,11,-6,-17,-6,0],delay:.042},head)
        const hem=part('tassel',286,49,{r:[0,-14,9,21,1,-11,-3,0],delay:.07},plait)
        const farArm=part('far',256,75,{r:[0,6,15,11,-9,-6,5,12,5,0]},chest)
        const reach=part('reach',288,71,{r:[0,-7,-13,-4,11,13,6,-10,-8,0]},chest)
        const wave=part('wave',312,76,{r:[0,-5,-7,8,11,-5,-7,-2,0],delay:.051},reach)
        const scarf=part('scarf',262,73,{r:[0,-5,-9,5,12,7,-9,-18,-13,0],delay:.049},chest)
        const lead=t=>[
            motion(t,[[0,226],[.17,227],[.33,245],[.49,268],[.628,251],[.728,246],[.827,243],[1,226]]),
            motion(t,[[0,169],[.16,184],[.28,165],[.431,145],[.577,160],[.725,184],[.799,181],[1,169]]),
            motion(t,[[0,0],[.156,-14],[.36,-37],[.473,-25],[.725,-12],[.858,3],[1,0]])]
        const back=t=>[
            motion(t,[[0,277],[.16,267],[.341,234],[.489,221],[.633,234],[.71,258],[.857,270],[1,277]]),
            motion(t,[[0,176],[.16,181],[.36,155],[.467,144],[.566,162],[.72,181],[.854,171],[1,176]]),
            motion(t,[[0,0],[.152,28],[.31,42],[.479,63],[.646,44],[.721,26],[1,0]])]
        const local=pose=>t=>{
            const [x,y,r]=pose(t)
            return [x-drift(t),y-rise(t),r]
        }
        const [far,bent,heel]=step(part,'back',[267,124,249,149,277,176],local(back),()=>1,body)
        const [hip,knee,toe]=step(part,'lead',[275,119,241,130,226,169],local(lead),()=>1,body)
        const off=(f,x,y)=>t=>{
            const [a,b,r]=f(t),[h,k]=turn(a,b,a+x,b+y,r)
            return [h,k]
        }
        const hook=off(lead,-2.1,18.59)
        const held=off(back,-2.7,10.28)
        const from=link(part,'leftline',()=>[177.8,193.3],hook)
        const to=link(part,'rightline',held,()=>[336.5,192.85])
        const middle=link(part,'middle',hook,held)
        const spring=t=>motion(t,[[0,0],[.154,5],[.22,-1],[.33,1.6],[.47,-.75],[.568,.5],[.718,5.3],[.786,1.2],[.86,-.7],[1,0]])
        const low=link(part,'low',()=>[177,199.42],t=>[249,198.3+spring(t)])
        const high=link(part,'high',t=>[249,198.3+spring(t)],()=>[337.2,197.2])
        const shade=part('shadow',247,208,{x:drift,sx:t=>1+rise(t)*.02,a:t=>.46+rise(t)*.023})
        paint(shade,oval(247,208,29,1.9),'#9895646a')
        const stretch=(id,d)=>{
            line(id,d,rope,1.03)
            line(id,d,rose,.62)
        }
        stretch(from,'M177.8 193.3 L223.9 187.59')
        stretch(to,'M274.3 186.28 L336.5 192.85')
        stretch(middle,'M223.9 187.59 L274.3 186.28')
        paint(body,oval(270,120.7,14.7,10.8),dark)
        skin(far,'M266 119 L276 129 Q263 145 250 154 Q241 151 245 137Z',dark)
        detail(far,'M250 145 L274 131 L252 149 L247 148Z','#26283f')
        skin(bent,'M245 146 L258 146 L278 166 L272 179 L266 177 L242 153Z',dark)
        detail(bent,'M251 150 L272 164 L258 157 L268 172 L252 157 M270 178 L277 169',null,'#4c4b68',.54)
        paint(heel,oval(276,176,4.85,4.17),'#e9bda9')
        skin(heel,'M271 177 L277 170 L287 173 Q287 180 281 188 Q283 198 272 203 Q267 201 271 193 L272 184Z',[274,176,283,183,'#f9d6bf','#fff4dc','#d4ac91'],ink,.2)
        detail(heel,'M284 173 Q288 176 281 189 Q279 198 271 202 M279 175 Q277 180 272 180 M277 192 Q272 195 273 190',null,'#b58f7a',.46)
        line(heel,'M272 186 L281 187',rope,.81)
        line(heel,'M272 186 L281 187',rose,.39)
        paint(body,'M255 110 L281 111 L278 118 L258 118Z','#424563')
        skin(farArm,'M227 79 Q215 67 216 75 L221 81 Q212 85 226 85 L232 83 L231 78Z',[223,73,219,85,'#ffb098','#fed4b6','#e28675'])
        detail(farArm,'M217 73 L222 77 M220 73 L225 77 M222 75 L228 77 M219 82 L222 81',null,'#ad6154',.43)
        paint(body,'M255 110 L281 111 L278 118 L258 118Z','#424563')
        skin(farArm,'M228 77 Q239 73 255 68 L259 85 Q244 90 228 84Z',arm)
        detail(farArm,'M232 78 L232 85 M234 78 L234 83 M236 77 Q239 84 244 85 M249 73 L250 86',null,'#47674c',.64)
        paint(chest,'M256 106 L290 107 L289 114 L253 113Z','#4e6e50')
        skin(chest,'M255 67 L267 55 L288 59 L296 81 L292 94 L294 103 L290 115 L254 113 Q255 110 251 104 L254 96 Q252 77 255 67Z',green,'#44604e',.28)
        detail(chest,'M263 72 Q255 85 260 95 Q252 105 261 113 M261 73 Q254 95 259 95 M253 105 Q272 109 290 107',null,'#c1bfa1',.67)
        detail(chest,'M275 89 Q275 98 280 103 L277 104 Q274 101 273 90Z',cream)
        detail(chest,'M290 85 L284 95 L289 98 L272 107 L290 105 L293 103Z M254 108 L289 109 L288 114 L254 113Z','#41604a')
        skin(plait,'M267 34 Q273 36 277 44 Q284 43 288 48 L285 51 Q273 51 267 46Z',hair,ink,.31)
        detail(plait,'M275 40 Q276 45 280 45 M276 49 L281 45 M279 49 L284 47',null,'#896151',.63)
        skin(hem,'M286 47 L293 41 L298 41 L297 49 L289 51 L286 50Z',hair)
        paint(hem,oval(287.2,48.5,1.08,1.89),'#cb4a4e',ink,.21)
        skin(head,'M237 48 Q248 28 267 35 L272 53 L276 57 L262 68 Q257 70 248 64 L243 58Z',flesh,ink,.22)
        detail(head,'M243 59 L246 59 L245 60Z M250 57 L254 55 L252 58 L251 58Z M253 64 Q257 64 259 62 Q258 69 253 64Z',ink)
        detail(head,'M251 55 L255 54 M247 59 L248 63 L250 63 M265 49 Q271 45 268 51 L266 51 M255 65 L257 64',null,'#bb695a',.43)
        detail(head,'M254 64 L257 63.5',null,cream,.55)
        skin(head,'M234 55 Q232 47 238 41 Q248 25 260 28 Q275 31 271 49 Q266 42 263 48 L251 51 L247 49 L252 54 L241 49 L245 58 L238 54 L239 49Z',hair,ink,.26)
        detail(head,'M237 55 Q231 44 251 31 M239 45 Q250 49 266 37 M245 46 Q262 43 271 36 M242 43 Q262 33 267 35',null,'#866053',.55)
        skin(reach,'M284 60 L293 60 L317 67 L316 84 L290 84 Q281 78 284 60Z',arm)
        skin(wave,'M310 66 Q321 67 333 72 L331 82 L327 85 L309 84Z',arm)
        detail(reach,'M286 60 Q298 61 314 68 M285 61.6 Q300 64 313 69.6',null,cream,1.09)
        detail(wave,'M311 67 L325 69 L328 71 M312 68.5 L325 70.6 L327 72',null,cream,.94)
        detail(wave,'M325 71 Q323 77 325 84 L330 82 L332 73Z','#41644d')
        skin(wave,'M331 74 L342 71 L348 68 L347 71 L351 71 L345 75 L348 77 L339 77 L342 83 L330 80Z',[341,70,342,82,'#ffc19f','#f8b895','#e67a60'])
        detail(wave,'M340 76 L348 72 M337 76 L344 72 M337 79 L339 77 L345 76',null,'#ad594a',.47)
        skin(chest,'M271 50 L282 55 L275 64 L264 74 L257 77 L255 70 L261 68Z',yellow)
        detail(chest,'M261 69 Q267 66 279 55 M262 72 L274 65',null,'#ffe7a6',.77)
        skin(scarf,'M261 72 L264 70 L285 83 L279 93 L266 84Z',yellow)
        detail(scarf,'M264 73 L279 86 M266 80 L272 84',null,'#ffc966',.71)
        line(scarf,'M277 90 L282 95 M278 89 L284 94 M280 87 L287 92 M281 86 L288 89 M282 85 L290 88 M284 84 L290 86','#ebae4f',.53)
        paint(knee,oval(239,129,8.3,7.7),dark)
        paint(hip,'M231 125 Q248 117 265 115 L272 124 L235 139 Q227 137 231 125Z',dark)
        skin(hip,'M234 122 Q264 110 277 110 L288.5 114 Q289 130 271 134 L242 139 L232 135Z',dark)
        detail(hip,'M236 125 L269 113 L266 116 L251 122 M250 136 L270 130 L280 129',null,'#5c607e',.67)
        skin(knee,'M232 126 L245 132 Q243 161 233 171 L221 166 L221 155Z',dark)
        const stripe=(id,d)=>{
            line(id,d,'#ead5ce',4.4)
            line(id,d,'#494769',1.12)
        }
        stripe(hip,'M241 130 Q245 125 264 121 Q276 118 279 111')
        stripe(knee,'M241 130 Q238 136 229 166')
        detail(knee,'M222 160 L236 166 L232 171 L221 166Z','#454966')
        paint(toe,oval(226,169.8,5.4,3.17),'#e9bda9')
        skin(toe,'M224 165 L233 169 L231 178 L232 190 Q230 192 221 188 Q201 185 208 178 L220 174Z',shoe,ink,.23)
        detail(toe,'M207 181 Q225 184 232 189 Q230 193 216 187 Q210 185 207 181Z','#a87d5f')
        detail(toe,'M221 174 L230 179 M217 176 L231 181 M211 179 L224 181 M224 169 L231 172',null,'#ca927f',.57)
        stretch(toe,'M218 174 Q226 174 223.9 187.59')
        stretch(low,'M177 199.42 L249 198.3')
        stretch(high,'M249 198.3 L337.2 197.2')
    },

    vticetop({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('老爷子弯着腰，肘带腕、腕带鞭，皮绳顺着木陀螺的腰卷过去。冰猴越转越稳，冰面上也映出一圈朱红。','弯肘扬鞭','皮绳擦过','冰猴站稳',[.216,.433,.673])
        const paper='#e6e0df',ash='#625f67',ink='#302931',cream='#f8ede6',copper='#79492b'
        const deep=[242,131,266,126,'#6b6267','#3d3b46','#55515d','#2a272f']
        const red=[304,58,314,72,'#a73930','#c0412b','#8e271c','#ca4a3a']
        const peach=[254,132,259,154,'#ca8c68','#e3aa86','#d18a68','#8c4937']
        const ice=[209,164,209,205,'#e1dcda','#e3dedd','#d8d3d0','#c8c0be']
        patch('M235 112 L253 100 L261 144 L253 156 L233 169 L231 163 L249 149 L236 131Z',paper,-138,0)
        patch('M232 164 L242 158 L243 160 L239 164 L239 183 L237 194 L226 197 L225 192 L234 184Z',ice,-132,0)
        patch('M191 173 Q210 154 227 173 L222 193 L211 205 L194 189Z',ice,-94,0)
        patch('M189 239 L192 216 L211 204 L227 216 L227 238Z',[213,206,209,239,'#bbb1ad','#c7bfbc','#c7beba','#d8d2cf'],-71,0)
        patch('M299 62 L325 45 L358 46 L357 69 L336 67 L318 72Z',paper,-154,0)
        patch('M226 163 L240 157 L245 161 L243 177 L230 178Z',[235,160,235,178,'#e5dedb','#e0dbd8','#ded8d7','#ddd9d8'],-83,0)
        paint(null,'M247 130 L269 108 L272 132 L275 138 L258 150 L252 144Z',deep)
        paint(null,'M254 149 Q254 140 265 135 L280 136 L268 146 L259 155 L253 156Z',[255,148,273,139,'#443a39','#312b2d','#433c3f'])
        line(null,'M255 148 L262 142 L266 142 M256 150 L268 144 M255 153 L260 151 M260 134 L271 137','#534b49',.66)
        skin(null,'M241 100 L246 91 Q260 99 265 111 L260 120 L243 118 L239 110Z',deep)
        detail(null,'M242 104 Q251 100 259 111 L244 107 L254 111 L248 109Z','#302836')
        paint(null,'M258 117 L272 118 L269 136 L265 134 L260 139Z',deep)
        line(null,'M260 121 L264 135 M263 117 L269 126 M256 134 L264 131',ash,.49)
        skin(null,'M266 111 L274 119 L289 128 L281 138 L266 136Z',deep)
        detail(null,'M271 123 L270 131 M267 133 L277 136 M273 117 L280 132',null,ash,.63)
        const fore=t=>motion(t,[[0,0],[.125,15],[.223,34],[.307,31],[.445,11],[.538,-4],[.62,4],[.766,12],[.913,-.8],[1,0]])
        const wrist=t=>motion(t,[[0,0],[.116,8],[.258,54],[.302,39],[.441,1],[.496,-13],[.596,-3],[.707,23],[.802,18],[.923,-.83],[1,0]])
        const elbow=part('sleeve',250,111,{r:fore})
        const hand=part('hand',257,142,{r:t=>wrist(t)-fore(t)},elbow)
        const wool=part('scarf',304,63,{r:[0,-3,-10,-6,2,6,-3,2,1,0]})
        const hem=part('end',321,56,{r:[0,3,-7,8,6,-4,5,-2,0],delay:.072},wool)
        skin(wool,'M294 58 Q305 64 313 58 L327 49 L327 63 Q321 74 310 70Z',red)
        detail(wool,'M304 62 Q316 68 322 54 L318 65 L311 68Z','#852621')
        skin(hem,'M316 57 Q322 46 338 49 L344 47 L341 51 L356 56 L345 55 L352 61 L344 59 L350 66 L339 61 Q325 60 320 68Z',red)
        line(hem,'M322 52 L335 49 M339 51 L352 55 M343 56 L354 60 M337 57 L348 64 M327 62 L338 60','#c0553d',.74)
        // 抽动前略有摆头，鞭梢掠过后重心移向钢钉正上方。
        const angle=t=>Math.sin(6*Math.PI*t)*(7.6-4.2*Math.sin(Math.PI*t)**2)-2.6*Math.sin(Math.PI*t)**2
        const drift=t=>motion(t,[[0,0],[.21,-1.7],[.414,1],[.46,-1],[.651,-10],[.869,-5],[1,0]])
        line(null,'M188 204 Q210 206 230 204 M195 207 L225 207','#a3aba6a6',.87)
        const top=part('top',211.3,204.2,{x:drift,r:angle})
        const ghost=part('mirror',211.3,204.2,{x:drift,r:t=>-angle(t),a:.91})
        const wood=[193,178,225,178,'#986226','#d59641','#ffc86f','#e3a254','#96612b']
        const scarlet=[194,175,225,175,'#8c2417','#bf3d20','#ed5327','#aa2d13']
        skin(ghost,'M211 204 Q199 211 193 221 L195 229 Q210 237 222 232 L227 220 L211 204Z',[210,205,210,236,'#754e38','#af8458','#b86248','#d6ad77','#c0a082'])
        line(ghost,'M202 210 L218 211 M198 215 L224 215 M188 219 L222 220 M193 228 L224 229 M198 232 L224 234','#8ad9d6d1',.86)
        line(ghost,'M190 222 L207 223 M204 225 L217 225 M219 218 L227 218 M194 233 L216 233','#91b5b0af',.51)
        paint(top,'M205.5 165 Q208.4 163.8 212.7 165 L211.9 168 L206 168Z',wood,copper,.27)
        skin(top,'M193 177 Q193.5 170 206 168 L212 168 Q225.5 170 225.5 177 Q224 187 211.3 204.2 Q193 184 193 177Z',wood,copper,.25)
        detail(top,'M196 173 Q208 168 224 171 L225 173 Q211 171 196 174Z M193.3 177 Q207 173 225 175 L224 180 Q210 178 195 182Z M198.4 189 Q210 185 222 187 L219 192 Q211 191 202.5 193Z',scarlet)
        detail(top,'M195 174 Q212 170 222 173 M198 184 Q210 181 223 183 M201 187 Q210 184 222 185 M206 196 L216 196 M208 199 L214 199',null,'#ffdc9c',.43)
        const spins=t=>2*Math.PI*(3.5*t+3.5*t*t)
        const gleam=part('glint',209.4,181,{x:t=>12.7*Math.sin(spins(t)),y:t=>.45*Math.sin(spins(t)),sx:t=>.08+.92*Math.abs(Math.cos(spins(t))),a:t=>.98*Math.max(0,Math.cos(spins(t)))},top)
        paint(gleam,'M208 174 Q209 173 212 174 L211 175 L207 175Z M208 177 L212 177 L211 178 L208 178Z M208 181 L212 180 L211 181Z M209 183 L211 183 L212 184 L208 184Z','#fff5bf')
        const gaze=part('mirrorflash',210,222,{x:t=>11.4*Math.sin(spins(t)),a:t=>.55*Math.max(0,Math.cos(spins(t)))},ghost)
        paint(gaze,'M208 221 L212 221 L215 222 L209 222Z M206 225 L213 225 L213 226 L207 226Z','#ffe4a6')
        const glaze=part('rings',210,181,{a:[[0,0],[.36,.16],[.46,.88],[.632,.62],[.88,.4],[1,0]]},top)
        line(glaze,'M190 179 Q207 173 229 177 M191 191 Q211 185 227 187 M201 194 L220 193','#8bb95728',.6)
        line(glaze,'M191 175 Q213 170 231 175 M190 185 Q210 179 227 181 M197 193 Q211 188 222 191','#95f8d39f',.68)
        skin(elbow,'M238 112 Q245 105 261 111 Q267 121 267 133 Q258 138 249 143 Q245 143 244 131 L237.5 120Z',deep)
        detail(elbow,'M239 117 Q245 110 256 114 L246 115 M243 124 Q250 115 261 121 L250 122 L245 126 M248 132 Q256 121 262 128',null,ash,.94)
        detail(elbow,'M244 112 Q255 106 260 114 L254 111 L251 109Z',ink)
        skin(elbow,'M247 143 Q242 136 255 130 Q264 128 267 134 L261 140Z',[245,137,263,137,ash,ink,'#1d171a','#352e31'])
        skin(hand,'M252 134 Q256 130 262 134 L265 146 L252 152 L250 149Z',peach,ink,.26)
        skin(hand,'M234.8 165.2 L256 147 L259 149 L237 167.4Z',[245,155,247,158,'#773f20','#ebc07d','#af7346','#633621'],copper,.31)
        line(hand,'M236.8 165.1 L255.5 149','#f9dab2',.42)
        // 木柄和皮绳用连续骨链，鞭根先换向，末梢稍后才兜住木身。
        const nodes=[[236,166],[236,171],[236.7,176],[237,182],[236,188],[233,193],[230,194.3],[229,193.3]]
        let previous=wrist,parent=hand
        for(let i=1;i<nodes.length;i++){
            const [x,y]=nodes[i-1],[u,v]=nodes[i],lag=i*.012
            const trail=t=>motion(t,[[0,0],[.147+lag,-5],[.232+lag,77-i*3],[.348+lag,37+i*1.6],[.426+lag,26+i*2.8],[.503+lag,43-i*1.4],[.619+lag,8-i*2],[.76+lag,17-i*3],[.854+lag,2-i],[1,0]])
            const prior=previous
            parent=part('cord'+i,x,y,{r:t=>trail(t)-prior(t)},parent)
            line(parent,`M${x} ${y} L${u} ${v}`,'#68402f',1.02-i*.052)
            line(parent,`M${x-.17} ${y} L${u-.17} ${v}`,'#c08451',.27)
            previous=trail
        }
        skin(hand,'M251 144 L253 139 Q259 136 263 140 L265 146 L261 153 L254 155 L253 152 L257 150 L255 146 L251 149Z',peach,copper,.29)
        detail(hand,'M252 144 L255 139 Q260 137 261 142 L259 149 L256 150 L254 146 L255 143Z','#e6a988','#9d6040',.34)
        detail(hand,'M257 150 L255 153 M259 149 L258 153 M261 143 L263 148 M262 142 L264 145 M252 147 L254 146',null,'#935031',.42)
        const chips=part('ice',216,202,{x:[0,0,-1,-2,-3,-5,-8,-12,-12,0],a:[0,0,0,0,.72,1,.5,.2,0,0],sx:[.2,.2,.4,.6,.8,.95,1.24,1.4,1.54,.2]})
        line(chips,'M191 202 L204 202 M217 203 L234 204 M197 205 L213 204 M224 202 L229 202',cream,.53)
    },

    vtflowerball({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('姑娘将手腕向内一带，绣球绕着红绳打了个弯。彩穗依次追上来，银坠也跟着轻碰了两下。','抬腕引绳','彩穗回旋','银坠轻摇',[.179,.434,.738])
        const mist=[158,123,176,199,'#9de0e3','#a3e2e5','#abe5e7']
        const gold='#e3ae4b',silver='#d6d1c9',edge='#674139',white='#fff9db',red='#b31119'
        const rose='#ee264d',blue='#152d64',amber='#ffaf28',leaf='#389451'
        const silk=[181,126,202,157,'#ff802b','#e93426','#c51b0f','#6d0612']
        const pearl=[197,119,199,123,'#998674',white,'#dfb796','#a0715e']
        const skinTone=[216,84,209,104,'#f29a6a','#ffddbb','#ffbb91','#ef8f71']
        patch('M198 96 L205 78 L212 78 L229 89 L236 116 L222 119 L199 106Z','#9edfe1',-146,0)
        patch('M196 120 L203 97 L211 99 L205 122 L214 136 L214 160 L190 174 L167 161 L168 133 L175 122Z',mist,-139,0)
        patch('M134 153 L174 141 L205 153 L196 181 L184 189 L164 200 L125 202 L123 186 L107 187 L105 170Z',mist,-101,0)
        patch('M146 191 L178 166 L190 171 L174 198 L154 210 L142 205Z',mist,-118,-3)
        patch('M331 82 L345 84 L345 95 L327 94 L327 85Z','#a0dfe1',-92,-19)
        const lift=t=>motion(t,[[0,0],[.164,7.7],[.326,-2.4],[.531,5.5],[.691,-1.2],[.858,1.8],[1,0]])
        const sweep=t=>motion(t,[[0,0],[.102,-2.1],[.311,-30],[.443,-36],[.621,-12],[.707,-3],[.82,-12.9],[1,0]])
        const fore=part('fore',229,124,{r:lift})
        const hand=part('hand',219,105,{r:t=>-lift(t)*.7},fore)
        const cord=part('cord',212,86,{r:t=>sweep(t)-lift(t)*.3},hand)
        const ball=part('ball',197.5,121.5,{r:[0,-3,5,11,15,-5,-4,0,-4,3,0],delay:.035},cord)
        skin(fore,'M215 104 L227 100 L234 116 L233 141 L221 117Z',skinTone,edge,.2)
        detail(fore,'M218 107 L228 122 M228 106 L233 123',null,'#ffdfa6',.76)
        skin(null,'M218 143 L220 128 L223 121 L230 140 L236 114 L241 129 L233 159 L222 172Z',[220,140,237,146,'#9f1342','#27143c','#080c30','#101f52','#15487f'])
        detail(null,'M219 143 L222 165 L225 163 L225 131 M236 118 L224 169 M237 122 L226 170',null,'#edbeaf',.65)
        detail(null,'M237 117 L228 167 L236 154 L238 137Z','#dc1e57')
        skin(hand,'M200 97 Q200 94 202 94 Q199 90 204 89 Q201 85 206 84 Q205 78 210 80 Q225 85 228 99 L221 109 L207 102 L202 100Z',skinTone,'#a85139',.23)
        detail(hand,'M201 95 L208 99 M203 90 L211 96 M206 85 L213 93 M209 81 L213 87 M212 91 Q212 100 219 102',null,'#c5614f',.48)
        detail(hand,'M215 104 Q219 108 224 106 M210 83 L212 85 M203 90 L206 93',null,'#ffe0c7',.65)
        line(cord,'M211.6 86 Q193 122 197.5 121.5 L212 86 Q213 84 215 87','#830719',1.06)
        line(cord,'M211.6 86 Q193 122 197.5 121.5 L212 86 Q213 84 215 87','#ff2c1d',.67)
        paint(hand,'M213 86 Q212 86 212 88 Q213 91 218 91 L222 93 Q220 88 216 87Z',skinTone,'#bd5740',.31)
        paint(hand,oval(214.2,87.6,1.22,.7),'#ffd5c4')
        const strings=[
            ['red',171,143,164,149,red,'#fe4045','M164 148 Q157 152 149 151 Q141 151 135 156 L141 155 L136 160 L141 158 L138 163 L142 160 L143 167 Q150 159 157 155 L165 151Z','M141 155 Q145 152 158 152 M140 159 L157 153 M141 162 L154 155 M144 164 L149 159'],
            ['saffron',181,151,170,160,amber,'#fff29e','M171 160 Q154 178 134 170 Q119 161 109 174 L119 171 L110 178 L118 176 L113 185 Q122 175 143 178 Q158 179 171 162Z','M114 171 Q124 167 136 172 Q154 179 165 166 M112 175 Q124 169 141 175 M120 178 L139 176 M114 181 Q119 176 130 175'],
            ['blue',184,158,176,169,'#164582','#58cdff','M177 167 Q160 184 145 181 Q132 179 127 184 L133 184 L126 189 L134 187 L127 195 L134 191 L133 200 Q136 193 150 191 Q173 185 178 169Z','M129 185 Q136 183 148 184 Q165 184 175 170 M129 190 L141 186 L160 183 M133 194 Q139 189 150 188 M144 190 L155 186'],
            ['green',188,158,182,169,'#13612b','#84ca39','M182 169 Q176 180 155 187 L162 187 L154 190 L161 189 L157 193 Q176 189 183 171Z','M158 190 L176 179 M166 190 L178 180'],
            ['coral',201,154,199,162,'#bd1542','#ff99a9','M199 161 Q196 171 178 181 L186 180 L176 189 Q198 179 201 162Z','M181 186 Q194 176 198 166 M186 181 L194 174'],
            ['pink',197,157,194,169,'#cb1645','#ff84a5','M195 168 Q185 182 178 181 L184 170 Q176 190 158 193 Q148 192 145 197 L152 196 L146 201 L155 198 L148 204 L154 201 L153 208 Q161 203 169 201 Q182 197 186 182 L196 171Z','M149 197 Q168 192 175 189 L184 174 M150 200 Q172 193 178 187 M152 204 Q161 198 173 195 M159 205 L166 199']
        ]
        strings.forEach(([id,x,y,u,v,shade,bright,path,veins],i)=>{
            const lag=.008*i
            const knot=part(id+'knot',x,y,{r:[0,3,8,-3,-14,-2,8,5,-6,-2,0],delay:.05+lag},ball)
            const thread=part(id+'thread',u,v,{r:[0,2,7,0,-10,-14,4,13,0,-5,0],delay:.078+lag},knot)
            line(knot,`M${x} ${y} L${u} ${v}`,'#90604d',.85)
            paint(knot,oval(u,v,1.58)+oval((x+u)/2,(y+v)/2,1.02),pearl,edge,.26)
            skin(thread,path,[u-8,v-1,u-1,v+10,bright,shade,shade,bright])
            detail(thread,veins,null,bright,.47)
            line(thread,`M${u-1.6} ${v+.2} L${u+.4} ${v+1.7}`,gold,.77)
        })
        skin(ball,oval(190.2,141.5,20.1,18.86),silk,'#c99337',.36)
        detail(ball,'M174 134 L188 127 L195 139 L181 147Z M197 140 L207 144 L198 156Z',blue,gold,.68)
        detail(ball,'M174 134 L180 148 L178 156 L171 147Z M186 158 L179 155 L181 147Z',leaf,gold,.55)
        detail(ball,'M175 130 Q189 117 203 127 L195 139 L188 127Z',amber,gold,.48)
        detail(ball,'M174 134 L188 127 L205 131 L195 139 L182 147 L180 155 M195 139 L199 156 M196 123 L190 127 M203 129 L209 143 L198 155 L188 159',null,white,.58)
        for(const [x,y,r] of [[185,136,5],[190,152,4.6],[205,142,3.7]]){
            const petals=Array.from({length:6},(_,i)=>{
                const [u,v]=turn(x,y,x,y-r*.54,i*60)
                return oval(u,v,r*.52)
            }).join(' ')
            detail(ball,petals,[x-r,y-r,x+r,y+r,'#fffbee','#ff95b1',rose],white,.42)
            detail(ball,oval(x,y,r*.34),gold,white,.35)
        }
        detail(ball,oval(174.5,134,1.25)+oval(188,127,1.16)+oval(181,147,.98)+oval(195,139,1.24)+oval(198,155,.96),pearl,gold,.35)
        paint(ball,oval(197.5,121.8,1.79),pearl,edge,.32)
        const silverBells=part('silver',336,82,{r:[0,-6,4,17,-9,3,-11,3,5,-3,0],delay:.081})
        for(let i=0;i<4;i++){
            const x=330+i*4.05,y=82+i*.4
            line(silverBells,`M${x} ${y} L${x} ${y+4}`,edge,.36)
            skin(silverBells,`M${x} ${y+1.7} L${x+1.65} ${y+10} L${x-1.69} ${y+9}Z`,[x-1,y,x+1,y,silver,white,'#998c87'],edge,.29)
        }
    },

    vthopfield({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('小男孩单脚蹲下拾起沙包，借着起身的劲儿向上一跳。小猫循声抬了抬耳朵，沙包翻个面落回粉笔格。','单脚拾包','挺身一跳','沙包落格',[.312,.603,.855])
        const air=[220,90,231,171,'#3d1424','#411829','#4d192b','#572230']
        const wall=[256,94,288,143,'#552522','#692622','#8d321e','#582327']
        const ground=[251,180,251,200,'#763528','#9e5231','#b4582c','#74321c']
        const blue=[251,145,260,162,'#352437','#24192c','#171221']
        const skinTone=[223,108,238,120,'#ffce73','#f5a554','#c86522','#853d16']
        const cotton=[238,133,264,122,'#b95c20','#f3ab49','#ffdd92','#bf732d']
        const bronze='#ad551b',shade='#693212',cream='#ffdfab',gold='#f4a94b',ink='#220f13',lace='#fcdda7'
        const shoe=[253,187,254,197,'#f5c682','#d59458','#865133','#431f16']
        patch('M209 97 L216 82 L237 76 L249 83 L255 113 L244 125 L212 124Z',air,-121,0)
        patch('M199 133 L203 124 L246 110 L254 145 L248 153Z',air,-139,0)
        patch('M241 139 L266 133 L279 156 L283 166 L261 175 L262 186 L253 182 L244 162Z',air,-82,0)
        patch('M246 80 L263 84 L278 129 L268 151 L249 139 L238 104Z',air,-139,0)
        patch('M248 76 L263 72 L274 108 L249 119Z',wall,5,-8)
        patch('M249 105 L300 99 L301 116 L278 125 L282 139 L262 143 L249 149Z',wall,8,-36)
        patch('M250 94 L273 85 L272 101 L251 110Z',wall,10,-24)
        patch('M248 85 L255 81 L256 104 L249 110Z',wall,12,-8)
        patch('M247 119 L265 117 L270 151 L249 155Z',wall,13,-48)
        patch('M246 138 L288 128 L295 151 L294 161 L283 167 L246 170 L245 152Z',[261,132,264,164,'#522329','#512128','#572427','#5d2d28'])
        paint(null,'M251 138 L289 130 L285 165 L249 171Z',[268,142,267,166,'#622223','#5e2729','#502128','#5c2b27'])
        line(null,'M251 142 L286 135 M250 148 L285 142 M250 154 L285 149 M250 160 L285 156 M250 166 L285 163 M255 148 L255 153 M264 140 L264 145 M264 153 L264 159 M255 160 L255 165 M277 138 L277 143 M276 151 L276 157','#9650352a',.62)
        paint(null,'M245 167 L289 163 L289 170 L246 174Z',[278,163,279,172,'#462024','#542425','#693128','#552627'])
        paint(null,oval(299,170,13,2.2),'#49201b')
        paint(null,'M287 139 Q296 141 310 139 L310 142 L305 143 Q315 154 307 169 Q303 173 289 170 Q281 154 291 143 L287 142Z',[285,147,310,146,'#431d17','#72321c','#8d4120','#6e2d16','#28110b'])
        line(null,'M288 142 L306 142 M291 148 Q291 147 302 147 M289 152 L297 152 M289 161 Q296 164 305 161 M291 165 L306 165','#90451c',.44)
        paint(null,'M301 139 L294 136 L300 137 L298 131 L303 135 L307 131 L308 136 L303 138Z','#646221')
        patch('M244 193 L251 178 L272 176 L271 197 L245 198Z',ground)
        patch('M210 198 L210 194 L224 191 L231 199 L229 202 L212 202Z',[214,192,225,201,'#a3532b','#b45a2b','#c87b46','#a0532a'])
        line(null,'M244 190 L267 188 L272 190','#d9a17d',.96)
        line(null,'M246 194 L266 193 M249 183 L267 181 M248 184 L256 185 M237 198 L258 198 M216 194 L229 194 M215 198 L227 197','#974f2d',.6)
        line(null,'M252 178 L274 176 M256 175 L269 173 M267 182 L274 180 M257 189 L256 188 M248 185 L254 186 M214 200 L225 199','#763619',.42)
        line(null,'M251 193 L259 192 M252 188 L263 187 M260 185 L271 184 M249 196 L259 194 M214 196 L219 196','#e48244',.43)
        line(null,'M256 98 L274 91 M276 96 L256 104 M259 109 L276 102 M263 114 L278 108 M264 119 L279 113 M268 123 L279 120 M272 115 L273 120 M266 101 L267 106 M260 96 L260 102','#702320',.65)
        const bend=t=>motion(t,[[0,0],[.121,-9],[.303,-56],[.337,-56],[.43,-38],[.545,-6],[.624,5],[.71,-1],[.803,-11],[.914,1],[1,0]])
        const height=t=>motion(t,[[0,0],[.156,5],[.303,17.06],[.337,17.06],[.484,6],[.606,-12.4],[.663,-10],[.77,6.2],[.91,-1.2],[1,0]])
        const slide=t=>motion(t,[[0,0],[.31,-1.39],[.451,-.2],[.618,4],[.783,2],[1,0]])
        const gather=t=>motion(t,[[0,0],[.147,-9],[.302,-6],[.341,-6],[.415,7],[.52,13],[.646,4],[.777,-9],[1,0]])
        const jump=part('jump',258,144,{x:slide,y:height})
        const body=part('lean',258,144,{r:bend},jump)
        const chin=part('head',244,115,{r:t=>-.38*bend(t)-3*Math.sin(4*Math.PI*t)},body)
        const reach=part('reach',238,124,{r:gather},body)
        const balance=part('swing',260,117,{r:t=>-.48*bend(t)+4*Math.sin(4*Math.PI*t)},body)
        const hand=part('hand',286,108,{r:[0,-4,-12,6,14,6,-4,-6,-3,0],delay:.054},balance)
        const bag=part('bag',244,122,{r:t=>-.72*bend(t)+5*Math.sin(4*Math.PI*t)},body)
        const calf=part('tuck',264,150,{r:[0,-7,-36,-57,-46,-8,20,7,-5,-4,0]},jump)
        const heel=part('heel',268,161,{r:[0,13,47,68,48,8,-32,-24,-3,0]},calf)
        const boots=part('farshoe',280,149,{r:[0,5,-11,-21,1,21,12,-7,4,0]},heel)
        const landing=t=>{
            const x=motion(t,[[0,260],[.5,260],[.611,264],[.755,260],[1,260]])
            const y=motion(t,[[0,185],[.5,185],[.612,168],[.691,173],[.757,185],[1,185]])
            return [x-slide(t),y-height(t),motion(t,[[0,0],[.49,0],[.623,-18],[.732,-8],[.773,0],[1,0]])]
        }
        const [thigh,knee,foot]=step(part,'front',[257,149,253,162,260,185],landing,()=>1,jump)
        const take=t=>{
            const [h,k]=turn(238,124,210,130,gather(t)),[x,y]=turn(258,144,h,k,bend(t))
            return [x+slide(t),y+height(t)+2.4,bend(t)+gather(t)+62]
        }
        const [x0,y0,r0]=take(.5)
        const toss=t=>{
            if(t<.308||t>=.91)return [221,196.4,0]
            if(t<.5)return take(t)
            if(t<.829){
                const u=(t-.5)/.329
                return [x0+(221-x0)*u,y0-89*u+(196.4-y0+89)*u*u,r0+(360-r0)*u]
            }
            return [221,motion(t,[[.829,196.4],[.855,194.3],[.89,196.4]]),360]
        }
        const red=part('beanbag',221,196.4,{x:t=>toss(t)[0]-221,y:t=>toss(t)[1]-196.4,r:t=>t>=.91?360:toss(t)[2],sy:[[0,1],[.329,1],[.532,.84],[.663,1.43],[.829,.67],[.87,1.15],[1,1]]})
        const mat=part('chalk',221,199,{a:[[0,.86],[.347,.81],[.49,.17],[.712,.1],[.834,1],[1,.86]],sx:[1,.9,.72,.62,.55,1.03,1]})
        const shadeFoot=part('shadow',257,197,{a:[.83,.85,.96,1,.82,.72,.17,.42,.93,.83,.83],sx:[1,1,1,1,1,.9,.58,.73,1,1,1]})
        paint(mat,oval(221,199.9,8.75,1.54),'#ad390e0e')
        paint(shadeFoot,oval(257,196.63,14.9,1.74),'#c937180e')
        skin(calf,'M260 147 L271 149 L274 157 L269 165 L261 163 L254 157Z',blue)
        detail(calf,'M263 157 L271 153 M262 150 L267 158',null,'#4f3441',.46)
        skin(heel,'M264 161 L279 147 L283 151 L270 165Z',[268,154,273,159,'#ffba5a','#d3702c','#843717'])
        paint(heel,oval(268,161,3.3,3.58),[265,160,269,164,'#d37827','#ac501b','#c8702f'])
        skin(boots,'M276 148 L280 140 L284 140 Q293 146 294 156 Q292 162 286 157 L281 153Z',shoe,shade,.21)
        detail(boots,'M280 142 Q287 145 293 155 M280 147 L284 152 M284 151 L286 147 M285 153 L289 151',null,lace,.65)
        skin(knee,'M248 159 L258 159 L264 184 L257 186 L250 169Z',[248,170,260,166,'#e4a04f','#c16925','#8f3c16'])
        detail(knee,'M249 165 L256 182',null,'#ffbd59',.77)
        paint(thigh,oval(253,161,4.64,3.52),'#dc893b')
        skin(thigh,'M251 142 L270 144 L264 163 L246 160Z',blue,'#120d18',.18)
        detail(thigh,'M248 156 L265 159 L264 163 L246 160Z M257 148 L257 157 L261 147Z','#3d2e42')
        skin(foot,'M257 182 L264 181 L268 193 L255 197 L247 196 Q244 190 257 188Z',shoe,shade,.27)
        detail(foot,'M248 194 Q260 195 267 191 L267 194 L249 197Z','#713e24')
        detail(foot,'M250 190 L255 189 L257 192 M256 185 L259 187 L264 186 M255 188 L258 190 M252 189 L256 191',null,lace,.53)
        paint(jump,'M249 141 L268 137 L273 154 L254 157 L250 149Z',blue)
        skin(reach,'M203 128 Q206 125 214 126 L232 122 L233 128 L215 130 Q206 136 208 130 L203 130Z',[219,123,222,132,'#ffe39c','#ffa554','#b94c1c'],shade,.24)
        detail(reach,'M204 129 Q207 127 213 128 M208 132 L211 130 M215 126 L228 123',null,cream,.48)
        skin(reach,'M229 121 L239 118 L244 128 L234 131Z',cotton)
        detail(reach,'M232 121 Q233 127 235 130 M236 120 Q236 126 240 129',null,cream,1.64)
        paint(body,'M240 126 L252 113 L265 120 L269 136 L249 146Z',cotton)
        line(body,'M248 141 L267 132 M251 137 L264 129 M244 129 L254 121',cream,2.2)
        skin(body,'M235 122 L248 111 L259 110 L263 127 L258 135 L249 145 L243 130Z',cotton,shade,.26)
        detail(body,'M238 122 L260 112 M241 127 L262 118 M244 132 L264 123 M246 137 L266 129 M249 143 L265 136',null,'#f4cb8d',2.55)
        detail(body,'M244 117 L247 122 L251 118 L250 111Z',bronze,cream,.53)
        skin(balance,'M254 111 L267 109 L269 120 L256 124Z',cotton)
        detail(balance,'M256 111 L258 123 M260 111 L262 121 M265 110 L267 120',null,'#fbe5a2',1.57)
        skin(balance,'M266 110 L286 106 L287 110 L267 116Z',[281,105,282,113,'#ffd889','#d87524','#80360f'])
        skin(hand,'M284 107 L296 102 L299 103 L291 108 L294 112 L284 110Z',[290,103,294,112,'#ffc06b','#ec9453','#b46122'])
        detail(hand,'M290 105 L298 103 M292 107 L297 105',null,'#ffb54f',.54)
        skin(chin,'M218 101 Q221 118 234 121 L243 116 L248 110 L246 96 L228 93Z',skinTone,shade,.24)
        detail(chin,'M224 111 L225 116 L228 116 M224 105 Q227 102 230 105',null,shade,.56)
        detail(chin,oval(230,110,2.13,2.37),'#ffdaa8')
        detail(chin,oval(229.2,111,1.29,1.59)+oval(224,113,.81,1.45),ink)
        detail(chin,'M227 118 Q232 119 233 116 C235 118 233 123 227 118Z','#672017')
        detail(chin,'M230 119 L233 119 L232 120Z','#ff7041')
        skin(chin,'M213 109 Q209 104 212 97 Q210 94 216 92 Q215 86 226 84 L223 82 L230 82 Q232 78 243 81 L241 83 Q254 85 253 91 Q257 99 248 111 L244 107 L240 108 L233 104 L224 103 L222 101 L220 107 L217 104 L218 110Z',[221,82,230,108,'#da7330','#3c1d14','#251519','#170e13'],ink,.23)
        detail(chin,'M212 102 Q215 90 225 87 M216 93 Q231 84 245 89 M235 82 Q250 84 253 97 M218 105 L219 97',null,'#7c4427',.7)
        detail(chin,'M212 102 Q210 95 216 93 M216 91 Q218 85 225 85 M229 83 Q233 79 240 81 M245 84 Q251 85 252 91',null,'#ffba4e',.61)
        skin(chin,oval(245,106,3.69,4.83),'#bc5923',shade,.18)
        detail(chin,'M243 105 Q247 101 247 107 L245 108',null,'#994116',.68)
        line(bag,'M242 122 Q247 131 263 138','#323328',2.57)
        line(bag,'M261 119 L271 131','#263529',1.78)
        skin(bag,'M258 136 L269 128 Q277 131 277 141 L264 148Z',[260,133,272,145,'#83904f','#575131','#362819'],ink,.29)
        detail(bag,'M260 135 Q269 144 275 134 L271 129Z','#626443','#ad7a30',.34)
        detail(bag,oval(270,135.4,.9),'#efac56')
        skin(red,'M212 195 Q215 194 223 192 L230 197 Q224 201 217 200Z',[221,192,222,201,'#ff9c52','#ed360e','#971709','#4a1211'],'#84220f',.22)
        detail(red,'M213 195 L223 193 L227 196 M218 200 L221 199',null,'#ef6619',.64)
        const left=part('ear',333,145,{r:[0,3,0,-6,2,-9,-18,8,-12,2,0],delay:.02})
        const right=part('tip',340,146,{r:[0,-4,3,9,2,7,15,-2,13,-9,0],delay:.05})
        patch('M329 144 L329 139 L336 140 L337 143Z','#44210e',-9,-2)
        skin(left,'M329.6 139.7 Q333 140 336 144 L331 146Z',[331,140,332,145,'#ffe496','#e1994e','#ab692c'])
        detail(left,'M331 141 L334 144 L331 144Z','#bd602b')
        skin(right,'M338 145 L343 142 L343 147Z','#ec9d4a')
        detail(right,'M340 145 L342 144 L342 146Z','#ab4b25')
    },

    vtpolesdance({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('一开一合，竹竿相击。姑娘在合竿前收脚腾空，落下时脚尖先点到沙地，裙上的织花随腰身翻起又铺开。','踏进竿间','合竿腾空','错步点地',[.238,.491,.76])
        const air=[241,56,267,171,'#c9e8d0','#cde9d1','#cbe9ce']
        const silk=[257,70,275,84,'#233c55','#152e47','#081729','#1f3445']
        const ink='#181a25',green='#1e5440',cream='#fff4cc',red='#b12a19',gold='#eda53c',tea='#9e4e20'
        const skinTone=[241,37,250,41,'#ffd596','#ef9948','#bf6428']
        const face=[268,31,277,46,'#fff1b7','#f9bb72','#dd772d']
        const legs=[244,146,260,139,'#d6782e','#f9a953','#ffce89','#e88436']
        const footShade=[260,176,268,176,'#df7b31','#ffbc69','#feaa4a','#d46421']
        const skirt=[244,104,272,147,'#7e2017','#c03c21','#242824','#34362b','#2a2224']
        const sand=[232,203,246,239,'#fff3cd','#f8d899','#f7d39a','#ffe5b4']
        patch('M231 40 L235 18 L254 0 L268 0 L268 18 L247 21 L249 38 L276 66 L264 90 L245 66Z',air,-143,0)
        patch('M253 29 L266 22 L298 21 L304 31 L305 43 L311 50 L312 64 L294 71 L244 71Z',air,-147,0)
        patch('M271 55 L298 64 L311 63 L329 51 L343 51 L348 66 L326 66 L304 86 L273 80Z',air,-201,0)
        patch('M240 53 L288 60 L285 91 L296 112 L309 124 L305 141 L279 149 L296 167 L293 184 L272 172 L269 190 L258 190 L232 145 L219 132 L246 101Z',air,-115,0)
        patch('M217 131 L250 108 L275 150 L292 165 L290 182 L247 153 L232 146Z',air,-137,0)
        patch('M151 240 L169 223 L302 218 L293 240Z',sand,-150,-3)
        patch('M164 229 L187 211 L315 211 L315 228Z',sand,-164,9)
        patch('M199 220 L238 199 L342 196 L342 220Z',sand,-198,18)
        patch('M228 211 L265 193 L293 189 L318 186 L351 176 L359 178 L359 205 L315 208Z',sand,-224,34)
        patch('M270 200 L323 184 L345 182 L343 202 L305 204Z',sand,-258,34)
        const beat=t=>motion(t,[[0,0],[.117,0],[.263,0],[.368,.36],[.463,1],[.516,.91],[.661,0],[.784,0],[.924,.18],[1,0]])
        const height=t=>motion(t,[[0,0],[.096,5],[.228,18.2],[.303,15],[.47,1.9],[.533,3],[.736,16.7],[.804,16],[.931,2.2],[1,0]])
        const shift=t=>motion(t,[[0,0],[.226,6],[.382,2],[.519,-7.8],[.74,-6.6],[.857,-3],[1,0]])
        const shade=part('reflection',275,205,{x:shift,sx:t=>.88+height(t)*.012,a:t=>.25+height(t)*.018})
        paint(shade,'M235 207 L249 205 L274 204 L284 202 L301 203 L273 207 L266 211 L253 210Z','#806867')
        paint(null,'M168 223 L183 220 L214 225 L214 236 L169 232Z M266 223 L289 226 L290 237 L265 236Z M308 190 L317 190 L317 196 L308 196Z M332 198 L343 198 L342 206 L332 206Z',[264,220,264,235,'#a55616','#cf833c','#7f370b','#572600'])
        line(null,'M168 225 L214 230 M170 229 L203 232 M266 228 L288 231 M268 231 L288 234 M308 193 L316 193','#b5712a',.6)
        paint(null,'M187 225 L278 227 L278 234 L187 232Z',[221,226,221,234,'#9e5217','#cc7733','#874619','#763611'])
        line(null,'M194 228 L265 230 M190 230 L269 232','#c68038',.57)
        const first=t=>[333-1.2*beat(t),187.6+3.36*beat(t)]
        const second=t=>[338-1.8*beat(t),197.5-2.24*beat(t)]
        const near=link(part,'first',first,t=>[151+48*beat(t),248+1.5*beat(t)])
        const far=link(part,'second',second,t=>[232-28*beat(t),248-beat(t)])
        const palmA=link(part,'grip',()=>[353,180],first)
        const palmB=link(part,'hold',()=>[356,195],second)
        const amber=[220,216,224,224,'#fff1aa','#ffc959','#d98a20','#894211']
        const bright=[280,212,284,222,'#ffe1a0','#ffbd42','#c87918','#803608']
        paint(near,'M168 241 Q254 200 320 192 L315 195 Q257 208 189 243Z','#79584943')
        paint(far,'M268 240 Q293 223 334 202 L337 204 L280 242Z','#7c574339')
        paint(near,'M144 246 L164 235 L183 236 L167 246Z',amber)
        paint(far,'M229 246 L247 235 L268 236 L251 247Z',bright)
        skin(near,'M145 245 Q221 198 304 188.4 L334 185 L334 189 Q265 193 168 246Z',amber,tea,.31)
        detail(near,'M154 241 Q233 199 304 190 L333 186 M177 237 Q259 197 298 195',null,cream,.82)
        detail(near,'M163 234 Q169 235 171 241 M178 224 Q187 224 189 234 M199 215 Q206 216 207 226 M223 207 Q230 207 231 217 M248 200 Q254 200 253 208 M274 195 Q279 195 279 201 M298 190 Q302 191 302 195 M316 188 Q319 189 318 192',null,'#a35c18',.65)
        skin(far,'M232 244 Q284 211 338 195 L339 200 Q294 216 252 246Z',bright,tea,.3)
        detail(far,'M236 243 Q285 211 338 196 M251 241 L305 211',null,cream,.76)
        detail(far,'M245 235 Q251 236 254 243 M264 223 Q271 224 274 232 M284 213 Q290 215 291 224 M305 205 Q309 206 310 213 M321 200 Q325 201 326 206',null,'#a35811',.71)
        skin(palmA,'M328 186 L334 183 L355 177 L357 184 L341 188 L337 191 L328 190 L334 188Z',[340,180,341,190,'#ffda9e','#ffac4d','#cd6926'],tea,.2)
        detail(palmA,'M331 186 Q337 183 344 182 M332 190 L334 188 M335 190 L337 188 M338 188 L339 186',null,tea,.49)
        skin(palmB,'M333 196 L339 194 L355 192 L357 200 L346 201 L341 205 L333 203 L339 198Z',[340,193,342,204,'#fee5a1','#e98940','#b25521'],tea,.24)
        detail(palmB,'M334 196 L342 196 L336 201 M337 204 L342 200 M340 204 L344 201',null,tea,.54)
        skin(null,'M350 178 L360 173 L360 187 L356 189Z M354 193 L360 191 L360 203 L357 202Z',silk,ink,.26)
        detail(null,'M351 178 L357 188 M355 192 L359 201',null,red,1.86)
        detail(null,'M352 178 L358 188 M355 192 L359.5 201',null,cream,.5)
        const jump=part('jump',269,106,{x:shift,y:height})
        const sway=t=>motion(t,[[0,0],[.122,2],[.267,8.1],[.394,3],[.543,-3.9],[.736,-6.3],[.896,2.2],[1,0]])
        const torso=part('torso',269,102,{r:sway},jump)
        const nape=part('neck',269,51,{r:t=>-.86*sway(t)+2*Math.sin(4*Math.PI*t)},torso)
        const scarf=part('scarlet',286,47,{r:[0,-8,-18,-6,8,15,6,-12,-7,2,0],delay:.06},nape)
        const lift=part('lift',256,60,{r:[0,-13,-27,-30,-15,-4,-17,-23,-10,-2,0]},torso)
        const elbow=part('elbow',242,40,{r:[0,-14,-22,-18,2,7,-15,-20,-9,3,0],delay:.036},lift)
        const wrist=part('wrist',248,12,{r:[0,12,22,28,18,-4,6,19,11,3,0],delay:.044},elbow)
        const out=part('stretch',280,67,{r:[0,2,13,18,7,-7,-14,-5,11,7,0]},torso)
        const low=part('low',303,74,{r:[0,-9,-14,1,6,-2,-6,-12,-7,2,0],delay:.046},out)
        const fingers=part('hand',328,57,{r:[0,-7,11,34,22,-11,-16,11,26,8,0],delay:.061},low)
        const back=part('rear',260,137,{r:[0,1,18,10,-14,-32,-11,7,4,0]},jump)
        const toe=part('toe',284,162,{r:[0,-6,8,-1,12,24,18,3,1,0],delay:.04},back)
        const lead=part('lead',238,134,{r:[0,2,9,3,-9,-10,-3,14,17,2,0]},jump)
        const foot=part('foot',263,167,{r:[0,8,24,12,11,-18,2,16,13,-4,0],delay:.04},lead)
        const panel=part('skirt',270,102,{r:[0,3,7,2,-5,-9,-2,6,10,4,0],delay:.045},jump)
        const pleat=part('pleat',278,110,{r:[0,2,-8,-13,-9,-2,7,3,0],delay:.06},panel)
        skin(back,'M247 137 L264 138 L286 159 L281 164 L256 150Z',[270,146,263,157,'#c86c25','#ffae54','#d6802f'])
        skin(toe,'M280 162 Q284 156 289 159 L289 166 L292 179 Q290 181 286 174Z',[281,168,292,170,'#fcc675','#f8993b','#dc7629'],tea,.2)
        detail(toe,'M287 164 L288 170 L291 177 M289 174 L291 175',null,cream,.4)
        skin(lead,'M228 131 L248 133 L264 164 L265 169 L259 170 L251 156Z',legs)
        detail(lead,'M239 137 Q255 154 261 165',null,'#ffd187',1.16)
        skin(foot,'M259 166 Q266 161 269 166 L267 173 L267 184 L264 188 L261 180Z',footShade,tea,.2)
        detail(foot,'M260 166 L263 175 Q263 181 265 185 M264 180 L266 183 M266 179 L267 182',null,'#cf6d26',.45)
        skin(lift,'M247 40 L263 57 L253 65 L236 45Z',silk)
        detail(lift,'M254 63 L245 47 M254 61 L247 46 M250 44 L258 59',null,'#3e465a',.54)
        skin(elbow,'M238 36 Q240 21 247 11 L250 12 Q246 23 245 37 L241 41Z',skinTone)
        detail(elbow,'M239 35 Q241 21 247 12',null,'#fff6c1',.67)
        skin(wrist,'M246 13 Q247 9 253 8 L260 2 L257 8 L265 6 L266 8 L260 10 L265 11 L262 12 L258 11 L261 13 L255 12 L249 14Z',face,tea,.18)
        detail(wrist,'M252 10 L263 8 M254 10 L262 11 M249 10 L257 6',null,'#b45a24',.3)
        skin(lift,'M235 44 Q242 34 247 34 L250 41 L240 50Z',red,ink,.28)
        detail(lift,'M236 44 L247 35 M239 48 L249 39 M239 44 L243 44 L243 40 L246 41 L247 37',null,gold,.7)
        skin(torso,'M259 55 L269 51 L279 57 Q286 64 274 81 L272 88 L280 96 L255 104 L251 90 L249 67Z',silk,ink,.38)
        detail(torso,'M252 77 L255 65 M258 82 L262 62 M272 83 L277 63 M268 81 L273 67',null,'#39536b',.61)
        skin(torso,'M251 86 L272 82 L275 88 L250 94Z',red,ink,.34)
        detail(torso,'M251 87 L272 83 M251 90 L273 86 M252 93 L275 88 M255 87 L258 90 L261 86 L264 89 L267 85 L270 88',null,gold,.61)
        skin(nape,'M262 41 L265 38 L264 34 L270 31 L274 26 L283 27 L282 42 L275 47 L275 54 L265 58 L267 46Z',face,tea,.23)
        detail(nape,'M269 33 L270 31 L272 32 L271 33Z M265.5 35 L267 36 L265 36Z',ink)
        detail(nape,'M268 31 Q271 28 273 31 M264 37 L267 38',null,ink,.37)
        detail(nape,'M263 38 L267 37 L266 39Z',red)
        skin(nape,'M275 27 L279 25 L294 37 Q292 49 280 49 L276 42 L280 40Z',ink)
        detail(nape,'M276 28 Q277 35 284 42 M278 28 Q278 34 288 44',null,'#5d4031',.43)
        skin(nape,'M278 25 Q294 23 301 32 L299 45 L284 48 L285 40Z',red,ink,.29)
        detail(nape,'M282 25 L288 44 L295 28 M286 44 L299 35 M290 28 L288 35 L286 30 L290 29 M295 37 L298 40 L294 42',null,cream,.85)
        detail(nape,'M284 26 L288 39 L293 26 M288 46 L300 37',null,ink,.75)
        skin(scarf,'M284 47 L301 50 L309 53 L305 58 L295 53 L297 60 L292 62Z',red)
        detail(scarf,'M287 48 L296 53 L301 52 M288 49 L292 55 L294 54',null,gold,.57)
        detail(nape,oval(276,45.6,1.78),'#b8ab92',cream,.35)
        detail(nape,'M275 47 L274 51 M276 47 L276 52 M277 47 L278 51',null,cream,.52)
        skin(torso,'M252 61 Q257 52 265 58 Q270 59 277 55 Q277 68 262 69 Q252 68 252 61Z',cream,ink,.29)
        detail(torso,'M254 60 Q257 69 272 62 M255 58 Q261 65 274 59',null,'#917247',.49)
        for(const [x,y] of [[253,69],[257,71],[261,72],[265,71],[269,70]]){
            detail(torso,oval(x,y,1.61),cream,'#957553',.31)
            detail(torso,`M${x-1} ${y+1} L${x-2} ${y+5} M${x} ${y+1} L${x} ${y+4}`,null,cream,.52)
        }
        skin(out,'M280 60 Q288 63 301 69 L299 82 Q288 78 277 72Z',silk)
        detail(out,'M282 61 Q283 68 292 71 L284 65 L299 73 L283 70 L298 77',null,'#344661',.55)
        skin(low,'M303 69 Q312 66 327 55 L330 58 L310 75 L303 77Z',[314,61,319,70,'#fff4c6','#ffb75e','#d77b27'])
        skin(fingers,'M326 55 L333 54 L341 52 L340 55 L336 56 L345 61 L339 60 L339 63 L333 59 L327 59Z',[329,54,331,62,'#ffd697','#e88839'],tea,.21)
        detail(fingers,'M333 56 L340 54 M334 57 L342 60 M335 58 L338 61',null,'#b65521',.43)
        skin(out,'M299 68 L307 68 L304 84 L296 80Z',red,ink,.37)
        detail(out,'M300 69 L297 80 M305 68 L302 82 M303 70 L300 72 L302 74 L299 77 L301 79',null,gold,.74)
        skin(pleat,'M281 105 Q294 122 307 126 Q305 140 281 142 L268 137Z',skirt,ink,.26)
        detail(pleat,'M288 115 L290 136 Q299 132 305 127 M286 112 L292 130 L298 124',null,gold,.73)
        skin(panel,'M222 130 Q235 110 253 105 Q274 94 284 99 L289 108 Q284 121 289 144 L265 145 L248 147 Q227 145 222 130Z',skirt,ink,.32)
        detail(panel,'M225 128 L242 111 L277 102 L273 127 L267 142Z',green)
        detail(panel,'M224 129 L267 145 L270 134 L230 123Z M237 112 L285 111 L285 101 L274 99Z',red,ink,.36)
        detail(panel,'M225 128 L267 142 M229 125 L269 139 M242 108 L272 110 L284 107 M251 104 L278 101 L285 104 M274 136 L284 134 M268 141 L281 113',null,gold,.99)
        detail(panel,'M255 109 L259 115 L269 115 L262 121 L265 129 L255 124 L246 128 L249 121 L241 115 L252 115Z',red,cream,1.13)
        detail(panel,'M248 116 L255 120 L255 111 M263 116 L255 120 L262 126 M249 125 L255 120',null,gold,.66)
        detail(panel,'M232 125 L235 130 L241 128 L246 133 L251 132 L255 137 L262 135 L266 140 M246 109 L252 106 L259 108 L264 104 L270 108 L275 104 L279 108 M275 124 L279 128 L282 122 L286 127',null,cream,.55)
    },
}
