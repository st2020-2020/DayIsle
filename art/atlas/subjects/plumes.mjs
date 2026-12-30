import {strokes, flecks, glint, eye, cycle} from './naturalist.mjs'

export default {
    vapheasant(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('锦鸡偏过头梳理青羽，颈侧的橙披肩鼓起，三重长翎错开又合拢。','回首','理羽','舒翎',[.168,.418,.756])
        const paper='#EBD5B2',gold='#F8D074',brown='#725036',black='#352220',silk='#F9E8B4'
        patch('M212 84 Q213 43 246 43 Q270 47 264 81 L248 84 L220 89Z',paper,-193)
        patch('M260 115 L268 93 L305 117 L354 184 L354 219 L318 195Z',paper,-191)
        patch('M263 112 L266 87 Q289 90 327 149 L340 175 L283 153Z',paper,-193)
        const tail=[286,138,310,120,'#8D321C','#DA873A','#CB914D','#7D4B25']
        function plume(j,d,x,y,u,v,rows) {
            skin(j,d,tail,brown,.32)
            const vx=u-x,vy=v-y,h=Math.hypot(vx,vy),dx=-vy/h,dy=vx/h
            let spots=''
            for(let n=0;n<rows;n++){
                const t=.1+.79*n/rows,X=x+vx*t+Math.sin(t*3.142)*2,Y=y+vy*t
                for(const a of [-1,1]){
                    const k=a*2.7*(1-t*.66)
                    spots+=oval(X+k*dx,Y+k*dy,.69-.27*t,1.17-.37*t)
                }
            }
            detail(j,spots,black)
            strokes(s,j,'#E1AD61',.44,'M'+[x,y]+' Q'+[(u+x)/2+4,(v+y)/2,u,v])
        }
        const inner=part('redFeathers',267,109,{r:[0,4,2,6,10,16,3,0]})
        const middle=part('middleTail',269,109,{r:[0,7,2,5,12,5,-2,1,0],delay:.043})
        const outer=part('outerTail',267,109,{r:[0,5,-3,4,6,4,-1,0],delay:.079})
        plume(inner,'M263 111 Q282 145 326 187 Q308 137 273 108Z',268,109,324,185,18)
        detail(inner,'M266 113 Q298 159 294 153 L272 108Z','#B53623')
        plume(middle,'M267 113 Q286 143 349 210 Q324 140 274 104Z',271,109,346,205,24)
        plume(outer,'M271 103 Q309 156 348 199 Q323 137 278 104Z',277,107,346,195,23)
        skin('root','M219 82 L240 71 Q263 80 268 92 L279 109 L271 122 L258 114 L246 105 L221 94Z',
            [221,85,268,111,'#A5221C','#B03222','#71271C','#9B301E'])
        paint('root','M216 90 Q217 71 234 71 L254 82 L277 112 Q262 117 246 105 L228 85 L220 91Z',
            [226,79,241,111,'#8A201B','#AA2D1D','#8B1A14'])
        line('root','M219 85 L218 91 M221 83 L220 90 M226 85 L224 89 M225 84 L223 91','#BC4434',.46)
        line('root','M236 94 Q253 110 274 110 M241 99 L264 111 M265 110 L273 114','#BF5438',.61)
        const wing=part('wing',240,86,{r:[0,-6,-8,-13,-10,-14,-5,3,0],sx:[1,1.01,.99,.98,1.03,1]})
        skin(wing,'M236 84 Q238 75 249 77 Q268 84 276 114 Q246 107 236 91Z',
            [246,80,267,110,'#316153','#33807C','#283F5A','#213F69','#816245'],brown,.4)
        strokes(s,wing,'#DFAD64',.51,'M243 95 Q261 102 275 112 M249 94 Q263 102 273 106 M257 93 L270 101 M252 97 L264 102')
        for(let k=0;k<3;k++){
            let barbs=''
            for(let n=0;n<4;n++){
                const x=237+k*2.5+n*4.5,y=82+k*4+n*1.43
                barbs+='M'+[x,y]+' Q'+[x+.4,y+4,x+6,y+2.5]+' Q'+[x+5,y-1,x+2,y-1]
            }
            detail(wing,barbs,k===2?'#283958':'#266257',gold,.42)
        }
        const neck=part('ruff',231,83,{r:[0,-9,-3,4,8,10,9,15,4,-5,-7,0],sx:[1,1.05,1.13,1.11,1,.98,1]})
        skin(neck,'M215 85 Q223 60 243 56 L250 62 L247 78 Q232 91 215 86Z',
            [216,81,249,63,'#FFA520','#E36611','#FFA416'],brown,.36)
        for(let i=0;i<8;i++){
            const x=216+.75*i+i*i*.29,y=82-3.47*i
            detail(neck,'M'+[x,y]+' Q'+[x+8,y+9,247,y-2]+' Q'+[x+9,y+6,x+1,y-2]+'Z',black)
        }
        const head=part('head',241,65,{r:[0,-12,-5,15,8,19,4,-5,-13,0]},neck)
        skin(head,'M239 59 Q253 49 260 67 L257 75 Q252 72 248 72 L244 70Z',
            [245,60,251,73,'#D49E50','#8E633E','#FAD493'])
        eye(s,head,253.2,66.1,1.44,gold)
        const crest=part('crest',256,62,{r:[0,4,17,-7,11,9,-8,3,0],delay:.054},head)
        skin(crest,'M226 63 Q228 48 243 47 C257 45 266 60 259 71 L256 71 Q250 51 226 63Z',
            [242,46,239,63,'#DDA549','#FFF5BF','#F8CF52','#AA6B28'],gold,.29)
        strokes(s,crest,'#C98623',.47,'M228 59 Q243 45 257 64 M231 55 Q250 42 259 63 M242 50 Q254 48 259 61')
        const beak=part('beak',254,71,{r:[0,0,0,17,3,18,3,14,2,0,0]},head)
        skin(head,'M254 70 L258 70 L257 77Z',[255,70,258,75,silk,brown],brown,.36)
        paint(beak,'M252 70 Q257 71 257 78 L255 74Z',gold,brown,.44)
    },

    vawhiteeye(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('绣眼倒挂在细枝上荡了两下，低头啄一口枇杷。果子还在摇，尾羽先稳住了。','荡起','轻啄','回摆',[.151,.315,.571])
        const paper='#DEECC7',ink='#302624',milk='#FFF4D7',lime='#C4BD32'
        patch('M234 127 L250 61 L252 49 L267 50 L288 45 L304 28 L319 29 L318 42 L305 58 L299 91 L287 113 L267 132 L258 146 L251 145Z',paper,-220)
        patch('M234 158 Q244 143 262 142 L273 148 L269 180 L247 184 L236 177Z',paper,-212)
        paint('root','M278 149 Q266 149 268 164 Q269 175 276 176 L280 160Z',
            [268,158,279,162,'#F89A32','#FFA936','#FFCC60'])
        skin('root','M272 155 Q274 149 281 149 Q295 151 293 166 Q291 179 279 178 L271 174 Q269 169 272 155Z',
            [279,148,289,179,'#FFD56E','#FFA022','#E79023'])
        strokes(s,'root','#83541F',.63,'M282 171 L286 176 M282 176 L287 172 M281 173 L287 175')
        const fruit=part('loquat',264,145,{r:[0,0,0,2,19,-6,11,4,-4,7,-3,0]})
        const honey=[244,150,272,174,'#FFEBA7','#FFC451','#F49A23','#E98920']
        skin(fruit,'M239 163 Q241 147 257 145 Q272 145 271 162 Q269 178 252 180 Q237 180 239 163Z',honey)
        strokes(s,fruit,'#89501E',.71,'M246 175 L252 180 M251 175 L247 179 M245 177 L253 177 M247 177 L249 174')
        flecks(s,fruit,'#FFE6AB',247,154,[[0,1,.88],[2,1,.62],[1,4,1.14],[6,-4,.8],[5,3,.45],[12,2,.85],[9,5,.5]])
        skin('root','M260 147 L267 143 L273 138 L275 141 L266 149Z','#97672C')
        const bird=part('body',273,56,{r:[0,9,16,5,-1,7,14,21,14,4,.3,7,0],sy:[1,.982,.94,.98,1.03,.98,.96,.94,.966,.997,1.015,.97,1]})
        const tail=part('tail',288,56,{r:[0,-5,-24,-7,6,1,-13,-21,-17,3,9,-3,0],delay:.03},bird)
        paint(tail,'M276 68 Q294 46 296 45 L301 46 L289 69Z',
            [280,54,295,63,'#C7AB6D','#E9D6A1','#AD8340'])
        skin(tail,'M285 58 L302 33 Q306 31 307 36 Q320 31 309 42 L295 58Z',
            [293,42,305,51,'#625028','#B18530','#746039','#EFC87C'])
        strokes(s,tail,'#E2C163',.51,'M287 58 L306 34 M291 59 L312 36 M293 57 L308 38')
        skin(bird,'M244 110 Q246 82 266 71 L292 59 Q295 75 293 93 Q288 116 264 123Z',
            [251,84,288,104,'#B1A94F','#FDEFC6','#FFF3DC','#C6AF82'])
        strokes(s,bird,'#FFFEF1',.78,'M258 92 L268 74 M264 96 L270 81 L270 85 M274 92 L281 80 M254 96 L259 88 M273 107 L285 96 L278 107')
        paint(bird,'M269 69 L282 65 L287 68 L280 74 L269 75Z','#70F9E9C6')
        const wing=part('wing',280,94,{r:[0,11,-3,9,2,8,18,11,0]},bird)
        skin(wing,'M273 101 Q280 77 302 58 Q298 76 293 90Z',
            [280,75,295,89,'#67542C','#898729','#A59523','#B6A533'])
        strokes(s,wing,'#6E5E26',.81,'M301 62 L278 93 M298 68 L282 93 M297 77 L292 87')
        strokes(s,wing,'#B9AD58',.46,'M298 60 L282 82 M299 65 L278 93 M297 70 L282 89 M280 85 L279 95')
        paint(bird,'M243 113 Q245 90 254 87 L254 114Z',[247,91,249,111,'#ABAB49','#B2AC2A','#A59B1F'])
        const head=part('head',260,111,{r:[0,4,11,-7,1,9,12,8,7,-6,0,-4,0]},bird)
        paint(head,'M244 115 Q247 97 259 100 L256 111Z',[246,104,254,112,'#ACAA3A',lime])
        skin(head,'M244 101 Q258 97 267 108 L273 118 Q262 125 257 135 L252 136 Q234 124 244 101Z',
            [244,110,264,118,'#858625','#BAB320',lime,'#EFE0A4'])
        detail(head,oval(254.7,124.3,4.2,5.37),'#FBFBEB')
        eye(s,head,254.7,124.4,2.82,'#865A2B')
        const beak=part('bill',255,132,{r:[0,-11,-8,-9,0,17,-12,8,-9,0,13,-8,0]},head)
        skin(head,'M252 134 L255 129 L256.5 145Z',[253,136,256,135,ink,'#A18F6F',ink])
        skin(beak,'M255 132 L258 129 L256.4 145Z',ink)
        strokes(s,head,'#736C27',.46,'M246 126 L243 116 M248 127 L246 114 M247 111 L250 119 M260 111 L260 118')
        // The twig always crosses in front of the tail. Both toes remain wrapped.
        skin('root','M251 53 L269 54 Q304 55 323 71 L321 73 Q298 57 253 56Z',[261,53,262,57,'#BDA076','#956E48','#654C31'])
        for(const [x,y] of [[265,55],[280,56]]){
            const d='M'+[x+4,y+15]+' L'+[x,y+1]+' C'+[x-3,y-5,x+4,y-4,x+1,y+3]
            line('root',d,'#644A31',1.84)
            for(let a=0;a<3;a++)line('root','M'+[x-1+2*a,y+2]+' C'+[x-6+2*a,y-1,x+1+2*a,y-6,x+2+2*a,y-2],'#664B30',1)
        }
        const dew=part('juice',257,145,{x:[0,0,0,-3,-8,-11,-11],y:[0,0,0,-5,1,22,29],
            a:[[0,0],[.33,0],[.4,1],[.53,.72],[.71,0],[1,0]]})
        paint(dew,oval(256,144,1.3,1.54),'#EDAE43',milk,.36)
    },

    vahoopoe(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('戴胜低下细长的喙，黑尖的冠羽先合拢，再像一把彩纸扇从后往前打开。','合冠','举扇','点头',[.216,.503,.795])
        const paper='#FFC68E',red='#C62B0C',black='#201819',cream='#FFEDD0'
        patch('M208 92 L230 72 L247 46 L282 39 L300 52 L300 84 L273 91 L271 101 L244 103 L242 91 L209 100Z',paper,-195)
        const neck=part('neck',259,104,{r:[0,-13,-21,-7,7,10,6,-12,-17,-6,0],sy:[1,.94,.88,.95,1.02,1]})
        const ginger=[243,87,270,96,cream,'#FCAB51','#EC590D','#C93503']
        skin(neck,'M241 84 Q247 89 244 99 L242 107 L250 105 Q260 100 273 108 Q269 101 271 91 L269 81Z',ginger)
        strokes(s,neck,cream,.85,'M245 86 Q252 94 245 101 M250 90 L247 99 L252 94 M254 87 L255 93 L258 90')
        detail(neck,'M260 100 Q258 94 263 94 Q270 95 268 100 Q266 104 262 101 Q261 98 264 98 Q267 100 264 100 Q268 99 265 97 Q262 95 260 100Z',red)
        const head=part('head',256,88,{r:[0,-6,-16,-1,4,8,4,-12,-15,-4,0],delay:.018},neck)
        // Each blade is cut out on its own shaft, including the black tip.
        const tips=[[279,85,2.2],[287,82,3.12],[296,75,4.27],[296,64,4.08],
            [292,53,4.27],[279,45.7,3.77],[266,47,3.29],[254,54,2.4]]
        for(const [i,[x,y,w]] of tips.entries()) {
            const m=part('blade'+i,246,78,{r:[0,i*3.5,1+i*8.24,i*4,-i*2.6,-i*3.86,-i*1.4,i*3.66,i*2,i*1.7,0],
                delay:.008*(7-i)},head)
            const dx=x-246,dy=y-78,L=Math.hypot(dx,dy)
            const p=(t,n)=>[246+t*dx-n*w*dy/L,78+t*dy+n*w*dx/L]
            const d='M'+p(0,0)+' C'+[...p(.36,-.66),...p(.93,-1.78),...p(1,0)]+
                ' C'+[...p(.98,1.76),...p(.47,1.09),...p(0,0)]+'Z'
            skin(m,d,[246,78,x,y,'#E9650D','#F79017','#F7720A','#EB5415'],red,.24)
            detail(m,'M'+p(.78,-.9)+' C'+[...p(1.03,-1.14),...p(1.09,1.24),...p(.78,.99)]+
                ' L'+[...p(.86,.33),...p(.74,.35),...p(.86,-.07),...p(.77,-.18),...p(.86,-.39)]+'Z',black)
            let inlay=''
            for(let k=0;k<4;k++) {
                const t=.36+k*.09,a=k%2?1:-1
                inlay+='M'+p(t,0)+' C'+[...p(t+.08,.06*a),...p(t+.11,.97*a),...p(t,.13*a)]+'Z'
            }
            detail(m,inlay,red)
            detail(m,'M'+p(.16,0)+' Q'+[...p(.3,-.88),...p(.48,-.37)]+' L'+[...p(.32,-.13),...p(.4,.12),...p(.25,.16)]+'Z',cream)
        }
        skin(head,'M239 83 Q245 73 256 78 Q269 76 271 91 L264 88 L265 91 Q253 88 239 85Z',ginger)
        detail(head,'M241 82 Q251 72 258 80 L260 80 Q250 83 241 82Z',cream)
        detail(head,oval(251.55,79,3.26),black,cream,.68)
        detail(head,oval(250.9,78.1,.86),cream)
        strokes(s,head,cream,.72,'M249 84 L257 86 L253 83 L261 86 M258 83 L264 85 M248 86 L251 88')
        const bill=part('bill',242,84,{r:[0,2,0,-1,0,-5,3,-4,2,0]},head)
        skin(head,'M211 97 Q222 84 241 80 L246 82 Q225 84 211 97Z',black)
        skin(bill,'M211 97 Q222 83 246 82 L242 85 Q224 86 211 97Z',black)
        strokes(s,head,cream,.33,'M218 91 Q232 82 243 82')
        const blink=part('eye',251,79,{a:[[0,0],[.205,0],[.238,1],[.26,0],[.741,0],[.78,1],[.815,0],[1,0]]},head)
        paint(blink,oval(251.5,79,3.29),cream)
        line(blink,'M248 79 Q251 81 255 78',black,.55)
    },

    vaparadise(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('寿带鸟提翅悬住，双翅一合一展，两根细长的白尾羽在下方绕成一弯流云。','悬停','振翅','绕尾',[.23,.447,.749])
        const lacquer='#5D0201',gold='#C89454',shell='#FFF7E2',ink='#061423'
        const satin=[265,66,285,95,'#FCEBCE','#FFFBEF','#DEC2A2','#F7F7E8','#CBB692']
        const nacre=[278,61,291,84,'#FFFEED','#C4DCE5','#F8EDF5','#DFB07D','#F8F7EC']
        patch('M199 69 L231 69 L224 49 L268 40 L270 58 L286 47 L293 23 L322 25 L321 83 L292 95 L287 102 L306 119 L306 164 L235 160 L242 105 L206 100Z',lacquer,-188)
        patch('M235 150 L280 151 L300 207 L295 212 L234 186Z',lacquer,-187)
        const rise=part('flight',261,78,{x:[0,2,-5,-13,-17,-14,-9,-4,-6,-3,0],
            y:[0,2,-7,-12,-7,1,0,-6,-4,3,0],r:[0,3,5,-3,-9,-5,4,7,1,-2,0]})
        const tail=part('coverts',264,95,{r:[0,-9,-18,-8,5,13,9,-3,-9,-5,0],delay:.036},rise)
        const fork=part('fork',285,118,{r:[0,8,4,16,8,-5,-12,-6,8,3,0],delay:.072},tail)
        const stream=part('outerCurve',279,146,{r:[0,3,13,17,7,2,-9,-13,-8,-4,0],delay:.119},fork)
        const inner=part('innerCurve',274,144,{r:[0,-2,-11,-4,6,13,5,-3,1,1,0],delay:.148},fork)
        const tip=part('silkTip',250,178,{r:[0,4,9,16,11,-6,-17,-9,0],delay:.163},stream)
        const ribbon=[246,166,287,142,'#C0D6E0','#FFEFD3','#FAF7F8','#C9CCD2','#F8E7D4']
        // The overlapping streamers exchange widths halfway along their course.
        // Tracing both edges also keeps the red ground out of their narrow tips.
        paint(fork,'M281 109 C299 127 292 137 273 142 L274 146 C300 139 301 125 285 109Z',ribbon,gold,.27)
        paint(fork,'M290 111 C309 128 300 138 278 145.7 L278.4 147.1 C301 140 315 130 290 111Z',satin,gold,.24)
        paint(inner,'M275 141.6 C251 148 223 161 252 180 C225 162 256 152 275 145.7Z',
            [241,168,276,141,'#DBC6A4','#FDF9E1','#D1DEE7','#FFF9E1','#DAD0CC'],gold,.26)
        paint(stream,'M280 145 C258 152 240 164 249 180 L252 179 Q238 163 280 146.67Z',ribbon,gold,.25)
        paint(tip,'M248 177 C257 194 290 190 300 208 C290 188 261 191 250 176Z',
            [250,176,294,201,'#EFE0D2','#C8DBDE','#FFFAE1','#E5CFC8','#E2F1E8','#FEE7AA'],gold,.24)
        line(tip,'M251 180 C258 190 282 188 296 202',shell,.49)
        line(stream,'M249 178 Q241 161 274 148',shell,.49)
        line(inner,'M242 159 Q248 151 274 144',shell,.74)
        line(fork,'M287 115 Q305 135 273 144 M298 121 Q311 135 282 145',shell,.62)
        skin(tail,'M266 93 Q279 103 298 115 L289 111 L298 124 L290 116 L291 128 L285 121 L287 126 L280 116 L279 122 L268 101Z',satin,gold,.41)
        strokes(s,tail,gold,.41,'M271 100 L289 114 M269 101 Q281 111 287 124 M270 102 L279 118')
        const beat=(...keys)=>cycle(3,...keys)
        const far=part('farWing',248,83,{r:beat(0,-24,-34,-11,20,24),sy:beat(1,.87,.5,.62,1.06,1.14)},rise)
        const farPrim=part('farTips',233,83,{r:beat(0,-18,-7,6,22,17),delay:.027},far)
        paint(far,'M228 82 Q248 77 255 83 L252 96 Q246 102 234 98Z',nacre)
        const pearl=(j,shaft,tips,g)=>{
            const [u,v]=shaft
            for(const [n,[x,y]] of tips.entries()){
                const dx=x-u,dy=y-v,len=Math.hypot(dx,dy)
                const p=(t,w)=>[u+dx*t-w*dy/len,v+dy*t+w*dx/len]
                const w=.085*len
                const d='M'+p(0,0)+' Q'+[...p(.72,w*g),x,y]+' Q'+[...p(.86,w*2.37*g),...p(.09,w*.76*g)]+'Z'
                detail(j,d,[u,v,x,y,'#C19973','#F9E3C8',n%2?'#CBDEDD':'#EAD7E3',shell],gold,.32)
                strokes(s,j,shell,.41,'M'+p(.25,.72*w*g)+' L'+p(.75,w*g))
            }
        }
        skin(farPrim,'M241 83 Q219 83 206 72 L210 78 L205 76 L213 85 L208 83 L220 90 L215 91 L223 96 L234 99 L240 96Z',nacre,gold,.38)
        pearl(farPrim,[237,81],[[207,72],[205,76],[209,83],[211,87],[215,91],[222,96],[230,99]],-1)
        skin(far,'M230 80 L248 79 L260 93 L254 96 L251 97 L249 100 L244 101 L238 101 L235 99 L229 99Z',satin,gold,.32)
        pearl(far,[238,80],[[229,99],[236,100],[242,101],[248,101],[253,98],[256,95]],-1)
        const body='M247 64 Q261 60 264 70 C268 78 267 88 278 103 Q245 92 247 64Z'
        skin(rise,body,satin,gold,.42)
        strokes(s,rise,'#D3AE7C',.51,'M249 75 Q254 79 259 78 M254 85 Q260 90 266 89 M260 91 L269 97')
        const feet=part('feet',267,96,{r:[0,-13,-33,7,-16,-34,-6,0]},rise)
        line(feet,'M264 96 L259 100 Q257 102 260 104 M268 96 L264 101 Q263 103 266 104 M264 101 L267 102 M259 101 L262 101','#7A4921',.71)
        const head=part('head',254,67,{r:[0,-12,3,9,-5,16,7,-8,0]},rise)
        skin(head,'M242 56 C247 53 257 49 260 60 L261 69 Q255 68 247 70Z',[250,54,255,69,ink,'#154873',ink],ink,.43)
        skin(head,'M233 54 L243 55 L246 62Z',[240,54,238,59,shell,'#565452',ink],ink,.28)
        detail(head,oval(249.2,60,2.09),ink,'#65ADCE',.54)
        detail(head,oval(248.8,59.5,.54),shell)
        const crest=part('crest',250,56,{r:beat(0,11,16,-5,-12,-5),delay:.027},head)
        skin(crest,'M244 56 Q258 52 262 47 L261 52 L267 49 L262 54 L268 52 L264 56 L267 58 L259 59Z',[255,51,258,60,ink,'#218EC0',ink])
        strokes(s,crest,'#70ADBE',.49,'M251 55 Q260 54 264 51 M252 56 L264 55 M256 57 L264 58')
        const wing=part('nearWing',261,77,{r:beat(0,26,56,48,6,-12),sy:beat(1,.79,.49,.65,1,1.035)},rise)
        const prim=part('primaries',283,65,{r:beat(0,8,19,-14,-17,-4),delay:.03},wing)
        skin(prim,'M272 74 C284 57 300 45 296 30 Q302 34 298 47 L304 31 L306 39 L310 34 L311 44 L316 40 L315 53 L318 50 L314 61 L316 61 L310 68 L311 70 L306 77 L300 80 L293 86 L280 91Z',
            nacre,gold,.35)
        pearl(prim,[273,73],[[299,82],[304,78],[311,70],[315,61],[318,50],[316,40],[311,34],[305,31],[296,30]],1)
        skin(wing,'M259 74 Q269 74 283 59 L291 57 L287 67 L299 83 Q296 89 287 88 Q284 94 270 92Z',satin,gold,.39)
        for(let n=0;n<3;n++){
            let d=''
            for(let k=0;k<6;k++){
                const x=261+3.1*k+n*3.3,y=75-k*k*.57+2*n
                d+='M'+[x,y]+' Q'+[x+4,y+9,x+11,y+8]+' Q'+[x+7,y+3,x,y]+'Z'
            }
            detail(wing,d,n===2?nacre:satin,gold,.37)
        }
    },

    vapecker(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('啄木鸟向后蓄力，朝树洞连敲三下，侧耳一听，又补了两下。松皮碎屑飘了下来。','后仰','叩击','侧听',[.089,.312,.55])
        const white='#F6F6EE',blue='#1A3451',sky='#D3DFEA',scarlet='#C32935'
        patch('M228 82 L260 77 L290 81 L292 95 L276 94 L276 109 L242 107 L227 97Z',sky,-209)
        patch('M236 103 L255 100 L264 126 L253 157 L245 175 L236 175Z',sky,-211)
        const times=[0,.089,.14,.181,.222,.263,.312,.373,.412,.499,.57,.628,.692,.741,.782,.84,.887,1]
        const keys=(...values)=>values.map((v,i)=>[times[i],v])
        const impact=keys(0,-8,9,-5,9,-5,9,-6,1,-3,-4,-7,8,-6,9,-4,1,0)
        const tilt=keys(0,-12,4,-3,3,-6,4,-9,2,15,21,-5,4,-7,4,-9,3,0)
        skin('root','M245 122 L256 126 L255 153 L253 169 L249 156 L242 158Z',blue)
        strokes(s,'root',white,.43,'M249 139 L247 153 M253 142 L248 159')
        const breast=part('breast',265,132,{r:impact.map(([t,x])=>[t,x*.65])})
        paint(breast,'M244 110 Q248 95 261 97 Q273 101 275 117 L266 120 L255 114 L244 120Z',[251,108,270,110,blue,blue,white])
        skin(breast,'M247 109 L255 105 L267 104 Q279 112 276 127 Q274 144 264 151 L248 148Z',
            [254,106,277,136,blue,white,white,scarlet])
        strokes(s,breast,blue,.66,'M258 104 Q266 103 276 115 M271 129 L275 119 M269 139 L272 127 M266 140 L271 124')
        const wing=part('wing',258,110,{r:[0,6,-3,3,-4,2,3,-2,6,0]},breast)
        skin(wing,'M241 125 Q243 103 259 103 C278 101 261 135 242 172 L243 152 Q238 157 241 125Z',blue)
        detail(wing,'M244 132 Q249 108 263 105 Q258 123 244 132Z',white)
        for(let row=0;row<3;row++){
            const x=243+row,y=134+row*9
            flecks(s,wing,white,x,y,Array.from({length:4-row},(_,i)=>[i*5,-1.4*i,1.8]))
        }
        strokes(s,wing,'#BAC5CB',.56,'M243 169 L251 150 M245 160 L251 147 M246 123 L255 112 M244 149 L253 139 M249 144 L258 134')
        const neck=part('neck',257,104,{x:impact,r:tilt})
        paint(neck,'M247 96 L267 94 Q268 101 265 104 Q262 108 257 107 Q246 106 247 96Z',blue)
        skin(neck,'M246 99 C246 73 270 79 276 90 L270 98 L269 106 L262 103 L247 105Z',blue)
        detail(neck,'M249 102 L253 94 L259 102 L255 101Z M253 92 L261 87 L268 88 L274 90 L262 96 L254 96Z M261 100 L270 94 L269 103Z',white)
        detail(neck,'M246 96 Q247 83 257 86 L260 88 L255 89 L256 90 L251 91 L251 92Z',scarlet)
        eye(s,neck,267.7,88.35,2.17,'#39536D',blue)
        strokes(s,neck,white,.48,'M248 86 L253 84 M255 87 L250 91 M260 94 L268 92')
        const bill=part('bill',273,91,{r:tilt.map(([t,r])=>[t,-r*.73])},neck)
        skin(bill,'M272 87 L290 90 L272 94Z',blue)
        strokes(s,bill,white,.58,'M274 89 L288 90 L273 91 M274 92 L281 91')
        const lid=part('blink',267.6,88,{a:keys(0,0,1,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0)},neck)
        paint(lid,oval(267.7,88.3,2.35,2.3),white)
        line(lid,'M265 89 Q267 87 270 88',blue,.62)
        for(const [i,t] of [.14,.222,.312,.692,.782].entries()){
            const chips=part('chips'+i,295,91,{delay:t,x:[[0,0],[.16,-8],[1,-21]],y:[[0,0],[.12,-7],[.4,17],[1,41]],
                r:[0,-56,-78,-90],a:[[0,0],[.022,1],[.14,.92],[.38,0],[1,0]]})
            paint(chips,'M294 90 L298 91 L296 92Z M291 92 L294 94 L291 94Z M295 94 L296 96 L294 96Z',
                i%2?'#936743':'#AE8655')
        }
    },

    vaibis(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('朱鹮探步浅滩，细长的喙划过平静水面，头后的蓑羽也顺势垂下。','落脚','探水','起身',[.171,.519,.786])
        const lake=[220,64,308,164,'#1E3836','#183535','#15302C','#1A3631'],ocher='#B78C53',orange='#CF5520',silk='#F6E4CA'
        const white=[252,100,296,133,'#D9C49F','#F4E5CA','#F7E6CD','#DFB98A']
        patch('M219 108 L232 69 L264 56 L294 65 L289 93 L261 93 Q261 96 263 99 L267 117 L252 116 L243 106 L230 107 L218 108Z',lake,-185)
        patch('M242 164 L269 144 L271 137 L278 137 L277 149 L261 167 L244 169Z',lake,-175)
        patch('M240 101 L269 92 L298 93 L340 124 L338 153 L292 141 L278 138 L241 114Z',lake,-182)
        paint('root','M282 126 L287 131 L292 146 L290 147 L284 138Z',orange)
        paint('root','M284 131 Q284 127 290 128 L291 139 L289 137 L288 140 L287 138 L285 140Z',white)
        const ankle=part('ankle',274,139,{x:[0,-3,-4,-4,-5,-1,0],r:[0,9,-3,2,-1,2,0]})
        const foot=part('foot',274,146,{r:[0,-7,-15,-13,-15,-15,-12,-3,11,0]},ankle)
        const toes=part('toes',257,157,{r:[0,-22,13,19,23,16,12,-6,-14,0]},foot)
        paint(ankle,'M272 128 L276 129 L275 146 L273 148Z',orange)
        paint(ankle,'M269 126 L276 126 L277 138 L276 136 L275 140 L273 138 L272 141 L271 139Z',white)
        line(ankle,'M274 138 L274 145','#87391F',.41)
        paint(foot,'M274 144 L275 146 L258 158 L256 156Z',[268,148,271,154,orange,'#B03617'])
        paint(toes,'M256 155 L259 156 L257 162 L255 158 L250 167 L252 161 L248 166Z',orange)
        strokes(s,toes,orange,.73,'M256 157 L248 166 M256 157 L251 167 M257 157 L257 162')
        const ripple=(j,x,y,t)=>{
            const ring=part(j,x,y,{delay:t,sx:[.22,.64,1.21,1.62,2.11],sy:[.2,.82,1.17,1.43,1.73],a:[0,.96,.77,.35,0]})
            line(ring,'M'+[x-11,y]+' Q'+[x+3,y+4,x+13,y-.32],ocher,.62)
            line(ring,'M'+[x-16,y]+' Q'+[x+3,y-3,x+18,y],'#CE72A594',.44)
        }
        ripple('wash',250,168,.148)
        const torso=part('breast',284,126,{r:[0,-3,-5,-9,-17,-23,-18,-7,-3,-2,0],y:[0,2,6,10,6,2,0]})
        skin(torso,'M249 103 C253 94 271 91 289 98 Q312 103 319 117 L333 141 L320 139 L309 139 L289 139 Q255 125 249 103Z',white)
        skin(torso,'M249 98 C256 95 262 97 265 103 L266 120 Q249 114 249 98Z',white)
        strokes(s,torso,ocher,.48,'M250 110 Q255 119 266 124 M254 107 Q263 120 279 126')
        const neck=part('neck',256,101,{r:[0,-3,-12,-33,-61,-77,-71,-35,-16,-8,0],sy:[1,.95,1.11,1.24,1.13,1.03,1]},torso)
        skin(neck,'M249 102 Q246 95 254 86 L256 77 L265 74 Q266 85 260 91 Q258 98 264 102 Q257 108 249 102Z',
            [247,86,265,90,'#CEA776','#F0DDB9','#FFFFDD','#BC985C'])
        strokes(s,neck,ocher,.49,'M262 78 Q264 85 259 91 M250 99 Q249 94 254 88')
        const head=part('head',259,76,{r:[0,4,9,18,34,52,41,32,20,7,0]},neck)
        const bill=part('beak',249,75,{r:[0,-3,2,1,-4,7,0,-8,-4,0]},head)
        skin(bill,'M224 106 Q225 89 248 72 L251 77 Q229 89 224 106Z',
            [235,84,240,88,'#3F3023','#B09564','#282122'],ocher,.44)
        strokes(s,bill,'#221618',.64,'M225 102 Q230 88 249 75')
        skin(head,'M247 72 Q255 59 264 66 Q272 69 265 80 L250 79Z',[255,65,259,80,'#E1BB80',silk,'#D6B27B'])
        detail(head,'M247 73 Q250 63 257 68 L259 69 L255 73 L250 79 L248 78Z',orange)
        eye(s,head,253,72,1.36,'#EDC337')
        for(const [n,[x,y]] of [[283,71],[288,76],[283,81],[288,86],[281,90],[273,91]].entries()){
            const crest=part('crest'+n,261,67,{r:[0,6,-5,14+n*2,27+n*2,38,32,24,2,8,0],delay:n*.024},head)
            const d='M258 65 Q267 61 274 '+(y-8)+' Q'+[x-8,y+2,x,y]+' C'+[x-11,y+3,274,62,259,66]+'Z'
            paint(crest,d,[262,65,x,y,silk,'#E7C79A','#E6D2AE'],ocher,.24)
        }
        const wing=part('wing',277,107,{r:[0,1,-2,-3,-5,-4,-2,-1,0]},torso)
        skin(wing,'M264 111 C265 95 296 98 322 121 Q331 128 333 139 L330 137 Q334 144 331 146 L325 142 L326 144 L319 143 Q273 132 264 111Z',
            [276,102,300,142,'#F2E4CB','#F4D9B9','#DEAC8D','#C5916C'],ocher,.36)
        for(let k=0;k<7;k++){
            const x=273+k*5.3,y=112+k*1.72
            detail(wing,'M'+[x,y]+' Q'+[x+8,y+15,x+23,y+20]+' Q'+[x+14,y+6,x,y]+'Z',
                [x,y,x+22,y+14,silk,'#F0D4A8','#F9D4BF'],ocher,.37)
        }
        strokes(s,wing,ocher,.57,'M266 111 Q276 114 278 109 Q284 116 287 112 Q293 119 295 113 Q301 119 306 117 M267 108 Q278 108 278 105 Q285 110 290 106')
        ripple('drink',215,168,.458)
    },

    vawaxwing(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('太平鸟扬起冠羽，张嘴接住一颗带霜的山楂，又把红珠轻轻抛回空中。','接住','含珠','抛起',[.232,.466,.728])
        const silk='#030E2C',charcoal='#15131B',pink='#CE6753',ivory='#FFEFE1',red='#B71526'
        patch('M224 48 L239 45 L264 53 L309 51 L308 80 L278 79 L248 80 L236 81 L222 78Z',silk,-204)
        patch('M271 80 L278 76 Q282 82 286 92 L270 91Z',[272,76,284,92,'#633D36','#B89790'],-7,8)
        const chest=part('throat',260,99,{sx:[1,1.03,.98,1.03,1.11,1.07,1,.98,1.03,1],sy:[1,.99,.88,.94,1.01,1]})
        const head=part('head',266,89,{r:[0,4,3,-4,-9,-9,-3,8,11,3,0],y:[0,-1,-2,1,2,2,-2,-2,0]})
        const pelt=[254,81,264,111,'#BC8262','#C79983','#DDC9BE','#9F8B84']
        skin('root','M234 104 Q243 89 249 79 L275 78 L287 106 Q291 104 277 99 L273 97 L270 99 L267 95 L264 99 Q245 105 234 104Z',pelt)
        detail(chest,'M245 77 Q240 80 235 102 L259 100 L269 88 L273 90 L278 88 L287 96 Q280 78 276 76Z',pelt)
        skin(chest,'M238 99 Q242 89 244 84 L249 79 L273 81 L279 94 L267 89 L255 96 L251 97 L248 96 L246 98 L244 97 L241 99 L241 96Z',pelt)
        strokes(s,chest,'#AE7969',.51,'M238 100 L244 92 M243 99 L247 91 M245 99 L250 90 M249 98 L252 87 M255 98 L258 89 M259 98 L261 85 M263 98 L265 87')
        for(let k=0;k<9;k++){
            const x=246+k*3.45
            strokes(s,chest,k%2?'#A57558':'#F4D7C4',.56,'M'+[x,81]+' L'+[x-3,95,x,92,x-2,98])
        }
        paint(chest,'M245 78 L252 80 Q251 87 239 93Z',[243,87,253,94,charcoal,'#322630','#BB896E'])
        for(let k=0;k<9;k++)line(chest,'M'+[245+k*.8,84+k*.31]+' L'+[240+k*.84,93+Math.sin(k)],k%2?'#B419161F':'#85473840',.64)
        skin('root','M275 76 Q284 80 286 91 L281 94 L277 91 L274 80Z',
            [274,77,282,92,'#684B3D','#AD897C','#BD988A'])
        const crown=part('plume',262,68,{r:[0,5,-9,2,10,19,5,-14,-7,5,0],delay:.023},head)
        skin(crown,'M251 66 Q270 53 301 58 L290 61 L303 59 L295 65 L304 62 L298 68 L303 66 L291 72 L298 72 L287 74 L295 76 L268 77Z',
            [277,58,279,77,'#F3CEB2','#E6A28C','#B96F6F','#663D42'])
        let threads=''
        for(let n=0;n<11;n++){
            const y=58+n*1.46
            threads+='M'+[253,66+n*.37]+' Q'+[271,y-2,293+4*Math.sin(n),y]
        }
        strokes(s,crown,'#C28474',.39,threads)
        paint('root','M269 73 L277 73 Q283 78 287 91 L284 87 L284 89 L281 85 L281 87 L276 82 L274 83 L269 80Z',
            [274,72,278,89,'#66392E','#907367','#A98575'])
        for(let k=0;k<11;k++){
            const x=273+k*.63
            line('root','M'+[x,75+k*.47]+' Q'+[x+3,80+k*.55,x+5,84+k*.62],k%2?'#AA775551':'#A4E6BB9D',.43)
        }
        skin(head,'M248 69 Q251 62 272 71 L274 76 L277 86 L273 85 L274 88 L271 87 L271 89 Q258 93 252 90 L252 87 L247 90 L246 86 L244 89 L242 84 L243 75Z',
            [254,68,257,94,charcoal,'#41353A','#D89C79','#DAC3B9'])
        detail(head,'M247 67 Q260 70 280 74 L265 77 L253 79 L246 75 Q255 86 241 90 L240 93 L242 78Z',charcoal)
        eye(s,head,261.4,74.7,2.23)
        strokes(s,head,ivory,.85,'M245 75 L258 79 Q265 79 270 76 M262 80 L267 78')
        strokes(s,head,pink,.6,'M246 80 L249 84 M250 80 L254 88 M253 81 L258 85 M256 81 L262 86')
        const blink=part('blink',261,74,{a:[[0,0],[.284,0],[.326,1],[.373,0],[.608,0],[.645,1],[.69,0],[1,0]]},head)
        paint(blink,oval(261.55,74.7,2.98,2.57),charcoal)
        line(blink,'M259 74 Q262 76 264 74','#857672',.56)
        const berry=part('berry',234,55,{x:[0,3,6,6.5,6.75,8,4,0,-9,-6,-3,0],
            y:[0,4,10,10.3,10,11,8,-7,-25,-19,-8,0],
            r:[0,52,81,95,97,102,128,211,253,283,330,360]},head)
        skin(berry,oval(234,55,6.54),
            [231,49,237,62,'#FFEEE2','#E42425','#A3000C','#4C0104'])
        flecks(s,berry,'#FFEEE9',234,51,[[-4,0,.94],[-2,-1,.88],[-2,.86,1.05],[1,-1,.62],[3,2,.84],[3,.3,.94],[5,2,.53]])
        strokes(s,berry,'#6C3718',.77,'M229 55 L233 59 M229 59 L233 56 M231 54 L231 60')
        paint(head,'M241 74 L250 76 L248 82 L245 86 L245 83 L242 86Z',charcoal)
        const lower=part('jaw',253,76,{r:[0,6,15,18,18,17,1,-11,0,0,0]},head)
        const upper=part('upperBill',253,76,{r:[0,0,2,0,0,-1,4,11,3,0]},head)
        paint(lower,'M235 70 Q247 73 254 74 L255 78 Q245 77 235 70Z',
            [245,72,243,76,'#BC4945',charcoal,'#909198'],charcoal,.46)
        paint(upper,'M254 76 Q252 66 241 61 Q246 61 251 65 L258 75Z',
            [252,65,246,76,'#AFB0AE',charcoal,'#773D4C'],charcoal,.34)
        line(upper,'M243 62 Q250 66 254 74',ivory,.44)
        const flash=part('ice',231,51,{r:[0,42,90,135,180],a:[0,.38,.12,0,0,.31,.94,.3,0]},berry)
        glint(s,flash,231,51,2.1,ivory)
    },

    vabulbul(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('白头鹎在竹梢唱出两句清音。细竹弯了弯，小鸟压低长尾稳住身子。','起调','颤音','压尾',[.16,.457,.755])
        const paper='#E4F1D5',charcoal='#232523',milk='#FCFAE8',olive='#71793E',leaf='#5F8147'
        patch('M207 142 L241 134 L241 55 L295 57 L322 108 L324 190 L210 191Z',paper,-180)
        patch('M220 144 L262 128 L311 137 L341 165 L339 171 L310 159 L241 153Z',paper,-196)
        const branch=part('branch',340,168,{r:[0,2,3,-1,-3,-1,1,2,4,2,-1,-2,0]})
        paint(branch,'M255 137 Q273 128 298 143 Q331 155 341 168 L337 169 Q298 141 255 137Z','#AB809961')
        line(branch,'M254 137 Q286 128 340 168','#69804A',1.54)
        const spray=part('leaves',256,137,{r:[0,-4,5,9,-8,6,-6,-3,4,-3,0],delay:.05},branch)
        skin(spray,'M209 154 L242 132 L262 135 L265 181 L245 185 L241 161 L214 189Z','#00FFFFFF')
        for(const [x,y,u,v] of [[245,139,211,154],[245,143,215,187],[248,144,247,183],[249,149,264,171]]){
            const w=(u-x)*.5,h=(v-y)*.5
            detail(spray,'M'+[x,y]+' Q'+[x+w-h*.36,y+h+w*.36,u,v]+' Q'+[x+w+h*.37,y+h-w*.37,x,y]+'Z',
                [x,y,u,v,leaf,'#668359','#9CB371'])
            strokes(s,spray,'#698A4B',.55,'M'+[259,136]+' L'+[x,y,u,v])
        }
        const body=part('bird',270,137,{r:[0,-5,4,6,-2,-6,-3,5,8,1,-3,0]},branch)
        const tail=part('tail',294,127,{r:[0,9,6,-2,7,-5,-7,4,16,9,2,0]},body)
        skin(tail,'M286 125 Q306 135 319 178 L315 176 L313 178 Q304 165 286 125Z',
            [296,157,315,150,'#CFD2C7','#999A85','#6B6D57','#B9BBA8'])
        strokes(s,tail,'#5D6058',.52,'M290 129 L315 176 M294 134 L317 175 M301 151 L312 173')
        skin(body,'M247 92 Q258 76 274 84 C283 95 293 120 297 129 L292 130 C270 133 242 120 247 92Z',
            [249,88,277,129,milk,'#D6D2BD','#B5B4A6','#E3DECC'])
        strokes(s,body,'#ACA399',.46,'M251 107 Q258 118 267 123 M253 109 L258 115 M267 119 L270 125')
        const wing=part('wing',274,93,{r:[0,6,-4,-7,7,-6,4,-6,1,0]},body)
        skin(wing,'M261 94 Q265 84 278 88 Q299 95 307 137 Q274 111 272 112 Q265 107 261 94Z',
            [278,92,291,135,'#A1A556','#71723D',charcoal,'#36514A'],olive,.28)
        strokes(s,wing,charcoal,1.02,'M268 101 L275 108 L274 104 L284 112 M279 101 L292 111 M287 105 L297 116')
        strokes(s,wing,'#C4BF77',.69,'M280 111 L303 131 M284 110 L304 129 M289 110 L302 122 M294 111 L302 120')
        const phrase=[0,.18,.46,.02,.8,1,.33,.68,.34,.62,.19,.05,.16,0]
        const neck=part('throat',260,97,{sx:phrase.map(v=>1+.22*v),sy:phrase.map(v=>1+.09*v)},body)
        skin(neck,'M247 98 Q253 85 252 76 L264 78 L271 88 L262 96 L259 93 L252 103 L253 98 L247 103Z',milk)
        const head=part('head',264,88,{r:[0,5,10,1,3,8,11,7,13,-8,-6,0]},body)
        skin(head,'M253 75 L256 69 Q264 63 268 62 L267 65 L276 65 L273 67 Q280 69 280 87 L278 86 L279 89 L263 88Z',
            [261,69,271,85,charcoal,'#575649','#222A29'])
        detail(head,'M256 68 Q267 69 280 85 L276 83 L278 86 Q272 78 256 68Z',milk)
        eye(s,head,262.1,75,2.02,'#386258')
        const lower=part('jaw',257,76,{r:[0,14,-4,16,-7,14,9,-8,16,-3,18,-9,6,17,4,0]},head)
        paint(head,'M246 64 Q253 65 257 70 L258 76Z',[248,67,256,71,'#786F5A',charcoal])
        paint(lower,'M244 71 L257 76 L251 76Z','#AB8B73',charcoal,.49)
        const feet='M270 126 L265 134 Q260 136 266 139 M278 127 L272 136 Q270 140 274 140 M264 135 L265 139 M273 137 L276 139'
        line(branch,feet,charcoal,1.17)
    },

    vahwamei(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('画眉从旧瓦上扑棱着跳了两下，白眉一挑，落脚时瓦缝里的雏菊也晃了晃。','轻跃','展翅','回到瓦上',[.215,.576,.81])
        const sky='#FFDE76',amber='#F39225',milk='#FFEDC7',coffee='#67361B',toe='#DD863F'
        patch('M222 115 L222 45 L260 45 L304 52 L325 93 L317 140 L292 143 L261 150 L241 142 L225 132Z',sky,-190)
        patch('M293 122 L313 109 L344 146 L344 164 L323 164Z',sky,-191)
        patch('M251 136 L270 136 L262 150 L246 154Z M275 137 L287 137 L280 151 L274 152Z',sky,-183)
        patch('M240 159 Q261 148 273 150 Q296 150 287 159 L279 161 L276 161 L270 164 L265 162 L260 163 L256 161 L244 162Z',
            [271,149,269,164,'#B8A580','#8B9084','#717A74'])
        line('root','M247 156 Q267 148 285 152','#F1C370',.91)
        paint('root','M257 156 Q267 153 271 158 L280 158 L272 161 L265 159 L246 159Z','#638B8E7F')
        line('root','M252 158 L264 155 L266 159 L278 159 M267 161 L271 161','#6DDBCC96',.7)
        const bloom=part('daisy',302,169,{r:[0,1,0,0,-9,6,0,-1,-5,7,-4,0]})
        patch('M294 144 L310 145 L311 155 L305 161 L296 158Z',sky,-178)
        skin(bloom,'M293 147 L302 145 L310 148 L309 160 L298 161 L293 157Z','#00FFFFFF')
        for(let i=0;i<9;i++)detail(bloom,oval(302+5*Math.cos(i*.7),154+4*Math.sin(i*.7),2,1.77),milk)
        detail(bloom,oval(302,154,3.18,2.35),amber)
        const hop=part('hop',268,134,{x:[0,-1,-8,-13,-13,-9,-2,3,0,0],
            y:[[0,0],[.099,4],[.16,-11],[.215,-26],[.272,-24],[.36,2],[.426,3],[.573,-31],[.619,-32],[.718,-13],[.798,1],[.876,3],[1,0]],
            r:[0,-4,3,5,-5,-7,6,4,-3,0,0]})
        const shadow=part('shade',267,155,{sx:[1,.9,.73,.83,1,.82,.71,.83,1],a:[.28,.24,.06,.08,.34,.16,.08,.28,.27]})
        paint(shadow,oval(267,155,26,2),'#58241C')
        for(const [j,x,y] of [['far',264,141],['near',284,140]]){
            const foot=part(j,x,y,{r:j==='far'?[0,19,-12,-24,16,9,-27,-4,11,0]:[0,14,-25,-18,13,15,-13,-16,9,0]},hop)
            const toes=part(j+'Toes',x-8,y+12,{r:[0,-7,18,45,-15,13,24,44,-8,0]},foot)
            paint(foot,'M'+[x-3,y-3]+' L'+[x+1,y-2,x-7,y+13,x-9,y+12]+'Z',toe)
            line(toes,'M'+[x-7,y+11]+' L'+[x-17,y+16]+' M'+[x-7,y+11]+' L'+[x-12,y+17]+' M'+[x-7,y+11]+' L'+[x-4,y+15],toe,1.79)
        }
        const tail=part('tail',295,120,{r:[0,4,-8,7,-6,1,3,2,-8,0]},hop)
        skin(tail,'M290 119 Q314 115 341 153 L339 161 L329 161 Q307 143 290 119Z',
            [315,150,334,137,'#C78238',coffee,'#A16029','#F7B64B'])
        strokes(s,tail,'#FFBC69',.97,'M302 123 Q320 138 333 159 M310 130 L338 157 M317 132 L339 154')
        const body=[235,93,289,111,'#FFD382','#F3BD69','#BE712B','#8A4223']
        skin(hop,'M243 76 Q255 58 280 76 Q303 92 301 118 Q301 144 266 143 C229 140 217 109 243 76Z',body)
        strokes(s,hop,'#FFD991',.76,'M232 100 Q225 117 244 133 M236 114 L240 125 M248 114 L252 127 M250 125 L255 135')
        let fleck=''
        for(let n=0;n<4;n++)for(let i=0;i<6;i++){
            const x=242+5.2*i-n*.71,y=86+6*n+Math.sin(i*3.7)*2
            fleck+='M'+[x,y]+' Q'+[x-2,y+4,x+2,y+5]+' Q'+[x+3,y+2,x,y]+'Z'
        }
        detail(hop,fleck,'#A2A65321')
        const head=part('head',263,80,{r:[0,-6,7,13,-7,-8,8,17,-4,-7,0]},hop)
        skin(head,'M242 81 Q246 43 279 53 Q291 60 292 85 L296 88 Q274 84 266 88 L260 85 L261 88 L253 83 L254 86Z',
            [250,52,273,86,'#EB9034','#9A4E28','#673218','#B46022'])
        detail(head,'M251 64 C266 47 284 70 297 87 Q288 87 277 73 L266 69 L279 72 Q261 55 253 66Z',milk)
        eye(s,head,263.5,66.7,4.13,'#E59624','#391B15')
        paint(head,'M232 57 Q249 55 256 72 L251 70 Q245 62 232 57Z',[240,59,247,75,'#FFBD39','#D06723','#842B17'],amber,.64)
        const jaw=part('beak',253,72,{r:[0,19,7,-5,21,9,0,-5,12,19,0]},head)
        paint(jaw,'M253 70 Q247 66 242 63 Q246 69 240 75Z','#91381D')
        paint(jaw,oval(245,73,5,1.34),'#E07343')
        paint(jaw,'M232 76 L254 71 Q250 79 232 76Z',[244,72,243,78,'#FFF5B9','#FFBA31','#F89723'])
        paint(hop,'M278 85 Q294 88 299 107 Q303 117 301 123 Q276 116 278 85Z',
            [287,89,301,121,'#945529','#AF692D','#804521'])
        line(hop,'M284 96 L290 105 M289 101 L297 112 M288 109 L296 114 M291 94 L294 101','#C3864B',.64)
        const wing=part('wing',277,96,{r:[0,3,-48,-80,-16,1,3,-76,-91,-44,-8,-4,0]},hop)
        const flight=part('tips',302,112,{r:[0,14,-23,5,9,-16,-6,14,0],a:[0,0,.9,1,.22,0,.41,1,1,.49,0,0,0]},wing)
        for(let n=0;n<6;n++){
            const x=332-n*2.7,y=117+n*4
            const d='M298 109 Q'+[x-4,y-5,x,y]+' Q'+[x+2,y+5,295,118]+'Z'
            paint(flight,d,[300,110,x,y,'#89371B','#C37734','#EFA049'],coffee,.46)
        }
        skin(wing,'M268 87 C282 79 311 94 317 129 Q292 117 283 106 Q269 103 268 87Z',[282,90,303,121,'#D2823F','#7B3819','#DDA866'],coffee,.37)
        strokes(s,wing,coffee,.71,'M289 109 L313 124 M297 107 L312 119 M274 92 Q282 107 288 104 Q292 107 292 102 L296 105 Q300 105 296 102')

    },

    vaqingniao(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('青鸟衔着信笺俯冲，振起云纹双翼，红绳荡过桃花。掠起的风捎来一瓣春色。','俯冲','振翅','衔书',[.185,.455,.725])
        const dusk='#2C143A',indigo='#0E405F',blue='#14819D',jade='#39BCBD',gold='#F8C462',milk='#FDF6DB',red='#D1170D'
        patch('M206 145 L206 98 L231 96 L232 78 L258 70 L275 38 L305 36 L340 41 L343 133 L285 144 L254 147 L228 147Z',dusk,-202)
        patch('M258 136 L302 121 L344 142 L345 195 L262 203 L264 149Z',dusk,-179)
        const soar=part('soar',257,119,{x:[0,3,-4,-11,-21,-24,-16,-13,-11,-4,0],
            y:[0,7,14,10,2,-13,-21,-17,-9,1,0],r:[0,-6,-11,-8,1,6,9,3,-4,3,0]})
        const beat=(...poses)=>cycle(3,...poses)
        const base=part('tail',268,132,{r:[0,5,8,11,1,-5,-9,-4,6,9,0],delay:.04},soar)
        const near=part('taper',284,150,{r:[0,2,-7,9,15,9,3,-5,9,3,0],delay:.067},base)
        const streamer=part('streamer',308,175,{r:[0,13,26,14,-14,-19,9,22,5,-5,0],delay:.108},near)
        const far=part('secondTail',296,146,{r:[0,-6,-11,2,-7,-12,4,-7,3,0],delay:.071},base)
        const silk=[296,160,314,186,'#174C67','#25ABC4','#77E2DF','#166487','#C0A864']
        skin(far,'M289 145 Q334 146 337 168 Q339 184 317 187 Q346 172 289 151Z',
            [311,149,327,182,'#197E9E','#44B6C1','#1B6F86','#CDA55A'],gold,.28)
        strokes(s,far,'#7AD7CB',.57,'M299 149 Q327 154 334 166 M302 150 Q343 167 327 181 M317 155 Q341 173 322 185')
        skin(streamer,'M316 169 C311 207 278 172 269 197 Q266 179 292 182 Q301 182 307 169Z',silk,gold,.34)
        strokes(s,streamer,'#96E9D5',.75,'M271 190 Q281 181 294 185 Q306 185 311 175 M279 185 Q297 185 306 178 M288 187 Q304 192 311 181')
        skin(near,'M279 143 C310 154 321 162 314 179 L306 181 L305 172 L298 175 Q309 163 283 151Z',silk,gold,.26)
        strokes(s,near,'#87D3DE',.59,'M296 151 Q313 161 310 176 M288 150 Q311 158 307 168 M303 156 Q317 166 312 176')
        skin(base,'M264 126 Q280 137 294 135 L288 139 L308 142 L316 144 L325 152 L294 147 L296 151 L287 148 L293 156 L279 150 L273 145Z',
            [287,133,281,151,indigo,'#0B5774',jade,'#1D8094'],gold,.24)
        strokes(s,base,'#72DDD0',.55,'M269 132 Q280 140 303 145 M274 139 L286 152 M286 140 Q307 148 317 146')
        const back=part('farWing',255,116,{r:beat(0,22,42,34,9,-5),sy:beat(1,.86,.62,.67,.94,1.05)},soar)
        const dark=[261,103,289,72,indigo,blue,'#6AADBD','#16799A','#32849B']
        paint(back,'M251 115 Q263 103 266 91 L295 77 Q295 99 272 111 Q264 117 251 117Z',dark,gold,.42)
        line(back,'M262 111 Q284 98 290 91 M267 111 Q284 102 287 98 M274 106 Q291 99 294 87','#BCDBCD81',.51)
        skin(back,'M248 114 Q261 108 263 93 C265 79 294 50 280 43 Q288 44 288 61 L290 51 Q295 55 293 67 L294 61 L296 71 L296 78 Q267 93 259 112Z',dark,gold,.41)
        strokes(s,back,gold,.49,'M262 104 Q293 57 284 48 M263 101 Q291 79 291 56 M265 101 Q293 81 295 66 M273 95 Q294 85 296 77')
        function cloud(j,x,y,r) {
            const p=(u,v)=>[x+r*u,y+r*v]
            detail(j,'M'+p(-2,.54)+' Q'+[...p(-1,.62),...p(-.63,.21)]+
                ' C'+[...p(-1.09,-.32),...p(-.74,-.76),...p(-.32,-.53)]+
                ' C'+[...p(-.28,-1.12),...p(.45,-.9),...p(.42,-.51)]+
                ' C'+[...p(1.25,-.68),...p(.93,.28),...p(.48,.13)]+
                ' Q'+[...p(.44,.92),...p(-2,.54)]+'Z',[x,y-r,x,y+r,'#F8EED4','#A4D1C9','#DAC281'],gold,.33)
            strokes(s,j,'#AF9469',.41,'M'+p(-.87,.33)+' C'+[...p(.6,.38),...p(-.12,-.7),...p(-.23,-.21)])
        }
        cloud(back,279,80,5.3)
        const body='M222 111 Q225 98 239 104 C250 117 259 107 265 119 L279 134 L275 132 L276 135 L270 134 L269 138 Q234 132 232 117Z'
        paint(soar,'M238 109 C253 119 262 100 272 123 Q276 126 282 132 L276 137 L253 128Z',
            [247,110,262,130,'#108B9A','#5BC4CB','#0C6A87'])
        skin(soar,body,[237,104,230,131,blue,'#97DCDE',milk,'#E7B579'],gold,.34)
        strokes(s,soar,'#F5D7A5',.49,'M234 114 L244 119 L242 117 L250 121 M237 120 L245 125 L245 123 M248 130 L258 133')
        line(soar,'M263 136 Q255 138 259 142 M267 138 Q259 139 263 144 M263 139 L266 141','#B67D35',.67)
        line(soar,'M245 111 Q255 119 265 113 Q257 122 273 126','#AEA6E7E5',.7)
        const head=part('head',238,112,{r:[0,-9,-12,-3,8,10,5,-9,-8,3,0]},soar)
        skin(head,'M216 116 L220 112 Q227 97 240 103 L248 110 L240 116 L239 122 Q231 111 216 116Z',
            [231,103,234,117,jade,'#EDF6F5',milk])
        detail(head,'M216 116 Q218 112 227 112 L222 114Z',gold)
        eye(s,head,228.2,109.8,1.9,'#BD7029')
        strokes(s,head,blue,.66,'M225 108 Q233 104 242 108 M229 106 Q239 100 245 107')
        for(const [k,x,y] of [[0,234,89],[1,247,81],[2,257,89]]){
            const locks=part('crest'+k,226,105,{r:[0,7,13,-8,6,-9,3,0],delay:.02*k},head)
            const d='M226 105 C'+[230,99,x+11,y+7,x,y]+' C'+[x+16,y+3,233,102,226,105]+'Z'
            paint(locks,d,[x,y,226,105,blue,jade,milk],gold,.28)
            paint(locks,oval(x+.4,y,.82,.65),gold)
        }
        const letter=part('letter',219,114,{r:[0,7,-14,-20,-6,3,15,21,-6,-7,0],delay:.052},head)
        line(letter,'M218 115 L219 134 L220 114',red,.62)
        const knots=part('knot',219,134,{r:[0,-13,13,12,3,-17,-3,8,0]},letter)
        skin(knots,'M216 128 Q222 126 224 132 L223 135 L229 143 L224 141 L222 145 L216 136Z',red)
        skin(letter,'M211 132 Q214 128 225 134 L225 138 L212 136Z',
            [220,132,219,138,milk,'#F0B771','#D68633'],gold,.4)
        detail(letter,oval(213,133,1.8,2.45),milk,'#B07032',.49)
        line(letter,'M220 133 L219 137',red,1.76)
        strokes(s,knots,red,1.1,'M220 132 Q222 125 224 130 L220 132 Q215 124 216 131Z M220 136 L226 142 M219 136 L221 143')
        const wing=part('nearWing',250,117,{r:beat(0,13,40,51,24,-9),sy:beat(1,.91,.59,.55,.84,1.03)},soar)
        const prim=part('flightFeathers',282,101,{r:beat(0,4,11,8,-6,-7),delay:.022},wing)
        skin(prim,'M263 116 Q275 92 301 81 Q336 65 329 50 Q334 57 326 73 L333 62 Q333 70 328 80 L332 74 L326 88 L321 95 L319 99 L314 101 L309 107 L303 110 L305 113 L299 115 L302 116 L295 122 L291 122 L289 126 L274 129Z',
            [292,90,306,119,'#0B5D78','#1F789A','#288594','#99C9C0'],gold,.38)
        for(const [n,[x,y]] of [[329,50],[332,62],[332,74],[327,86],[321,95],[316,100],[310,107],[305,113],[299,118],[292,124]].entries()) {
            const u=269+n*.75,v=109+n*1.36
            detail(prim,'M'+[u,v]+' C'+[u+8,v-9,x-3,y+16,x,y]+' Q'+[x-1,y+13,u,v+3]+'Z',
                [u,v,x,y,indigo,n%2?blue:'#308799','#55909A'],gold,.4)
        }
        cloud(prim,303,93,8.68)
        cloud(prim,295,109,4.5)
        cloud(prim,313,82,3.25)
        skin(wing,'M243 114 Q261 113 280 95 L292 95 L289 102 L292 106 L288 109 L292 113 L288 115 L292 119 Q281 138 252 127Z',
            [261,106,274,129,jade,indigo,'#156B78','#61B0AF'],gold,.37)
        for(let k=0;k<3;k++){
            let d=''
            for(let i=0;i<7;i++){
                const x=247+i*4.2+k*4,y=116-i*i*.46+k*3.2
                d+='M'+[x,y]+' Q'+[x+5,y+5,x+10,y+4]+' Q'+[x+6,y+9,x,y]+'Z'
            }
            detail(wing,d,[261,110,267,128,jade,indigo,'#0E6D7A'],gold,.36)
        }
        cloud(wing,286,118,5)
        const blush=part('breeze',244,163,{x:[0,0,-1,-3,-8,-15,-13,-8,0],y:[0,0,1,-2,-8,-14,-9,-4,0],
            r:[0,0,4,8,21,76,95,117,139],a:[0,0,0,.15,.88,1,.52,.14,0]})
        paint(blush,'M244 164 Q234 157 240 155 Q244 154 244 164Z',[239,155,244,164,'#FFEEBB','#FF7F74'])
    }
}
