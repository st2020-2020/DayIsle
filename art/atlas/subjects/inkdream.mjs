// Imagined animals, spirits and handmade stage effects. All coordinates
// refer to the painted 360 × 240 paper, including desktop brush highlights.
function strokes(s,j,colour,width,...paths) {
    s.detail(j,paths.join(' '),null,colour,width)
}
function flecks(s,j,colour,x,y,points) {
    let d=''
    for(const [u,v,r] of points)d+=s.oval(x+u,y+v,r,.71*r)
    s.detail(j,d,colour)
}
function glint(s,j,x,y,size,tint) {
    let d=''
    for(let n=0;n<8;n++){
        const r=(n%2?.19:n%4?.7:1)*size
        d+=(n?'L':'M')+[x+r*Math.sin(n*Math.PI/4),y-r*Math.cos(n*Math.PI/4)]
    }
    s.paint(j,d+'Z',tint)
}
// Solve each pair of knee arcs at authoring time. The near and far feet
// follow different ground lines and lift from heel to toe in opposite phase.
function walk(s,name,hip,knee,beats,parent='root') {
    const angle=(x,y)=>Math.atan2(y,x)
    const [x,y]=hip,[u,v]=knee,[,a,b]=beats[0]
    const l=Math.hypot(u-x,v-y),h=Math.hypot(a-u,b-v)
    const rest=angle(u-x,v-y), distal=angle(a-u,b-v)-rest
    const proximal=[], lower=[], roll=[]
    for(const [t,X,Y,foot] of beats) {
        const d=Math.max(Math.abs(l-h)+.05,Math.min(l+h-.025,Math.hypot(X-x,Y-y)))
        const flex=Math.sign(distal)*Math.acos((d*d-l*l-h*h)/(2*l*h))
        const tilt=angle(X-x,Y-y)-angle(l+h*Math.cos(flex),h*Math.sin(flex))
        const r=(tilt-rest)*180/Math.PI,q=(flex-distal)*180/Math.PI
        proximal.push([t,r])
        lower.push([t,q])
        roll.push([t,foot-r-q])
    }
    const up=s.part(name,x,y,{r:proximal},parent)
    const leg=s.part(name+'Shin',u,v,{r:lower},up)
    return [up,leg,s.part(name+'Foot',a,b,{r:roll},leg)]
}
export default {
    mowingtiger(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('白虎收翅俯冲，肉垫轻轻一碰，金珠就往高处弹去。再一扇翅，尾尖也跟着扬起。','探爪','逐珠','展翅',[.256,.476,.813])
        const field=[182,70,342,66,'#022D1A','#032D1A','#022B18'],gold='#D0A347',cream='#FFF4DF',soot='#382E25',shade='#997649'
        const hide=[258,107,263,141,'#C5B198','#FFF9E7','#EEE2CB','#BAA786','#A69477']
        const hind=[312,137,306,148,'#FBEAD0','#E6DCC7','#AA986E','#695A42']
        const white=[220,100,220,115,'#E8DCC9','#FBF8EE','#DFCFB4']
        patch('M182 106 L203 101 L224 91 L253 87 L262 77 L285 29 L336 25 L344 75 L330 81 L353 85 L351 165 L287 164 L262 154 L234 152 L221 138 L183 134Z',field,-179)
        const flight=part('flight',265,120,{x:[0,-2,-11,-13,-10,-3,-5,-4,0],
            y:[0,6,9,-4,-11,-2,6,-5,0],r:[0,-3,-.46,3,2,-2,-2.2,.3,0]})
        const tail=part('tail',307,124,{r:[0,5,8,-1,9,13,7,2,0],delay:.044},flight)
        const tip=part('tip',330,109,{r:[0,12,6,-16,-6,9,7,-5,0],delay:.079},tail)
        skin(tail,'M303 120 C322 119 327 118 326 106 L334 105 Q335 129 306 127Z',
            [307,119,309,129,'#F8E6CC','#C8AC87','#86745D'])
        skin(tip,'M326 110 C319 91 337 83 344 92 Q345 98 340 96 Q330 93 334 109Z',
            [327,96,334,100,'#D3C4A7','#F9EDDA','#94856C'])
        detail(tail,'M309 120 Q314 122 313 127 L316 126 L312 120Z M318 118 Q323 119 322 125 L325 123 L321 117Z M325 114 Q329 115 330 119 L332 116 L326 111Z',soot)
        detail(tip,'M325 103 Q329 101 333 104 L333 107 Q329 105 325 108Z M325 96 Q328 93 333 99 L334 96 L330 92 L327 93Z M334 89 L337 89 L338 95 L335 96Z',soot)
        const thigh=part('farKnee',289,135,{r:[0,-2,-7,6,12,-5,-2,3,0]},flight)
        const farFoot=part('rearHock',307,148,{r:[0,-5,4,1,2,2,4,-1,0],delay:.035},thigh)
        skin(farFoot,'M301 148 Q302 141 310 144 L323 155 Q329 163 319 162 Q313 158 302 147Z',
            [313,149,317,159,'#B09D7B','#E9D3B3','#FEF3D9'],soot,.34)
        skin(thigh,'M280 138 L301 134 L311 146 L309.5 151 Q284 152 280 138Z',hind)
        strokes(s,thigh,'#554834',1.74,'M293 141 Q294 147 289 147 M299 142 Q298 148 296 149 M305 143 L301 150')
        strokes(s,farFoot,shade,.45,'M318 156 Q321 159 325 158 M315 157 Q321 161 322 161')
        const arm=part('reach',248,126,{r:[0,-12,11,26,32,8,-13,-8,0]},flight)
        const wrist=part('paw',218,122,{r:[0,-7,9,13,-15,-7,23,-4,0],delay:.026},arm)
        skin(arm,'M214 116 Q232 121 248 119 L253 133 Q238 138 222 129 L212 125Z',
            [227,117,224,131,'#FFF0D6','#EFE5D8','#AE9577'],shade,.35)
        detail(arm,'M223 119 Q228 122 229 131 L230 128 L226 119Z M231 119 Q235 122 236 133 Q239 127 234 120Z M237 120 L243 130 L240 119Z',soot)
        skin(wrist,'M222 119 Q218 127 220 128 L206 124 Q199 118 209 114 Q214 114 222 119Z',
            [212,115,210,125,'#FAF8ED','#D9C3A4','#877156'],soot,.4)
        detail(wrist,oval(211,122,2.16,1.7)+oval(207,119,1.1)+oval(210,118.5,1)+oval(214,119.6,1.3)+oval(216.8,124,1),soot)
        strokes(s,wrist,cream,.53,'M204 118 Q207 112 215 116 M208 115 L207 118 M213 116 L212 118')
        const body='M238 108 Q248 94 259 104 L279 112 Q296 117 307 120 Q319 126 314 141 Q312 149 290 142 Q271 147 244 135Z'
        paint(flight,body,hide)
        skin(flight,body,hide,shade,.33)
        detail(flight,'M248 117 Q260 116 262 106 Q265 117 248 122Z M251 126 Q263 122 265 113 L266 120Z M253 137 Q267 131 267 123 Q271 132 253 137Z',soot)
        let stripes=''
        for(let n=0;n<6;n++){
            const x=267+n*7.4,y=116+Math.sin(n)*2
            stripes+='M'+[x,y]+' Q'+[x+8,y+8,x+5,141]+' Q'+[x+13,131,x+4,y+2]+'Z'
        }
        detail(flight,stripes,soot)
        strokes(s,flight,'#8F7053',.61,'M266 139 Q279 142 288 139 M289 140 Q302 143 310 142')
        const near=part('nearKnee',303,135,{r:[0,-11,-12,-3,5,-11,-8,-4,0]},flight)
        const heel=part('nearHock',319,142,{r:[0,-5,5,1,3,-8,4,-1,0],delay:.036},near)
        skin(heel,'M317 136 Q320 135 325 140 L334 149 Q338 158 330 157 Q323 155 315 145Z',
            [319,145,329,153,'#B5A27C','#E9D5BB','#F9F0DB'],shade,.34)
        strokes(s,heel,shade,.46,'M330 151 Q331 154 334 152 M327 152 Q332 156 334 154')
        skin(near,'M296 119 C306 120 311 129 315 136 L321 137 L319 146 Q297 148 295 135Z',
            [309,125,305,145,'#BBA888','#FAF1DD','#CAB58F'],shade,.37)
        detail(near,'M299 122 Q309 130 304 143 Q306 133 296 124Z M307 126 Q316 135 309 144 Q312 136 306 129Z M315 135 Q318 138 313 146 Q320 144 318 137Z',soot)
        const breast=part('otherArm',266,131,{r:[0,5,-9,-18,-6,6,14,0]},flight)
        const toe=part('otherPaw',250,136,{r:[0,-22,-8,9,12,6,-7,0]},breast)
        skin(breast,'M246 135 Q257 124 266 126 Q278 139 258 139 L248 141Z',
            [260,126,261,139,'#AB8B6A','#FDF7EB','#E4D8BF','#8E7650'],shade,.37)
        detail(breast,'M254 130 Q264 125 268 134 Q262 130 254 130Z M261 132 Q267 134 265 139 L264 137Z',soot)
        skin(toe,'M253 131 Q254 140 248 145 C242 150 233 142 243 136Z',
            [244,133,249,144,'#F9ECD2','#FFF9EF','#D7BC93'],shade,.37)
        strokes(s,toe,shade,.43,'M240 139 Q239 142 242 145 M244 141 Q242 144 245 146 M247 141 Q246 144 249 144')
        const head=part('head',251,114,{r:[0,-11,2,13,18,9,-7,-2,0]},flight)
        skin(head,'M232 98 L237 95 Q242 86 246 96 L255 96 Q260 98 257 106 L254 114 L244 121 L237 116 Q227 116 225 111 Q221 108 229 103Z',
            [233,99,243,119,'#998067','#FFF9EA','#F7E9D9','#B3A27B'],shade,.43)
        detail(head,'M235 99 Q242 100 244 96 L248 98 Q245 102 235 99Z M234 99 L231 104 L239 100 L235 101Z M231 106 Q236 111 243 106 Q239 113 231 106Z M244 102 Q240 110 240 114 L245 109Z M249 105 Q249 112 243 117 Q251 115 252 109Z M252 113 L246 119 L253 115Z',soot)
        detail(head,'M229 104 L233 102 L237 105 Q232 107 229 104Z',soot)
        detail(head,oval(233.3,104.2,1.5,1.1),'#DAB03A')
        detail(head,oval(233,104.3,.69,.99),soot)
        detail(head,oval(232.7,104,.27),cream)
        detail(head,'M224.5 107 L228 108 L225 109Z','#7E3A2D')
        strokes(s,head,soot,.41,'M225 109 L226 111 L232 111 M228 113 L235 113 M229 109 L231 109')
        line(head,'M228 110 Q221 107 216 109 M229 110 Q221 109 218 113 M225 109 Q220 104 217 104 M227 111 Q221 112 220 114','#D4E5D9BB',.24)
        const wink=part('blink',233.7,104.4,{a:[0,0,.04,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},head)
        paint(wink,oval(233.7,104.4,2.7,1.3),'#E8DCC9')
        line(wink,'M231 104 Q233 106 236 104',soot,.63)
        const ear=part('ear',249,105,{r:[0,17,24,-7,-18,17,0],delay:.027},head)
        skin(ear,'M245 101 Q257 90 257.7 100 Q258 105 249 107Z',
            [248,99,252,105,'#F4DABD','#C48668','#836451'],cream,.75)
        // Two overlapping fans. Independently opening outer primaries
        // and tucking the inner feathers changes the silhouette on each beat.
        const far=part('farWing',265,109,{r:[0,3,-5,-16,-11,3,6,-8,0],
            sy:[1,.85,.47,.72,1.03,.64,.52,.98,1]},flight)
        const wing=part('nearWing',265,112,{r:[0,2,12,4,-12,3,11,-10,0],
            sy:[1,.92,.49,.53,1.03,.84,.47,.85,1],sx:[1,1,.94,1,1,.93,.94,1,1],delay:.024},flight)
        const fan=part('tips',281,84,{r:[0,-6,7,13,-6,-13,10,1,0],delay:.049},wing)
        const feather=[286,89,318,40,'#DFCB9F','#FFF6E0','#F5E6C6','#519279','#166156','#ECB956']
        const farwing='M264 109 C273 97 258 90 274 76 Q305 47 296 38 Q304 41 300 55 L305 44 Q308 53 303 60 L309 51 Q309 58 301 67 L309 61 Q307 68 299 72 L304 71 Q299 79 288 82 L292 82 Q281 95 271 112Z'
        skin(far,farwing,[268,90,302,43,'#AC9678','#FBE9C7','#639075','#C29747'],gold,.41)
        strokes(s,far,gold,.57,'M272 96 C275 77 300 68 300 48 M269 96 Q278 88 298 65 M275 88 L304 56 M268 94 L274 82')
        skin(fan,'M273 87 C305 62 326 43 320 31.5 Q330 35 324 50 L330 41 Q335 49 325 60 L335 53 Q334 63 323 72 L333 66 Q332 74 320 81 L328 79 Q326 86 313 90 L321 90 Q317 96 308 96 L312 98 Q309 104 297 102 L307 105 Q303 110 297 110 L303 111 Q300 116 284 112Z',
            feather,gold,.44)
        for(const [x,y,bend] of [[320,32,9],[330,41,8],[335,53,7],[332,66,6],[328,79,6],[321,89,5],[312,98,4],[307,104,2],[303,111,2]]){
            const u=281,v=96,k=v-(v-y)*.52
            detail(fan,'M'+[u,v]+' Q'+[(u+x)/2+bend,k+5,x,y]+' Q'+[(u+x)/2+bend+2,k+14,u,v+3]+'Z',feather,gold,.4)
        }
        skin(wing,'M264 111 Q273 108 275 91 Q277 83 303 68 Q292 82 293 100 Q294 110 300 115 L294 115 L295 118 L289 119 L292 121 L286.6 121 L285 124 L279 125 Q269 120 264 111Z',
            [271,94,292,115,'#FBEDD6','#F5E9CF','#9E8050','#FDECCC'],gold,.48)
        const down=[273,91,289,114,'#FFF7E8','#D4B480','#F5EBD1']
        for(let row=0;row<2;row++){
            let barbs=''
            for(let k=0;k<6;k++){
                const x=265+k*3+row*4,y=111-k*k*.69-row*4
                barbs+='M'+[x,y]+' Q'+[x+5,y+5,x+12,y+5]+' Q'+[x+7,y+10,x,y]+'Z'
            }
            detail(wing,barbs,down,gold,.45)
        }
        const sun=part('sun',193.7,117,{x:[0,1,-1.65,-14,-19,-17,-9,-5,0],
            y:[0,10,-1,-22,-38,-29,-1,10,0]})
        skin(sun,oval(193.7,117,4.4),[193,113,194,121,'#F8A40A','#FEEE7A','#CA7106'],gold,.48)
        const glinting=part('wink',192,115.7,{r:[0,45,96,144,180],sx:[1,.63,1.72,1,1.26,1],sy:[1,.74,1.43,1.15,1.13,1]},sun)
        glint(s,glinting,192,115.7,2.5,'#FFFFD3')
    },

    moroamingpeak(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('青峰跨过云雾，墨脚掌一前一后走出两步。山巅小亭跟着点头，红绸被风抖开。','提踵','落脚','迎风',[.224,.49,.769])
        const xuan='#F7EBDC',rock='#49443F',pine='#193D35',gold='#D8AC5F'
        patch('M173 206 L174 187 L204 180 L214 128 L196 116 L226 83 L233 55 L273 25 L329 23 L336 63 L356 73 L351 119 L335 138 L316 152 L330 176 L327 197 L293 200 L288 173 L268 145 L235 180 L217 206Z',
            xuan,-173)
        patch('M172 207 L189 199 L258 196 L316 190 L347 198 L343 205 L236 209Z',xuan,-169)
        const ground=part('nearGround',208,201,{x:[0,18,36,55,72,70,39,11,0],y:[0,1,0,0,-1,-2,-1,0],
            a:[.78,.85,.91,.73,.42,.07,.26,.42,.78],sx:[1,.88,.91,1,.8,.61,.7,.91,1]})
        const farGround=part('farGround',308,199,{x:[0,-7,-34,-58,-65,-49,-30,-15,0],sx:[1,.66,.42,.81,1.29,1.15,1,1,1],a:[.72,.33,.18,.38,.61,.73,.78,.75,.72]})
        paint(ground,oval(201,202,27,1.59),[174,202,228,202,'#00352D26','#9F533D30','#1736291C'])
        paint(farGround,oval(309,199,22,1.25),[287,199,331,199,'#00352D26','#96533D30','#1736291C'])
        line(ground,'M188 202 L216 201 M192 204 L225 203 M194 203 L232 201','#77453626',.61)
        line(farGround,'M289 199 L327 199 M303 198 L326 197 M300 200 L331 199','#66533D2A',.6)
        const [left,calf,foot]=walk(s,'nearLeg',[248,133],[226,158],[
            [0,208,191,0],[.125,223,192,0],[.25,242,191,0],[.377,263,191,2],
            [.476,281,186,-13],[.575,289,173,-40],[.641,281,164,-65],[.747,254,163,-53],
            [.831,226,171,-30],[.931,204,183,5],[1,208,191,0]])
        const [right,shin,toe]=walk(s,'farLeg',[282,134],[285,155],[
            [0,318,183,0],[.094,319,173,-17],[.177,306,166,-34],[.26,280,171,-24],
            [.34,260,175,0],[.445,246,184,18],[.5,249,188,19],[.625,264,188,19],
            [.75,283,188,19],[.875,301,188,17],[1,318,183,0]])
        const ink=[214,172,220,176,'#241F1A','#66574D','#312F2E','#47413B']
        const umber=[287,159,309,180,'#221F1E','#554A42','#251E19','#42372D']
        const dry='#A08271'
        // The rear leg shows through the gap in the moving brush stroke.
        paint(right,'M277 132 Q282 130 289 134 L289 153 Q287 162 282 157Z',umber)
        skin(right,'M278 143 L288 141 Q287 150 291 156 Q282 161 281 155Z',umber,rock,.39)
        strokes(s,right,dry,.48,'M286 155 L283 143 M283 157 L280 144')
        skin(shin,'M284 151 Q293 152 300 160 Q312 177 319 180 L317 185 Q308 174 296 165 Q281 158 284 151Z',umber)
        strokes(s,shin,dry,.5,'M285 155 Q298 158 312 177 M293 160 L301 168 M300 162 L313 178')
        skin(toe,'M313 179 Q322 178 324 184 Q322 189 316 193 Q315 202 298 200 Q296 195 307 194 L312 191 L312 184Z',
            [302,193,311,200,'#191816','#715E54','#28221E'],rock,.43)
        strokes(s,toe,'#B9987B',.74,'M319 182 L313 194 Q307 199 300 198 M315 184 L310 194 L301 196 M301 195 Q299 198 302 198')
        paint(toe,oval(317,183,3.63,3.5),[314,180,319,185,'#2B2521','#65554B','#1D1B19'])
        line(toe,'M318 182 Q316 184 315 187','#887A6C',.57)
        paint(shin,oval(285,155,3.5,3.7),umber)
        line(shin,'M284 152 Q283 156 287 158','#9A8570',.47)
        line(right,'M282 137 L285 155','#473D37',5.23)
        line(shin,'M285 155 L296 162 L317 183','#463C36',2.88)
        paint(left,'M244 130 L252 131 Q239 149 229 161 L223 156Z',rock)
        paint(left,'M240 139 L247 136 Q236 148 230 160 Q224 165 222 157 L231 145Z',ink)
        strokes(s,left,dry,.48,'M225 158 L239 140 M231 149 L233 145')
        paint(calf,'M223 156 Q228 151 231 160 Q221 174 209 193 L204 192 Q214 166 223 156Z',ink)
        strokes(s,calf,'#E9DCC6',.34,'M207 188 Q215 172 226 157 M207 181 L223 157 M218 170 L222 162 M211 184 L219 172')
        skin(foot,'M199 192 L206 187 Q212 185 211 195 Q214 204 201 203 L181 205 Q173 202 183 198 Q195 197 200 190Z',
            [193,194,194,205,'#241E1A','#6D5C4F','#2C2622','#362F2A'],rock,.48)
        strokes(s,foot,'#C3A78E',.82,'M181 201 Q199 198 206 190 M207 194 L192 201 M181 199 L184 200 L183 204 M190 199 L189 204 M195 200 L194 204')
        paint(calf,oval(226,158,3.86,3.4),[222,156,229,161,'#28231F','#68584F','#25211E'])
        line(calf,'M224 159 Q225 156 228 156','#85796F',.43)
        line(calf,'M226 158 Q218 171 208 191','#483F39',3.61)
        line(calf,'M222 166 L210 186 M224 163 L220 170','#B2A593',.46)
        line(left,'M226 158 L237 144 L248 133','#3D3732',4.65)
        line(calf,'M223 163 L214 181 M225 165 L220 171 M209 190 L215 180','#C0A686',.3)
        line(left,'M226 156 L237 144 M235 142 L240 137 M230 155 L236 147','#AD947B',.51)
        paint(foot,oval(208,191,3.21,3.67),[205,189,209,194,'#302D2C','#463932','#2C2724'])
        line(foot,'M208 189 L205 194','#69554C',.6)
        const peak=part('stroll',266,134,{x:[0,-2.8,0,2.8,0,-2.8,0,2.8,0],
            y:[0,-4,-6,-3,1,-2,-7,-4,0],r:[0,-1.9,.2,2.2,.6,-1.8,1.1,2.7,0]})
        const mountain='M204 115 L214 105 L232 91 L237 95 L244 84 L259 78 L244 74 L257 63 L269 69 L273 63 L278 65 L283 54 L269 54 L280 43 L289 47 L300 43 L307 39 L317 42 L311 47 L319 62 L322 58 L329 79 L339 78 L347 85 L341 106 L329 116 L325 113 L317 121 L324 124 L310 132 L314 137 L296 137 L291 147 L285 146 L281 144 L279 145 L272 146 L266 137 L259 140 L255 139 L247 143 L241 145 L231 145 L233 139 L241 129 L224 131 L223 114Z'
        const ridge=[301,53,311,119,'#4881A4','#1F5DAC','#59AA9A','#9FC5AB','#F6E7D8']
        skin(peak,mountain,ridge,rock,.53)
        detail(peak,'M277 80 Q297 62 305 52 L311 47 L316 71 L326 90 L319 89 L303 94Z',
            [308,49,302,94,'#164B97','#325D9E','#53A99C','#C6D5B0','#FBF0DD'])
        detail(peak,'M243 108 L261 75 L275 79 L287 76 L302 81 L289 83 L274 88 L260 87 L251 109Z',
            [248,102,256,80,'#B6CAB2','#3C7392','#2F957B'],pine,.38)
        detail(peak,'M229 131 L227 113 L240 107 L252 110 L259 121 L283 99 L302 99 L339 84 L321 101 L263 130Z',
            [272,107,274,130,'#267D74','#7BB99E','#E9E0C9'])
        detail(peak,'M231 145 L239 132 L253 129 L283 119 L305 105 L323 99 L339 86 L332 108 L310 122 L293 130 L275 143 L263 136 L249 140Z',
            [289,112,296,129,'#274D6C','#1B5792','#487897','#B9BEA8','#E5CEB2'],rock,.38)
        detail(peak,'M281 55 L284 64 L277 84 L284 78 L289 57 L294 47 L290 48Z M300 63 L309 50 L311 71 L305 64 L296 78 L299 65Z M315 68 L312 88 L324 76 L318 61 L316 71Z','#5E123A5F')
        strokes(s,peak,'#326275',.58,'M272 85 L279 55 L282 62 L279 79 M291 53 L290 62 L285 76 M296 72 Q301 60 308 56 L310 76 M311 60 L319 88 M316 59 Q320 66 317 80 M320 61 L324 76')
        const fog='M242 100 Q243 93 250 94 Q253 88 258 93 Q266 91 273 98 Q281 98 282 102 Q254 97 242 105Z M295 98 Q301 91 307 93 Q308 88 315 89 Q324 79 332 86 Q321 86 317 90 Q314 96 295 98Z M235 124 Q244 121 251 123 Q254 114 267 113 Q273 107 286 113 Q266 112 260 121 Q247 122 235 129Z'
        detail(peak,fog,[277,90,279,119,'#CFFEF3DD','#F2FAECD3','#92FFF4DE','#DDFFF1D5'])
        strokes(s,peak,'#FDF3D8',.6,'M244 100 Q247 95 253 96 Q255 91 257 97 Q264 92 266 98 M303 93 Q315 91 321 85 M248 119 L264 117 Q268 111 279 113')
        strokes(s,peak,gold,.69,'M233 140 L241 133 L258 128 L266 121 L280 121 L291 115 L310 103 L327 97 L337 88',
            'M305 49 L300 57 L295 61 L293 69 L286 76 M259 79 Q275 76 289 77 L299 82 M226 114 L238 109 L249 111')
        let cracks=''
        for(let k=0;k<12;k++){
            const x=257+6.4*k, y=135-k*3.1+3*Math.sin(2*k)
            cracks+='M'+[x+4,y-9]+' L'+[x+1,y-6]+' L'+[x+2,y-4]+' L'+[x-1,y+5]
        }
        strokes(s,peak,'#283F49',.5,cracks)
        for(const [x,y,f] of [[231,111,1],[258,76,.68],[284,55,.82],[308,48,.61],[333,88,.65],[254,126,.86],[308,140,.59]]){
            strokes(s,peak,rock,1.07,'M'+[x,y]+' Q'+[x-7*f,y-11*f,x+6*f,y-11*f],
                'M'+[x-2*f,y-5*f]+' L'+[x-11*f,y-9*f])
            flecks(s,peak,pine,x,y,[[-13*f,-9*f,3*f],[-10*f,-10*f,4*f],[-4*f,-9*f,3*f],[2*f,-11*f,4*f],[7*f,-12*f,3*f],[11*f,-10*f,2.4*f]])
        }
        skin(peak,'M287 36 L295 32 L303 37 L302 47 L289 47Z','#FFF0CA',rock,.44)
        detail(peak,'M288 37 Q294 37 295 32 Q298 36 303 37 L300 39 L290 39Z','#A64A30',rock,.38)
        strokes(s,peak,'#732C24',.69,'M291 39 L291 45 M294 39 L294 45 M300 39 L300 45 M288 46 L301 46')
        line(peak,'M303.1 45 L303.1 26.8',rock,.45)
        const flag=part('banner',303,29,{r:[0,5,9,-7,-12,3,7,-3,0],sy:[1,1.7,.8,1.31,.72,1.4,.7,1]},peak)
        skin(flag,'M302.9 27.5 C311 24 313 33 325 31.5 C316 37 311 29 303 31Z',
            [303,28,318,34,'#C53213','#EF4F19','#922D1C','#FF6F2E'])
        strokes(s,flag,'#E68646',.43,'M304 28 Q308 27 315 32 L320 32')
    },

    moseasilk(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('鲛人合指绕线，抬腕牵开一道珠光，纱锭悬在腕下轻转。长发飘向水流，尾鳍缓缓打开。','合指','引绡','展鳍',[.187,.489,.796])
        const deep='#051449',gold='#DDA766',pearl='#FFECD4',shadow='#913322'
        const fin=[272,164,277,202,'#9F9B8A','#76B1AB','#FFF4DB','#66AAAB','#BFB4BE','#BCDADC']
        const hide=[283,95,311,135,'#3C5C7A','#538E9F','#B6D9C6','#4F91A6','#3A647E']
        const sleeve=[258,77,272,91,'#933A32','#DA8B68','#AC4836','#852B22','#C55942']
        patch('M275 94 Q304 100 338 95 L340 211 L251 214 L249 144 L269 135 L289 132Z',deep,-182)
        patch('M295 48 L305 42 L346 42 L345 91 L315 99 L293.6 88 L290 81Z',deep,-176)
        patch('M209 47 L258 45 L266 67 L277 67 L277 81 L287 129 L286 138 L252 133 L243 103 L209 92Z',deep,-191)
        // Three pivots carry a wave along the S-shaped spine. Two more
        // splay the translucent lobes of the caudal fin independently.
        const hip=part('hip',287,101,{r:[0,-6,-9,1,9,4,-8,-3,0]})
        const spine=part('spine',302,133,{r:[0,-4,-18,3,17,4,-12,-2,0],delay:.037},hip)
        const waist=part('tail',277,151,{r:[0,6,13,-2,-18,3,12,-5,0],delay:.07},spine)
        const finTop=part('topFin',256,170,{r:[0,-3,8,12,2,-15,-24,-7,0],
            sx:[1,.79,.95,1.04,.89,.96,1,.95,1],delay:.058},waist)
        const finLow=part('lowFin',256,170,{r:[0,-11,-6,8,2,-6,13,4,0],sx:[1,.87,1,1.09,.96,.86,1.06,.96,1],delay:.095},waist)
        skin(finTop,'M255 166 C265 184 281 169 291 168 Q306 166 312 176 Q318 188 324 184 Q321 189 309 180 Q303 177 292 183 Q271 190 255 171Z',
            fin,pearl,.32)
        skin(finLow,'M254 169 Q266 181 277 182 C293 185 295 192 300 200 Q312 205 313 209 C300 205 297 198 287 201 Q261 204 254 169Z',
            [265,180,282,202,'#559398','#88ACA2','#DDE7C5','#BEA7B5','#EBDDCC'],pearl,.32)
        strokes(s,finTop,pearl,.53,'M256 169 C284 190 293 152 317 183 M256 170 Q270 184 297 174 Q309 170 313 180 M258 172 C280 188 290 174 307 178')
        strokes(s,finLow,pearl,.57,'M256 171 Q263 192 280 194 Q297 194 302 202 M256 170 Q267 189 281 189 Q294 189 301 201 M261 183 Q267 198 281 199')
        flecks(s,finTop,'#FFF6DF',291,173,[[0,0,.54],[-2,1,.39],[-6,3,.65],[4,-1,.36]])
        skin(waist,'M254 173 Q249 148 278 146 L284 155 Q254 155 261 175Z',
            [257,150,265,164,'#548B92','#BEDFD5','#57A9B7','#447592'],gold,.37)
        skin(spine,'M274 147 Q294 145 294.5 131 L309 130 Q306 155 280 156 L273 154Z',
            [287,143,293,156,'#49788E','#70ADB3','#D9EDD6','#71ACB0','#4A7D94'],gold,.39)
        paint(hip,oval(302,132,7.52,6.5),hide)
        skin(hip,'M279 100 C303 99 310 113 309.6 128 Q310 139 304 141 Q295 138 294.5 133 Q295 130 280 109Z',hide,gold,.44)
        for(const [joint,x,y,a,n,m] of [
                [hip,289,110,.77,3,3],[hip,300,119,1.42,4,3],[spine,301,136,2.11,3,3],
                [spine,294,147,2.74,4,2],[waist,273,151,2.68,3,2],[waist,259,158,1.89,2,1]]){
            const p=(u,v)=>[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)]
            let scales=''
            for(let j=0;j<n;j++){
                for(let k=0;k<m;k++){
                    const v=(k-m/2)*3.4+(j%2)*1.45,h=j*3.12
                    scales+='M'+p(h,v)+' Q'+p(h+4,v+1.7)+' '+p(h,v+3.4)
                }
            }
            strokes(s,joint,'#F3DDB0',.48,scales)
        }
        const current=part('hair',294,52,{r:[0,6,11,-3,-11,6,-6,-3,0],sx:[1,.87,1,.91,1.01,.93,.95,.96,1]})
        const curl=part('curl',317,63,{r:[0,11,-7,-15,6,3,-12,13,0],delay:.045},current)
        skin(current,'M292 49 Q304 61 312 52 C324 40 328 50 330 52 Q322 44 316 55 C315 55 332 73 310 71 C298 78 320 79 316 93 C311 76 296 93 292 60Z',
            [304,56,302,79,'#23365C','#092147','#233861','#0E1C46'])
        skin(curl,'M307 60 Q325 49 337 59 Q345 61 337 70 C345 52 329 56 327 62 C336 80 302 64 316 87 C300 77 333 71 315 64Z',
            [320,54,324,78,'#343F65','#32507C','#102343','#284266'])
        strokes(s,curl,'#988569',.34,'M307 63 Q324 53 330 59 Q332 60 335 62','M324 65 Q329 71 320 74 Q313 76 313 82')
        strokes(s,current,'#CBA671',.36,'M293 53 C310 74 325 36 330 56 M294 57 Q305 68 320 60 M294 60 C298 84 310 76 314 90')
        for(let n=0;n<2;n++){
            const streamer=part('sash'+n,292,99,{r:n?[0,-12,-1,11,2,-6,9,0]:[0,14,3,-11,9,2,-12,0],delay:.064*n})
            const d=n?'M291 97 C304 104 330 102 327 121 Q325 129 335 141 C324 131 321 126 324 118 Q324 108 294 107Z':
                'M289 102 Q321 104 316 121 Q321 136 310 143 Q319 131 311 121 Q312 105 289 106Z'
            paint(streamer,d,[298,105,321,117,'#8D3C3A','#DC8461','#BE4A32','#934028'],gold,.34)
        }
        paint('root','M277 92 Q290 84 301 101 L308 108 L285 107 L279 102Z',sleeve)
        line('root','M297 99 Q310 107 315 106',shadow,2.7)
        skin('root','M277 91 L288 88 Q297 90 303.5 100 L308 108 Q293 111 284 107Z',sleeve,gold,.49)
        line('root','M299 101 Q305 106 315 106','#C76A46',1.46)
        line('root','M300 100 Q305 104 313 105',gold,.36)
        strokes(s,'root',gold,.61,'M280 93 Q289 106 307 107 M285 93 Q293 102 306 104')
        // Solve the two wrist positions from the same strand endpoints.
        // Fingers, bobbin and forearms stay rigid while the loop opens.
        const turns=[0,-11,-3,9,6,-5,0],tension=[1,.61,.83,1.56,1.12,.74,1],drag=[0,-2,-6,-2,3,-1,0]
        const spin=part('spin',246,64.6,{r:turns,sy:tension,x:drag})
        function wrist(name,x,y,u,v,a,b){
            const w={x:[],y:[],r:[]},sleeve={x:[],y:[],r:[],sx:[]}
            for(let i=0;i<turns.length;i++){
                const angle=turns[i]*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle)
                const X=246+drag[i]+(x-246)*c-(y-64.6)*tension[i]*s
                const Y=64.6+(x-246)*s+(y-64.6)*tension[i]*c
                const U=X+(u-x)*c-(v-y)*s,V=Y+(u-x)*s+(v-y)*c
                w.x.push(X-x)
                w.y.push(Y-y)
                w.r.push(turns[i])
                sleeve.x.push(U-u)
                sleeve.y.push(V-v)
                sleeve.sx.push((a-U)/(a-u))
                sleeve.r.push((Math.atan2(b-V,a-U)-Math.atan2(b-v,a-u))*180/Math.PI)
            }
            return [part(name,x,y,w),part(name+'Cuff',u,v,sleeve)]
        }
        const [top,upper]=wrist('top',247,54,257,62,279,70)
        const [bottom,lower]=wrist('bottom',244,76,257,81,289,74)
        const bob=part('spindle',244.2,77.8,{r:[0,18,9,-19,-22,6,3,0],delay:.042},bottom)
        line(spin,'M247 54 C239 66 219 59 218 73 C218 82 230 82 244 76','#FFFFEA',.61)
        line(spin,'M247 54 C239 66 219 59 218 73 C218 82 230 82 244 76','#38FFE5A3',2)
        paint('root','M264 71 Q276 70 281 65 L286 85 L277 95 L261 93Z',sleeve)
        paint(upper,'M257 60 Q262 67 271 70 L277 73 L263 93 L254 87Z',sleeve)
        skin(upper,'M257 60 Q264 62 269 70 L279 67 L273 89 Q257 113 252 98Z',sleeve,gold,.41)
        paint(upper,'M254.9 77 L259.5 79 L261 84 L254.1 82Z',
            [254,79,260,79,'#5F3B41','#C58971','#B7432D'])
        line(upper,'M257 75 L256 85','#CF9E79',.39)
        strokes(s,upper,'#E3B88F',.6,'M256 64 Q260 68 258 87 M259 71 L262 73 M258 78 Q256 86 257 102')
        paint(lower,'M255 79 Q267 84 276 80 L289 71 Q291 80 278 88 Q276 108 284 132 Q260 126 256 102Z',sleeve)
        skin(lower,'M254 78 Q266 84 276 80 L289 71 Q291 80 278 88 Q276 108 284 134 Q259 128 256 102Z',
            [258,77,279,112,'#7D282A','#DC7959','#9C3323','#D5825B','#934545'],gold,.4)
        strokes(s,lower,'#F0BC98',.55,'M259 81 C258 115 270 105 276 127 M262 96 L268 104 L267 97 M267 109 Q274 105 277 118 M268 113 L274 121 L278 119 M261 100 Q269 100 270 112')
        detail(lower,'M272 84 L275 96 Q270 97 282 129 Q267 117 272 84Z','#80932F2C')
        skin('root','M277 92 L278 83 L292 65 L290 84 L286 93Z','#00FFFFFF')
        strokes(s,lower,gold,.43,'M260 90 Q263 101 270 104 M268 110 L271 113 M276 117 L278 122')
        const hand=[246,54,257,63,'#FDB48B','#F7CFA7','#EB9169']
        line(bob,'M244.2 77.6 L244.2 98.4',gold,.31)
        skin(bob,'M241 88 L244.2 85 L247 88 L246 94 L244 97 L241 94Z',
            [244,86,244,97,'#CC691F','#C6422D','#FFFFE9','#FEE4D7','#B24023','#F7B94B'],gold,.32)
        strokes(s,bob,pearl,.45,'M242 90 L246 89 M242 91 L246 90 M242 92 L246 91 M242 93 L246 92')
        skin(top,'M246 53 L249 51 Q256 51 259 64 L255 64 Q255 58 246 55Z',hand,shadow,.31)
        skin(bottom,'M242 76 Q245 72 250 75 L259 80 L258 84 Q250 77 244 79Z',hand,shadow,.31)
        strokes(s,top,shadow,.42,'M247 54 L250 53 L252 54 M247 55 L250 54')
        strokes(s,bottom,shadow,.42,'M243 76 L247 76 M244 78 L248 77')
        const bubbles=[[269,137.9,1.34],[264.7,144.7,1.04],[256.3,152.4,.82],[255,185.8,.82]]
        for(const [i,[x,y,r]] of bubbles.entries()){
            const pop=part('foam'+i,x,y,{x:[0,-2,0,2,0],y:[0,-18,-19,7,0],
                a:[1,.49,0,0,1],delay:.043*i})
            line(pop,oval(x,y,r),'#BEDBDDDF',.21)
            paint(pop,oval(x-r*.34,y-r*.49,.31),pearl)
        }
        const flare=part('silkSpark',226,64.9,{x:[2,-7,-1,8,14],y:[1,6,1,-4,-5],a:[0,.56,.89,.68,0]},spin)
        glint(s,flare,226,64.9,2.35,pearl)
    },

    mostormdrum(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('雷公挥起双槌，先左后右敲过三声，合槌的一瞬云底同时亮起两道闪电。长须随笑声扬起。','左击','右击','合槌',[.17,.372,.771])
        const paper='#E1D7D2',bronze='#9B5B1E',black='#382D2F',rose='#B62611',gold='#F1BA64'
        const robe=[227,82,257,94,'#C7801C','#FFE18F','#EDAA34','#8F541D','#EFAF47']
        const jade=[229,74,239,78,'#567574','#B9C5A6','#889C8F','#415F5D']
        patch('M204 66 L245 28 L264 29 L267 46 L246 66 L249 82 L247 110 L238 118 L206 118Z',paper,-176)
        patch('M302 81 L318 74 L315 52 L340 50 L340 103 L351 113 L344 141 L324 141 L311 124 L301 117Z',paper,-179)
        patch('M248 194 L254 192 L253 202 L241 215 L238 211 L242 199Z M290 197.4 L294 197.8 L294 206 L285 217 L281 216 L285 202Z',paper,-180)
        patch('M188 117 L213 103 L216 126 L188 130Z',paper,-142)
        skin('root','M206 130 Q209 120 220 119 L233 120 L229 123 Q216 117 212 132Z','#00FFFFFF')
        line('root','M209 129 Q210 121 218 121','#D19746',1.56)
        line('root','M209 129 Q210 121 218 121','#9F672B',.41)
        line('root','M318 132 Q326 130 324 140','#C48030',1.76)
        paint('root','M244 195 Q249 192 255 192 L253 194 Q247 196 244 195Z','#7E716A')
        paint('root','M287 197 Q293 196 297 199 Q293 200 287 197Z','#8D8078')
        const ends=part('silks',220,111,{r:[0,-2,-8,6,-8,4,-6,2,0]})
        skin(ends,'M188 129 C201 114 183 106 213 105 L228 109 L226 113 Q194 102 202 120Z',
            [194,112,215,108,'#8C561D','#F9D47D','#CD8F3B','#F3B23E'],bronze,.4)
        const tail=part('wind',323,112,{r:[0,15,-9,8,-14,6,-6,8,0]})
        skin(tail,'M323 112 Q338 98 346 110 Q349 114 342 123 Q347 99 326 117Z',
            [329,106,345,116,'#F5C15F','#D37D20','#AB6D1D'],bronze,.36)
        const left=[[0,0],[.06,-.067],[.17,1],[.256,.18],[.431,-.013],[.522,1],[.607,.24],[.68,-.09],[.771,1],[.897,.16],[1,0]]
        const right=[[0,0],[.185,-.11],[.282,.018],[.372,1],[.466,.1],[.627,-.112],[.683,.03],[.771,1],[.893,.04],[1,0]]
        const beard=part('whiskers',274,80,{r:[0,-8,12,4,-14,7,11,-13,5,0],
            sy:[1,.92,1.05,.79,1,.93,1.12,.89,.98,1]})
        paint('root','M259 87 Q268 79 276 80 Q286 82 277 95 L265 98Z',
            [264,89,278,96,'#B97239','#FFE3AA','#EBB379'],bronze,.3)
        skin(beard,'M263 81 L283 82 C292 92 266 90 272 102 C261 101 252 90 263 81Z',
            [276,79,273,101,'#7CAABC','#182336','#3C537C','#232236','#556583'],black,.39)
        strokes(s,beard,'#9BBBC7',.51,'M269 84 C266 88 260 93 269 99 M275 86 Q270 93 270 98 M265 84 L262 90 M271 92 L279 87')
        const drum=part('drum',273,132,{sy:[[0,1],[.144,1],[.17,.87],[.21,1.055],[.243,1],
            [.351,1],[.372,.91],[.409,1.062],[.439,1],[.499,1],[.522,.902],[.561,1.037],[.61,1],
            [.755,1],[.771,.835],[.808,1.09],[.842,.974],[.877,1.018],[.931,1],[1,1]]})
        skin(drum,'M247 125 Q249 115 274 116.4 Q297 116 299 125 Q294 133 273 132 Q254 132 247 125Z',
            [269,116,269,132,'#EDD3A7','#FFF8E1','#F3DFC4','#D69745'],bronze,.6)
        strokes(s,drum,bronze,.4,'M250 122 Q255 128 273 128 Q291 128 296 122')
        let studs=''
        for(let i=0;i<12;i++){
            const x=250+4*i
            studs+=oval(x,130.3-(x-273)**2*.009,.78)
        }
        detail(drum,studs,gold,bronze,.4)
        for(let k=0;k<2;k++){
            const track=k?right:left
            const act=f=>track.map(([t,v])=>[t,f(v)])
            const upperAngle=k?8:-10,armAngle=k?-127:94,gripAngle=k?-130:94
            const shortened=k?.86:.63
            const swing=part('shoulder'+k,k?298:252,k?96:86,{r:act(v=>v*upperAngle)})
            // The elbow leads and the head of each beater follows a
            // wide arc outside the face before turning toward the drum.
            const arc=[],flashKeys=[]
            for(let i=0;i<track.length;i++){
                const [t,v]=track[i]
                if(i>0){
                    const [p,w]=track[i-1]
                    if(v===1||w===1){
                        const h=(v===1?t:p)+(w===1?1:-1)*.026
                        flashKeys.push([h,0])
                        arc.push([(p+t)*.5,k?58:-70])
                    }
                }
                arc.push([t,0])
                flashKeys.push([t,v===1?1:0])
            }
            const elbow=part('elbow'+k,k?319:226,k?97:88,{r:arc},swing)
            const fore=part('forearm'+k,k?319:226,k?97:88,
                {r:act(v=>v*armAngle),sx:act(v=>1+v*(shortened-1)),sy:act(v=>1+v*(shortened-1))},elbow)
            const bend=part('bend'+k,k?329:236,k?84:61,{r:arc.map(([t,v])=>[t,-v])},fore)
            const fist=part('grip'+k,k?329:236,k?84:61,
                {r:act(v=>v*(gripAngle-armAngle-upperAngle)),
                sx:act(v=>1/(1+v*(shortened-1))),sy:act(v=>1/(1+v*(shortened-1)))},bend)
            if(!k){
                paint('root','M240 92 Q247 86 254 95 L246 112 L230 116Z',robe)
                line('root','M219 107 L229 110','#DBA34B',1.34)
                skin(swing,'M215 83 Q226 81 227 76 L237 71 L256 91 Q243 110 234 116 Q212 115 215 83Z',robe,black,.44)
                detail(swing,'M227 78 Q212 94 228 100 Q235 105 226 110 Q246 97 231 79Z',
                    [222,83,234,102,'#B89371','#FFE8BA','#B68650','#FFF5DF'],bronze,.41)
                strokes(s,swing,bronze,1.1,'M218 86 Q215 95 221 100 M244 85 Q249 96 237 109 M242 80 Q245 100 234 107')
                paint(swing,'M218 86 Q223 81 227 76 L235 70 Q241 72 240 83 L231 92Z',
                    [220,82,238,78,'#D9A050','#FFE6BA','#E1A963','#8A5327'],bronze,.51)
                line(swing,'M222 84 Q228 84 232 75 M238 78 L235 86',bronze,.66)
                paint(fore,'M221 88 Q223 75 233 63 L239 65 Q239 78 232 88Z',jade,black,.44)
                skin(fore,'M226 86 L231 67 L238.5 62 Q241 79 226 86Z',jade,black,.37)
            }else{
                paint('root','M301 93 L319 98 L319 121 L300 113Z',robe)
                skin(swing,'M294 91 L306 89 Q318 83 323 87 C333 105 319 109 334 115 Q346 130 327 139 Q334 130 316 129 Q298 124 294 91Z',
                    [306,100,321,111,'#AB651E','#FFCB5B','#B97222','#6F4625','#FFC251'],black,.46)
                detail(swing,'M319 87 Q316 103 325 116 Q342 121 333 128 Q313 125 316 93Z',
                    [315,102,334,112,'#E7C393','#FEF1E2','#CAA46E','#F7D09A'],bronze,.42)
                strokes(s,swing,'#794525',.8,'M303 97 Q304 121 313 124 M318 90 Q302 99 316 120 M324 126 L333 130')
                paint(swing,'M318 90 Q321 84 324 87 Q331 102 322 105Z',
                    [318,90,329,96,'#FFE4B3','#CCA261','#7A501E'],bronze,.44)
                paint(fore,'M316 94 L325 84 L331 89 L319 101Z',jade,black,.47)
                skin(fore,'M319 89 L327 83 L330 90 L320 101Z',
                    [319,91,325,97,'#91ABA2','#B5BDA3','#567976'],black,.36)
            }
            paint(swing,k?'M316 95 Q323 98 324 93 Q325 103 320 105 L316 102Z':
                'M220 84 Q225 89 232 85 L228 91 Q226 98 220 92Z',
                k?[316,93,325,101,'#88521E','#FFF2CB','#DAA85D']:[224,87,231,89,'#D29E5B','#FFEDCA','#EABC74'],bronze,.41)
            const d=k?'M332 94 L324 59':'M229 69 L257 39'
            line(fist,d,black,2.48)
            line(fist,d,'#B22410',1.81)
            line(fist,d,'#F67440',.54)
            const x=k?324:257,y=k?59:39
            skin(fist,oval(x,y,5.99,5.73),[x,y-5,x,y+5,'#EA582D','#DF250B','#7E1D09'],rose,.52)
            strokes(s,fist,'#EF8F43',.43,'M'+[x-4,y-2]+' Q'+[x,y-7,x+4,y-3],
                'M'+[x-4,y+2]+' Q'+[x-1,y+5,x+3,y+2])
            const p=k?'M324 88 Q321 78 331 78 Q336 82 334 89 L330 91Z':'M229 64 Q230 57 236 55 Q244 57 240 64 L235 69Z'
            skin(fist,p,k?[325,84,333,88,'#ADBCA6','#D1CFBA','#66867D']:jade,black,.47)
            strokes(s,fist,black,.51,k?'M329 80 L333 81 M328 83 L334 84 M329 86 L333 87 M328 80 L327 85':'M234 56 L239 61 M232 59 L237 63 M230 62 L235 65 M237 58 L240 58')
            const [u,v]=k?[289,121]:[265,121]
            const spark=part('drumRipple'+k,u,v,
                {a:flashKeys,sx:act(y=>1+y),sy:act(y=>1.15-.3*y)})
            line(spark,oval(u,v,4.7,2.7),'#F79D16',.43)
            line(spark,oval(u,v,6.1,3.8),'#FFECB3',.65)
            const flash=part('bolt'+k,k?293:250,k?198:194,
                {sx:act(y=>1+.36*y),sy:act(y=>.55+.99*y),a:act(y=>.3+.7*Math.max(0,y)**2),delay:.01})
            const bolt=k?'M291 198 L294 198 L289 204 L293 203 L285 214 L289 205 L286 205Z':
                'M249 194 L252 193 L247 200 L251 199 L241 212 L246 202 L243 202Z'
            paint(flash,bolt,'#FFB32F','#DA923E',.42)
            line(flash,k?'M293 199 L287 205 L291 204 L287 210':'M251 194 L245 201 L249 200 L244 207','#FFFBC7',.55)
        }
    },

    modewserpent(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('叶尖沉了一沉，青蛇仰头接住晨露，喉间轻轻一滚。尾梢一卷，下一滴露珠已在慢慢聚拢。','垂露','接露','回味',[.294,.417,.684])
        const paper=[237,11,277,233,'#D1D5BC','#D0D4BA','#CCD1B7','#D4D8BD'],dark='#15362B',gold='#D4AA42',sun='#FDDF7C',milk='#FFF7CF'
        const hide=[248,103,263,109,'#E1EAAB','#8DA557','#246D53','#317F56','#123829']
        const red=[258,86,273,91,'#651F0E','#BE271C','#E94027','#B72616']
        patch('M226 4 L302 6 L306 17 L304 37 L272 61 L249 76 L227 79Z',paper,-174)
        patch('M231 78 L285 75 L284 107 L269 112 L269 127 L259 137 L242 135Z',paper,-182)
        patch('M303.2 192 L312 188 L315 190 L311 199 L284 226 L270 222 L272 199Z',paper,-184)
        const tip=part('tail',307,192,{r:[0,17,12,-4,-13,-16,8,1,0]})
        const flick=part('tailEnd',282,207,{r:[0,-24,-5,21,32,-6,-11,7,0],delay:.051},tip)
        paint('root','M298 194 Q312 191 317 183 Q312 197 300 198Z',
            [309,190,312,194,'#206546','#0A5039','#57945B'],gold,.36)
        line('root','M300 196 Q311 193 314 187',gold,.49)
        skin(flick,'M282.1 206 Q277 216 286 224 Q276 218 280.4 206Z',
            [278,203,285,216,'#145039','#658F5F','#CCAD4C'],gold,.41)
        skin(tip,'M280 208 Q283 197 300 192 L310 190 Q310 196 301 198 Q285 200 281 208Z',
            [290,195,293,201,'#5A652F','#1F6445','#0F3E29'],gold,.45)
        line(tip,'M280 208 Q285 198 302 196 L307 193',gold,.55)
        strokes(s,tip,gold,.59,'M283 205 Q289 197 299 196 Q304 196 310 191 M295 196 L294 194')
        skin('root','M289 185 L321 174 L307 187 Q297 195 282 194Z','#00FFFFFF')
        const leaf=part('leaf',290,25,{r:[[0,0],[.169,3.5],[.318,-2.5],[.376,4.7],[.563,1],[.756,6],[.89,-1.2],[1,0]]})
        const blade='M237.4 66 C236 48 232 47 244 39 Q242 32 252 25 Q259 23 263 15 C275 7 288 13 287 23 C294 26 297 10 305 27 L302 35 Q296 28 291 41 Q285 47 271 54 Q261 48 253 52 Q238 54 237.4 66Z'
        skin(leaf,blade,[247,27,277,57,'#899859','#275034','#829368','#113923','#305C33','#758E51','#0E341D'],gold,.45)
        strokes(s,leaf,gold,.47,'M237 64 Q240 44 287 26 M252 33 Q265 28 279 28 M258 22 L285 26 M271 52 Q274 40 287 26 L292 41 M291 27 L298 27 L303 30')
        detail(leaf,'M249 47 L265 42 L279 28 Q264 41 249 47Z M266 19 L280 24 L259 24Z','#80678353')
        const base=part('curve',249,127,{r:[0,4,8,-1,-9,-3,4,9,1,-2,0]})
        const throat=part('throat',263,106,{r:[0,-8,-13,-5,6,12,-2,-12,-4,3,0]},base)
        const head=part('head',260,97,{r:[0,-8,-4,5,11,20,1,-9,2,6,0]},throat)
        const crown=part('crest',257,88,{r:[0,7,-13,5,14,-7,9,-11,0],delay:.068},head)
        const chin=part('jaw',253,93,{r:[[0,0],[.301,0],[.382,-14],[.419,-12],[.468,0],[1,0]]},head)
        const swig=part('pulse',261,102,{sx:[[0,1],[.456,1],[.503,1.15],[.571,1],[1,1]]},throat)
        paint('root','M244 127 Q245 139 259 139 L261 134 Q252 135 254 127Z',hide)
        skin(base,'M244 127 Q245 119 257 111 L264.6 109.8 Q252 125 256 132.4 Q244 137 244 127Z',
            [246,122,257,128,'#FEF8C8','#A0B473','#427D5F','#104231'],dark,.42)
        detail(base,'M244 125 Q246 118 258 111 Q250 120 249 132 L245 132Z',milk)
        strokes(s,base,gold,.52,'M253 128 Q252 118 263 111 M256 117 L259 117 M262 114 L264 109')
        skin('root','M244.2 127 Q245 125 253 126 Q255 134 266 133 L263 141 Q246 143 244.2 127Z',
            [246,130,255,133,'#DED09E','#347558','#186448'],gold,.43)
        strokes(s,'root',gold,.69,'M249 129 Q249 138 256 137 Q254 132 252 134 Q254 137 263 138')
        paint(throat,oval(260.5,110,3.55,3.67),hide)
        skin(swig,'M255.5 94.7 Q260 101 256 110 L260 113 Q270 105 262 93Z',hide,dark,.44)
        line(throat,'M261 108 Q260 111 257.4 113.3',[257,109,261,112,'#F3EAB9','#648953','#2D7043','#31633C'],4.4)
        skin(throat,'M258.8 106.5 L264 107 Q263 112 258 117 L254 113 Q257 111 258.8 106.5Z',
            [258,107,264,110,'#FEEDC0','#62783A','#206740','#144F42'])
        detail(swig,'M256 95 Q262 101 256 110 L258 111 Q263 102 259 95Z',milk)
        strokes(s,swig,gold,.52,'M259 97 Q267 101 260 111 M259 102 L263 106 M261 108 L264 104')
        skin(crown,'M255 87 L270 80 L264 87 Q270 86 276 90 L266 91 Q270 100 278 104 Q270 104 258 92Z',red,'#A52C21',.34)
        strokes(s,crown,'#842017',.55,'M257 87 L267 83 M260 88 L273 89 M260 90 L268 94')
        skin(chin,'M242 84 Q251 90 256 91 L257 98 Q246 94 242 84Z',
            [245,87,253,97,'#FFF2BB','#FFF6E0','#D7BA6F'],dark,.29)
        skin(head,'M242 83.5 Q247 85 251 85 Q260 86 264 98 Q257 92 249 91 Q241 88 242 83.5Z',
            [251,84,249,93,'#15583C','#388C50','#7BB35D','#E7CB6B'],dark,.46)
        detail(head,oval(252.2,88.9,2.1,1.84),'#0E1916',sun,.57)
        detail(head,oval(252.9,88,.68)+oval(251.1,89,.37),milk)
        detail(head,oval(243.4,84.9,.48),dark)
        strokes(s,head,gold,.54,'M255 89 Q259 90 260 94 M255 91 L260 91')
        const blink=part('lids',252,89,{a:[[0,0],[.441,0],[.488,1],[.561,1],[.59,0],[1,0]]},head)
        paint(blink,oval(252.1,88.9,2.59,2.15),'#759655')
        line(blink,'M250 88 Q251.5 90.7 254 89','#163328',.56)
        const drop=part('drop',237.4,65,{x:[[0,0],[.169,-2.4],[.318,1.63],[.407,3.3],[.449,5.28],
            [.505,.26],[.563,-.77],[.756,-3.8],[.89,.83],[1,0]],
            y:[[0,0],[.169,-3.2],[.318,2.3],[.405,7.5],[.452,12.7],[.501,-1],[.563,-1],[.756,-5.65],[.89,1.09],[1,0]],
            sx:[1,1,.97,1,.88,.15,.27,.52,.66,.84,1],sy:[1,1,1,1.22,.68,.16,.29,.59,.72,.89,1],
            a:[[0,1],[.402,1],[.446,0],[.56,0],[.647,1],[1,1]]})
        skin(drop,'M237.4 64.7 C238 68 241 70 240.7 72 Q240 78 235 75 Q232 73 235 69Z',
            [236,66,239,76,'#134530','#507D64','#DFECD0','#FFF9DA'],dark,.32)
        flecks(s,drop,'#FFFDF3',237,72,[[-1.1,-1,1.07],[2,.2,.69],[0,2,.48]])
        const gleam=part('glint',236,70,{r:[0,81,130,90,156,180],a:[.21,.64,.99,.53,0,0,.52,.83,.21]},drop)
        glint(s,gleam,236,70,2.41,'#FFF6D3')
    },

    moglassfin(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('琉璃鱼摇开三瓣尾鳍，腮边一鼓，接连吐出两颗彩泡。鳞片上的光随着摆尾一路游到鳍尖。','摆尾','吐泡','流彩',[.193,.54,.794])
        const wine='#200215',black='#290D16',peach='#F89D5F',gold='#F8B568',ivory='#FFEECD'
        const warm=[294,94,320,45,'#CA3506','#FF8A1C','#FFAD66','#F16650','#E56270','#8A2933']
        const hot=[290,103,316,136,'#95360B','#F65B10','#F89C24','#CB2049','#741533']
        const teal=[299,81,315,94,'#0E3E5C','#01708B','#64CACA','#007C92','#004B63']
        const belly=[213,113,261,115,'#ED5927','#F9E1A9','#FFAA68','#CF3208','#BC1C23']
        const glass=[249,126,250,97,'#983647','#F58F70','#401D36','#FA8734']
        patch('M180 74 L220 74 L268 56 L289 60 L300 38 L348 38 L354 137 L344 178 L231 175 L211 122 L186 109Z',wine,-177)
        const fish=part('swim',249,116,{x:[0,-4,-12,-16,-9,-5,-13,-5,0],
            y:[0,7,4,-4,-8,3,7,1,0],r:[0,-2,1.5,8,4,-6,1,4,0]})
        const back=part('ventral',225,130,{r:[0,9,21,-9,-21,7,28,4,0]},fish)
        const dorsal=part('dorsal',246,92,{r:[0,-14,-2,13,-6,9,13,-3,0],delay:.031},fish)
        skin(back,'M224 130 L231 133 Q227 142 223 146 Q223 154 232 157 Q213 151 224 130Z',
            [218,137,230,146,'#8A3846','#B68A70','#67283A'],black,.41)
        skin(dorsal,'M236 95 C240 68 258 72 270 63 Q253 73 256 79 Q266 78 273 101 Q257 88 236 95Z',
            glass,black,.73)
        strokes(s,dorsal,black,.82,'M236 94 Q252 72 255 77 M238 94 Q253 81 262 83 M241 92 Q259 85 268 92')
        // A forked caudal fin, with the narrow centre panel reversing
        // after the larger upper and lower panes have caught the water.
        const tail=part('tail',278,117,{sx:[1,.89,.51,.76,1.01,.74,.48,.83,1],
            r:[0,-5,3,9,3,-5,6,3,0],delay:.025},fish)
        const high=part('high',280,115,{r:[0,-7,-13,11,7,-8,-4,6,0],sy:[1,.91,.69,1,.83,.77,.93,1.02,1],delay:.031},tail)
        const low=part('low',279,118,{r:[0,9,19,4,-6,15,2,8,0],sy:[1,.9,.72,.9,1,.64,.83,1,1],delay:.042},tail)
        const mid=part('mid',278,116,{r:[0,13,-4,-16,4,3,-9,2,0],delay:.093},tail)
        skin(mid,'M274 116 C290 97 320 99 329 95 Q347 102 346 87 Q351 96 344 109 L338 118 Q339 135 322 139 L278 121Z',
            hot,black,.8)
        detail(mid,'M278 116 Q294 95 326 101 Q346 109 346 90 Q351 110 332 112 Q318 94 278 116Z',
            [319,100,321,113,'#AF365D','#F69274','#F7A5A8','#AA254F'],black,.71)
        detail(mid,'M283 115 Q312 106 335 122 Q344 128 325 136 Q304 118 283 115Z',
            [330,114,320,128,'#FCA43A','#FF571C','#D02940'],black,.65)
        strokes(s,mid,black,.88,'M284 115 Q311 101 320 113 Q331 122 338 119 M310 117 Q328 117 330 133')
        skin(high,'M276 114 Q276 84 284 73 C301 52 330 65 318 44 Q331 46 323 63 C341 80 322 96 313 98 Q294 98 280 116Z',
            warm,black,.76)
        detail(high,'M281 111 Q304 92 317 96 Q331 91 328 79 Q322 74 310 84Z',teal,black,.79)
        detail(high,'M296 75 Q308 59 320 59 Q327 55 323 67 Q319 72 307 74Z',
            [310,57,315,75,'#673345','#E75F53','#FF9C85','#D54450'],black,.72)
        detail(high,'M285 100 Q306 83 292 82 Q286 76 295 73 Q301 69 302 74 Q311 65 314 74 Q320 79 309 83 Q315 90 304 96 Q301 89 285 100Z',
            [299,70,313,89,'#FF9F42','#FFD785','#F8A569','#FBB27A'],black,.67)
        strokes(s,high,'#712A14',.68,'M278 112 Q300 97 302 73 M294 94 Q308 84 310 93 M295 93 Q304 80 316 79 M297 90 Q300 80 291 77 M283 111 Q305 95 325 89')
        skin(low,'M275 119 C303 111 334 126 327 141 C317 155 336 164 341 149 Q337 164 311 162 Q314 170 321 171 Q278 171 275 119Z',
            [287,133,329,155,'#CC2E18','#FAA03B','#DF3E24','#FFA179','#DA4947','#803045'],black,.86)
        detail(low,'M283 119 Q309 123 314 141 Q315 155 330 159 Q314 146 325 134 Q322 114 283 119Z',teal,black,.67)
        detail(low,'M315 144 Q303 140 307 131 Q313 117 324 132 Q332 138 318 148Z',
            [311,128,322,143,'#D17242','#FFE5A3','#B25737'],black,.66)
        strokes(s,low,black,.79,'M276 118 C310 123 290 161 322 161 M280 120 Q293 124 290 143 Q289 157 305 164 M282 122 Q288 127 283 142 M316 144 L320 131 M316 143 Q313 131 307 131')
        for(const [j,x,y] of [[low,310,152],[high,299,68],[mid,324,111]]){
            flecks(s,j,'#FFF2D3',x,y,[[3,2,.42],[8,1,.5],[7,-2,.85],[-2,1,.49],[0,0,.8]])
        }
        const body='M217 111 C228 81 266 85 280 116 C271 152 224 149 217 112Z'
        paint(fish,body,belly)
        skin(fish,body,belly,black,.84)
        detail(fish,'M239 93 Q258 86 270 105 Q255 96 251 101 Q245 92 239 93Z','#EF4705',black,.66)
        detail(fish,'M230 105 Q249 85 265 99 Q275 104 263 117 Q243 138 232 117Z',glass,black,.65)
        detail(fish,'M238 125 Q253 140 267 115 Q274 103 277 116 Q272 137 238 125Z',teal,black,.76)
        detail(fish,'M248 124 Q258 107 246 109 Q239 108 244 102 Q247 98 250 101 Q253 95 258 101 Q265 100 265 107 Q259 105 248 124Z',
            [253,99,252,116,'#FFAD71','#FADE95','#D6695A'],black,.67)
        strokes(s,fish,black,.76,'M246 125 Q258 120 254 99 M253 112 L244 104 M254 110 L260 103 M226 122 Q233 131 243 130 M248 128 Q265 132 274 125')
        const eye=part('eye',230.5,106.5,{sy:[1,1,1,1,.95,1,.09,1,1,1,1,1,.96,.1,1,1,1,1,1,1,1]},fish)
        paint(fish,oval(230.6,106.8,4.48,4.32),[229,102,233,109,'#F7A35C','#FCE5B6','#EF8C52'])
        skin(eye,oval(230.6,106.8,4.37,4.2),[230,103,231,110,'#44292F','#12091A','#211321'],black,.44)
        detail(eye,oval(229.4,105.4,.88)+oval(232,108,.44),ivory)
        line(eye,'M232 104 Q236 105 239 101',black,.68)
        const gill=part('cheek',230,115,{sx:[1,1.04,1,.93,1.22,.92,1.21,.9,1],sy:[1,1.04,.96,1.13,.96,1.2,.92,.96,1]},fish)
        skin(gill,oval(230.8,116.5,6.38,6.31),
            [227,110,233,123,'#E95939','#F68D67','#FFCE8B'])
        const flare=[[0,0],[.422,0],[.47,1],[.569,.16],[.645,0],[.701,1],[.781,.21],[1,0]]
        for(let k=0;k<2;k++){
            const lip=part('lip'+k,222,112.3,{x:flare.map(([t,v])=>[t,-1.2*v]),
                r:flare.map(([t,v])=>[t,v*(k?23:-22)])},fish)
            const form=k?'M222 112 Q219 114 215 111 C213 106 218 107 218 110 L222 112Z':
                'M222 112 Q218 113 215 113 C212 117 217 118 222 112Z'
            skin(lip,form,[215,110,219,115,'#FFBA67','#D92A15','#ED8D5C'],'#B33117',.39)
        }
        const fan=part('pectoral',240,129,{r:[0,18,32,-12,-15,6,28,12,0],sy:[1,.83,.92,1.1,.66,.74,1.06,1,1]},fish)
        skin(fan,'M238 128 Q262 137 257 146 Q257 158 277 167 C261 163 238 157 238 128Z',
            [257,139,244,153,'#76352C','#DA6551','#E5A886','#B17074','#FFB88C'],black,.74)
        strokes(s,fan,black,.8,'M240 129 Q254 143 257 145 M240 130 Q245 146 259 156 M239 129 Q238 141 255 155')
        const ray=part('ray',300,104,{x:[-5,1,0,-5,0,3,8,19],y:[-22,-18,-20,-4,8,29,26,16],a:[0,.84,.1,.6,.11,.88,.29,0]},fish)
        glint(s,ray,300,104,3.2,'#FFFFCB')
        // Each bubble leaves the mouth, floats away and is replaced
        // during an invisible interval. The last pose meets the painting.
        for(const [n,x,y,r,path] of [
            [0,195.3,92.46,9.24,[[0,195.3,92.46,1,1],[.182,181,66,1.1,1],[.36,178,34,1.33,0],
                [.452,204,101,.11,0],[.478,203,101,.21,.95],[.654,196,99,.69,1],[1,195.3,92.46,1,1]]],
            [1,206.9,107.83,4.48,[[0,206.9,107.83,1,1],[.22,180,95,1.12,1],[.407,176,78,1.46,.96],
                [.542,170,51,1.7,0],[.686,206,119,.1,0],[.727,201,118,.54,1],[.812,201,114,.74,1],[1,206.9,107.83,1,1]]]
        ]){
            const tr=(i,off=0)=>path.map(row=>[row[0],row[i]-off])
            const bubble=part('bubble'+n,x,y,{x:tr(1,x),y:tr(2,y),sx:tr(3),sy:tr(3),a:tr(4)})
            const rim=[x-r,y-r,x+r,y+r,'#F79748','#FED8AD','#C044B2','#D0EFE7','#E35E32']
            skin(bubble,oval(x,y,r),[x,y-r,x,y+r,'#AC45A4','#1E454B','#371F30','#24808B','#D56D92'],rim,.62)
            detail(bubble,oval(x,y,r*.74),'#6928041C')
            detail(bubble,oval(x-r*.45,y-r*.55,r*.16),ivory)
            line(bubble,'M'+[x-r*.34,y+r*.8]+' Q'+[x,y+r*.9,x+r*.6,y+r*.61],ivory,.33)
        }
    },

    mohideplay(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('竹杆一送，武生抬靴亮相，顺着手腕压低红缨长枪。收招时双翎还在头顶轻颤。','提靴','送枪','收势',[.243,.486,.837])
        const paper=[230,6,241,224,'#FFD982','#FFD681','#FED47D','#FCD37A']
        const ox='#452515',red='#AE2011',brass='#DE842B',gold='#FFD87F'
        const leather=[257,116,270,167,'#7C3E1E','#492312','#A95D28','#4C2817']
        const ring=(g,x,y,r)=>{
            paint(g,oval(x,y,r),[x-r,y-r,x+r,y+r,'#632A0B','#D68A20','#FFCB62','#72330E','#301708'],ox,.23)
            line(g,'M'+[x-r*.58,y-r*.45]+' Q'+[x,y-r*1.3,x+r*.58,y-r*.32],gold,.28)
        }
        const florets=(g,x,y,r)=>{
            let d=''
            for(let n=0;n<6;n++){
                const a=Math.PI*n/3
                const p=(v,w=0)=>[x+r*(v*Math.cos(a)-w*Math.sin(a)),y+r*(v*Math.sin(a)+w*Math.cos(a))]
                d+='M'+p(.26)+' Q'+p(1,.54)+' '+p(.92,0)+' Q'+p(1,-.54)+' '+p(.26)+'Z'
            }
            detail(g,d,gold)
        }
        patch('M226 24 L249 24 L251 91 L270 88 L273 108 L267 117 L247 118 L241 219 L229 219Z',paper,-193)
        patch('M242 98 L255 108 L253 128 L248 175 L246 240 L238 240Z',paper,-186)
        patch('M242 118 L272 119 L281 145 L266 160 L268 173 L243 178Z',paper,-187)
        patch('M264 54 L278 4 L351 2 L351 103 L332 115 L308 111 L298 95 L293 83 L265 84Z',paper,-204)
        patch('M322.5 108 L326 101 L327 240 L322 240Z',paper,-187)
        const head=part('head',282,84,{r:[0,-5,-3,7,2,-7,3,-2,0]})
        const plume=part('plume',286,54,{r:[0,6,-1,-7,-3,9,5,4,0],sy:[1,1.11,.96,.81,1.04,1.06,.94,1.08,1],delay:.035},head)
        const feather=part('feather',286,54,{r:[0,4,1,-12,3,5,-5,6,0],sy:[1,.81,.89,1.15,.9,.77,.99,1.09,1],delay:.074},head)
        skin(plume,'M283 54 C294 4 328 7 335 26 C320 6 293 24 285 55Z',ox)
        skin(feather,'M286 53 C301 9 349 18 345 50 C344 23 308 13 288 54Z',ox)
        line(feather,'M285 54 Q299 22 325 26','#452416',.44)
        strokes(s,plume,gold,.57,'M290 36 L291 34 M293 31 L295 29 M297 27 L299 25 M301 23 L303 22 M306 20 L308 19')
        strokes(s,feather,gold,.56,'M297 37 L299 35 M301 34 L303 32 M307 30 L309 29 M311 28 L313 28 M316 27 L319 26')
        paint(head,'M276 78 Q279 87 282 87 L289 87 L284 76Z','#A95E28',ox,.44)
        skin(head,'M267 76 L269 68 L267 68 L273 58 L282 53 L279 42 L294 36 L290 46 L308 45 L291 56 L298 56 L289 74 L296 86 L282 89 L276 83 L269 84Z',
            [270,74,280,78,'#DE9240','#FFCB6D','#B76620','#F7B845'],ox,.62)
        detail(head,'M267 67 L272 58 L279 57 Q292 47 292 64 L290 78 L283 76 Q278 63 267 67Z',
            [274,63,290,73,'#3E2114','#343213','#511E0D'],ox,.47)
        detail(head,'M279 52 Q278 43 293 36 L288 46 Q300 39 307 48 L292 53 L287 56Z',red,ox,.47)
        detail(head,'M281 70 L288 63 L298 57 Q296 68 289 71 Q289 82 281 79Z',red,ox,.47)
        detail(head,'M269 73 Q271 71 277 70 Q273 74 269 73Z M269 71 L276 68 L271 69Z',ox)
        detail(head,oval(271.6,72.4,.69,.48),gold)
        strokes(s,head,red,.52,'M268 78 L271 79 L269 80 M269 77 L270 77')
        strokes(s,head,gold,.67,'M270 65 Q281 63 282 72 M283 68 L295 59 M285 68 L293 65 M288 69 L292 68 M278 55 L290 58')
        florets(head,283.8,74,2.63)
        const thigh=part('thigh',280,128,{r:[0,8,18,10,-9,-13,1,14,0]})
        const shin=part('shin',256,128,{r:[0,5,9,18,30,25,8,-12,0],delay:.026},thigh)
        const shoe=part('ankle',257,163,{r:[0,-8,-13,3,-4,8,-6,9,0],delay:.036},shin)
        skin(thigh,'M254 123 L278 122 L282 131 Q276 156 265 148 Q255 136 254 132Z',
            [262,124,266,145,'#272515','#691D10','#A9210A','#D67824'],ox,.57)
        detail(thigh,'M260 124 L280 125 L275 136 Q269 132 260 124Z','#252518',gold,.64)
        florets(thigh,270,137,3.67)
        florets(thigh,265,132,2.81)
        skin(shin,'M251 125 Q259 121 262 133 L266 151 L261 153 L261 165 L253 165 L253 149 L249 145Z',
            leather,ox,.74)
        detail(shin,'M253 148 L263 150 L264 154 L252 151Z',red,ox,.51)
        strokes(s,shin,gold,.56,'M255 156 Q260 156 255 161 Q259 162 258 164 M254 154 L256 156 M260 154 L259 162')
        florets(shin,257.2,142.1,5.27)
        skin(shoe,'M254 161 L261 163 L263 170 Q254 171 251 174 Q241 175 244 168 L251 168Z',ox,ox,.41)
        strokes(s,shoe,gold,.57,'M245 169 Q244 172 248 172 L261 168 M253 166 L256 168 L258 165 M255 164 L261 163')
        strokes(s,thigh,gold,.47,'M275 132 Q270 130 265 126 M263 129 L266 134 L265 129 M271 129 L275 127 L274 130')
        ring(shin,256,128,3.13)
        skin('root','M270 110 L285 112 L293 126 L284 138 L275 133 L273 123 L279 120Z','#00FFFFFF')
        // Two hand-held bamboo rods are linked to the pivots on the
        // sleeves. The lower ends move only a fraction of the full throw.
        const punch=[0,7,9,-3,-19,-6,4,9,0],fold=[0,-11,-7,6,23,9,-6,-9,0]
        const wave=[0,-9,6,17,11,1,-12,-9,0],lift=[0,-9,14,16,2,-10,-21,-3,0]
        function grip(name,a,b,c,d,x,y,upper,fore){
            const joint=part(name,a,b,{r:upper})
            const hand=part(name+'Cuff',c,d,{r:fore},joint)
            const sy=[],ang=[]
            upper.forEach((v,i)=>{
                const angle=(x,y,a,b,r)=>[a+(x-a)*Math.cos(r)-(y-b)*Math.sin(r),b+(x-a)*Math.sin(r)+(y-b)*Math.cos(r)]
                const [X,Y]=angle(...angle(x,y,c,d,fore[i]*Math.PI/180),a,b,v*Math.PI/180)
                const tilt=Math.atan2((X-x)*.8,240-Y)
                ang.push(tilt*180/Math.PI-v-fore[i])
                sy.push((240-Y)/(240-y)/Math.cos(tilt))
            })
            const rod=part(name+'Rod',x,y,{sy,r:ang},hand)
            line(rod,'M'+[x,y]+' L'+[x,240],'#8D471B',1.19)
            line(rod,'M'+[x-.3,y+4]+' L'+[x-.3,240],'#CB7F2A',.42)
            return [joint,hand]
        }
        patch('M297 99 L307 105 L307 111 L300 106Z',paper,-158)
        const [right,glove]=grip('right',294,90,313,99,324,105,wave,lift)
        skin(right,'M289 91 Q294 85 311 88 L317 99 L311 109 Q296 102 289 91Z',red,ox,.65)
        detail(right,'M293 92 L310 90 L311 100 Q300 101 293 92Z','#212917',gold,.51)
        florets(right,304,96,3.01)
        skin(glove,'M308 97 L317 85 L324 79 L329 79 L329 103 Q325 116 306 104Z',leather,ox,.64)
        skin(glove,'M323 79 L324 67 L326 69 L337 64 L327 79Z','#EC933B',ox,.48)
        strokes(s,glove,ox,.44,'M326 74 L334 65 M328 73 L335 69')
        strokes(s,glove,ox,.53,'M313 91 L314 99 Q321 108 326 104 M316 86 Q324 90 326 100')
        strokes(s,glove,gold,.43,'M318 93 L320 87 Q321 91 324 93 M321 95 L325 88 L325 82 M325 81 L327 84')
        florets(glove,320,98,5.6)
        florets(glove,319,89,3.42)
        ring(glove,324,105,1.69)
        paint('root','M317 138 Q319 142 324 143 L321 146 L317 143Z',red)
        paint('root','M314 148 Q325 145 329 147 L329 152 Q323 149 314 154Z',
            [321,146,323,154,'#AC7029','#603615','#9A5B25'],ox,.44)
        paint('root','M319 165 Q326 164 330 172 Q323 169 319 174Z',red,ox,.4)
        line('root','M319 151 Q324 149 327 150','#CA883B',.43)
        paint('root',oval(323,168,.98),gold)
        const [left,staff]=grip('left',273,92,258,103,246,100,punch,fold)
        skin(left,'M255 96 L272 88 L275 96 L268 107 L257 109Z',red,ox,.71)
        detail(left,'M259 96 L273 90 L273 96 L265 104 Q260 102 259 96Z','#312818',gold,.61)
        florets(left,265,99,3.74)
        skin(staff,'M243 96 L254 97 L266 109 C259 120 248 116 243 105Z',
            [247,99,260,111,'#7A350D','#B46120','#9A4519','#DF8336'],ox,.52)
        strokes(s,staff,ox,.71,'M246 99 Q252 114 257 113 M250 98 Q255 97 258 104')
        strokes(s,staff,gold,.53,'M250 100 L254 107 M252 112 Q256 114 262 110')
        florets(staff,254.3,105.4,6)
        florets(staff,258,111,3)
        const turns=[0,-13,-19,-33,-54,-20,-9,-7,0]
        const pole=part('pole',239,95,{r:turns.map((v,i)=>v-punch[i]-fold[i])},staff)
        const tassel=part('tassel',242,54,{r:[0,12,27,17,47,22,23,-3,0],delay:.054},pole)
        line(pole,'M242 45 L233.5 203','#3A1709',1.49)
        line(pole,'M241.8 47 L233.25 202','#6B3D1D',.54)
        skin(pole,'M239 46 L243 30 L245 44 L242 51Z',ox,ox,.37)
        strokes(s,pole,gold,.44,'M243 38 L242 46 M240 43 L241 45 M244 43 L243 45')
        skin(pole,'M231 203 L235 202 L233 212Z',ox,ox,.46)
        skin(tassel,'M241 53 Q248 57 244 68 Q239 76 236 81 L230 80 Q222 72 233 65Z',
            [232,65,242,69,'#A91204','#E8370B','#7C1909','#B41E0F'])
        line(tassel,'M241 55 Q239 66 231 72 Q227 77 233 80 M242 55 Q249 66 237 75',red,.79)
        strokes(s,tassel,'#C7280B',.81,'M240 56 C241 64 224 66 231 78 M243 58 Q248 63 242 68')
        strokes(s,tassel,gold,.47,'M242 56 Q240 65 233 73 M242 57 Q245 65 236 71')
        paint(pole,oval(242,52,1.77,2),red,ox,.45)
        skin(staff,'M237 91 Q241 89 244 96 L242 100 L237 99Z','#D68534',ox,.5)
        strokes(s,staff,ox,.44,'M237 93 L240 94 M237 95 L240 96 M237 97 L239 98')
        ring(staff,246,100,2.74)
        skin('root','M265 93 Q271 83 278 90 L288 94 L297 84 Q303 92 296 97 L289 101 L279 99Z','#00FFFFFF')
    },

    moinkracer(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('骑手压低身子，后轮咬地，前轮腾起再回落。亮粉围巾从颈后扬起，水洼里的车灯拉成两道彩墨。','起步','抬轮','落地',[.145,.39,.753])
        const night=[198,86,360,169,'#281022','#270E22','#260E21'],pink='#F21887',blue='#63E9F1',red='#FF2632',dark='#130D17'
        const steel=[255,94,258,110,'#8FADD4','#262234','#111119','#333448','#0C0B12']
        const helmet=[251,88,261,102,'#FFFFFF','#302535','#06080D','#261E2D','#0F0E19']
        patch('M196 122 L217 102 L271 73 L360 63 L360 183 L193 183Z',night,-188)
        const surge=part('surge',312.4,145.4,{x:[0,-2,-5,-15,-18,-16,-12,-4,0]})
        const frame=part('frame',312.4,145.4,{r:[[0,0],[.141,-.27],[.228,4],[.376,13.5],[.48,12.05],
            [.603,5.8],[.731,-.66],[.792,.74],[.837,-.24],[1,0]]},surge)
        const rear=part('rearRim',312.4,145.4,{r:[0,-51,-153,-265,-377,-490,-607,-690,-720]},surge)
        const front=part('frontRim',222.8,146.5,{r:[0,-52,-141,-228,-322,-400,-490,-530,-540]},frame)
        const wake=part('wake',323,139,{sx:[1,.74,1.26,1.08,1.24,.83,1],a:[1,.69,.89,.7,1]},surge)
        const floor=part('puddle',272,166,{sx:[1,1.08,.97,1.17,1,.88,1],a:[1,.81,.59,1,.6,.76,1]})
        line(floor,'M195 165 L322 164.7 M243 164 L352 165','#803EDFEA',.53)
        line(floor,'M194 165 L358 164.6 M218 167 L326 166',pink,.27)
        line(floor,'M210 164.6 L326 164.8 M221 166 L252 166.1 M311 165 L353 164.5',blue,.32)
        for(let k=0;k<3;k++){
            const streak=part('speed'+k,302,144,{x:[-38,-12,6,17],a:[0,.89,.7,0],delay:.18*k})
            let d=''
            for(let n=0;n<4;n++){
                const y=90+n*18+k*5
                d+='M'+[286+(k+n)*4,y]+' L'+[313+n*7,y-1.2]+' L'+[341,y-.8]+' L'+[322,y-.21]+'Z'
            }
            paint(streak,d,k%2?'#86F82887':'#6352E8EB')
        }
        paint(wake,'M315 132 L375 132 L331 132.6 L386 133 L344 134 L380 135 L326 136 L376 136.5 L331 138 L315 138Z',pink)
        line(wake,'M314 124 L360 124 M319 128 L349 128 M320 130 L360 129 M327 149 L360 149 M317 156 L350 156 M318 158 L350 158',pink,.42)
        paint(wake,'M305 122 L332 120 L358 120 L342 121 L360 121 L312 122Z','#4785BA')
        line(wake,'M324 108 L360 107 M325 111 L349 111 M322 109 L345 109',pink,.43)
        function wheel(joint,parent,x,y,r,k){
            const radius=r*.745
            const reflect=part('reflection'+k,x,165,{
                a:k?[1,.74,.98,.74,.91,.64,1]:[1,.91,.56,.15,.07,.22,.98,.73,1],
                sx:k?[1,.81,1.36,.85,1.14,1,1.04,1]:[1,1.25,1.1,1.54,1.29,1.18,.95,.86,1]},surge)
            let d='',light=''
            for(let n=0;n<17;n++){
                const rad=(16-n*.69)*(.75+.25*Math.sin(n*3.6)),dy=165+.88*n
                const start=x-rad+4*Math.sin(n*2.22)
                const end=x+rad-2*Math.cos(n*1.13)
                d+='M'+[start,dy]+' L'+[end,dy+.16]
                if(n%2)light+='M'+[start+3,dy+.5]+' L'+[x+rad*.24,dy-.06]
            }
            line(reflect,d,'#F1ED197D',.66)
            line(reflect,light,'#FA78EEFC',.83)
            paint(parent,oval(x,y,r),[x-7,y-r,x+5,y+r,'#514855','#0F0A10','#15101C','#221E2A','#110C16'],dark,.4)
            paint(parent,oval(x,y,radius),[x,y-radius,x,y+radius,'#290B2B','#1B0B1B','#270D27'],blue,1.12)
            line(parent,oval(x,y,radius+1.96),'#3E3540',.47)
            let spokes=''
            for(let i=0;i<16;i++){
                const a=i*Math.PI/8
                spokes+='M'+[x,y]+' L'+[x+(radius-.7)*Math.cos(a),y+(radius-.7)*Math.sin(a)]
            }
            line(joint,spokes,pink,.42)
            line(joint,'M'+[x-radius+1.4,y-4]+' Q'+[x-radius+3.5,y-11,x-4,y-radius+1.3],'#F460B4',.67)
            line(joint,'M'+[x+radius+1,y]+' Q'+[x+radius,y+7,x+10,y+11],'#7687F2F4',1.13)
            line(parent,'M'+[x-r+.5,y-2]+' Q'+[x-r+4,y-r+3,x,y-r+.4],'#B0A7B0',.54)
        }
        wheel(rear,'surge',312.4,145.4,18.9,1)
        wheel(front,frame,222.8,146.5,18.4,0)
        line(frame,'M231 127 L222.8 146.5',dark,4.3)
        line(frame,'M231 127 L222.8 146.5','#D04B5D',2.3)
        line(frame,'M230 129 L223 145','#D9D6ED',.59)
        line(frame,'M210 131 Q220 126 230 130','#15111A',2.2)
        line(frame,'M212 130 Q220 127 227 129','#928292',.81)
        skin(frame,'M264 137 L280 128 L315 145 L301 151 L269 157Z',
            [297,139,297,151,'#1F1F31','#CE1526','#130F1F','#331225'])
        line(frame,'M279 130 L312 145','#6A848B',.41)
        detail(frame,'M267 153 Q280 142 310 145 L284 147 L279 151Z',red)
        const fairing='M212 126 Q226 106 239 102 L237 106 L248 105 L236 115 L265 119 L285 128 L293 122 L309 107 L331 106 L280 134 L267 154 L239 159 Q256 134 223 126Z'
        skin(frame,fairing,[217,109,271,150,'#EAC8D3','#EA122D','#4B0B32','#210F28','#FB1A32','#322951'],dark,.67)
        detail(frame,'M227 119 L237 110 L236 115 L262 117 L281 131 L263 147 L240 155 L263 136Z',
            [249,120,263,146,'#1D1235','#191322','#39325D','#241627','#1C0727'])
        detail(frame,'M223 125 L249 120 L238 124 L259 132 L248 137 L236 130Z',red)
        detail(frame,'M238 126 Q249 116 272 131 L260 134 L265 131Z M244 157 L281 136 L259 152Z',blue)
        detail(frame,'M289 127 L311 108 L331 106 L309 112Z',red)
        strokes(s,frame,'#4DE1E4',.8,'M297 121 L310 113 L324 108 M260 136 L266 133 L259 134')
        strokes(s,frame,'#F5F1EE',.78,'M215 124 Q227 108 239 103 M311 109 L326 107 M229 126 L239 124')
        paint(frame,'M214 125 L223 117 L231 114 L223 121Z','#FFFFF9')
        const lights=part('beam',217,122,{a:[0,.41,.04,.81,.22,0],sx:[.06,.86,.64,1,.54,.06]},frame)
        paint(lights,'M222 118 L186 118 L179 133 L217 123Z',[220,120,177,125,'#AA65E7F3','#1672D6ED','#0075D5F9'])
        for(const [x,y] of [[312.4,145.4],[222.8,146.5]]){
            paint(frame,oval(x,y,2.31),dark,'#655E6B',.59)
            paint(frame,oval(x,y,.91),'#2F2535','#CEB3BA',.39)
        }
        const rider=part('rider',292,112,{r:[0,-4,-2,6,2,5,-4,3,0]},frame)
        const helmetJoint=part('helmet',261,99,{r:[0,12,5,-17,-9,0,16,-3,0],delay:.033},rider)
        const scarf=part('scarf',262,96,{r:[0,7,-6,-11,-4,-7,3,-8,0],sy:[1,.8,.88,1.25,.88,1.11,.74,.91,1]},rider)
        const end=part('fringe',308,84,{r:[0,-13,9,-7,12,8,-12,7,0],delay:.034},scarf)
        skin(rider,'M260 97 Q273 86 294 103 Q304 109 301 116 L289 119 L288 112 L269 114Z',steel)
        detail(rider,'M268 94 Q289 94 298 107 L283 102 L290 108Z','#413A55')
        strokes(s,rider,'#F07AAC',.42,'M271 94 Q286 96 294 103 L286 101')
        strokes(s,rider,'#84D4E8',.76,'M279 96 L292 103 M285 99 L289 100')
        skin(scarf,'M259 102 Q262 84 283 87 C299 86 304 73 313 74 L312 88 L301 96 L270 94 L263 101Z',
            [287,86,288,96,'#F52178','#FA1287','#B60960'])
        skin(end,'M303 79 Q318 72 327 76 L360 66 L331 80 L360 82 L346 90 Q333 88 321 83 L306 89Z',
            [326,76,328,84,'#E71371','#F32B8D','#C60054'])
        strokes(s,end,'#FD6E9D',.61,'M307 80 Q318 74 325 77 L350 69 M329 82 L352 85')
        strokes(s,scarf,pink,1.06,'M266 98 Q269 85 287 92 Q298 95 313 80 M298 86 L308 78')
        paint(rider,'M256.5 96 L260 92 Q264 93 270 97 L270 102 L266 105 L258 102Z',
            [261,94,264,102,'#9C2352','#4E1337','#161123','#15111A','#393550'])
        line(rider,'M260 100 Q263 94 270 93','#DE0C57',.75)
        line(rider,'M261 102 L264 100','#736183',.55)
        skin(helmetJoint,'M248 96 Q246 85 258 85 Q266 85 266 92 L259 104 Q251 108 248 96Z',
            helmet,dark,.36)
        detail(helmetJoint,'M248 95 L260 90 L254 104 Q248 101 248 95Z','#07070B','#7E7684',.36)
        strokes(s,helmetJoint,'#E7E9FC',.59,'M249 93 Q252 85 261 86 M257 88 L263 87')
        const arm=part('elbow',245,113,{r:[0,3,6,-7,0,-3,6,0],sy:[1,.89,1,1.12,1],delay:.032},frame)
        line(arm,'M244 113 L265 111 L269 99',dark,6.15)
        skin(arm,'M238 114 L262 109 L266 96 L274 98 L269 114 L245 116Z',
            [260,107,261,114,'#767594','#193244','#464063','#13121A'])
        paint(frame,oval(244.3,113.3,3.49,2.46),[244,110,244,115,'#8C8B99','#2F2D3A','#151120'],dark,.29)
        line(frame,'M242 112 L243 114 M245 111 L246 114','#797E88',.38)
        strokes(s,arm,'#E2F3FC',.58,'M245 111 L266 108 L270 99 M250 111 L251 114 M246 111 L247 115')
        line(rider,'M267 102 Q269 98 272 98','#2F2939',3.2)
        line(rider,'M267 100 Q269 96 272 98','#778696',.62)
        skin(frame,'M269 116 Q273 111 297 109 L300 114 L281 120 L296 137 L284 145 L282 142 L289 134 L269 122Z',steel)
        detail(frame,'M272 116 Q282 110 298 111 L280 119 L288 127Z','#0A0911')
        strokes(s,frame,'#7E91AF',.78,'M271 118 Q273 111 286 112 M271 119 Q275 115 285 125 L292 134 L284 143 M288 129 L291 127')
        strokes(s,frame,'#FFFFFF',.51,'M281 145 L288 143 L289 140 M284 126 L288 123 M276 117 L278 118 M279 128 L280 127')
        detail(frame,'M249 154 L266 137 L254 154 L271 149 L268 153Z','#4C0C4E')
        detail(frame,oval(264,140,4.37,3.99),'#241331','#642B6F',.58)
        detail(frame,oval(264,140,2.86,2.47),'#351747','#2F5585',.57)
        strokes(s,frame,'#805D92',.48,'M278 114 L291 112 M278 121 L281 120 M281 143 Q289 141 292 136')
    },

    mospintop(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('铜尖稳稳点地，六面金扇在釉色间轮换。陀螺向另一侧倾去，玉瓣外翻，露出一颗珊瑚珠。','流旋','花开','归心',[.194,.528,.856])
        const paper='#F9EFE2',brass='#A76023',gold='#F7CF73',light='#FFEED0',dark='#332127'
        const blue=[256,123,258,137,'#041D47','#212B66','#0D1638','#305472']
        const copper=[228,138,277,150,'#7B311F','#C56D2E','#FFDE97','#863D29','#B35128','#E19B58']
        const jade=[291,66,316,79,'#3C766A','#88AE7C','#DBE0B3','#72B398','#6E9368']
        patch('M198 99 L227 90 L228 54 L249 54 L258 41 L292 44 L325 50 L341 73 L342 102 L305 108 L321 129 L319 151 L281 159 L253 172 L242 169 L229 148 L203 131Z',paper,-185)
        patch('M243 163 L260 167 L252 179 L247 179Z',[251,166,251,179,'#ECE3DB','#D0C6C5','#514859'],-16,0)
        paint('root',oval(249.9,176.8,5.9,1.59),[244,176,256,176,'#55645A53','#CE302833','#A1282329'])
        const lean=part('lean',249.9,177.6,{r:[0,-3,-9,-19,-24,-18,-7,-1,0],
            sy:[1,1.024,1,.974,1,1.025,1,.976,1],axis:14.3})
        const splash=part('splash',256,175,{a:[0,.51,.73,0,.68,.16,.61,.3,0],
            sx:[1,1.16,.83,1.02,1],sy:[1,.81,1.3,.7,1]})
        line(splash,'M227 175 C239 164 303 171 294 176 Q291 182 267 181','#795E738F',.83)
        line(splash,'M226 174 Q206 180 256 182 M275 183 Q301 180 310 173','#7D5B647C',.58)
        const cone='M209 123 Q237 141 246 166 L250 177.5 L256 168 Q273 152 316 150Z'
        paint(lean,cone,copper)
        skin(lean,cone,copper,brass,.54)
        let lines=''
        for(let n=0;n<13;n++){
            const r=(n-6)/6
            lines+='M'+[261+49*r,135+12*r]+' Q'+[255+19*r,154+5*r,251.4+6*r,168+1.45*r]
        }
        strokes(s,lean,'#743923',.58,lines)
        skin(lean,'M245 164 L258 167 L250 178Z',
            [247,170,257,171,'#984222','#F6BE5D','#8D522A','#F7BB6C','#693018'],brass,.51)
        line(lean,'M246 165 L257 168 M248 168 L255 170',gold,.64)
        const ray=part('coneLight',251,166,{r:[0,-24,23,-16,27,-16,25,-9,0],a:[0,.51,.76,.44,.65,.17,.61,.41,0]},lean)
        paint(ray,'M249 164 L253 166 L266 134 L255 132Z',
            [251,151,260,153,'#00F4DEB4','#9CFFF5C6','#00F4DEB4'])
        // The stem precesses round a planted point. Each of the six
        // enamel fans travels around that stem with cosine foreshortening,
        // disappearing at the tangent before it passes behind the bowl.
        skin(lean,'M208 121 Q213 101 235 102 Q260 99 305 118 Q317 124 317 147 Q314 152 305 150 L215 127Z',
            [211,112,314,132,'#174C60','#67B2B0','#FBE09E','#469692','#187073','#145362'],brass,.69)
        const belt='M210 121 Q214 102 234 102 Q266 108 298 116 Q317 121 317 146 Q264 138 210 121Z'
        paint(lean,belt,[214,114,315,139,'#114754','#70B8AD','#CAE1CB','#3C9C9C','#327C80','#134659'],brass,.64)
        for(let n=0;n<6;n++){
            const angle=t=>Math.PI*(n/3+3.9*t+.1*t*t)
            const cos=t=>Math.cos(angle(t)), u=t=>49.9*Math.sin(angle(t))
            const height=t=>1.63-1.63*cos(t)
            const fan=part('fan'+n,263,134.3,{
                x:t=>.968*u(t)+.25*height(t),y:t=>.25*u(t)-.968*height(t),
                axis:14.3,sx:t=>Math.max(.05,cos(t)),sy:t=>.38+.62*Math.max(0,cos(t)),
                a:t=>Math.max(0,Math.min(1,cos(t)*6))},lean)
            const p=(u,v)=>[263+.968*u+.25*v,134.3+.25*u-.968*v]
            const arc=(r,c=0)=>'M'+p(c-r,0)+' C'+p(c-r,r*1.31)+' '+p(c+r,r*1.31)+' '+p(c+r,0)+'Z'
            paint(fan,arc(20),blue,brass,1.07)
            const point=(r,a)=>p(r*Math.cos(a),r*Math.sin(a))
            let veins=''
            for(let j=1;j<12;j++){
                const a=j*Math.PI/12
                veins+='M'+p(0,0)+' L'+point(19.1,a-.035)+' L'+point(19.1,a+.035)+'Z'
            }
            paint(fan,veins,gold,brass,.38)
            line(fan,arc(19.8),light,.42)
            for(const c of [-18.85,18.85]){
                paint(fan,arc(6.36,c),blue,gold,.81)
                line(fan,arc(3.9,c),gold,.59)
            }
            paint(fan,arc(1.8),gold)
        }
        const rim='M208.6 120.8 Q255 134 317 146 L316 150 Q255 139 208.5 124Z'
        paint(lean,rim,[253,131,252,136,'#A55619','#FFDC8A','#FFFAC4','#9C4F15'],brass,.41)
        line(lean,'M209 121 Q256 135 317 146',gold,.65)
        const branch=(name,x,y,angle,delay)=>part(name,x,y,{r:[0,angle*.24,angle*.57,angle,angle*.85,angle*.26,0],delay},lean)
        const far=branch('farPetal',271,91,-16,.048)
        const left=branch('leftPetal',262,95,-24,.024)
        const right=branch('rightPetal',292,102,23,.054)
        const second=branch('secondPetal',291,93,19,.077)
        const east=branch('eastPetal',279,97,38,.047)
        const west=branch('westPetal',270,95,-31,.034)
        paint(far,'M268 94 Q246 74 262 53 Q265 48 260 47 C273 47 283 62 271 96Z',
            [254,60,274,57,'#346D56','#7DAD95','#D9D9B0','#609575','#7EB698'],brass,.45)
        line(far,'M261 48 Q271 54 269 72 Q268 81 271 88','#EBC071',.73)
        line(far,'M261 52 Q264 57 261 61 Q256 71 268 90','#BCD9AE',.63)
        skin(left,'M265 94 Q231 89 236 65 Q236 57 232 59 C246 51 251 77 265 94Z',
            [237,62,249,90,'#F7DE87','#3A826E','#52966E','#BED391','#61936F'],brass,.43)
        paint(second,'M289 94 C291 69 302 59 317 58 Q313 60 315 72 Q317 87 289 94Z',jade,brass,.44)
        line(second,'M314 59 Q310 58 307 64 C304 68 303 79 296 86','#BCDDA4',.67)
        line(second,'M316 58 Q313 61 314 72 Q315 77 311 82','#FADC9B',.57)
        skin(right,'M287 100 Q298 88 311 85 Q336 70 338 80 Q332 76 328 87 Q317 111 287 100Z',
            [311,84,316,100,'#CFD2B2','#4B9D86','#DDD6B1','#358267'],brass,.42)
        strokes(s,left,gold,.59,'M236 58 Q245 61 247 74 Q253 91 260 92')
        strokes(s,far,gold,.52,'M260 48 Q273 48 269 75')
        strokes(s,right,gold,.64,'M299 98 Q318 94 328 81 L335 78')
        const gem=part('gem',284.5,75.6,{x:[0,.7,1.5,3,1.6,0],y:[0,-2,-7,-11,-7,-1,0]},lean)
        paint(gem,oval(284.5,75.4,13,13.2),[282,62,279,87,'#F3A36A','#F67936','#BE2C12','#A84B20'],brass,.43)
        skin(gem,'M272 72 C275 59 293 59 297 71 Q282 76 279 79Z','#00FFFFFF')
        paint(gem,oval(284.5,75.4,13,13.2),[284,66,284,85,'#00F17041','#55F55F18','#D4DE3D18','#A6B0390F'])
        flecks(s,gem,'#FFB48A',289,75,[[1,2,.65],[3,1,.45],[4,2,.4],[-8,-5,.63],[-9,-2,.48]])
        const gleam=part('gloss',284,70,{x:[0,-4,3,6,2,-4,0],y:[0,1,0,-1,1,-1,0]},gem)
        paint(gleam,oval(284,69,2.23,1.52),'#FCECE3')
        glint(s,gleam,283,69,3.6,'#FFF4C5')
        skin(west,'M273 98 Q244 84 258 72 Q265 69 263 65 Q280 81 276 96Z',
            [258,77,275,87,'#ABC9A8','#D4DFC0','#82B498','#619775'],brass,.39)
        skin(east,'M278 99 Q279 81 297 76 Q302 74 306 70 Q315 94 289 102Z',
            [279,83,304,95,'#599880','#B9D5B1','#6D9A64','#F3EDC5'],brass,.48)
        strokes(s,west,gold,.62,'M264 66 Q263 85 273 95 M262 74 Q261 83 265 86')
        strokes(s,east,gold,.64,'M282 96 Q298 84 306 71 M288 93 Q299 89 303 79')
        paint(lean,'M250 92 Q263 97 276 92 Q289 101 303 104 L297 113 L251 104Z',blue,brass,.62)
        let ridges=''
        for(let k=0;k<15;k++){
            const x=252+3.37*k,h=Math.abs(k-7)
            ridges+='M'+[253+k*3,102+k*.79]+' L'+[x,87+4*Math.sqrt(h)+k*.57]
        }
        line(lean,ridges,gold,1.23)
        skin(lean,'M234 101 L252 101 L296 111 L307 119Z',
            [275,106,274,113,'#89421D','#D28B36','#FDDF9E','#7D3913'],brass,.5)
        line(lean,'M236 102 Q277 109 307 119',gold,.61)
    },

    moclayfrog(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('小泥蛙伸手接雨，屈膝跳起，头顶的荷叶慢半拍摇晃。脚丫落回水洼，荡开两圈水纹。','接雨','跃起','入水',[.184,.445,.684])
        const paper=[252,15,267,178,'#FFE2CA','#FDDEC6','#FFDFC9','#FFDABE']
        const dark='#1F2519',water='#628592'
        const clay=[273,101,283,135,'#BDD359','#91AC45','#7B9C3D','#54752B','#3C5424']
        const limb=[294,153,302,165,'#829F46','#7FA541','#587633','#344F23']
        const light=[237,122,241,138,'#9DB94F','#B1BF5D','#6D873D','#506832']
        patch('M207 20 Q253 1 302 19 L356 19 L357 104 L328 136 L322 154 L322 166 L231 168 L221 141 L207 110Z',paper,-193)
        patch('M232 161 L326 161 L319 188 Q318 202 279 201 Q242 201 239 188Z',paper,-190)
        paint('root','M225 185 Q228 175 254 175 L248 173 L281 172 L303 173 Q327 173 333 181 Q332 188 296 195 L306 197 L281 201 L263 199 Q266 193 253 191Z',
            [267,172,268,201,'#53A3BAC1','#B798ADB2','#A68EA1A5','#9695A6AE','#719DA6A7','#589CA8AA'])
        skin('root','M201 177 L231 169 L244 169 L244 191 L217 199 L201 192Z M317 166 L359 166 L359 194 L321 194Z','#00FFFFFF')
        line('root','M222 192 Q262 198 298 190 Q338 189 338 182 M227 177 Q250 167 296 171','#7C776A64',.43)
        const pose=[
            [0,0,0],[.115,-1,3.6],[.183,-2,7],[.247,-3,-1],[.305,-4,-13],
            [.373,-5,-22],[.445,-6,-25],[.526,-5,-21],[.594,-2,-12],
            [.659,0,5.3],[.705,.3,6],[.787,.9,-1.7],[.887,.3,1.1],[1,0,0]]
        const frog=part('jump',280,154,{x:pose.map(([t,x])=>[t,x]),y:pose.map(([t,,y])=>[t,y])})
        const ripple=part('water',280,181,{sx:[1,.94,1.06,.98,1.15,1.02,1],sy:[1,.92,1,.8,1.13,1.02,1]})
        paint(ripple,oval(278,184,45,6),[232,184,318,184,'#3389BCCF','#88859DAB','#79AFC0C1','#5189ACAE'])
        line(ripple,'M241 181 Q238 184 249 185 M281 191 Q312 192 317 184 M270 194 Q298 195 313 188','#75888F',.56)
        // Heel positions are specified in world coordinates. Knees
        // extend before lift-off, then bend to absorb the landing.
        for(let k=0;k<2;k++){
            const x=k?294:266,y=k?175:177
            const grounded=part('shadow'+k,x,y,{a:[[0,.86],[.293,.87],[.42,.18],[.531,.07],[.609,.97],[1,.86]]})
            paint(grounded,oval(x+(k?7:-8),y+6,16,2.74),'#81506D6A')
            paint(grounded,k?'M287 185 Q311 182 313 184 L298 187 Q297 191 301 195 L306 198 L289 198 L300 196 L291 189Z':
                'M245 186 Q272 184 272 186 L265 189 L265 195 L274 200 L253 198 L259 188Z','#503A612F')
            line(grounded,oval(x+(k?6:-7),y+5.4,18,3.5),'#86915E47',.74)
            const ring=part('splash'+k,x,y+5,{
                sx:[[0,.5],[.59,.45],[.712,1.72],[.92,2.6],[1,2.67]],
                sy:[[0,.46],[.592,.41],[.745,1.55],[1,1.82]],
                a:[[0,0],[.587,0],[.648,.94],[.814,.69],[.96,0],[1,0]]})
            line(ring,oval(x,y+4,12,3.6),'#455F74',.52)
            line(ring,oval(x,y+4,8.7,2.46),'#FBEDD3',.37)
            const beats=pose.map(([t,X,Y],i)=>{
                const lifted=(k?[[8,-8,23],[8,-24,31],[4,-23,14]]:[[-1,-9,-22],[-9,-22,-32],[-7,-19,-12]])[i-5]||[0,0,0]
                return [t,x+lifted[0]-X,y+lifted[1]-Y,lifted[2]]
            })
            const [thigh,leg,foot]=walk(s,'leg'+k,k?[293,157]:[273,158],k?[307,158]:[255,158],beats,frog)
            const d=k?'M288 151 Q313 145 312 159 Q309 167 290 164Z':
                'M275 151 Q255 148 252 157 Q248 167 276 164Z'
            paint(thigh,d,k?limb:[267,151,263,162,'#91AD4E','#729A47','#405B2E'])
            skin(thigh,k?'M294 154 Q309 151 311 158 Q304 163 292 162Z':'M272 153 Q254 150 252 158 Q260 164 272 163Z','#00FFFFFF')
            const shank=k?'M304 155 Q315 156 311 163 L297 177 L292 173Z':
                'M252 155 Q262 156 268 175 L263 178 L252 165Z'
            paint(leg,shank,[x-6,157,x+3,177,'#809B49','#617D27','#355C23','#698A38'])
            skin(leg,k?'M306 156 Q315 156 312 163 Q301 171 297 175 L293 174 L302 161Z':
                'M252 155 Q260 156 268 175 L263 177 L252 166Z',
                [x-6,157,x+3,177,'#809B49','#617D27','#355C23','#698A38'])
            paint(leg,oval(k?307:255,158,5.81,5.72),[x,153,x,163,'#92AE55','#829F40','#39571F'])
            paint(foot,oval(x,y,3.5,3.5),[x,y-3,x,y+3,'#7B9C3D','#537725','#426919'])
            const feet=k?'M294 172 L316 175 Q320 179 310 178 Q317 184 308 182 L304 179 Q308 186 299 183 L291 176Z':
                'M266 173 L247 175 Q243 179 252 180 Q244 186 255 184 L259 181 Q255 187 263 185 L269 178Z'
            skin(foot,feet,[x,173,x,184,'#658527','#8CA640','#364F1B'])
            for(let n=0;n<3;n++){
                const toeX=x+(k?1:-1)*(6+n*6.2),toeY=y+5-n*2.1
                strokes(s,foot,'#456822',4.2,'M'+[x,y]+' L'+[toeX,toeY])
                detail(foot,oval(toeX,toeY,2.87,2.63),[toeX,toeY-3,toeX,toeY+2.6,'#A6BC45','#89A03C','#365523'])
            }
        }
        const left=part('left',270,137,{r:[[0,0],[.144,-7],[.198,-2],[.303,7],[.448,22],[.587,15],[.672,-12],[.752,6],[.869,-8],[1,0]]},frog)
        const palm=part('palm',241,131,{r:[0,7,-13,-31,-13,8,-9,17,2,0],delay:.034},left)
        const stem=part('stem',314,111,{r:[0,2,-4,-6,-3,1,3,-9,3,0],delay:.041},frog)
        const leaf=part('umbrella',308,72,{r:[0,-8,2,9,-2,6,-7,5,-4,0],delay:.047},stem)
        const face=part('face',278,131,{r:[0,-4,-6,3,8,4,1,-9,-6,4,0],delay:.02},frog)
        const laugh=part('laugh',279,116,{sy:[1,1.11,.97,.69,.93,1.06,.91,.71,1,.94,1]},face)
        skin(stem,'M305 72 Q315 69 317 92 Q317.5 119 310 134.1 L307.6 133 Q321 92 305 72Z',
            [312,100,318,102,'#374B2C','#6C805B','#1A241A'])
        skin(leaf,'M236 77 Q231 67 245 61 Q254 53 263 55 C267 45 279 33 294 38 Q306 27 321 32 Q335 32 334 44 Q359 45 347 66 L326 71 Q314 70 309 74 L290 78 Q274 90 258 85 Q238 94 236 77Z',
            [269,46,281,89,'#233322','#475336','#9B9B65','#B2AB74','#E2CD9C'])
        detail(leaf,'M263 58 Q283 30 296 43 Q318 31 327 37 Q302 57 310 70 L272 77Z','#51394C2F')
        strokes(s,leaf,'#293220',1.42,'M307 72 Q274 61 245 79 M308 72 C284 62 277 50 270 56 M308 72 Q302 46 313 35 M308 72 Q316 51 334 47 M308 72 Q331 55 347 56 M309 71 Q293 72 278 83')
        strokes(s,leaf,'#34442F',.56,'M312 72 Q324 59 333 65 M242 79 L248 64 M257 79 Q272 71 290 71 M269 44 L279 41')
        line(frog,'M293 135 Q307 130 313 112','#49762C',6)
        skin(frog,'M293 135 Q305 132 309 111 Q315 104 321 112 Q322 121 314 120 Q306 136 300 141Z',
            [301,111,314,119,'#BDD366','#7E9D44','#3D6024'])
        detail(frog,oval(314,111,4.66,4.69),limb)
        detail(frog,oval(316,115,4.23,3.66),[315,111,317,119,'#B1C54B','#617E30','#32531E'])
        detail(frog,oval(311,111,3.57,3.93),[313,109,310,115,'#B1C54B','#617E30','#32531E'])
        skin(left,'M238 127 Q258 134 272 132 L270 144 Q252 142 239 134Z',
            [251,130,249,141,'#94AB50','#668B38','#2A482A'])
        skin(palm,'M246 134 Q241 135 234 138 Q228 140 233 134 L236 133 Q226 132 231 127 L238 128 Q236 120 241 121 L246 130Z',light)
        for(const [x,y] of [[240,124],[233,129],[235,136]]){
            detail(palm,oval(x,y,3.17,3.18),[x,y-3,x,y+3,'#BFD65A','#8DAB46','#6B8733'])
        }
        skin(frog,'M268 134 Q287 123 297 135 Q315 160 285 166 Q257 164 268 134Z',
            [282,130,286,167,'#25471F','#729232','#8CA349','#47692B'])
        detail(frog,oval(286.8,149.7,12.3,14.1),[281,136,287,166,'#D7A87A','#FCDDBA','#C49669'])
        paint(face,oval(279,117.4,22,17),clay)
        skin(face,'M256 125 Q252 115 259 109 Q259 92 273 97 Q288 84 295 104 Q313 113 297 130 Q269 143 256 125Z',
            clay)
        detail(face,oval(291.4,113.8,4.85,5.17)+oval(259,118.6,3.49,4.34),'#ADA16050')
        detail(face,oval(270,110,.86)+oval(274.3,109.6,.89),dark)
        paint(face,'M264 116 Q278 117 286 112 Q284 127 276 129 Q268 129 264 116Z',clay)
        skin(laugh,'M265 116 Q276 116 285.5 112 Q283 127 275 128 Q268 128 265 116Z',
            [275,113,275,128,'#2A1009','#691B0C','#C64A34'])
        detail(laugh,oval(275.1,124.3,4.88,2.73),'#E67356')
        for(const [n,x,y,r] of [[0,265,103,6.23],[1,283.4,100,7.1]]){
            paint(face,oval(x-(n?.47:1.12),y,r+1.23,r+.63),clay)
            const lid=part('eye'+n,x,y,{sy:[1,1,.91,.08,1,1,1,1,1,1,1,.1,1,1,1,1,1],delay:.014*n},face)
            skin(lid,oval(x,y,r,r),[x,y-r,x,y+r,'#FFF8E1','#EACFAB','#B29263'])
            detail(lid,oval(x-3.6,y,3,4.2),[x,y-4,x,y+4,'#2A2929','#17171A','#261D1E'])
            detail(lid,oval(x-4.9,y-1.9,.8),'#E8DDD2')
        }
        // A first drop meets the open palm, the next finds the puddle
        // and the last runs down the sloping leaf, leaving a splash.
        const storms=[
            [[0,0,0,1,1],[.09,4,14,.94,1],[.166,10,33,.57,1],[.19,10,39,.31,.6],[.209,10,39,.14,0],
                [.48,16,-69,.36,0],[.614,14,-55,.82,1],[.82,5,-20,1,1],[1,0,0,1,1]],
            [[0,0,0,1,1],[.19,-7,24,.9,1],[.44,-13,73,1,1],[.621,-13,119,.65,1],
                [.67,-14,124,.15,0],[.711,5,-34,.3,0],[.801,4,-26,.8,1],[1,0,0,1,1]],
            [[0,0,0,1,1],[.186,-3,10,.96,1],[.284,-7,17,.87,.95],[.32,-9,18,.37,.2],[.335,-9,19,.16,0],
                [.606,3,-20,.4,0],[.79,2,-14,.71,1],[1,0,0,1,1]]]
        for(let i=0;i<3;i++){
            const [x,y]=[[220,99],[227,58],[252,35]][i]
            const pos=n=>storms[i].map(row=>[row[0],row[n]])
            const rain=part('rain'+i,x,y,{x:pos(1),y:pos(2),a:pos(4),sx:pos(3),sy:pos(3)})
            const d='M'+[x-3.7,y-2]+' Q'+[x+3,y-9,x+8,y-20]+' Q'+[x+6,y-4,x+2.5,y+1]+' C'+[x-1,y+7,x-6,y+4,x-3.7,y-2]+'Z'
            skin(rain,d,[x-3,y-3,x+4,y,'#588292','#A0B8BB','#E6D7C5'])
            detail(rain,oval(x-1,y,.92,1.32),'#FFF3EC')
            const beat=[.184,.631,.309][i],a=[230,214,244][i],b=[135,178,52][i]
            const jet=part('jet'+i,a,b,{a:[[0,0],[beat-.019,0],[beat+.02,1],[beat+.095,.81],[beat+.132,0],[1,0]],
                sx:[[0,.1],[beat,.1],[beat+.127,1.4],[1,1]],y:[[0,0],[beat,0],[beat+.056,-6],[beat+.125,7],[1,8]]})
            paint(jet,oval(a-4,b-2,1.34,1.68)+oval(a-8,b,1.02,1.3)+oval(a+4,b-3,.71),water)
            paint(jet,oval(a-4.36,b-2.14,.47)+oval(a-8.4,b-.45,.44),'#FCF5E7')
        }
    }
}
