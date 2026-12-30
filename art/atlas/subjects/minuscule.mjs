import {strokes, flecks, glint, eye, cycle} from './naturalist.mjs'


// Place each articulated strut between two keyed points. Rotation and
// foreshortening are solved here so neither renderer needs to solve a rig.
function span(s,name,from,to,parent='root') {
    const [x,y]=from[0],[u,v]=to[0],a=Math.atan2(v-y,u-x)*180/Math.PI
    const r=[],sx=[],tx=[],ty=[]
    for(let i=0;i<from.length;i++){
        const [p,q]=from[i],[m,n]=to[i]
        tx.push(p-x)
        ty.push(q-y)
        sx.push(Math.hypot(m-p,n-q)/Math.hypot(u-x,v-y))
        const d=Math.atan2(n-q,m-p)*180/Math.PI-a
        r.push(d>180?d-360:d< -180?d+360:d)
    }
    return s.part(name,x,y,{x:tx,y:ty,r,sx,axis:a},parent)
}
export default {
    vaglowworm(s) {
        const {describe,part,patch,skin,detail,line,paint,oval}=s
        describe('萤火虫振动金脉似的薄翼，俯身照亮荷尖的一颗露珠，月牙儿在水光里眨了眨眼。','悬灯','照露','提翅',[.186,.503,.748])
        const dark='#022925',gold='#EEA844',light='#FFE475',black='#241D18'
        patch('M176 96 C175 38 236 12 268 42 C289 62 330 54 334 89 C346 132 312 116 292 117 Q279 117 265 145 C234 165 169 143 176 96Z',dark,-168)
        const g=part('hover',272,83,{x:[0,7,9,6,3,-5,-14,-16,-7,0],y:[0,-8,-5,3,12,19,9,-4,-8,0],
            r:[0,-7,-2,5,12,5,-5,-2,0]})
        const tail=part('lantern',265,88,{r:[0,-11,-3,12,19,11,-4,-10,0],sx:[1,.98,.92,1,1.06,.94,1]},g)
        const pulse=part('pulse',240,101,{a:[.46,.69,.23,.14,.62,1,.75,.5,.84,.63,.46],sx:cycle(2,1,1.13,.88,1.07)},tail)
        for(let i=0;i<11;i++)paint(pulse,oval(241,100,28-i*2,24-i*1.7),i<6?'#0BFFD011':'#22FFE541')
        skin(tail,'M276 82 Q258 82 240 91 C225 103 229 110 244 105 Q272 94 276 82Z',
            [261,84,237,106,'#181616','#673510','#997331','#EBAD0D','#FFF65A','#FFF9DB'],gold,.41)
        strokes(s,tail,'#FFD660',.47,'M235 96 Q235 105 242 105 M240 92 Q241 100 246 103 M244 91 Q245 99 251 101 M249 89 Q252 96 256 97 M256 86 Q256 92 261 95')
        paint(pulse,oval(238,101,4.62,3.44),'#86FFFFD2')
        glint(s,pulse,237,103,3.7,'#FFFEE4')
        for(const [i,x,y,u,v,z,w] of [[0,261,91,249,107,239,123],[1,266,93,257,104,249,130],[2,274,90,267,98,265,116],[3,278,89,272,98,272,113]]){
            const thigh=part('thigh'+i,x,y,{r:cycle(3,0,-12,7,4),delay:.024*i},g)
            line(thigh,'M'+[x,y]+' L'+[u,v],'#B7711B',1.03)
            line(thigh,'M'+[x-.15,y]+' L'+[u-.2,v],light,.33)
            const leg=part('leg'+i,u,v,{r:cycle(3,0,22,-16,-4),delay:.042*i},thigh)
            line(leg,'M'+[u,v]+' Q'+[u+5,w-8,z,w]+' L'+[z-.6,w-1.3],gold,.62)
            paint(leg,oval(u,v,.62),light)
        }
        skin(g,'M262 83 Q275 74 287 85 Q298 95 288 102 L284 96 Q269 95 262 88Z',
            [274,79,279,94,'#934112','#F66F18','#21211D','#291D08'],gold,.46)
        detail(g,oval(282,85.7,4.9,4.18),[279,83,285,87,black,'#D84A0D','#FE8C32'],gold,.36)
        eye(s,g,288.6,94,3.2,'#125248')
        for(const [i,d] of [[0,'M293 92 Q314 70 326 83'],[1,'M293 93 Q316 84 323 111']]) {
            const a=part('antenna'+i,293,93,{r:cycle(2,0,9-i*5,-6,-2),delay:.063*i},g)
            line(a,d,'#CB8B32',.51)
            line(a,d,light,.15)
        }
        const membrane=[270,82,222,66,'#E38553','#508355','#184947']
        for(const [i,d] of [[0,'M276 81 Q253 77 240 68 C202 22 247 48 276 81Z'],[1,'M270 81 C232 54 190 52 211 74 Q230 93 270 81Z']]) {
            const w=part('membrane'+i,272,81,{axis:i?12:39,r:cycle(7,0,i?-15:4,7,12),sy:cycle(7,1,.66,.46,.82),delay:.012*i},g)
            skin(w,d,membrane,gold,.41)
            strokes(s,w,'#DABE6F',.32,i?'M269 81 Q234 62 206 63 M259 81 Q236 72 211 77 M219 65 L216 69 L223 73 M228 62 L234 67 L230 73 M236 77 L229 82 M256 80 L238 85':
                'M270 78 Q246 54 226 45 M244 62 L252 63 M239 51 L236 54 L241 58')
        }
        for(const [i,d] of [[0,'M277 82 C277 67 253 36 243 39 Q241 41 247 45 L259 67Z'],[1,'M278 83 C279 69 253 58 241 64 Q236 67 249 72 L271 84 Q276 86 278 83Z']]) {
            const w=part('case'+i,277,82,{r:cycle(3,0,i?6:-8,-2,i?-5:8),delay:.018*i},g)
            skin(w,d,[275,78,242,63,'#201815',black,'#A75418','#FF8B25'],gold,.74)
            strokes(s,w,'#B7FFC969',.47,i?'M244 65 Q266 62 277 81':'M245 40 Q264 52 275 76')
        }
        const dew=part('moon',295,131,{a:[0,.2,.07,.12,.64,1,.48,.07,.28,0]})
        for(let i=0;i<5;i++)paint(dew,oval(295,130,14-i*2),'#10FFD44E')
        glint(s,dew,289,125,3.73,'#FFFCBE')
    },

    vasilkworm(s) {
        const {describe,part,patch,skin,detail,line,paint,oval}=s
        describe('蚕宝宝弓起几节软绵绵的身子，前足捧住桑叶，一口一口沿着小月牙似的缺口吃下去。','抬头','捧叶','嚼春',[.179,.422,.706])
        const paper='#A6CED1',silk='#FFFDEE',rim='#A58751',drop='#7A5133'
        patch('M222 93 L220 58 L257 55 L276 84 L279 108 L257 114 L242 104 L239 106 L236 100 L229 95Z',paper,-185)
        patch('M326 112 Q330 100 344 104 L333 117 L329 117Z',paper,-182)
        paint('root','M236 101 Q243 106 253 110 L256 122 L241 119 L234 106Z',[238,99,248,118,'#2D5F23','#37662E','#1C4D16'])
        line('root','M237 103 Q245 110 255 115 M240 115 L244 117 M247 115 L241 111 M243 117 L240 114 M245 110 L244 106 M250 116 L248 113 M253 114 L250 111','#68994F',.54)
        paint('root','M226 94 Q232 95 235 98 L240 101 Q242 105 245 108 Q235 101 233 102 Q228 103 228 98Z',paper)
        const tooth=part('leaf',234,104,{r:[0,1,0,9,4,11,3,9,0],y:[0,-.6,0,1,.4,1,.6,1.2,0]})
        skin(tooth,'M211 97 Q214 92 231 94 Q224 105 236 101 Q236 104 236 106 Q230 108 226 114 L218 108 L215 108 Q223 102 215 96Z',
            [229,95,219,110,'#196327','#397925','#98B45E'],rim,.42)
        strokes(s,tooth,'#DBD88E',.55,'M212 96 Q219 91 235 110 M223 98 L224 97 M228 105 Q223 103 218 105')
        const horn=part('horn',330,115,{r:cycle(3,0,13,-7,-11),delay:.057})
        skin(horn,'M327 115 Q334 107 340 106 Q334 109 333 118Z',[335,108,338,112,'#BD9044',silk,'#AD8A53'],rim,.29)
        const white=(x,y)=>[x-7,y-11,x+8,y+11,'#E6D8BC',silk,'#EEECDF','#B6C2C0','#E1CEAB']
        const embroidery=(j,x,y,n,dir)=>{
            let d=''
            for(let i=0;i<n;i++)d+='M'+[x+i*.93,y+i*.36]+ ' Q'+[x-5+i,y+8,x+dir*11+i*.76,y+15]
            strokes(s,j,'#F6FCFE',.38,d)
        }
        const segment=part('lift',270,112,{r:[0,3,8,5,-1,0,3,2,0],y:[0,-2,-3,0,-.2,0]})
        skin(segment,'M246 101 Q249 82 270 89 Q281 98 276 108 C268 119 256 125 246 101Z',white(263,103),rim,.32)
        embroidery(segment,269,95,5,-1)
        detail(segment,oval(267.5,112.2,1.13),drop)
        const neck=part('neck',261,92,{r:[0,11,16,4,-4,3,-5,2,-3,0],sx:[1,.92,1,.98,.95,1]},segment)
        skin(neck,'M248 89 Q249 63 261 70 Q274 75 275 93 Q268 108 251 105 Q248 103 248 89Z',white(258,87),rim,.28)
        strokes(s,neck,'#FFFDF0',.47,'M271 86 Q270 94 251 102 M264 73 Q272 81 254 93 M269 82 Q265 92 254 95 M264 77 L260 88')
        const arch=part('arch',254,80,{r:[0,-6,-13,-7,0,-4,1,0],sy:[1,1.06,1.18,.97,.99,1]},neck)
        skin(arch,'M231 81 Q232 69 249 67 Q264 64 259 80 Q258 92 244 91Z',
            [247,68,258,85,silk,'#C4CBCD',silk,'#D9BE97'],rim,.32)
        embroidery(arch,245,68,7,1)
        const head=part('head',241,85,{r:[0,10,16,7,-7,1,-6,0,-7,-1,0],delay:.024},arch)
        skin(head,'M229 80 Q225 66 246 61 Q230 66 229 80Z',silk,rim,.24)
        skin(head,'M227 87 Q224 78 234 77 C242 75 248 85 242 93 L238 93 Q235 98 229 95 Q225 92 227 87Z',
            [238,76,234,95,silk,'#FAF8F1','#D6CBB1','#B9A886'],rim,.23)
        strokes(s,head,silk,.51,'M227 84 Q230 74 241 83 M231 78 Q240 75 244 86 M227 88 L229 91 M239 89 L235 92')
        eye(s,head,233.6,89,1.97)
        const jaw=part('jaw',232,94,{r:cycle(5,0,22,11,-21),sy:cycle(5,1,.69,.97,1.14)},head)
        skin(jaw,'M229 93 Q233 95 235 93 Q235 96 233 97 L233 95 L231 97Z','#D6B888',drop,.37)
        for(const [i,x,y,d] of [
            [0,241,92,'M240 90 Q246 97 236 98 L238 96 Q240 95 239 92Z'],
            [1,251,96,'M253 94 Q253 101 237 107 Q236 104 244 101 L247 96Z'],
            [2,252,109,'M254 106 Q256 110 247 119 Q243 119 247 114 L249 109Z']
        ]){
            const hand=part('foot'+i,x,y,{r:cycle(3,0,22-6*i,-3,-16+4*i),delay:i*.018},i===2?segment:i===1?neck:head)
            skin(hand,d,white(x-3,y+4),rim,.24)
        }
    },

    vacricket(s) {
        const {describe,part,patch,skin,detail,paint,line,oval}=s
        describe('瓦罐沿上的小蟋蟀拢了拢触须，两片金褐色的前翅相互摩擦，秋夜里响起几声清脆的唧唧。','探须','擦翅','歇声',[.173,.447,.816])
        const dark='#0B101D',ochre='#D77928',gold='#FFB95C',ink='#201718'
        patch('M161 76 L162 51 L203 47 L228 78 L240 82 L266 66 L286 71 L277 90 L251 96 L241 95 L219 101 L196 101Z',dark,-148)
        const h=part('head',233,92,{r:[0,-5,6,9,2,8,3,-4,0],x:[0,1,1,-1,-1,0]})
        skin(h,'M218 93 Q218 84 226 84 Q233 82 235 89 Q234 98 226 98 Q221 98 218 93Z',
            [224,84,228,98,'#662E14','#21150C','#503221','#A94812'],ochre,.44)
        eye(s,h,225.3,89.3,2.39)
        strokes(s,h,gold,.44,'M226 86 Q233 83 231 91 M222 94 Q225 98 229 96 M221 87 L220 91')
        const jaws=part('jaw',222,94,{r:cycle(5,0,29,0,-21)},h)
        skin(jaws,'M220 92 Q222 99 218 98 Q220 101 222 98 Q222 102 226 96Z',ochre,ink,.38)
        const whiskers=['M219 89 C210 67 178 55 164 69','M222 89 C221 66 200 46 178 55']
        for(const [i,d] of whiskers.entries()){
            const a=part('antenna'+i,221,89,{r:[0,-9-i*10,-19-i*4,-6,6,3,-11,-4,14,9,0],
                axis:27,sy:[1,.68,.86,1,.86,.68,1],sx:[1,.84,.83,.97,.91,.87,1],delay:i*.032},h)
            line(a,d,ochre,.67)
            line(a,d,gold,.24)
        }
        skin('root','M231 85 Q239 85 244 89 L248 98 Q244 102 232 100 L230 96Z',ink,ochre,.5)
        skin('root','M243 91 Q258 86 277 92 L273 96 L243 99Z','#411C13',ochre,.52)
        detail('root','M234 89 L240 90 L238 92 L235 91 M245 94 L250 93 L251 95 L247 96Z','#CE8E59')
        paint('root','M243.5 89 Q250 87 258 89 L251 93 L244 94Z','#462116')
        line('root','M244 90 Q250 88 258 89',ochre,.4)
        strokes(s,'root',ochre,.54,'M248 90 L249 99 M254 91 L252 98 M260 92 L258 99 M266 92 L264 99')
        // The two files close in short overlapping strokes, then stay raised through a rest.
        const chirps=[0,0,.32,1,.55,.98,.53,1,.42,.85,.28,0,0,.42,.94,.52,.93,.49,.98,.25,0,0]
        const raise=(a,b)=>chirps.map(v=>a*v+b*v*v)
        const far=part('file',243,88,{r:raise(-47,22),axis:-34,sy:chirps.map(v=>1+v*.14)})
        skin(far,'M242 87 Q259 70 269 71 Q277 73 246 90Z',[265,70,266,80,'#F5A335','#9B470B','#EDA049'],ink,.54)
        strokes(s,far,ink,.57,'M245 87 Q258 76 269 73 M248 87 L265 76')
        const near=part('scraper',244,92,{r:raise(-19,26),axis:-21,sy:chirps.map(v=>1-v*.22),delay:.016})
        skin(near,'M242 93 Q255 74 278 77 Q283 78 267 85 Q258 87 245 93Z',[266,77,268,85,'#FFB03E','#C1651B','#FFBD53'],ink,.56)
        strokes(s,near,ink,.59,'M245 91 Q261 79 278 79 M247 91 Q260 85 275 81 M254 84 L259 83 M261 81 L265 81')
        for(const [i,d] of [[0,'M202 85 L202 87 L214 91Z'],[1,'M198 92 L198 94 L213 93Z'],[2,'M202 99 L203 100 L214 96Z']]){
            const song=part('beat'+i,215,93,{a:chirps.map(v=>Math.min(1,v*1.55)),
                sx:chirps.map(v=>.4+v*.79),sy:chirps.map(v=>.62+v*.59),delay:.029*i})
            paint(song,d,gold)
        }
        const probe=part('tails',300,99,{r:cycle(3,0,-12,6,4)})
        patch('M297 96 L317 88 L316 102 L297 104Z',dark,-168)
        line(probe,'M296 99 Q305 98 312 91 M296 99 Q309 100 314 97',ochre,.56)
    },

    vastrawhopper(s) {
        const {describe,part,patch,skin,detail,paint,line,oval}=s
        describe('棕叶蚱蜢俯低身子，折叠的后腿一下蹬开，落回草梢时两根长须还在打着圈儿。','屈膝','蹬跃','轻落',[.159,.399,.709])
        const paper='#FFD8BE',edge='#6D5B13',shine='#FFE885',bark='#405013'
        patch('M196 149 L198 104 L212 51 L245 43 L259 68 L240 101 L263 107 L286 75 L317 87 L319 118 L344 125 L339 137 L320 148 L257 146 L229 149Z',paper,-185)
        patch('M204 158 L213 149 L233 143 L251 144 L251 148 L222 154 L220 160Z M305 146 L321 141 L327 162 L312 160Z',paper,-185)
        const reed=part('reed',258,149,{y:[0,.4,1,-1,-.8,0,.4,1,-.3,0]})
        patch('M182 176 Q265 107 351 176 L344 183 Q258 136 190 183Z',paper,-176)
        paint(reed,'M185 176 Q253 117 346 175 Q259 123 185 176Z',[198,164,321,157,'#C8AC38','#72802A','#D2A643'],edge,.22)
        const g=part('hop',256,132,{x:[0,1,2,0,-11,-23,-26,-20,-9,-2,0,0,0],
            y:[0,.1,0,-7,-23,-32,-34,-24,-9,.7,.6,-.3,0],r:[0,-.15,-.24,0,4,5,1,-3,-4,-.45,.3,0,0]})
        const straw=(x,y)=>[x-3,y-3,x+3,y+3,'#7D8321','#E3BF4C','#FFE284','#816625','#506017']
        for(const i of [0,1]) {
            const x=i?264:268,y=i?134:114,u=i?309:291,v=i?93:81
            const thigh=part('thigh'+i,x,y,{r:[0,-1,0,8,19,32,28,12,4,-3,-1,0,0],delay:i*.01},g)
            const shin=part('shin'+i,u,v,{r:[0,1,0,-14,-40,-68,-56,-29,-12,5,1,0,0]},thigh)
            const leg=i?'M307 93 Q310 90 311 96 L320 157 L318 157Z':'M290 82 L292 81 L315 155 L312 155Z'
            line(shin,'M'+[u,v]+' L'+(i?[319,156]:[313,155]),edge,1.53)
            skin(shin,leg,[u,v,u+8,v,'#736B25','#C4A741','#877223'],edge,.33)
            strokes(s,shin,shine,.5,i?'M309 94 L319 155':'M291 82 L314 155')
            line(shin,i?'M319 156 L324 159 L327 166':'M313 155 L317 162',edge,.89)
            if(i===1){
                skin(g,'M217 109 L237 106 L342 129 Q292 151 253 133 Q236 130 217 109Z',
                    [259,110,253,135,'#FCDA6D','#878E26','#2F440B','#7F6B18'],edge,.36)
                detail(g,'M243 110 L329 125 L314 135 L252 119Z',[278,114,275,130,'#D6CA60','#7F7F22','#4A5309'],bark,.4)
                strokes(s,g,shine,.48,'M247 113 L312 124 M254 119 L310 130 M322 134 L327 127 M295 140 L299 132 M280 137 L286 131')
                detail(g,'M249 114 L255 112 L263 133 L257 135Z','#C5A342',bark,.35)
            }
            if(!i)paint(thigh,'M265 116 L269 107 L278 114 L274 121Z',bark)
            skin(thigh,i?'M262 132 Q284 109 307 91 Q312 91 309 96 Q279 129 265 135Z':'M266 111 L288 80 Q294 79 293 83 L277 115Z',
                i?[283,110,289,116,'#81901E','#FFE685','#A78011','#767309']:straw(283,94),edge,.46)
            strokes(s,thigh,'#F8DF76',.52,i?'M267 130 L307 93 M279 121 L292 108':'M270 109 L289 81 M275 112 L289 87')
        }
        const front=[
            ['M233 128 L221 136 L216 153 L210 158',231,127],
            ['M238 128 L240 131 L229 140 L223 154 L219 160',239,129],
            ['M256 130 L254 135 L250 146 L245 149',254,135],
            ['M253 132 L251 135 L268 134 L261 149 L264 153',252,135]
        ]
        for(const [i,[d,x,y]] of front.entries()) {
            const foot=part('foot'+i,x,y,{r:[0,-1,2,4,-9,-27+i*6,-14,7,1,0],delay:.01*i},g)
            line(foot,d,edge,2.14)
            line(foot,d,'#B6A434',1.45)
            line(foot,d,'#F6D76B',.46)
        }
        skin(g,'M222 103 L244 108 L260 109 L236 129 L225 123Z',[232,107,246,121,'#DCC54D','#526112','#92A02A','#F6D976'],edge,.48)
        strokes(s,g,'#EBCA62',.66,'M225 120 L238 107 M230 123 L244 108 M234 126 L254 109')
        const head=part('head',226,111,{r:[0,-6,-11,5,9,13,-5,-8,2,0]},g)
        skin(head,'M207 113 C204 95 214 94 230 104 L225 119 Q210 131 207 113Z',[209,100,219,119,'#E2C457','#647516','#AAA02C','#6D6614'],edge,.56)
        detail(head,'M208 104 L221 119 L208 115Z','#9CA32E',bark,.42)
        strokes(s,head,shine,.58,'M210 104 L219 97 M214 114 L222 107 M213 120 L215 116')
        eye(s,head,222,104,3.17)
        for(const [i,d] of [[0,'M209 101 C218 36 251 48 244 57 Q243 59 241 57'],[1,'M212 101 C228 63 258 64 251 77 Q249 78 249 76']]) {
            const feeler=part('feeler'+i,210,101,{r:[0,-12,5,16,24,4,-8,14,-7,0],axis:-55,sx:[1,.86,.9,.77,.68,.93,1.04,1],delay:i*.053},head)
            line(feeler,d,edge,1.03)
            line(feeler,d,'#CCA731',.64)
        }
    },

    vabeetle(s) {
        const {describe,part,patch,skin,detail,paint,line,oval}=s
        describe('独角仙抬起一只前足，压低玉角蓄力，忽地向上一挑，角峰和背甲上闪过两道金光。','探足','伏角','挑起',[.219,.423,.642])
        const dark='#3E0103',base='#101813',gold='#F19F22',edge='#945719',jade='#18532E'
        patch('M199 36 L229 33 L230 69 L261 74 L282 99 L273 123 L255 122 L235 119 L212 118 L217 95Z',dark,-182)
        patch('M205 150 L228 116 L257 118 L253 134 L240 134 L227 149 L211 151Z',dark,-173)
        patch('M209 149 L212 155 L218 156 L216 149Z',dark,-175)
        paint('root','M245 108 Q262 97 281 103 Q288 113 277 125 Q246 126 245 108Z',[270,105,266,122,'#413019','#132413','#38210D'])
        line('root','M280 101 Q269 106 275 119','#9C7327',.61)
        const thorax=part('shoulder',272,113,{r:[0,1,0,-5,-9,-2,5,6,2,0],y:[0,-2,-1,1,3,-1,-3,-2,0]})
        paint(thorax,'M242 107 C240 113 253 123 266 125 Q276 126 279 112 L272 100Z',[263,112,260,125,'#281302','#0E0D08','#765124'],edge,.51)
        const head=part('horn',269,107,{r:[0,2,4,-7,-12,-12,6,8,6,0,1,0],delay:.024},thorax)
        skin(head,'M236 103 C235 90 212 80 207 58 Q204 49 209 40 C203 59 223 77 223 46 C230 50 214 67 235 83 C249 95 265 88 254 81 Q260 79 269 92 L278 100 L271 113 Q254 116 247 112 L240 116 L233 109Z',
            [217,68,245,39,base,'#125331','#09231E','#102C24','#10271E'],gold,.66)
        detail(head,'M236 102 Q255 113 269 92 L278 99 L271 113 Q256 116 247 111Z',
            [261,99,269,111,'#5B1609','#8F160D','#511206'],gold,.55)
        strokes(s,head,gold,.51,'M243 104 L251 105 L249 102 L254 101 L256 103 L253 104 L252 103 M258 103 L256 99 L261 98 L262 100 L259 101 L258 99 M264 99 L262 95 L266 94 L267 96 L265 97 M251 110 Q249 106 253 107 Q255 113 259 109 Q259 104 264 108 Q268 111 269 106 Q268 102 272 102')
        strokes(s,head,'#419658',.7,'M218 69 Q227 82 241 89 L248 96 Q260 94 264 89 M231 84 Q236 85 239 93 L245 94 L243 97 M246 98 Q249 95 252 99')
        strokes(s,head,'#FAE490',.36,'M209 43 Q205 66 221 60 M225 68 Q229 79 239 83 M255 81 Q264 84 266 94')
        detail(head,oval(245,108,4.3),base,edge,.64)
        eye(s,head,245.1,108,3.06,'#654027','#180E08')
        for(const [i,x,y,r] of [[0,226,101,-1],[1,229,112,1]]) {
            const feeler=part('feeler'+i,237,109,{r:cycle(3,0,r*22,-6*r,-15*r),delay:.027*i},head)
            line(feeler,'M237 109 L'+[x,y],gold,.64)
            for(let k=0;k<3;k++){
                const a=r*(.93-k*.4)
                paint(feeler,'M'+[x,y]+' Q'+[x-12*Math.cos(a),y+12*Math.sin(a),x-3.9*Math.cos(a+.52),y+4*Math.sin(a+.52)]+'Z',edge,gold,.33)
            }
        }
        const upper=part('reach',254,127,{r:[0,12,23,14,3,1,3,-3,0]})
        const shank=part('knee',237,129,{r:[0,12,32,-7,-12,3,10,0],delay:.031},upper)
        skin(upper,'M254 125 Q257 130 239 131 Q231 131 238 126Z',[247,124,248,131,'#C7932E','#2C3512','#171810'],edge,.62)
        skin(shank,'M238 128 L237 131 L227 143 L224 144 Q224 138 238 128Z',[229,134,234,139,'#B98326','#293D19','#122117'],edge,.52)
        line(shank,'M226 141 L222 146 L217 147',gold,1.19)
        const claw=part('claw',219,147,{r:[0,6,-23,12,-6,0],delay:.062},shank)
        paint(claw,'M222 146 Q215 145 215 155 Q212 151 215 148 Q212 148 212 154 Q209 146 222 146Z',gold,edge,.51)
        for(const [i,x,y] of [[0,208,43],[1,259,83],[2,267,99],[3,283,101],[4,316,132]]) {
            const j=part('gleam'+i,x,y,{a:[[0,0],[.45,0],[.58,.99],[.72,0],[1,0]],delay:i*.08},i<3?head:'root')
            glint(s,j,x,y,i===1?3.9:2.8,'#FFF8B5')
        }
    },

    vahoneybee(s) {
        const {describe,part,patch,skin,detail,paint,line,oval}=s
        describe('蜜蜂抬着两团橙色花粉悬停，探长小嘴钻入油菜花，透明的翅膀带起一阵细风。','回旋','采蜜','满载',[.211,.468,.776])
        const blue='#E3F4FE',ink='#503020',amber='#D88315',sun='#FFD767'
        patch('M230 91 L233 81 L251 73 L285 63 L318 35 L347 38 L352 77 L333 86 L344 122 L328 130 L320 127 L305 141 L281 142 L268 128 L264 112 L250 112.9 L248 113 L248 108 L248 99 L235 101Z',blue,-217)
        const g=part('forage',282,91,{x:[0,4,6,2,-5,-10,-7,-2,1,0],y:[0,-9,-18,-11,-3,3,5,-3,-16,-10,0],r:[0,5,8,0,-9,-7,-1,4,6,0]})
        const bell=part('pollenBelly',297,93,{r:[0,-8,-12,-6,-1,-11,4,17,9,2,0],sx:[1,.95,.86,1,.91,.98,1]},g)
        skin(bell,'M294 87 C313 73 345 98 333 122 Q306 116 294 100Z',[298,86,330,120,'#D7872E','#FEB03A','#784528','#C77D28','#372919'],ink,.36)
        strokes(s,bell,'#3F2A24',3.2,'M310 85 Q308 96 301 97 M319 89 Q317 97 307 105 M325 95 Q325 101 313 109 M331 102 Q327 111 319 112 M334 111 Q329 116 326 117')
        strokes(s,bell,'#F4C786',.49,'M306 86 L299 95 M312 88 Q309 97 304 99 M320 91 Q318 102 310 104 M327 95 Q322 105 315 107 M332 104 Q327 109 322 111 M332 114 L328 116')
        for(const [i,x,y,u,v,z,w] of [[0,292,100,289,114,284,132],[1,293,102,304,113,295,139],[2,289,98,282,108,277,121],[3,275,93,269,106,272,114]]) {
            const a=part('basket'+i,x,y,{r:[0,-7,-15,-4,19,9,-11,-15,-2,0],delay:.017*i},g)
            line(a,'M'+[x,y]+' Q'+[x+1,y+2,u,v],ink,1.55)
            line(a,'M'+[x+.31,y]+' L'+[u+.6,v],sun,.29)
            const foot=part('leg'+i,u,v,{r:cycle(3,0,18,-6,-11),delay:i*.025},a)
            const d='M'+[u,v]+' Q'+[z-1,w-5,z,w]+' L'+[z+1.5,w-1.35]
            line(foot,d,ink,.94)
            paint(foot,oval((u+z)*.5,(v+w)*.5-2,i<2?2.77:1.68,i<2?5:2.86),[u-5,v,u,v+9,'#976739','#36221A'],ink,.28)
            if(i<2){
                skin(a,oval(u,v,4.85+i,5.8+i),[u-3,v-4,u+4,v+4,'#FFB40A','#E58B03','#AB4F09'],amber,.46)
                flecks(s,a,'#FFDC46',u,v,[[-3,-1,.45],[2,-3,.81],[-2,-4,.96],[1,0,.45],[-1,1,.58]])
            }
        }
        skin(g,'M266 93 C268 70 288 63 298 81 C306 99 279 112 266 93Z',[275,75,290,101,'#FFD772','#AF702C','#543321','#B78642'],ink,.32)
        const fibers=(j,x,y,r,c)=>{
            let d=''
            for(let i=0;i<28;i++) {
                const u=Math.cos(i*.23),v=Math.sin(i*.23)
                d+='M'+[x+r*u,y+r*v]+' L'+[x+(r+1.6+i%3*.47)*u,y+(r+1.5)*v]
            }
            strokes(s,j,c,.51,d)
        }
        fibers(g,283,87,12.86,'#BCA46721')
        const head=part('head',271,92,{r:[0,5,11,-7,-13,-16,-7,5,12,1,0]},g)
        skin(head,'M254 98 C252 84 261 72 270 77 Q282 82 259 105 Q255 111 254 98Z',
            [254,86,271,100,'#FED36E','#9A6435','#1E211C','#B1874A'],ink,.35)
        detail(head,'M258 96 Q261 79 267 84 C270 90 263 103 258 96Z',[263,83,264,99,'#423023','#13181C','#513E2E'],ink,.56)
        detail(head,oval(263.6,86.3,.93,1.58),'#FFFEF9')
        for(const [i,d] of [[0,'M254 89 Q246 80 234 88'],[1,'M254 92 Q244 85 238 99']]) {
            const a=part('feel'+i,254,91,{r:cycle(2,0,17-8*i,-8,-13),delay:i*.055},head)
            line(a,d,ink,.81)
        }
        const tongue=part('tongue',255,101,{r:[0,-13,-14,12,29,21,-10,-4,0],axis:117,sx:[1,.53,.47,.96,1.23,1.07,.75,.64,1]},head)
        line(tongue,'M255 101 Q252 102 252 109 L249 112','#8A3818',.88)
        for(const [i,d] of [[0,'M282 85 C307 51 318 37 328 41 C341 54 304 84 282 85Z'],[1,'M282 85 C312 69 338 50 343 61 C339 80 319 87 282 85Z']]) {
            const wing=part('wing'+i,282,85,{axis:i?-17:-41,r:cycle(8,0,-10,8,i?19:12),sy:cycle(8,1,.48,.64,1.09),sx:cycle(8,1,.9,.88,.96),delay:i*.012},g)
            skin(wing,d,[288,80,332,54,'#B1F2D998','#6FCCE4E4','#B8FFFCF1'],'#BD9669',.46)
            strokes(s,wing,'#BC945C',.32,i?'M285 85 L328 68 L336 70 M304 77 L307 80 L329 80 M296 84 L309 80 M313 74 L321 76':
                'M284 85 L310 57 L324 47 M307 61 L308 67 L323 64 M316 54 L309 64 M322 50 L323 55 L328 55')
        }
    },

    vaant(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('小红蚁昂头稳住头顶的米粒，四脚交替迈开，红领巾被风吹得一鼓一鼓。','举米','迈步','稳住',[.171,.457,.713])
        const paper='#FDE5B4',ink='#71230E',sienna='#AC3C12',bright='#EA631B'
        patch('M208 95 L217 69 L261 48 L313 55 L326 80 L326 105 L334 109 L318 130 L285 140 L288 156 L303 170 L280 174 L215 171 L230 145 L236 127 L226 118 L225 102Z',paper,-190)
        patch('M218 171 Q220 168 232 168 L297 168 Q310 168 308 174 Q306 179 296 179 L235 179 Q218 178 218 171Z',[225,168,225,180,paper,'#E5A65C',paper])
        const trail=[0,-1,-3,-4,-5,-6,-8,-9,-8,-7,-4,-2,0]
        const bob=cycle(3,0,2,-2,-3)
        const g=part('steps',253,147,{x:trail,y:bob})
        paint(g,oval(261,174,35,3.2),'#22835020')
        const leg=(i,x,y,u,v,a,b,z)=>{
            const hip=[],knee=[],foot=[],turn=[]
            for(let k=0;k<=12;k++) {
                const t=k*Math.PI*.5+(i%2?Math.PI:0)
                const step=Math.sin(t),up=Math.max(0,step)
                hip.push([x,y])
                knee.push([u-step*4,v-4*up])
                foot.push([a-(i?5.5:3.25)*step,b-up*6-bob[k]])
                turn.push(-18*up)
            }
            const upper=span(s,'thigh'+i,hip,knee,g)
            const lower=span(s,'shin'+i,knee,foot,g)
            const toe=part('step'+i,a,b,{r:turn,x:foot.map(p=>p[0]-a),y:foot.map(p=>p[1]-b)},g)
            for(const [j,p,q,m,n] of [[upper,x,y,u,v],[lower,u,v,a,b]]){
                line(j,'M'+[p,q]+' L'+[m,n],ink,3.16)
                line(j,'M'+[p,q]+' L'+[m,n],sienna,2.42)
                line(j,'M'+[p,q-.65]+' L'+[m,n-.65],bright,.42)
            }
            paint(toe,oval(a+z*2.5,b+1,4.7,1.9),[a,b-1,a,b+2,'#C44815','#74260C'],ink,.35)
        }
        leg(0,250,150,236,155,231,172,-1)
        leg(1,263,158,267,163,271,172,1)
        skin(g,'M247 145 Q263 125 282 146 Q291 161 284 163 Q258 166 247 145Z',
            [269,135,260,160,'#CF4F08','#A5320C','#8F2B09','#8A290D'],ink,.36)
        detail(g,'M260 136 Q258 143 252 151 L259 157 Q269 148 270 137Z',bright)
        detail(g,'M266 162 Q278 158 281 144 L284 149 Q281 162 273 163Z','#D3460C')
        leg(2,263,155,281,162,295,175,1)
        leg(3,258,153,247,158,242,174,-1)
        skin(g,'M246 129 Q233 138 249 147 Q256 142 258 128Z',[240,130,255,144,bright,sienna,ink])
        const ribbon=part('scarf',262,126,{r:cycle(3,0,9,-12,-17),sx:[1,.87,.98,.81,.95,1],sy:cycle(3,1,.75,.66,1.13)},g)
        skin(ribbon,'M262 123 Q275 123 295 112 C313 101 315 124 330 111 Q323 127 311 122 C287 107 309 151 263 129Z',[296,110,296,133,'#F23B18','#B6220A','#85130B','#E63810'])
        strokes(s,ribbon,'#EE4328',1.3,'M265 126 Q278 128 289 120 Q301 111 310 114')
        skin(g,'M243 123 Q245 121 261 121 Q268 121 266 130 Q264 132 253 130 L240 133Z',
            [248,122,251,133,'#E03D10','#8D1308','#D62210'],ink,.41)
        const head=part('head',252,122,{r:[0,6,12,5,-6,-8,1,6,0]},g)
        skin(head,'M233 103 C245 82 270 95 268 111 Q266 124 245 124 Q221 119 233 103Z',
            [238,95,256,125,'#EA6321','#DB4C14','#9D2D09','#70230C'],ink,.35)
        paint(head,'M258 95 Q264 96 263 111 L257 120 L253 122 L250 120Z',[262,99,263,119,'#D8440C','#B13307','#842609'])
        detail(head,oval(243,105,5.55,6.07),'#FFF2CB')
        eye(s,head,241,104,3.12)
        detail(head,'M231 113 Q236 114 240 112 Q237 124 231 113Z','#F5896E',ink,.56)
        strokes(s,head,ink,.56,'M245 96 Q249 94 251 98')
        for(const [i,d] of [[0,'M248 93 C247 75 229 71 222 78'],[1,'M245 94 C238 79 219 83 215 94']]){
            const feeler=part('antenna'+i,246,93,{r:cycle(3,0,8,-9,-3),delay:.019*i},head)
            line(feeler,d,ink,1.1)
            paint(feeler,oval(i?215:223,i?94:77,2.1,1.48),sienna)
        }
        const load=part('rice',248,127,{r:cycle(3,0,-6,2,6),y:cycle(3,0,-2,1,2)},g)
        skin(load,'M244 61 Q268 47 305 67 Q337 92 314 96 Q295 100 266 86 Q240 77 244 61Z',
            [287,60,273,90,'#FFF4D9','#FFEDD3','#F4D6A6','#CF984E'])
        strokes(s,load,'#FFFFDA',.68,'M249 62 Q275 55 298 70 M262 66 L283 71 M299 85 L314 90')
        for(const [i,d] of [[0,'M249 131 L258 109 L262 86 L259 82'],[1,'M260 122 L272 111 L283 94 L289 94']]){
            line(load,d,ink,3.2)
            line(load,d,sienna,2.44)
            const [x,y]=i?[286,94]:[261,85]
            paint(load,oval(x,y,i?4:2.62,i?2:3.2),sienna,ink,.46)
        }
    },

    vawaterstrider(s) {
        const {describe,part,patch,skin,detail,line,paint,oval}=s
        describe('水黾划开一双长桨，借着水面一弹滑出去，六个小水窝漾开淡淡的银圈。','收桨','点水','滑行',[.149,.393,.677])
        const pond=[191,60,319,155,'#B3C39E','#B2C09C','#AFBF9A'],brown='#64492A',luster='#D0AE63',ink='#272820'
        patch('M193 76 C181 36 279 61 315 81 Q355 91 338 130 Q345 159 306 156 C281 195 157 159 188 128 Q202 99 193 76Z',pond,-175)
        const drift=part('glide',255,96,{x:[0,-2,-6,-14,-22,-21,-18,-12,-6,-3,0],y:[0,-1,-5,-12,-13,-12,-6,0,1,-1,0],r:[0,3,5,-3,-6,1,4,0]})
        const abdomen=part('hull',249,95,{r:cycle(2,0,8,5,-2)},drift)
        const legs=[
            [240,93,226,91,219.5,102,-4,2,-5,2,1],[240,94,231,95,229,105.5,2,4,4,-3,1],
            [264,100,287,86,325,102,-8,-8,-14,24,2],[253,106,228,117,206,151.5,-8,6,17,6,2],
            [262,104,275,126,289,160,2,-5,9,-2,1.4],[279,114,303,127,325,144,3,-5,5,-11,1.4]
        ]
        for(const [i,[x,y,u,v,a,b,dx,dy,m,n,r]] of legs.entries()){
            const paddles=[0,-.48,-.24,.69,1,.43,-.19,-.66,-.23,.67,.83,.3,0]
            const spans=paddles.map(t=>[x,y])
            const knees=paddles.map(t=>[u+dx*t,v+dy*t])
            const feet=paddles.map(t=>[a+m*t,b+n*t])
            const parent=i<2||i===3?drift:abdomen
            const high=span(s,'upper'+i,spans,knees,parent)
            const low=span(s,'lower'+i,knees,feet,parent)
            const tip=part('tip'+i,a,b,{x:paddles.map(t=>t*m),y:paddles.map(t=>t*n)},parent)
            line(high,'M'+[x,y]+' L'+[u,v],brown,.99)
            line(high,'M'+[x,y-.2]+' L'+[u,v-.2],luster,.38)
            line(low,'M'+[u,v]+' Q'+[(a+u)*.5,(b+v)*.5-1,a,b],brown,i<2?.62:.76)
            paint(high,oval(u,v,.6),luster,brown,.34)
            paint(tip,oval(a,b,r*1.59,r*.69),'#BDFFF6DC')
            paint(tip,oval(a,b,r*.94,r*.35),'#88866B')
            const wake=part('rings'+i,a,b,{sx:cycle(2,1,1.31,1.7,.76),sy:cycle(2,1,1.34,1.6,.73),a:cycle(2,.62,.42,0,.33)},tip)
            line(wake,oval(a,b,r*4.55,r*2.1)+oval(a,b,r*7.34,r*3.14),'#C9F5F2DD',.47)
        }
        line(drift,'M247 94 L253 106 M248 97 L258 103',brown,1.5)
        skin(abdomen,'M241 92 Q246 83 268 101 Q282 110 281 116 Q258 109 241 92Z',
            [266,98,257,109,'#87764F','#50483A','#675532','#1B211C'],luster,.41)
        strokes(s,abdomen,'#D8BB80',.42,'M251 94 C259 101 260 105 280 113 M252 98 L279 113 M255 94 L270 108 M260 99 L273 106')
        line(abdomen,'M279 115 Q302 131 318 149',brown,.46)
        const face=part('head',243,90,{r:cycle(2,0,-8,-2,5)},drift)
        skin(face,'M234 86 Q237 81 244 87 L253 92 L249 98 Q233 92 234 86Z',
            [246,88,243,96,'#2B231F','#5C4E32','#201B13'],luster,.4)
        eye(s,face,236.7,87.2,1.73,'#977551')
        strokes(s,face,luster,.38,'M242 87 L240 91 M249 91 L246 95')
        for(const [i,d] of [[0,'M236 86 Q217 61 210 62'],[1,'M236 86 Q213 70 202 75']]) {
            const whisker=part('feel'+i,236,86,{r:cycle(2,0,10-i*3,-7,-11+i*3),delay:.041*i},face)
            line(whisker,d,brown,.55)
        }
    },

    valonghorn(s) {
        const {describe,part,patch,skin,detail,line,paint,oval}=s
        describe('螺钿天牛探出一只前足，黑白相间的长须从根部逐节弯下，轻叩枝头的珠芽。','探枝','弯须','回拢',[.189,.577,.773])
        const night='#1A0111',gold='#B38459',pearl='#FFFADD',indigo='#131323'
        patch('M160 60 Q158 15 211 23 C232 28 238 48 247 79 C291 30 368 63 349 116 L334 124 L331 114 L341 86 L291 70 L266 82 L256 94 L235 96 L229 78 L210 43 L184 39 L173 59Z',night,-158)
        patch('M208 97 L240 91 L248 106 L220 107 L211 102Z',night,-173)
        patch('M241 92 L251 90 L254 99 L246 102Z',night,-166)
        const head=part('scan',255,96,{r:[0,-6,-9,-5,2,4,0,-2,0],y:[0,-1,1,2,0]})
        skin(head,'M238 92 Q240 80 251 84 Q262 87 268 96 Q269 106 252 108 Q248 108 238 92Z',
            [241,85,264,103,'#D9DAD3','#BCAEB5','#40456C','#091224','#889DA8','#373450'],gold,.29)
        detail(head,'M240 92 Q245 84 255 92 L249 102Z','#5A5377')
        eye(s,head,245.3,91.3,3.17,'#6D6180',indigo)
        detail(head,oval(261,102,3.27,2.1),pearl)
        strokes(s,head,gold,.52,'M243 96 Q236 94 237 96 M241 94 Q236 91 236 93 M250 101 L256 92')
        // The pearl and ebony antenna segments inherit a progressively delayed bend.
        const feeler=(side,pts)=>{
            let parent=head
            for(let i=0;i<pts.length-1;i++) {
                const [x,y]=pts[i],[u,v]=pts[i+1]
                const bend=side? [0,2.53,.94,1.66,.46,-.2,0]:[0,-1.22,-2.4,-4.75,-5.43,-2.4,-.4,-.6,0]
                const a=part('link'+side+'x'+i,x,y,{r:bend.map(v=>v*(i===0?1.4:!side&&i>9?1.38:1)),delay:i*.017},parent)
                const n=i/(pts.length-1),r=1.49*(1-n*n*.9),m=Math.hypot(x-u,y-v)
                const p=(k,w)=>[x+(u-x)*k+(y-v)*w*r/m,y+(v-y)*k+(u-x)*w*r/m]
                const d='M'+p(-.04,-.9)+' L'+p(1,-.78)+' Q'+[...p(1.06,0),...p(1,.77)]+' L'+p(-.04,.9)+'Z'
                paint(a,d,[...p(.5,-1),...p(.5,1),...(i%2?
                    ['#A6BCC7','#F6F4DF','#E9D2D8','#A5A3B6']:['#666477','#0A0B16','#0B0D11','#67728A'])],gold,.22)
                if(i%2)paint(a,oval(...p(.37,-.26),.52,.39),pearl)
                parent=a
            }
        }
        feeler(0,[[244,85],[240,78],[239,71],[237,62],[235,54],[231,47],[227,41],[222,36],[214,32],[207,29],[201,28],[195,28],[187,29],[181,31],[175,35],[170,41],[166,47],[164,56]])
        feeler(1,[[250,85],[256,79],[264,73],[272,69],[280,66],[288,64],[297,62],[305,62],[314,64],[322,66],[329,70],[335,74],[341,80],[345,87],[348,94],[349,103],[346,113],[341,119]])
        const femur=part('reach',247,106,{r:[0,11,22,13,-4,1,15,1,0]})
        const shin=part('elbow',233,100,{r:[0,-4,-8,5,14,2,-5,0],delay:.027},femur)
        const claw=part('claw',221,104,{r:[0,-20,28,-12,4,15,0],delay:.035},shin)
        skin(femur,'M248 105 Q243 101 234 99 Q233 101 246 107Z',[234,101,248,105,pearl,'#736D90','#303653'],gold,.34)
        skin(shin,'M235 99 Q232 101 221 106 L220 103 L233 99Z',[221,104,234,101,'#5B6881',pearl,'#7E8B9C'],gold,.34)
        skin(claw,'M222 103 L215 99 L210 98 Q216 102 221 105Z','#C5C9D1',gold,.3)
        line(claw,'M215 101 Q209 95 208 101',gold,.84)
        const bead=part('bud',205,86,{a:[0,0,0,.15,1,.1,0,0]})
        glint(s,bead,205,85,2.63,'#FFEEBE')
        for(const [i,x,y] of [[0,275,111],[1,279,124],[2,287,138],[3,295,144]]){
            const iridescence=part('sheen'+i,x,y,{a:[0,.2,1,.22,.11,.62,0],delay:.11*i})
            glint(s,iridescence,x,y,3.5,'#D7DDFFFB')
        }
    },

    vajumpingspider(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('跳蛛歪头追着飘来的花蕊，抬起毛茸茸的小脚碰了一下，花蕊又乘着风高高飞起。','望花','触蕊','扬起',[.184,.444,.694])
        const paper='#F8D5D1',hair='#A97051',fluff='#FFF5ED',black='#402F2C'
        patch('M216 86 L239 51 L257 53 L251 82 Q278 76 288 101 L294 110 L279 124 L251 133 L231 133 L233 116 L245 107 L248 95Z',paper,-185)
        patch('M232 133 Q240 134 247 134 Q247 139 240 139 C239 146 231 150 232 142Z',[234,133,236,147,'#E08495','#E58E9C','#F3A1AD'])
        patch('M257 136 L261 125 L269 126 Q272 140 266 145 C262 152 255 151 257 136Z',[259,131,263,148,'#C0687E','#D9808F','#ED99A5'])
        line('root','M231 143 Q235 137 241 137 M233 146 Q238 140 244 140 M256 145 Q266 134 281 136 M255 149 Q257 143 273 142 M259 150 Q264 142 271 145','#63FFC0C9',.47)
        const pistil=part('pistil',248,63,{x:[0,-2,-12,-20,-29,-27,-9,0,2,0],y:[0,8,16,25,32,12,-13,-18,-5,0],r:[0,8,22,-8,-29,4,26,19,0]})
        skin(pistil,'M220 79 Q231 87 246 64 L247 62 Q231 84 220 79Z','#FFF8ED','#C98771',.29)
        skin(pistil,'M243 64 Q249 55 253 59 Q253 63 246 67Z',[246,61,249,65,'#FFF6AA','#FEB965'],'#F8B05A',.42)
        flecks(s,pistil,'#FFFDE8',249,62,[[0,-1,.79],[1,1,.46],[-2,1,.58],[-3,-.5,.39]])
        const coat=(x,y)=>[x-6,y-4,x+5,y+6,'#9B6B4D','#F1CFBD','#FEF5DF','#B9896F']
        const legs=(j,x,y,u,v,i)=>{
            const d='M'+[x,y]+' L'+[u,v]
            const c=[x,y,u,v,hair,'#FFF3D8','#714533','#F1CAA8','#8D5F40']
            line(j,d,c,i?4.36:4.81)
            line(j,d,'#7EF7D4BA',1.17)
            let fur=''
            for(let k=1;k<=17;k++){
                const a=x+(u-x)*k*.053,b=y+(v-y)*k*.053
                fur+='M'+[a-1.2,b]+' L'+[a-3,b+2]+' M'+[a+1,b]+' L'+[a+2.7,b+1.7]
            }
            line(j,fur,'#CFFFF1E0',.49)
            paint(j,oval(u,v,1.38,1.71),hair)
        }
        paint('root','M253 123 Q266 110 279 105 Q295 97 295 109 Q291 132 269 133Z',[262,118,283,121,'#EEBBAF','#A06A52','#C49681','#9D6B51'])
        skin('root','M278 113 Q285 100 295 104 L296 113 Q283 119 275 132 L267 131Z',[275,112,288,124,'#E4C2A9','#BB967F','#99644F'])
        line('root','M269 128 Q275 114 281 117 M277 125 L281 119 M284 109 L283 124','#89FBEED6',.56)
        line('root','M249 125 Q249 119 264 122','#C48F77',3.72)
        line('root','M249 126 Q250 120 264 121','#FFEDDD',1.34)
        legs('root',249,124,244,135,1)
        legs('root',263,123,259,133,1)
        const chest=part('chest',283,122,{r:[0,6,11,13,5,-3,-5,0],x:[0,-2,-4,-2,0]})
        skin(chest,'M250 117 Q256 103 277 105 L290 107 L290 123 Q276 129 262 127Z',coat(275,119))
        const left=part('left',256,120,{r:[0,3,8,13,16,8,3,-5,0]},chest)
        line(left,'M259 118 Q251 111 245 115','#C8856C',3.56)
        skin(left,'M260 119 Q245 105 242 116 Q241 121 249 121 L257 125Z',coat(251,117),hair,.26)
        const leg=part('toe',245,115,{r:[0,2,20,28,56,39,19,3,-4,0]},left)
        legs(leg,245,115,235.5,142.8,0)
        const upper=part('right',280,124,{r:[0,-6,9,24,35,19,-7,0]},chest)
        legs(upper,277,121,262,145,1)
        const face=part('face',274,113,{r:[0,6,-6,-12,-5,12,21,4,-1,0],delay:.013},chest)
        skin(face,'M254 96 Q254 84 265 85 Q283 86 288 105 Q290 120 267 123 Q245 123 254 96Z',
            [265,88,259,122,'#BC8865','#E9CAB1','#FAF5E9','#FFF7F0','#E0BEA5'])
        let fur=''
        for(let i=0;i<52;i++){
            const a=i*.123,r=i%2===0?19.82:18.72
            fur+='M'+[269+15*Math.cos(a),104+16*Math.sin(a)]+' L'+[269+r*Math.cos(a+.06),104+r*Math.sin(a+.06)]
        }
        line(face,fur,'#B1EDD4C7',.37)
        line(face,'M281 104 Q286 102 291 109 M283 106 Q287 107 291 112 M288 110 L291 115 M287 111 L290 117 M286 114 L288 117','#B7F3CDC2',.52)
        for(const [x,y,r] of [[257,91.6,2.06],[263,94.5,5.29],[272.7,99.3,5.69],[281.6,104,2.67]]){
            detail(face,oval(x,y,r+.64,r+.58),hair)
            eye(s,face,x,y,r,'#966549',black)
            detail(face,oval(x-1.3,y+.3,.42),'#FBCDA7')
        }
        for(const [i,x,y] of [[0,254,109],[1,263,116]]){
            const palm=part('palp'+i,x,y,{r:cycle(3,0,9,-12,15),y:cycle(3,0,-1,1.7,0),delay:i*.061},face)
            skin(palm,oval(x,y,5.15,6.07),coat(x,y))
            strokes(s,palm,fluff,.49,'M'+[x+4,y-2]+' Q'+[x-5,y-4,x-5,y+2]+' M'+[x+3,y]+' Q'+[x-3,y-3,x-4,y+4])
        }
    }
}
