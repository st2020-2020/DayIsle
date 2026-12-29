// Figure studies in ink, in 360 × 240 paper coordinates. A few extra
// calligraphic marks retain the line of a finger, cuff or brow at small scale.
function strokes(s,j,colour,width,...paths) {
    s.detail(j,paths.join(' '),null,colour,width)
}
function wash(s,j,colour,x,y,points) {
    let specks=''
    for(const [a,b,r] of points)specks+=s.oval(x+a,y+b,r,.71*r)
    s.detail(j,specks,colour)
}
// Solve a two-link stride when authoring, keeping planted hoof positions
// on the same snow line. Android plays the short rotation tracks directly.
function stride(s,name,hip,knee,beats) {
    const angle=(x,y)=>Math.atan2(y,x)
    const [x,y]=hip,[u,v]=knee,[,a,b]=beats[0]
    const l=Math.hypot(u-x,v-y),h=Math.hypot(a-u,b-v)
    const rest=angle(u-x,v-y), distal=angle(a-u,b-v)-rest
    const proximal=[], lower=[], roll=[]
    for(const [t,X,Y,hoof] of beats) {
        const d=Math.max(Math.abs(l-h)+.05,Math.min(l+h-.025,Math.hypot(X-x,Y-y)))
        const flex=Math.sign(distal)*Math.acos((d*d-l*l-h*h)/(2*l*h))
        const tilt=angle(X-x,Y-y)-angle(l+h*Math.cos(flex),h*Math.sin(flex))
        const r=(tilt-rest)*180/Math.PI,q=(flex-distal)*180/Math.PI
        proximal.push([t,r])
        lower.push([t,q])
        roll.push([t,hoof-r-q])
    }
    const up=s.part(name,x,y,{r:proximal})
    const leg=s.part(name+'Shin',u,v,{r:lower},up)
    return [up,leg,s.part(name+'Hoof',a,b,{r:roll},leg)]
}
// Join moving points in paper coordinates. Both the silk thread on
// the spindle and the two sleeve seams follow the same winding hand.
function linkPins(s,name,x,y,u,v,x1,y1,x2,y2) {
    const angle=(i,j)=>Math.atan2(j,i)*180/Math.PI
    const axis=angle(u-x,v-y), len=Math.hypot(u-x,v-y)
    const dx=t=>u+x2(t)-x-x1(t), dy=t=>v+y2(t)-y-y1(t)
    return s.part(name,x,y,{x:x1,y:y1,axis,
        r:t=>angle(dx(t),dy(t))-axis,sx:t=>Math.hypot(dx(t),dy(t))/len})
}
export default {
    mosword(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('红衣舞者俯身送剑，转腕带出一弧剑光，起势时发带和双袖才缓缓追上。','展剑','回锋','扬袖',[.204,.416,.725])
        const paper='#FDF0E0',black='#34201D',skinTone='#F8D4BD',red='#DC2916',edge='#883620'
        const cheek=[276,63,281,72,'#FFE1BF','#FEE9D1','#F6B08B']
        const robe=[265,78,282,105,'#7D180D','#EE371D','#F22914','#B1150A','#521710']
        const silk=[270,66,241,98,'#E7220D','#D5FF4B27','#9FFF552A','#2CEA3117']
        patch('M205 6 L215 10 L249 36 L266 66 L273 76 L267 58 L293 52 L310 53 L311 64 Q330 59 346 61 L350 77 L306 87 L344 91 L346 104 L327 104 L334 111 L325 117 L305 108 L274 105 L258 107 L234 101 L239 82 L251 63 L236 72 L239 45 L205 15Z',paper,-194,0)
        patch('M236 92 Q236 109 257 119 L261 107Z M310 97 L326 109 L330 114 L324 117 Q304 106 310 97Z',paper,-170,0)
        const waist=part('torso',267,106,{r:[0,-3,-9,-12,-6,-2,3,1,0],sy:[1,.98,.97,.93,.98,1],y:[0,1,.8,-1,0]})
        const chin=part('chin',280.2,81.8,{r:[0,-8,-19,-24,-8,4,-2,0]},waist)
        const hair=part('hair',296,66,{r:[0,19,30,17,1,-11,2,0],sy:[1,.78,1.18,1,.87,1],delay:.04},chin)
        const arm=part('swordArm',272,83,{r:[0,-6,-26,-32,-28,-14,-2,-1,0]},waist)
        const hem=part('flyingHem',259,70,{r:[0,10,18,32,19,2,-5,0],sy:[1,1.04,.76,.82,1.08,1],delay:.057},arm)
        const forearm=part('forearm',258.2,65.5,{r:[0,1,-4,-8,3,9,1,0]},arm)
        const blade=part('wrist',251,49.3,{r:[0,-7,-18,-41,-28,24,6,-4,0]},forearm)
        const thread=part('tassel',246.8,49.3,{r:[0,9,42,85,88,35,-4,8,0],sy:[1,.76,.96,.76,.94,1],delay:.046},blade)
        const back=part('nearArm',283,89,{r:[0,7,16,13,3,-6,-11,0]},waist)
        const backElbow=part('elbow',301.5,95,{r:[0,6,-8,-18,-4,10,0]},back)
        const fingers=part('fingers',328.7,94.2,{r:[0,15,37,14,-23,-16,0]},backElbow)
        const veil=part('veil',313,97,{r:[0,20,16,-2,-16,-3,0],sx:[1,.83,.56,.91,1],delay:.065},backElbow)
        skin(hem,'M258 63 C256 76 224 96 259 116 C247 101 242 95 261 110 C251 93 257 92 262 80Z',silk)
        detail(hem,'M255 75 Q232 99 258 114 Q234 100 255 75Z M252 85 Q248 101 258 107 Q255 94 259 80Z','#ABE43720')
        strokes(s,hem,'#BAFA5829',.7,'M250 79 Q233 97 255 112 M258 73 Q235 93 253 101')
        skin(arm,'M254 74 L260 60 Q267 74 274 79 L272 88 L261 91Z',
            [256,64,272,84,'#FB4523','#B21706','#E9461F','#941C10'],edge,.46)
        detail(arm,'M257 67 L259 62 L261 72 L258 82 L264 72 L262 84Z M262 67 L269 78 L267 79Z','#961C0B')
        strokes(s,arm,'#F15A35',.74,'M260 65 L261 73 M264 76 L265 81 L267 79')
        skin(forearm,'M249 48 L252 47 L260 60.9 L257.4 68.8 Q254 54 249 48Z',
            [253,53,257,65,skinTone,'#FFE6CE','#E9B797'],edge,.34)
        skin(thread,'M246 48.7 L248 49 Q247 58 245 66 L239 67 Q245 60 246 58Z','#00FFFFFF')
        detail(thread,'M247 49 L246.5 58 Q246 63 240 66 M247 59 Q246 63 242 67 M247 59 L244 67',null,red,.7)
        detail(thread,oval(246.5,57,1.04),edge)
        const steel='M208.6 11 L212 13.4 L242.9 42.7 L241.5 43.8Z'
        skin(blade,steel,[222,25,224,23,'#6C5540','#D5D0BC','#FFFFFF','#625D53'],black,.27)
        line(blade,'M209 11.4 L242 43','#AF574837',.46)
        line(blade,'M241 42.5 L249.3 50.7',black,1.63)
        line(blade,'M240.3 44.6 L243.2 41','#572812',1.5)
        line(blade,'M240 44 L243.2 41','#E9BE7B',.37)
        skin(blade,'M242.6 45 Q247 42 252 48 L253 51 L248 49Z',cheek,edge,.32)
        strokes(s,blade,edge,.27,'M243 45.7 L247 46 M244 46.5 L247 47 M245 47.6 L248 48')
        skin(hair,'M294 65 C308 77 311 78 323 68 Q344 58 349 76 Q339 65 321 79 C306 93 292 78 294 65Z','#00FFFFFF')
        for(let i=0;i<5;i++){
            const d='M294 65 C'+[306,85-i,317,82+i,322,74-i]+' Q'+[337+i,62-i,343,74]
            strokes(s,hair,i%2?'#725649':'#462B25',.43+i*.13,d)
        }
        strokes(s,hair,'#80584135',.67,'M294 66 C297 74 308 97 318 74 Q332 60 342 66 M297 65 C305 78 313 77 317 74 Q343 61 338 75 M296 64 C302 74 316 90 322 78 Q333 61 342 68')
        strokes(s,hair,red,.46,'M294 62 C311 84 336 60 348 75')
        paint(waist,'M267 89 L278 78 L282 79 L283 87 L267 96Z',skinTone)
        skin(chin,'M273 72 L275 62 Q281 57 292 61 C298 51 310 58 306 65 Q306 71 296 69 Q292 81 283 78 L282 83 L272 85 L277 74Z','#00FFFFFF')
        detail(chin,'M293 63 Q294 54 302 57 C309 64 303 71 296 67 C292 79 285 80 282 76 Q289 66 279 61 Q286 56 293 63Z',
            [280,63,305,72,black,'#1B1415','#684939',black])
        detail(chin,'M274 70 L274 67 L276 66 Q279 61 282 62 Q288 62 287 69 L283 74 L282 81 L271 85 L276 74 L273 72Z',cheek,edge,.31)
        detail(chin,oval(285.3,71.8,1.77,1.37),skinTone,edge,.31)
        detail(chin,'M278 65 Q281 64 282 67Z',black)
        strokes(s,chin,black,.33,'M279 64 Q282 63 283 65 M293 64 Q302 52 305 62 M284 77 Q291 80 294 72')
        strokes(s,chin,'#A8513223',.45,'M294 63 C294 61 298 52 302 56 C305 59 306 62 303 68 M296 62 Q308 59 306 67 M282 60 Q286 57 291 60')
        strokes(s,chin,red,.69,'M274 68.3 L276 68.7 M292 61 L296 68 M293 63 Q299 58 298 67')
        paint(waist,'M260 90 Q273 80 283 83 Q291 88 286 93 Q278 99 273 106 L259 106Z',robe)
        skin(waist,'M260 104 C257 88 269 83 272 80 L271 84 L283 81 Q288 86 287 94 L275 105Z',robe,edge,.39)
        detail(waist,'M260 100 Q266 87 282 82 L282 84 Q264 98 261 103Z',paper,black,.32)
        detail(waist,'M264 102 L276 96 L273 103Z M275 88 L284 84 L280 93Z','#A8190C')
        skin(veil,'M309 101 L318 96 Q318 104 332.5 111 Q319 108 326 117 Q314 112 309 101Z',
            [316,103,328,114,'#DF3219','#70F94129','#1CFF4C22'])
        strokes(s,veil,'#C4F13820',.43,'M314 99 Q319 114 330 113 M313 102 Q318 110 326 114')
        paint(veil,'M313 101 C318 113 322 114 333 116 Q324 113 328 117 Q318 116 313 101Z','#99F2220E')
        skin(back,'M278 94 Q282 81 292 88 Q297 92 304 92 L303 101 Q290 102 285 96Z',robe)
        detail(back,'M278 95 Q288 91 294 99 L285 95 L282 97Z',edge)
        skin(backElbow,'M293 94 C305 90 313 94 318 94 Q313 106 296 103 L296 102 L291 99 L295 99Z',
            [294,100,318,94,'#B0160A','#F94824','#E22011','#FA6435'])
        detail(backElbow,'M294 98 Q300 102 309 98 Q304 104 295 103 L292 101 L295 102 L291 99Z','#BFED321C')
        strokes(s,backElbow,edge,.35,'M299 98 L305 94 M293 100 L300 102 M307 104 L315 98')
        strokes(s,backElbow,edge,.48,'M297 97 Q304 99 310 94 M295 103 Q302 107 309 100 M311 101 L316 94')
        skin(backElbow,'M318 94 L331 92.9 L332 96 L315 99Z',cheek,edge,.29)
        skin(fingers,'M328 93 L331 92.8 L344 98.5 L341 102 L336 101 L330 96Z','#00FFFFFF')
        detail(fingers,'M328 93 L331 92.9 L343 98.8 L338 98 Q340 102 338 101 Q335 96 329 96Z',skinTone,edge,.33)
        strokes(s,fingers,edge,.37,'M338 98 L341 101 M336 97 L340 101 M336 99 L337 101')
        skin('root','M260.3 102 Q267 106 274.3 103 L274.8 108 Q269 111 260 108Z',black)
        detail('root','M261 104 L266 108 L274 105 M265 111 L266 106 L269 111',null,red,.48)
        const skirt=part('skirt',284,143,{r:[0,3,-8,-6,4,-2,0],sy:[1,.82,1.05,.79,.94,1],sx:[1,.93,.96,.92,1],delay:.064})
        patch('M295 140 Q317 125 357 134 L358 164 L313 177 L305 169 L300 163Z',paper,-183,0)
        paint('root','M290 145 Q305 136 313 169 L304 179 L295 169Z',[304,140,296,175,'#00E52912','#D8ED3A11','#00E32714'])
        skin(skirt,'M287 135 Q293 140 301 139 Q321 128 334 139 L330 140 Q348 128 357 148 C333 150 336 170 312 173 Q303 177 302 181 L301 171 Q301 169 290 155Z',
            [296,135,342,167,'#B3E43113','#F04526','#D21E0D','#FB4F23','#30FF7046'])
        detail(skirt,'M288 140 C306 167 327 125 345 138 C316 132 311 165 288 140Z M295 151 Q305 183 337 150 Q320 170 329 163 L306 173Z','#AF761009')
        let flecks=''
        for(let n=0;n<31;n++){
            const x=314+n*.65,y=150+Math.sin(n*2.63)*6
            flecks+='M'+[x,y]+' Q'+[341+n*.35,y-13,353+Math.sin(n)*3,144+Math.sin(n)*6]+' L'+[x+1,y+1.1]+'Z'
        }
        detail(skirt,flecks,'#57FF5726')
        detail(skirt,'M287 141 Q310 181 343 142 Q317 160 307 164 L314 160 Q301 164 287 141Z','#B2F7815F')
        detail(skirt,'M305 173 Q325 164 341 157 Q316 168 306 181 L307 176 L298 182Z','#C4E33C1D')
        strokes(s,skirt,'#FC7850',1.13,'M295 151 Q308 157 317 146 M326 151 Q345 136 353 146')
    },

    moplumpath(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('小驴长耳一竖，在雪里换了步，诗人迎风举起梅枝，笑着点了点头。','踏雪','举枝','回首',[.179,.45,.715])
        const paper='#E8F1F9',black='#403B3B',plum='#CE371F',blue='#273954'
        const snow=[254,154,250,173,'#756A6A','#B4A7A0','#E5E2E1','#716461']
        const coat=[291,99,323,158,'#142138','#3C5576','#2D344E','#5A7294','#1D2746']
        patch('M225 118 Q226 97 240 93 L239 108 L252 99 L252 106 L237 120Z',paper,-189,0)
        patch('M211 191 L231 160 L244 156 L252 160 L267 165 L264 188 L232 189Z M268 191 L281 163 L297 156 L301 162 L318 189 L306 189 L271 193Z',paper,-171,0)
        patch('M307 146 L315 144 L337 153 L345 152 L344 172 L319 162 L334 190 L317 188 L304 167 L299 162Z',paper,-193,0)
        patch('M235 29 L266 26 L291 39 Q280 56 261 57 L267 91 L264 101 L255.5 97 L249 76 L249 60 L234 58Z',paper,-194,0)
        patch('M270 89 L275 61 L311 62 L336 93 L334 105 L304 99 L300 92 L294 97 L281 93Z',paper,-167,0)
        patch('M303 106 Q350 110 351 132 L342 153 L306 146 L298 142 L302 120Z',paper,-189,0)
        const tail=part('tail',311,143,{r:[0,17,-18,-42,-17,9,-5,0]})
        line(tail,'M308 141 Q312 145 316 150','#7A6F6B',1.73)
        skin(tail,'M311 143 C319 147 319 160 330 155 Q340 151 344 168 C338 154 321 171 311 143Z','#00FFFFFF')
        strokes(s,tail,'#826D64',1.25,'M309 142 C324 168 332 149 341 163 M311 144 C323 171 331 152 342 165')
        strokes(s,tail,black,.67,'M311 143 Q320 162 331 157 Q338 154 343 165 M311 143 Q320 161 331 156 L341 157')
        const legs=[
            [stride(s,'farFront',[247,157],[232.5,165.3],[[0,220.8,185,0],[.15,230,187,8],[.34,248,187,10],[.466,257,184,2],[.65,247,175,-32],[.865,223,180,3],[1,220.8,185,0]]),
                'M250 154 Q245 161 247 165 Q238 164 232 168 L229 165 C232 160 239 162 245 156Z',
                'M231 163 C233 162 236 166 232 168 Q223 180 225 181 L223 180 L224 184 L220 184 Q222 176 231 163Z','M220 182 L225 183 L223 186 L217.5 188Z'],
            [stride(s,'farBack',[287,155],[290.8,171.2],[[0,276,189.4,0],[.18,289,189,8],[.35,302,188,13],[.48,309,180,-23],[.654,289,176,-34],[.85,270,183,-9],[1,276,189.4,0]]),
                'M282 157 L292 154 Q292 165 294 172 L288 173 Q283 167 282 157Z',
                'M288 169 Q293 166 294 172 Q289 175 282 183 L282 185 L281 184 L279 188 L274 188 Q280 179 288 169Z','M275 186 L281 187 L278 191 L272 191Z'],
            [stride(s,'front',[258,154.2],[248.1,174.3],[[0,260.8,184.7,0],[.13,251,176.7,9],[.296,232,180,-30],[.423,238,188,-21],[.62,252,188,-25],[.856,272,188,-27],[1,260.8,184.7,0]]),
                'M250 151 Q257 157 264 158 Q264 164 258 166 Q250 171 250 176 Q244 177 246 171 L247 169Z',
                'M245 174 Q248 168 250 175 Q252 181 256 181 L257 183 L258 182 L261 183 L260 186 Q254 188 253 185Z','M259 181 Q264 182 264 187 L258 186Z'],
            [stride(s,'back',[303,152],[314.2,168.6],[[0,326,186.5,0],[.127,322,177,-20],[.312,298,177,-29],[.488,286,188,-44],[.686,301,188,-39],[.868,319,188,-20],[1,326,186.5,0]]),
                'M295 157 Q298 150 308 151 Q308 162 316 167 Q318 172 313 171 C302 165 302 170 295 157Z',
                'M312 169 Q315 165 317 169 Q318 177 324 181 L323 183 L326 185 L323 187 Q319 184 317 178Z','M323 187 L325 182 Q329 184 329 189Z']
        ]
        for(const [[upper,lower,foot],thigh,shin,hoof] of legs) {
            skin(upper,thigh,snow,'#82716F',.33)
            skin(lower,shin,[232,167,232,185,'#554E4B','#AFA7A5','#E4DDDA'],black,.32)
            skin(foot,hoof,'#514744',black,.37)
            detail(foot,hoof,null,'#99887E',.42)
        }
        for(const [[upper,lower,foot],x,y,a,b,dir] of legs.map((item,i)=>[item[0],...[
            [232.5,165.3,220.8,185,-1],[290.8,171.2,276,189.4,-1],[248.1,174.3,260.8,184.7,1],[314.2,168.6,326,186.5,1]
        ][i]])){
            detail(lower,oval(x,y,2.16,1.92),[x,y-2,x,y+3,'#766C67','#5C534E','#AA9F99'])
            const k=(x+a)*.5,h=(y+b)*.5
            strokes(s,lower,'#67564C',.43,'M'+[x+dir,y+1]+' L'+[k+dir,h,k,h+2])
            strokes(s,lower,'#EFE7DD',.48,'M'+[x-dir,y+3]+' L'+[k-dir*1.6,h,k-dir*2,h-1])
            detail(lower,oval(k,h,.72),'#D7D4D2')
            strokes(s,foot,'#DDA89580',.57,'M'+[a-dir,b-.5]+' L'+[a,b+1,a+dir*.39,b+.6])
        }
        // Keep the rump in front of the far thigh and the tail root.
        // The planted body hides the top seams throughout the gait.
        const fur=[287,140,309,164,'#847B7A','#786B67','#AFA6A6','#CCC0BD']
        paint('root','M283 155 Q291 144 298 139 Q312 138 312 150 Q311 156 308 161 Q303 164 296 160 L290 164 Q285 164 283 155Z',fur)
        skin('root','M283 159 L285 144 L297 134 Q310 132 312 147 Q314 157 304 159 Q298 157 294 160 L286 164Z',fur)
        strokes(s,'root','#817473',.58,'M307 141 Q313 153 308 161 M294 161 Q300 154 303 156 M309 152 L309 155 M307 157 L306 154')
        wash(s,'root',paper,302,150,[[0,2,.86],[-5,-1,.67],[5,2,.84],[4,-4,.78],[-2,6,.66],[6,7,1.08]])
        skin('root','M244 146 L264 149 L267 161 Q257 169 247 163 Q241 160 244 146Z',
            [258,148,251,165,'#836F64','#AB9A90','#E5DEDA'])
        strokes(s,'root','#A8968D',.6,'M244 151 Q243 158 249 163 M249 154 L248 157 L250 156 M255 161 L257 155 M245 153 L248 156')
        wash(s,'root',paper,251,152,[[1,5,.95],[-2,-1,.69],[5,4,.78]])
        detail('root','M296 141 Q293 156 289 159 L287 158 L291 156 Q294 154 294 142Z M298 137 Q300 144 306 150 Q299 149 296 139Z','#B66F402E')
        skin('root','M262 151 L307 130 L303 155 L291 159 L279 163 L266 165Z','#00FFFFFF')
        paint('root','M242 155 Q249 162 261 157 L267 162 Q258 167 248 164Z',
            [253,154,253,166,'#00A99F98','#D6B3A6A3','#00E4E3E2'])
        skin('root','M262 154 Q279 150 291 161 L277 166 L266 168Z','#00FFFFFF')
        detail('root','M265 167 L275 161 L279 160 L281 163 L272 168 L265 168Z',black,'#EED8BC',.67)
        for(const [n,d] of [[0,'M227 117 Q226 110 239 95 Q239 101 229 118Z'],[1,'M229 118 C233 110 244 106 251 100 Q248 111 234 119Z']]){
            const j=part('ear'+n,229+n*3,118,{r:n?[0,7,-13,-24,-12,-4,0]:[0,-5,-14,4,-2,0],delay:n*.03})
            skin(j,d,[234,105,240,110,black,'#9C8E86','#DDAB91','#79675F'],black,.46)
            detail(j,n?'M233 117 L248 104 L240 114Z':'M229 116 L238 99 L232 108Z','#CC8E70')
        }
        const cape=part('cape',302,113,{r:[0,-6,-11,3,8,-1,-6,0],sy:[1,.91,.78,1,.82,1]})
        paint('root','M290 102 L304 103 Q314 119 327 118 L316 129 L308 145 L291 136Z',coat)
        skin(cape,'M292 100 Q312 117 319 115 C343 112 348 122 349 134 C331 125 331 146 325 146 Q309 140 292 141Z',coat)
        skin('root','M283 112 L301 104 L309 115 L302 132 L301 136 L291 139 L281 121Z',coat)
        detail(cape,'M301 117 C322 133 331 109 348 130 C323 118 320 136 301 117Z M301 127 Q322 132 331 130 L320 137 L300 132Z','#2A3252')
        strokes(s,cape,'#8291B3',.77,'M308 133 Q318 134 333 130 M310 118 Q336 123 345 122')
        wash(s,cape,paper,310,121,[[2,4,1],[5,3,.78],[10,3,1.56],[14,8,.56],[24,2,.9],[30,-1,1.1],[16,-3,1.8],[13,17,.68],[29,7,1]])
        const head=part('hat',295,90,{r:[0,-7,3,8,-4,-9,2,0],y:[0,.45,-.69,.36,0]})
        const tie=part('tie',302,84,{r:[0,12,-18,-32,-4,9,0],delay:.091},head)
        skin(tie,'M302 84 Q315 94 324 94 L333 100 L320 99 L322 102 Q305 98 302 84Z','#00FFFFFF')
        strokes(s,tie,'#B84C2E',.75,'M302 84 C309 103 323 89 332 99 M303 86 Q310 97 319 101')
        skin(head,'M279 65 C292 62 305 69 310 66 Q318 82 321 91 L305 84 Q299 87 301 92 L286 92 L288 86 L278 88 L286 82 Q287 79 290 76Z','#00FFFFFF')
        detail(head,'M279 65 Q297 78 320 90 Q315 78 303 72Z','#514B4D')
        detail(head,'M285 81 Q289 69 300 74 C306 76 303 85 298 85 L299 90 L287 91 L288 84Z',
            [285,79,301,85,'#FFE4C5','#F7C8A6','#EAAB8A'],black,.24)
        detail(head,'M296 74 Q305 81 294 84 Q305 85 309 82 L308 78Z M287 82 L279 88 L289 85Z',black)
        strokes(s,head,black,.46,'M292 77 Q294 76 296 78 M287 80 Q290 82 292 79 M285 80 L287 79 L288 78')
        detail(head,'M279 65 C292 64 315 71 320 90 Q299 73 279 65Z M303 69 L309 67 L310 73Z',
            [297,69,295,73,paper,'#A4ACBD','#4E4C53'],black,.38)
        detail(head,oval(299.6,81.6,1.91,1.12),'#E5A787',black,.41)
        detail(head,'M290 78 L285 79 L286 78 Q289 76 291 78Z M286 82 Q292 82 291 80 Q287 84 285 81Z M289 81 L291 80 L290 83Z',black)
        strokes(s,head,black,.33,'M285 83 L278 87 L286 84 M281 87 L288 84 M292 76 Q295 75 297 76 M297 84 Q302 88 304 80')
        strokes(s,head,paper,.9,'M285 66 Q299 65 310 71 M301 68 L309 69')
        const stem=part('plum',260,90,{r:[0,-8,-4,7,14,5,-7,0],y:[0,1,-1,-3,0,1,0]})
        skin(stem,'M237 56 L246 34 L262 30 L258 43 L287 38 L280 46 L268 49 L260 66 L259 72 L265 87 L261 95 L254 83 L251 73 L248 61Z','#00FFFFFF')
        detail(stem,'M260 94 L254 81 Q252 76 258 74 L264 88Z','#F2C3A6',black,.38)
        strokes(s,stem,black,1.06,'M258 82 L256 70 L250 67 L253 62 L249 56 L239 56 M253 62 L258 53 L264 49 L284 40')
        strokes(s,stem,black,.36,'M239 56 L240 51 M240 56 Q247 47 261 31 M257 68 L261 62 M246 48 L247 39 M259 77 Q254 73 254 79 M254 79 Q256 77 258 80')
        for(const [x,y,r] of [[261,52,1.88],[273,44,1.42],[268,47,.94],[240,51,.78],[256,38,.88],[282,42,.96],[259,66,.79],[249,45,.97],[258,55,.65]]){
            let p=''
            for(let i=0;i<5;i++)p+=oval(x+1.55*r*Math.cos(1.26*i),y+1.55*r*Math.sin(1.26*i),r)
            detail(stem,p,plum,'#851B13',.23)
            detail(stem,oval(x,y,r*.62),'#FCC766')
        }
        skin('root','M255 99 L258 91 L260 92 L264.3 86 L269 91 L280 93 L287 90 L299 90 L307 100 L302 117 L265 114 L263 106Z','#00FFFFFF')
        detail('root','M256 99 Q258 88 259 94 L264 86 L267 91 L260 105Z','#EBDDCF',blue,.57)
        detail('root','M256 107 L266 88 L272 94 L287 89 L299 90 Q308 94 315 114 L302 124 L287 119 L280 112 L276 108 L268 116 L262 112Z',coat)
        detail('root','M277 100 L288 89 L299 88 L296 92Z','#A95134',blue,.43)
        detail('root','M264 91 Q265 99 272 101 L274 111 L277 107 L280 111 Q281 99 290 98 Q298 97 292 113 Q306 120 311 138 L303 136 L286 117 L276 107 L260 112 L258 105Z','#6475869C')
        detail('root','M269 95 L266 109 L273 99 L276 115 L283 98 L274 102Z M297 92 Q290 95 287 111 L298 105 L300 109 L292 108 L306 126 L295 104 L305 104Z','#AC182238')
        strokes(s,'root','#69758C',.73,'M299 100 L282 107 L301 103 M291 97 L294 96 M300 130 Q310 135 316 130 M267 95 L267 104 L270 103')
        strokes(s,'root',paper,.7,'M283 95 L290 90 L298 89')
        wash(s,'root',paper,287,96,[[3,-1,.73],[5,6,1.13],[12,4,.76],[8,9,1.18],[-21,-2,.87],[-20,4,.53],[-9,0,.75]])
    },

    moseine(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('金网兜住夜色，铅坠入水，渔人两臂一收一展，水珠跟着弧线飞起。','拢网','入水','展臂',[.245,.412,.751])
        const field='#060E16',gold='#EBB463',amber='#E9C082',tan='#DE9960',ink='#231A18',white='#F7E8C6'
        patch('M159 62 L215 56 L250 94 L255 105 L258 120 L255 133 L251 153 L220 144 L158 107Z',field,-148,0)
        patch('M245 103 L254 86 L285 89 L286 79 L313 79 L327 96 L353 102 L356 140 L337 150 L316 145 L301 123 L292 121 L287 113 L259 127 L247 117Z',field,-223,0)
        patch('M252 111 L270 118 L272 127 L255 128Z M284 105 L296 104 L294 117 L283 115Z',field,-207,0)
        patch('M159 70 L174 76 L184 120 L215 134 L216 145 Q159 127 159 92Z',field,-131,0)
        patch('M143 68 L159 68 L159 119 L143 119Z','#C3060E16',-132,0)
        const turning=[0,1,-5,-10,-13,-8,3,8,6,2,0]
        const waist=part('fisher',298,123,{r:turning})
        const gaze=part('gaze',304,99,{r:[0,-4,-10,-12,-17,-7,0,1,2,0,0]},waist)
        const cape=part('straw',302,103,{r:[0,2,-4,3,-9,2,7,0],sx:[1,.85,.78,.94,.83,.92,1],delay:.036},waist)
        const cast=part('cast',291,102,{r:[0,1,-9,-20,-28,-21,-5,25,23,11,0]},waist)
        const release=part('elbow',279,100,{r:[0,4,8,2,18,33,35,31,5,-7,0]},cast)
        const palm=part('hand',264,96,{r:[0,7,21,29,19,-33,-8,0]},release)
        // The tether is solved between two moving points, the net knot and
        // the fingers. The ready-to-play tracks never run trigonometry per knot.
        const shoulder=[0,-3,-14,-24,-32,-37,-41,-42,-27,-7,0]
        const forearm=[0,9,4,6,13,22,43,68,47,15,0]
        const arm=part('pull',296,108,{r:shoulder},waist)
        const hand=part('fist',283.7,109.4,{r:forearm},arm)
        const cx=[0,-1,-1,-1,-2,0,3,8,12,8,0],cy=[0,6,20,34,47,51,39,16,1,-5,0]
        const net=part('knot',250,99,{x:cx,y:cy})
        const hoop=part('net',250,99,{r:[0,-10,-23,-32,-33,-25,-41,-44,-28,1,0],
             sx:[1,.96,.93,.87,.83,.61,.42,.26,.49,.82,1],sy:[1,.96,.97,.89,.61,.48,.74,.69,.63,.89,1]},net)
        const rotate=([x,y],u,v,r)=>{
            const t=r*Math.PI/180,c=Math.cos(t),d=Math.sin(t)
            return [u+(x-u)*c-(y-v)*d,v+(x-u)*d+(y-v)*c]
        }
        const points=cx.map((x,i)=>{
            const [X,Y]=rotate(rotate(rotate([264,107],283.7,109.4,forearm[i]),296,108,shoulder[i]),298,123,turning[i])
            const dx=X-250-x,dy=Y-99-cy[i]
            return [Math.atan2(dy,dx)*180/Math.PI,Math.hypot(dx,dy)/17]
        })
        const rope=part('rope',250,99,{r:points.map(p=>p[0]),sx:points.map(p=>p[1]),sy:[1,.5,.46,.37,.32,.45,.8,1.1,1,.73,1]},net)
        line(rope,'M250 99 Q261 104 267 99 M250 99 Q254 99 257 104 Q262 109 267 99','#CB9053',.26)
        const draw='M250 99 C229 97 221 67 196 66 Q164 67 162.3 95 Q163 104 172 105 C180 113 199 125 217 130 L235 137 Q220 114 250 99Z'
        skin(hoop,draw,'#23D29949')
        // Two curved sheets folded over a common weighted edge.
        for(let n=0;n<2;n++){
            const cubic=(a,b,c,d,t)=>a*(1-t)**3+3*b*t*(1-t)**2+3*c*t*t*(1-t)+d*t**3
            const edge=t=>n?[cubic(172,191,207,235,t),cubic(105,119,128,136,t)]:[cubic(196,162,156,172,t),cubic(66,66,99,105,t)]
            const warp=(u,v)=>{
                const [x,y]=edge(v)
                return [cubic(250,231-7*v,222-21*n+26*v*n,x,u),cubic(99,95+v*6,53+24*n+v*(n?37:21),y,u)]
            }
            let mesh='',weights=''
            for(let i=0;i<=10;i++){
                const a=i/10,b=warp(1,a)
                mesh+='M250 99 C'+[231-7*a,95+a*6,222-21*n+26*a*n,53+24*n+a*(n?37:21),...b]
                weights+=oval(...b,1.45,1.13)
                if(i===0||i===10)continue
                const p=warp(a,0),q=warp(a,.5),r=warp(a,1)
                mesh+='M'+p+' Q'+[2*q[0]-(p[0]+r[0])/2,2*q[1]-(p[1]+r[1])/2,...r]
            }
            const edgePath=n?'M172 105 Q199 125 235 136':'M196 66 C162 66 156 99 172 105'
            strokes(s,hoop,'#ADE3B36A',.36,mesh)
            strokes(s,hoop,gold,.58,weights,edgePath)
        }
        strokes(s,hoop,amber,.95,'M171 105 Q193 74 225 92 L250 99 M250 99 C219 91 224 72 195 66')
        for(let i=0;i<2;i++){
            const wake=part('wake'+i,213,177,{sx:[.31,.44,.73,1,1.33,1.6,1.38],sy:[1,.86,.93,1],
                a:[[0,0],[.298,0],[.446,1],[.596,.55],[.75,0],[1,0]],delay:i*.062})
            line(wake,'M174 177 Q207 173 229 177 Q211 180 185 178 M206 180 L233 179 M192 175 L203 174','#ABF8C874',.61)
            line(wake,'M184 178 L217 177 M219 175 L236 175 M196 181 L212 181',white,.43)
        }
        for(let i=0;i<5;i++){
            const splash=part('castoff'+i,188+10*i,175,{x:[0,-3,-11,-17],y:[[0,0],[.3,0],[.48,-12-i],[.635,0],[1,0]],
                a:[[0,0],[.302,0],[.43,1],[.62,0],[1,0]],delay:i*.024})
            paint(splash,oval(189+i*10,175,1.07,.79)+oval(187+i*10,173,.61)+oval(186+i*10,174,.31),white)
        }
        let beads=''
        for(let k=0;k<19;k++){
            const x=170+3.4*k+Math.sin(k*2)*4,y=107+k*2.2+Math.sin(k)*2.76
            beads+=oval(x,y,k%4?.39:.74)
        }
        paint(hoop,beads,'#D7F8DCBC')
        const linen=[281,98,297,110,'#9E8E79','#413730','#4D4338','#171717']
        paint('root','M292 114 L308 119 L308 125 L296 123Z',linen)
        line('root','M294 122 L302 122','#B68E5D',.68)
        skin(waist,'M292 98 L303 97 Q311 103 306 110 L303 124 L294 124 L289 112Z',linen)
        detail(waist,'M293 114 L296 119 L304 121 L299 122 L294 119Z',amber)
        skin(gaze,'M290 83 L304 84 L311 83 L320 99 L311 97 L304 101 L298 100 L298 96 L292 96 L298 90Z','#00FFFFFF')
        detail(gaze,'M296 94 L297 88 Q303 85 307 94 L305 99 L299 101 L299 96Z',tan,amber,.3)
        detail(gaze,'M292 98 L297 94 L299 96Z M301 88 Q304 95 298 97 Q302 97 306 90 L313 95 L309 100 L304 95Z',ink)
        detail(gaze,'M290 84 L310 83 L319 99 Q301 94 290 84Z',[303,84,302,94,white,gold,ink],amber,.46)
        strokes(s,gaze,ink,.44,'M299 90 L301 91 M296 93 L299 93 M302 95 Q304 96 304 93')
        strokes(s,gaze,'#F5CE86',.48,'M293 85 L308 84 L300 88 M307 84 L316 95 M311 89 L303 87 M306 86 L309 83')
        detail(gaze,'M292 97 L297 93 L300 95 L294 97 L297 95Z','#4C382B')
        strokes(s,gaze,white,.51,'M290 84 L310 83 L313 90 M293 85 Q309 87 319 99')
        skin(cast,'M279 97 Q288 101 297 98 L293 106 L278 105Z',linen)
        skin(release,'M262 95 Q270 96 280 98 L280 103 L263 97Z',tan)
        skin(palm,'M254 94 L257 90 L264.8 94 L265 98 L260 99Z','#00FFFFFF')
        detail(palm,'M259 93 L265 94 L265 97 L259 97Z',tan)
        strokes(s,palm,tan,.67,'M256 90.8 Q260 92 261 95 M255 94 L261 94 M256 96 L261 95 M258 98 L261 96')
        skin(arm,'M282 105 L299 103 L304 111 L286 115Z',linen)
        skin(hand,'M265 105 L284 107 L286 112 L264 108Z',[270,105,270,111,'#EDC28E',tan,'#854523'])
        skin(hand,'M260 103 L268 105 L267 109 L258 110Z','#00FFFFFF')
        detail(hand,'M262 106 L264 104 L269 106 L268 109 L264 109 L261 108Z',tan)
        strokes(s,hand,tan,.56,'M263 106 L258 107 M264 109 L260 110 M265 106 L262 104 M259 106 L266 108')
        for(const [j,x,y] of [[cast,281,101],[arm,286,110]]){
            detail(j,'M'+[x-2,y-4]+' Q'+[x+1,y,x-2,y+4]+' Q'+[x+4,y+6,x+1,y-3]+'Z',white)
            strokes(s,j,amber,.55,'M'+[x,y-3]+' L'+[x+1,y+2])
        }
        strokes(s,cast,'#B39276',.57,'M285 101 L290 103 L287 101 M278 98 L287 100 M282 98 L288 100')
        strokes(s,arm,'#B39D84',.63,'M290 111 L296 113 L293 107 L298 110 M289 109 L294 112 M287 105 L294 106')
        strokes(s,hand,'#F6C481',.59,'M262 105 L274 106 M270 106 L280 109 M260 109 L263 108 M265 106 L261 110')
        strokes(s,release,'#FEDEAF',.53,'M264 95 L273 99')
        const slack=part('slack',265,107,{r:[0,-12,2,0,14,-8,3,0],sy:[1,.91,.65,.51,.73,.68,1]},hand)
        line(slack,'M265 107 C259 117 275 122 267 125 C258 126 264 120 265 117 Q270 109 265 107','#D3AE74',.29)
        skin(cape,'M291 101 Q305 96 314 102 C325 110 340 103 346 116 L337 115 Q352 119 354 136 L351 130 L342 134 L336 133 L331 143 L327 140 L330 146 L319 138 L311 130 L302 114Z',
            [309,101,331,138,'#65421D','#D99B42','#885024','#382614','#D89B51'])
        let rush=''
        for(let i=0;i<33;i++){
            const x=301+i*.59,y=99+i*.3
            rush+='M'+[x,y]+' Q'+[x+8,y+15,x+31+Math.sin(i)*4,y+11+Math.cos(i*2)*4]
            if(i%2===0)rush+='M'+[x+3,y+12]+' L'+[x+23,y+32+Math.sin(i*4)*5]
        }
        detail(cape,'M299 103 Q313 121 340 113 Q317 117 306 110 Q328 117 320 115Z M311 116 L339 134 L322 119 L333 123 L315 113Z','#B3563119')
        strokes(s,cape,'#D2C99757',.81,rush)
        strokes(s,cape,white,.63,'M294 101 Q305 98 319 105 M301 100 Q320 108 338 108 M309 102 L325 107')
    },

    molutist(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('乐师微微颔首，左手沿品位换指，右手轮指轻拂，绸带随着余韵摇曳。','轮指','换把','颔首',[.172,.436,.694])
        const paper='#FFDEB8',skinTone='#FFE2C1',pink='#DF8168',ink='#32201D',rose='#CC4539',gold='#D1994D'
        const hand=[281,127,280,137,'#EDB591','#FFE0BF','#FFDABA','#D8916A']
        const face=[269,70,284,78,'#FFEDD2','#FACDB1','#FECEAE','#E8A27E']
        patch('M261 83 Q265 42 281 41 L297 40 Q307 42 301 58 L298 81 L287 85 L282 90 L269 86Z',paper,-176,0)
        patch('M314 65 L318 64 L331 90 L327 101 L318 98Z',paper,-173,0)
        patch('M308 80 L313 82 L320 106 L307 104 L308 93Z',paper,-196,0)
        const head=part('nod',275.6,86.9,{r:[0,4,-4,1,-9,-5,-13,-8,2,0],y:[0,-1,0,2,.3,1.6,-.1,0]})
        const jewel=part('pendant',296,69,{r:[0,-11,6,14,-4,16,19,2,0],delay:.063},head)
        const ribbon=part('streamer',315.4,64,{r:[0,-21,7,-17,13,-18,1,0],sx:[1,.74,1.14,.86,1.18,.91,1]})
        const curl=part('curl',321,86,{r:[0,18,-12,23,-8,-19,0],delay:.093},ribbon)
        line(ribbon,'M315 63 C319 68 315 78 321 86','#BC3725',.71)
        skin(ribbon,'M315 63 C322 67 316 82 323 86 L320 86 C315 82 317 67 315 63Z',rose)
        line(curl,'M320 84 Q330 89 325 96','#C4533D',1.14)
        skin(curl,'M319 83 C332 87 323 92 328 96 L325 96 L323 98 Q327 91 320 86Z',
            [320,87,328,95,'#C94437','#F1996F',rose])
        strokes(s,curl,rose,.61,'M320 85 Q330 87 327 94')
        paint('root','M269 90 L272 79 L281 78 L280 92Z',[274,81,274,93,'#8E4026','#F6C297','#00FFE2BC'])
        skin(head,'M265 82 Q264 77 267 73 Q266 60 274 55 L268 57 L276 52 C272 43 284 40 289 46 C296 39 311 49 298 58 Q302 61 297 69 Q294 80 284 81 L282 87 L279 82 Q269 90 267 80Z','#00FFFFFF')
        const locks=[268,62,298,74,'#79533A','#3B281D','#271A14','#604539','#261913']
        detail(head,'M267 74 Q266 57 282 56 C301 54 300 73 290 80 Q284 83 278 76Z',locks)
        detail(head,'M267.5 75 C268 55 285 65 285 76 Q283 79 278 83 Q266 91 267.5 75Z',face,'#884332',.32)
        detail(head,'M268 73 L268 68 Q270 63 277 65 Q283 64 285 76 Q284 67 284 62 L274 61Z',locks)
        detail(head,oval(284,78,1.75,1.6),skinTone,pink,.42)
        strokes(s,head,'#B79164',.42,'M274 59 Q267 61 267 68 M269 67 Q269 69 266 73 Q264 75 265 81 M281 62 Q292 64 294 69 M280 62 Q286 59 293 61')
        const loops='M284 55 C271 58 277 37 287 49 Q288 55 286 57 C304 63 305 35 290 49 L287 54Z'
        detail(head,loops,null,ink,4.24)
        detail(head,loops,null,'#855D41',.5)
        strokes(s,head,ink,.55,'M269 69 Q270 69 272 71 M276 72 Q279 71 281 73 M269 72 L272 73 M275 75 Q277 74 280 75')
        detail(head,oval(270.5,72.6,.62)+oval(277,75,.71),ink)
        strokes(s,head,'#A45544',.39,'M271 74 L270.4 78 L272 78 M270 80 L273 81')
        detail(head,'M269.6 80 Q271 79 274 81.4 Q271 82.5 269.6 80Z',rose)
        for(const [x,y,r,c] of [[279,54,1.3,skinTone],[287,55,2.42,pink],[294,63,1.6,skinTone]]){
            let petals=''
            for(let n=0;n<6;n++)petals+=oval(x+Math.cos(n*1.048)*r*1.57,y+Math.sin(n*1.048)*r*1.37,r*1.31,r)
            detail(head,petals,c,'#BF5440',.38)
            detail(head,oval(x,y,r),gold,skinTone,.6)
        }
        detail(head,oval(283,82.7,.66,1.38),'#55896C',gold,.37)
        const lids=part('blink',274,74,{a:[[0,0],[.308,0],[.344,1],[.368,0],[.641,0],[.68,.97],[.707,.27],[.72,0],[1,0]]},head)
        paint(lids,oval(270.4,72.7,1.6,1.25)+oval(277.3,75,2.64,1.35),'#FED1AA')
        line(lids,'M269 72.6 Q270 73.5 272 73 M275 75 Q277 76.2 280 75.5','#6D4232',.45)
        skin(jewel,'M294 68 L297.7 69 L296.2 80 L293.5 79Z','#00FFFFFF')
        strokes(s,jewel,gold,.46,'M295 68 L296 78 M294 69 L294 76')
        detail(jewel,oval(296,78,1)+oval(294,75,.67),gold)
        const leftarm=part('left',313.8,110,{r:[0,-3,3,14,4,12,0,-9,-6,0],sy:[1,.9,1.2,1.24,.96,1.13,.8,.93,1]})
        const leftpalm=part('fret',312,95,{r:[0,-6,-9,-4,-10,6,4,0]},leftarm)
        paint('root','M304 84 L307 81 L307.5 96 L305 102 L296 95Z',[296,97,305,82,'#EABC60','#D49140','#F4C06E'])
        paint('root','M308 82 L306 105 L307 105 L308.4 87Z','#844516')
        strokes(s,'root','#834A21',.6,'M300 82 L307 84')
        for(let n=0;n<4;n++){
            line('root','M'+[303.7+n*.78,80.3]+' L'+[297+n*.96,100.31],'#81501F',.17)
            const fx=302.5-n*1.5,fy=83.9+n*3.38
            line('root','M'+[fx,fy]+' L'+[fx+6.9,fy+1.6],'#A15C2D',.82)
        }
        skin(leftarm,'M311 111 L311 98 L309 93 L314 92 Q318 105 316 112Z',
            [311,100,316,99,'#EDAF8A','#FFE2BD','#F3BE99'],'#99563D',.31)
        paint(leftpalm,'M307 85 C312 84 316 95 314 99 Q311 96 307 93Z',
            [307,89,314,90,'#F2BC9A','#FFD1AC','#FCE4BC'])
        skin(leftpalm,'M307 85 Q311 84 314 91 L315 96 L311 98 L308 92Z',skinTone,'#93533A',.25)
        for(let f=0;f<3;f++){
            const x=309,y=85.5+f*3.5
            const j=part('finger'+f,x,y,{r:[0,-4,11,-8,2,8,-4,0],delay:f*.043},leftpalm)
            const d='M'+[x+2,y+2]+' Q'+[x-.5,y-1,x-6+Math.cos(f*2),y-.74]
            line(j,d,'#AE6845',2.18)
            line(j,d,'#FFD8B7',1.65)
        }
        paint(leftpalm,'M310 85.8 L313 90 L314 96 Q312 97 307.6 91.5 Q312 92 308 89 Q312 89 310 85.8Z',
            [309,86,313,94,'#E9B392','#FFDABE','#FFDCBE'])
        skin('root','M309 107 L311 107 Q311 117 314 120 L317 107 L320 112 L318 123 L314 129 L309 124Z','#00FFFFFF')
        detail('root','M309 106 L311 106 L314 118 L318 106 L320 109 L314 126Z','#FAE1BE',gold,.41)
        // Rebuild the soundboard under the moving wrist so the four strings
        // run uninterrupted all the way to the bridge.
        paint('root','M269 128 L274 128 L276 125 L293 124 L295 137 L286 139 L282 135 L268 135Z',
            [272,127,295,136,'#CB6756','#ECC063','#E8B159','#F3C469'])
        line('root','M277 121 Q272 128 272 136','#6E3424',.73)
        for(let k=0;k<4;k++){
            const j=part('string'+k,290,129,{x:t=>.21*Math.sin(62.832*t)*Math.sin(Math.PI*t)**2,delay:k*.024})
            line(j,'M'+[290.3+k*1.3,116]+' L'+[284.3+1.42*k,145.3],'#7E451C',.21)
        }
        const pluck=part('pluck',267,131,{r:[0,-5,-11,-7,5,8,-4,-9,2,8,-4,0],x:[0,.8,-.5,1,-.7,.4,0]})
        const wrist=part('wrist',278,131,{r:[0,-8,3,16,-9,-4,8,-7,-13,6,2,0]},pluck)
        skin(pluck,'M267 128.7 Q272 128 281 128.2 L280 134 L267 134.9Z',hand,'#AE6A4E',.32)
        skin(wrist,'M277 129 Q282 126 286 128 L287 134 L283 136 L277 134Z',hand)
        for(const [k,x,y,d] of [[0,284,129,'M283 128.1 Q288 126 292.4 131 Q288 129.5 283 130Z'],
            [1,284,131,'M283 129.4 Q289 129 293.4 135 Q288 132 283 132Z'],
            [2,283,133,'M282 132.7 Q287 132 289 138 L282 135Z']]){
            const j=part('pluck'+k,x,y,{r:t=>16*Math.sin(43.982*t)*Math.sin(3.142*t),delay:.029*k},wrist)
            skin(j,d,skinTone,'#A4593A',.32)
        }
        skin('root','M264 129 L269 127 L267 135 L263 138Z',skinTone,gold,.3)
    },

    modiabolo(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('两支竹竿迎住空竹，松绳一沉，艺人错手绷紧弦，把红轮高高送起。','入弦','提轮','腾空',[.258,.445,.741])
        const paper='#FBF0D9',black='#402719',sun='#FFCE54',warm='#AF571A',silk='#335035'
        const skinTone=[212,86,215,91,'#FDD7A4','#FFC691','#D39860']
        const cotton=[230,86,245,99,'#FBF2D9','#D3B89B','#F8F4E4','#B19176']
        const schedule=[
            // timing, shoulders, elbows, wrists, landing position and bend
            [0,0,0,0,0,0,0,.5,0],[.102,-3,1,-6,5,3,-4,.463,.14],
            [.207,-8,5,-7,6,-4,-7,.403,.83],[.274,-13,7,-12,8,12,-14,.433,1],
            [.363,-9,4,-5,-2,12,-9,.483,1],[.449,2,-3,8,-8,-15,18,.369,1],
            [.52,8,-9,5,-8,-17,16,.387,.68],[.647,4,-4,-4,-3,-10,8,.49,.26],
            [.771,1,-1,2,2,-11,-9,.51,.08],[.881,2,2,4,1,-3,1,.51,.04],[1,0,0,0,0,0,0,.5,0]
        ]
        const angles=index=>schedule.map(q=>[q[0],q[index]])
        const turn=([x,y],[u,v],r)=>{
            const c=Math.cos(r*Math.PI/180),d=Math.sin(r*Math.PI/180)
            return [u+c*(x-u)-d*(y-v),v+d*(x-u)+c*(y-v)]
        }
        const tips=[[[271,90],[238.5,93],[214.5,83],[220.9,60.6]],[[298,98],[325,106],[345.8,93],[340.6,70.5]]]
        const positions=schedule.map(q=>{
            const [a,b]=tips.map(([s,e,w,p],n)=>turn(turn(turn(p,w,q[5+n]),e,q[3+n]),s,q[1+n]))
            const x=a[0]+q[7]*(b[0]-a[0])
            let hi=160,lo=Math.max(a[1],b[1])
            for(let n=0;n<16;n++){
                const h=(hi+lo)/2
                if(Math.hypot(x-a[0],h-a[1])+Math.hypot(x-b[0],h-b[1])>134)hi=h
                else lo=h
            }
            const y=hi+(1-q[8])*(q[0]===0||q[0]===1?93-hi:1)
            const middle=[x,y],link=(p,m,t)=>[p[0]*(1-t)+t*m[0],p[1]*(1-t)+t*m[1]+(1-q[8])*t*(1-t)*(m[1]-p[1])]
            return [a,link(a,middle,.25),link(a,middle,.5),link(a,middle,.75),middle,
                link(b,middle,.75),link(b,middle,.5),link(b,middle,.25),b]
        })
        patch('M207 31 L264 30 L279 54 L314 46 L334 61 L336 65 L344 63 L355 102 L321 116 L302 112 L300 107 L287 86 L282 81 L268 95 L256 115 L220 96 L205 91Z',paper,-161,0)
        patch('M231 89 Q244 83 258 107 L269 103 Q242 123 238 107Z M311 109 Q323 126 343 107 L328 99Z',paper,-144,0)
        patch('M295 126 Q331 118 353 132 L351 148 L325 160 L302 145Z',paper,-180,0)
        patch('M300 109 L335 108 L329 121 L303 121Z M231 101 L248 98 L264 108 L262 114 L236 112Z',paper,-205,0)
        const head=part('look',293.3,81.6,{r:[0,-5,-16,-23,-13,-5,8,13,6,0],y:[0,.6,1.3,-.61,0]})
        const bow=part('bow',305.7,58.2,{r:[0,12,-7,9,-11,2,0],delay:.054},head)
        const belt=part('belt',296,128,{r:[0,5,-8,-14,-6,3,-5,0],sy:[1,.68,1.2,.98,1.08,1]})
        skin(belt,'M292 124 Q299 126 306 133 Q349 115 350 143 L336 144 Q329 133 319 138 L330 156 Q303 146 292 124Z','#00FFFFFF')
        detail(belt,'M292 125 C317 153 324 111 350 142 Q339 147 335 138 C318 125 314 154 292 125Z',
            [298,134,348,138,silk,'#507B4B','#97AC6A',silk])
        detail(belt,'M293 126 Q303 141 314 140 Q327 141 330 156 Q325 145 314 145 Q299 144 293 126Z','#647B40')
        const robe=[275,79,288,114,'#FFD465','#F5A917','#D18412']
        paint('root','M263 90 L271 80 Q281 78 288 85 L296 84 L303 93 L299 118 L277 120 L270 105Z',robe)
        skin('root','M269 80 L282 78 L295 80 L301 87 Q310 102 299 119 L271 119 L267 105Z',robe)
        detail('root','M282 78 L288 83 L293 89 L298 80 L296 94 L290 97Z',paper,black,.49)
        detail('root','M273 118 Q290 102 296 92 L301 86 L299 97 Q294 108 273 118Z',sun,black,.58)
        strokes(s,'root',black,.8,'M272 114 L283 108 L278 113 M277 118 L289 116 L295 110 M284 80 L289 89 L290 93')
        paint('root','M273 90.3 Q287 93.3 300 91.1 L299 93 Q284 95.7 273 92Z',
            [273,90,300,91,'#00FBBC28','#DFFCBE2A','#AFEC9B1A','#00FAB62E'])
        detail('root','M270 96 L279 93 L274 104 L280 100 L276 108 L272 105Z M294 84 Q299 96 283 113 Q302 98 298 86Z M273 113 L291 101 L278 105Z','#B47D3412')
        detail('root','M289 110 L296 98 L299 110 L294 107 L290 115 L297 114 L292 118Z','#FFD574')
        paint('root','M283 83 L288 76 L296 77 L293 88Z','#E5B079')
        skin(bow,'M304 56 Q311 68 326 61 L330 66 L317 68 L321 76 Q309 74 304 56Z','#00FFFFFF')
        strokes(s,bow,'#CA3F20',1.19,'M305 59 C316 76 317 56 328 66 M306 61 C307 68 318 66 319 74')
        skin(head,'M281 57 Q287 49 303 55 C302 50 312 49 314 55 L308 62 Q310 78 299 80 L296 79 L293 87 L289 80 Q279 78 283 65Z','#00FFFFFF')
        detail(head,'M284 64 L289 57 L302 60 L305 72 L298 77 L294 85 L288 79 C282 79 281 70 284 64Z',
            [283,65,301,78,'#FFE6BB','#F6C596','#E28E5F'],black,.39)
        detail(head,'M283 62 C286 51 296 54 303 56 C303 50 313 49 313 58 Q312 63 307 60 Q312 76 298 78 L303 69 L296 71 Q301 56 290 58Z',black)
        strokes(s,head,black,.62,'M284 58 Q285 53 291 56 M286 56 L293 53 M307 61 Q316 57 312 54')
        detail(head,'M284 70 Q289 73 292 70 Q285 80 284 70Z',black,black,.39)
        detail(head,'M284 70 L291 71 L286 72Z',paper)
        detail(head,oval(287,74,.93,.59),'#EF6339')
        detail(head,oval(286,64.5,.83,1.12)+oval(292,66.6,1.44,1.2),paper,black,.41)
        detail(head,oval(285.8,64.6,.54,.82)+oval(291.5,66.7,.71,.78),black)
        strokes(s,head,black,.56,'M289 63 Q292 60 295 64 M285 62 L287 61 M284 68 L286 68')
        strokes(s,head,'#FFCC83',.68,'M287 69 L290 67 M298 65 Q296 60 293 59')
        detail(head,'M287 57 Q293 50 300 59 L296 57 Q289 58 287 61Z M302 65 L297 69 L300 63 L298 61Z','#5C3C27')
        detail(head,oval(300.6,71,1.72,1.51),'#EBA670',black,.38)
        for(const [n,[p,e,w,t]] of tips.entries()){
            const side=n?'right':'left'
            const sleeve=part(side,...p,{r:angles(1+n)})
            const arm=part(side+'Forearm',...e,{r:angles(3+n)},sleeve)
            const grip=part(side+'Stick',...w,{r:angles(5+n)},arm)
            const [x,y]=w
            skin(sleeve,n?'M297 88 Q308 97 321 99 L320 116 Q311 120 295 113Z':
                'M241 88 C257 91 267 73 280 82 L271 104 Q261 105 257 112 Q249 113 242 106Z',robe,black,.62)
            strokes(s,sleeve,black,1.15,n?'M305 99 L301 109 L302 112 M308 109 L317 103':'M247 90 L253 93 L256 102 M250 109 Q258 114 266 100 M272 96 L269 104')
            detail(sleeve,n?'M302 94 Q302 113 310 106 L305 112 L313 110 L315 107 L316 114 Q307 117 300 110Z':
                'M248 93 Q254 94 259 100 L262 100 L260 106 L270 99 Q256 116 249 108Z','#A593440F')
            strokes(s,sleeve,warm,.52,n?'M307 102 L313 101 M303 106 L306 102':'M256 83 L249 88 M254 96 L261 100')
            skin(arm,n?'M323 102 L345 92 L346 99 Q327 111 321 111Z':'M212 88 L216 82 Q218 87 239 90 L242 100 Q231 98 212 88Z',
                n?[335,96,339,103,'#FFDDAB','#E9A16D']:skinTone,'#7C4729',.35)
            skin(sleeve,n?'M316 110 Q318 94 329 100 L325 105 L323 114 L329 111 Q318 126 316 110Z':
                'M235 87 C249 82 257 103 243 108 L235 105 L234 98 L239 101Z',cotton,black,.5)
            strokes(s,sleeve,'#715B44',.89,n?'M326 101 L322 113 L328 110 M318 116 Q321 119 324 115':'M235 99 L241 102 L237 91 M244 91 L248 101 L244 105')
            const stick='M'+t+' L'+[x+(x-t[0])*.31,y+(y-t[1])*.31]
            line(grip,stick,black,2.06)
            line(grip,stick,'#B16A2C',1.26)
            line(grip,stick,'#FCCA7C',.36)
            const handPath=n?'M340 98 L342 91 Q350 82 349 95 L347 98Z':'M220 89 L214 86 Q208 87 211 79 L213 77 L218 81Z'
            skin(grip,handPath,'#F3BA82',black,.41)
            for(let k=0;k<4;k++){
                const a=x+(n?.25:-.05),b=y-3+k*1.93
                const d='M'+[a,b]+' L'+[a+(n?2.65:-3.04),b-.8]
                line(grip,d,'#713817',1.91)
                line(grip,d,'#FFCE9D',1.22)
            }
        }
        for(let n=0;n<8;n++){
            const path=key=>positions.map((list,i)=>{
                const [x,y]=list[n],[u,v]=list[n+1]
                return [schedule[i][0],[x-200,y-90,Math.atan2(v-y,u-x)*180/Math.PI,Math.hypot(u-x,v-y)/20][key]]
            })
            const link=part('line'+n,200,90,{x:path(0),y:path(1),r:path(2),sx:path(3)})
            line(link,'M199.52 90 L220.48 90','#885323',.4)
        }
        const arc=[[0,249.4,48.8],[.102,255.8,61.1],
            [.207,...positions[2][4]],[.218,265.4,86.98],[.274,...positions[3][4]],
            [.363,...positions[4][4]],[.432,266.6,89.1],[.449,...positions[5][4]],
            [.52,260,67],[.647,252,42],[.771,243,26],[.881,243,30],[1,249.4,48.8]]
        const toy=part('diabolo',249.4,48.8,{x:arc.map(p=>[p[0],p[1]-249.4]),y:arc.map(p=>[p[0],p[2]-48.8]),
            r:[0,8,21,59,64,45,13,-15,-30,-8,0]})
        skin(toy,'M245 38 C251 34 262 39 261 48 Q259 53 250 49 Q253 53 252 58 Q249 66 237 58 Q233 48 246 49 Q242 44 245 38Z',
            [239,41,261,48,'#A12710','#F55B20','#D02E0D','#7B170F'],'#6C210C',.46)
        detail(toy,'M237 53 Q246 46 252 59 Q245 65 237 53Z','#881901',black,.35)
        detail(toy,'M258 41 L261 46 L254 43Z',paper)
        paint(toy,oval(249.3,49.1,1.65,1.14),sun,warm,.32)
        const spin=part('rotation',249.4,48.8,{r:[0,360,720,1080],a:[.55,.22,.65,.3,.59,.28,.55]},toy)
        paint(spin,'M227 51 Q229 42 238 42 Q232 42 227 51Z M249 67 Q258 66 264 59 Q261 66 249 67Z','#945C4737')
    },

    mofaces(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('金扇两度拂面，红谱换作蓝谱，又在收势前悄然变回，冠上的绒球颤了颤。','遮面','蓝谱','复红',[.389,.618,.925])
        const paper='#28051A',gold='#EFBF61',brass='#9A5C26',white='#FFF3C7',black='#161014'
        const navy=[232,83,250,92,'#0A091C','#123971','#070D21','#303C69','#144072']
        patch('M195 31 L256 31 L255 84 L248 84 L243 119 L234 116 L222 95 L221 72 L199 63Z',paper,-164,0)
        patch(oval(272.6,51.1,4.35,4.27),paper,-193,0)
        const pom=part('pom',272.5,55.6,{r:[0,-3,-16,9,-11,12,6,-12,-23,8,-4,0],delay:.024})
        line(pom,'M272.4 57 L272.5 51',gold,.67)
        skin(pom,oval(272.5,51,4),[272,47,272,55,'#FF260D','#E31106','#820401'])
        strokes(s,pom,'#E42F0B',.5,'M269 50 Q270 46 274 47')
        // The new face is revealed only while the paper fan completely
        // covers the previous one. Keep the crown and collar in place.
        const mask=part('indigo',271.5,76.8,{a:[[0,0],[.377,0],[.404,1],[.81,1],[.842,0],[1,0]]})
        const silk=[264,70,278,83,'#15327F','#1652C6','#1385BF','#1045AD','#182B7F']
        paint(mask,'M263 73 C263 64 279 64 279.4 73.6 L278.1 81 Q272 92 264 81Z',silk,black,.52)
        for(let n=0;n<2;n++){
            const j=part('side'+n,271.4,77,{sx:n?-1:1},mask)
            paint(j,'M270 75 Q265 75 264 70 Q262 80 268 79 Q267 81 264 79 Q265 84 269 84 Q267 81 271 80Z',
                black,white,.36)
            paint(j,'M270 77 Q267 72 265 74 Q266 77 270 77Z',white)
            paint(j,oval(267.8,75.45,.92,1),black)
            paint(j,oval(267.6,75.24,.26),gold)
            line(j,'M265 71 Q268 70 270 75 M265 78 Q267 80 269 78 M267 82 Q267 80 269 79',gold,.46)
            paint(j,'M265 69 Q270 69 271 74 Q267 70 265 70Z',white)
            line(j,'M270 81 Q268 82 268 84',white,.54)
        }
        paint(mask,'M271.4 67 C270 70 268 72 271.4 74 C275 71 272 70 271.4 67Z',gold,white,.33)
        paint(mask,'M271.4 71 L272.2 73 L271.4 77 L270.7 73Z',white)
        paint(mask,'M268 79 Q269 77 271 78 L273 77 Q275 80 271 80Z',black,white,.31)
        paint(mask,'M268 82 Q271 80 275 82 Q271 86 268 82Z','#C52D18',white,.34)
        line(mask,'M269 82 Q272 83 274 82',black,.32)
        const blink=part('blueLids',271,76,{a:[[0,0],[.538,0],[.562,.97],[.586,0],[1,0]]},mask)
        paint(blink,oval(267.8,75.65,2.54,1.34)+oval(275,75.65,2.54,1.34),black)
        line(blink,'M266 76 Q268 77 270 76 M273 76 Q275 77 277 76',gold,.34)
        const pose=[
         [0,0,0,0],[.16,-20,7,-7],[.24,-76,10,-11],[.318,-139,-8,-17],[.371,-191,14,-1],
         [.419,-191,14,-1],[.508,-103,3,-29],[.6,-18,-3,7],[.684,-5,0,6],
         [.766,-130,-6,-17],[.804,-191,14,-1],[.855,-191,14,-1],[.931,-74,7,-6],[1,0,0,0]
        ]
        const track=fn=>pose.map(([t,p,q,r])=>[t,fn(p,q,r)])
        const upper=part('upper',249,90,{r:track(p=>p)})
        const fore=part('fore',236,84,{r:track((_,q)=>q)},upper)
        const wrist=part('wrist',227,74,{r:track((p,q,r)=>r-p-q)},fore)
        const fan=part('fan',227,67,{r:[[0,0],[.184,-7],[.3,16],[.371,-18],[.419,-18],[.533,19],[.635,-16],[.73,-4],[.804,-18],[.855,-18],[1,0]],
            sy:[[0,1],[.195,.87],[.371,1.08],[.419,1.08],[.592,1],[.67,.91],[.804,1.08],[.855,1.08],[1,1]]},wrist)
        paint('root','M239 91 Q242 82 249 86 L255 95 L243 117 Q236 99 239 91Z',navy)
        paint('root','M240 90 Q243 84 247 86 Q251 89 255 88 Q242 106 240 90Z',[246,86,249,96,'#379283','#123866','#258060'],gold,.48)
        line('root','M240 89 Q236 100 243 117 M242 89 Q244 96 249 94 M245 87 Q250 91 254 89',brass,.46)
        paint(upper,'M235 82 Q241 80 251 87 Q256 98 243 98 Q236 95 235 82Z',navy)
        skin(upper,'M233 83 L238 80 Q244 85 251 88 L250 98 Q239 102 233 92Z',navy,brass,.34)
        detail(upper,'M241 84 Q243 95 252 93 Q242 104 239 91Z',
            [242,87,246,96,'#3C9476','#1E695C','#16603D'],gold,.66)
        strokes(s,upper,gold,.51,'M242 85 Q245 91 253 90 M241 87 L243 93 L248 96')
        paint(fore,'M224 75 Q231 71 237 81 L240 86 L234 90Z',navy)
        skin(fore,'M224 76 L229 73.7 Q233 78 239 82 L236 89 Q229 83 224 76Z',
            [226,76,235,85,'#012042','#184475','#204367','#0C143B'],brass,.64)
        strokes(s,fore,gold,.76,'M225 76 L230 74 L234 80 L229 83 L225 76 M227 76 L231 78 L228 79 L229 76 L232 81')
        strokes(s,fore,gold,.46,'M226 75 Q229 77 229 82 M227 75 Q234 76 231 81 M230 76 L231 79 L233 78 M228 79 L231 81 L229 83')
        const fill=[227,39,227,64,'#FCD979','#BB7521','#FFE193','#AA5A1B']
        const fanPath='M199.5 58.3 Q206 39 224 37.35 C247 36 260 55 252 75.5 L235.5 70 Q238 59 226.5 57 Q218 56 216.6 64Z'
        skin(fan,fanPath,fill,gold,.41)
        let dark='',light='',ribs=''
        for(let k=0;k<=22;k++){
            const a=(-162+k*180/22)*Math.PI/180
            const p=(r,t=0)=>[226.35+r*Math.cos(a+t),66.93+r*Math.sin(a+t)]
            const d='M'+p(9.8)+' L'+p(28.7)+' L'+p(28.7,.071)+' L'+p(9.8,.071)+'Z'
            if(k<22){if(k%2)dark+=d;else light+=d}
            if(k%2===0)ribs+='M226.35 66.93 L'+p(9.85)
        }
        detail(fan,dark,'#966D370F')
        detail(fan,light,'#A2FFF3BE')
        line(fan,ribs,'#AC7954',.63)
        const sheen=part('sheen',226.4,66.9,{r:[-40,61,13,-29,38,76,-28,32,3,49,78],a:[0,.4,.7,.6,.83,.6,.52,.85,.55,.61,0]},fan)
        paint(sheen,'M220 38.7 Q224 37 229 38 L227 56.9 L224 57Z',[223,39,225,55,'#00FBE6A1','#59FFF2AC','#00FFDF95'])
        skin(wrist,'M222.5 67 L225 66 L225 62 Q227 63 227 67 L230 68 L227.5 73.5 L229 74 L225 76 L223 72Z',
            [223,68,228,69,'#E8A774','#FFE1A3','#EE9758'],'#78411B',.39)
        strokes(s,wrist,'#A55939',.41,'M225 71 Q228 69 227 67 M225 63 L226 68 M223 70 L225 69')
    },

    moporter(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('卖花郎向前迈步，扁担在肩上轻轻弹了两下，桃花和金菊错落地摇起来。','迈步','换肩','荡花',[.201,.475,.769])
        const paper='#FBEBDA',black='#392F27',straw='#E0AA63',umber='#905D31'
        const face=[274,58,283,70,'#FFE1B3','#F6BD84','#D78057']
        const flax=[265,128,299,148,'#4F4B47','#718493','#4B6079','#333B4A']
        const jade=[266,75,292,136,'#ADC1B2','#D3DAD1','#96ABA7','#CAD6D0']
        patch('M222 77 L262 73 Q277 32 309 55 L341 76 L338 107 L360 114 L359 154 L329 154 L329 203 L220 204 L227 160 L195 150 L201 110 L217 104Z',paper,-177,0)
        const upper=part('stride',282,134,{x:[0,1,-1,2,0],y:[0,-2,-4.4,-1.3,0,-1.7,-3.61,-.92,0],r:[0,.5,-1.9,1,0]})
        const front=stride(s,'front',[284,133],[261,161],[[0,244,194,0],[.166,263,194,-27],[.352,287,194,-29],
            [.52,309,191,-53],[.62,312,183,-72],[.766,284,179,-43],[.918,249,191,-8],[1,244,194,0]])
        const back=stride(s,'rear',[285,132],[298,162],[[0,317,189,0],[.14,315,178,-29],[.24,294,180,-19],[.385,264,185,15],
            [.519,253,194,50],[.64,268,194,37],[.825,299,194,30],[1,317,189,0]])
        const gull=[311,174,319,192,'#C47F52','#FDD3A5','#F7BA85']
        const shadow=part('soil',278,200,{sx:[1,.67,.3,.62,1,.64,.28,.61,1],a:[.33,.27,.33,.18,.31,.39,.27,.29,.33]})
        paint(shadow,oval(278,201,47.9,1.21),'#A98D6433')
        paint(shadow,oval(278,201,37.3,.65),'#7D49311D')
        paint('root',oval(284.4,136,9.4,7.13),flax)
        paint(back[0],'M276 132 Q290 127 293 139 Q299 150 308 158 L304 170 L294 166 Q272 153 276 132Z',flax)
        skin(back[0],'M294 144 L303 154 Q312 159 307 166 Q303 172 298 171 L282 158Z',flax,black,.5)
        skin(back[1],'M291 163 C299 156 308 156 310 167 L314 174 L321 188 L314 192 L306 177 Q293 177 291 163Z',gull,black,.35)
        line(back[0],'M284 144 Q287 154 298 161 M292 149 L298 161 M288 140 L294 155','#62586477',.97)
        line(back[1],'M291 160 C294 166 311 170 310 165 M294 160 L302 166','#7AA5AFC8',.83)
        detail(back[1],'M290 163 Q307 147 312 169 L309 175 L304 179 L305 175 Q290 179 290 163Z',flax,black,.48)
        detail(back[1],'M298 155 L305 166 L297 164 L305 170 L312 169 L308 171 L310 176 L306 174 L302 178Z','#C22D3944')
        strokes(s,back[1],black,.53,'M307 173 Q308 170 314 171 M304 176 L308 170')
        strokes(s,back[1],'#C3C9C1',.53,'M294 166 Q301 172 305 172 M305 173 L310 170 M309 176 L314 173')
        paint(back[2],'M304 198 L317 186 L325 188 L313 200Z','#D18D59')
        skin(back[2],'M302 200 L310 194 L313 188 L321 184 L326 190 L311 201Z',straw,umber,.51)
        strokes(s,back[2],umber,.75,'M303 198 Q315 201 325 188 M308 195 L311 199 M314 188 Q319 191 322 187')
        paint(front[0],'M277 134 Q291 126 294 143 Q273 173 255 170 Q243 165 277 134Z',flax)
        skin(front[0],'M279 133 Q289 131 293 141 Q276 173 263 168 Q249 169 254 159Z',flax,black,.36)
        paint(front[1],oval(260,165,10.65,7.76),flax)
        skin(front[1],'M255 157 Q259 154 269 159 Q275 175 258 177 L247 195 L242 190 L250 177 L245 178 L251 173 Q247.7 165 255 157Z',
            [244,179,250,190,'#DE9E70','#F9C99D','#FFE0B7'],black,.35)
        detail(front[1],'M251 157 Q263 151 272 162 Q276 178 257 177 L256 179 L249 176 L246 178 L251 171 Q247 165 251 157Z',flax)
        strokes(s,front[1],'#303D51',1.03,'M247 175 L257 172 L263 177 L253 174 L259 179 M251 159 L253 169 L254 163')
        strokes(s,front[1],'#A0ADBD',.58,'M253 164 L264 156 M252 171 L263 164')
        line(front[0],'M285 137 Q280 154 260 163 M281 143 Q279 151 256 163 M276 146 L263 156 M287 139 Q278 157 270 163','#59A2B0C9',.66)
        line(front[0],'M284 142 Q281 149 269 158 M279 140 L272 148 M283 142 L272 153','#83505968',.65)
        skin(front[2],'M225 188 Q235 190 244 188 L249 194 L246 202 Q233 199 225 188Z',
            [240,189,239,199,'#FACAA3','#EDB27D',straw],umber,.56)
        strokes(s,front[2],umber,.69,'M226 187 L244 201 M231 189 Q236 189 238 196 M237 189 L242 197 L247 195')
        paint(upper,'M268 137 Q275 112 291 115 L293 136 Q280 131 268 142Z',jade)
        skin(upper,'M268 110 L293 112 C293 123 313 126 308 132 L304 131 Q304 140 297 138 L293 134 L289 135 L287 132 L275 136 L267 140 L270 127Z',jade,black,.38)
        detail(upper,'M270 123 Q286 103 295 120 L284 118 L295 132 L286 127 L284 118 L281 129 L280 120 L277 126 L270 124Z','#6A7F7C')
        paint(upper,'M268 129 Q275 135 287 131 Q291 129 294 136 L291 139 Q280 131 268 136Z',
            [273,129,279,138,'#005E6C66','#997E8D8E','#00798790'])
        line(upper,'M269 136 L277 133 Q281 136 286 132 Q293 135 296 136','#81605343',.73)
        skin(upper,'M273 113 L275 117 Q273 133 268 134 L265 144 L257 146 L265 136 L261 133 L269 122 L267 117Z','#00FFFFFF')
        strokes(s,upper,'#556364',.6,'M280 118 Q282 124 292 135 M277 117 L272 133 M290 119 Q290 126 305 130')
        detail(upper,'M273 113 Q285 110 293 114 L274 116 L262 145 L265 135 L257 143 L269 121 L261 131Z','#2E5068')
        const head=part('smile',281,76,{r:[0,-6,5,-2,5,-7,0]},upper)
        const bow=part('band',295,60,{r:[0,18,-16,6,-11,18,-9,0],sy:[1,.73,.97,.76,1]},head)
        skin(bow,'M294 55 L298 61 Q306 62 315 68 L303 67 L308 73 L299 68Z','#00FFFFFF')
        strokes(s,bow,'#627C8F',1.05,'M294 60 C300 71 306 60 313 68 M295 60 Q302 70 306 71')
        const pole=part('pole',293,78,{r:[0,-2.8,-1.3,1.7,1,2.1,1.2,-1,0]},upper)
        skin(pole,'M225 85 Q284 68 337 82 L337 85 Q284 71 226 88Z',straw,umber,.55)
        strokes(s,pole,'#F5D898',.55,'M226 86 Q283 69 336 83')
        strokes(s,pole,umber,.64,'M230 84 L231 88 M242 81 L243 84 M255 79 L256 82 M268 77 L269 80 M309 78 L309 80 M320 79 L320 82 M331 81 L331 86')
        for(const [n,x,y] of [[0,231,86],[1,331,84]]){
            const basket=part('basket'+n,x,y,{r:n?[0,5,4,1,.5,4,6,0]:[0,5,8,4,-3,-1,4,0],delay:.05+n*.088},pole)
            const stems=part('flowers'+n,x,y+50,{r:[0,4,-4,2,-5,0],sy:[1,.95,1.08,.97,1],delay:.057*n},basket)
            skin(stems,n?'M311 127 Q306 120 320 116 L339 108 L355 114 L356 132 L344 133 L315 134Z':
                'M200 138 L203 115 L213 120 L225 111 L242 113 L257 135 L238 142 L210 141Z','#00FFFFFF')
            const colors=n?['#EB9D13','#FFC534','#EAA20D']:['#F37A84','#DB4657','#F7A49D']
            for(let k=0;k<15;k++){
                const X=x-20+k*2.77,Y=y+34+Math.sin(k*4)*4+(k%2)*8,r=1.13+Math.abs(Math.sin(k*11))
                const a=n?Y-1:Y+2
                let flowers=''
                for(let i=0;i<6;i++)flowers+=oval(X+1.32*r*Math.cos(i*1.047),a+1.32*r*Math.sin(i*1.047),r*.87,r*1.14)
                strokes(s,stems,'#58663D',.52,'M'+[X,a]+' L'+[x+(k-5)*2,y+53])
                detail(stems,'M'+[X,a+5]+' Q'+[X-7,a+4,X-7,a+7]+'Z','#668559')
                detail(stems,flowers,colors[k%3],paper,.28)
                detail(stems,oval(X,a,r*.57),n?'#9B6312':'#863033')
            }
            const bx=x+(n?.5:-2.5),by=y+(n?49:56)
            line(basket,'M'+[bx-14,by-1]+' L'+[x,y,bx+13,by-1],umber,.63)
            if(n)line(basket,'M331 84 L327 118',umber,.55)
            else line(basket,'M231 86 L228 99 L236 138',umber,.45)
            paint(basket,oval(x,y,1.31,1.85),straw,umber,.39)
            skin(basket,n?'M313 132 Q329 136 348 131 Q346 151 331 148 Q316 148 313 132Z':
                'M211 140 Q227 144 245 141 Q242 158 228 157 Q210 157 211 140Z',
                [bx-15,by,bx+14,by,umber,'#C2904A','#EEC991',straw,umber],umber,.56)
            for(let k=0;k<5;k++)strokes(s,basket,umber,.48,'M'+[bx-15+k*.97,by+k*2.53]+' Q'+[bx,by+5+k*2.5,bx+14-k*.95,by+k*2.53])
            strokes(s,basket,umber,.62,'M'+[bx-9,by+1]+' L'+[bx-6,by+11]+' M'+[bx+8,by+2]+' L'+[bx+5,by+11])
        }
        detail(head,oval(284,66,1.38,1.68),'#F1B08B',umber,.4)
        strokes(s,head,black,.5,'M278 59 Q288 57 290 62 M276 55 Q293 47 294 59 M274 70 L270 74 L277 70 M287 71 L292 68')
        skin(upper,'M247 101 Q264 90 276 79 L290 75 Q295 80 303 86 Q319 104 293 111 L294 115 L272 115 L268 114 Q255 128 246 103Z',jade,'#4F4D40',.54)
        detail(upper,'M274 80 L287 75 Q270 101 269 108 Q267 97 274 80Z','#FAE4C8',black,.47)
        strokes(s,upper,'#657878',.7,'M263 116 Q256 110 256 97 M257 96 L265 101 L259 96 M268 113 Q271 95 289 77 M293 84 L292 104 Q296 112 303 108 M292 110 L286 106 L276 112')
        skin(head,'M268 75 L273 69 L271 63 L276 57 Q281 51 293 54 Q300 49 302 59 L294 61 Q294 72 286 73 L287 77 L274 86 L277 74Z','#00FFFFFF')
        detail(head,'M276 58 Q292 54 289 70 L285 70 L286 77 L274 86 L277 74 L272 71 L272 63Z',face,umber,.33)
        detail(head,'M277 58 C280 52 287 53 293 55 C295 48 302 53 300 57 L294 60 Q296 69 286 72 L284 62Z M272 70 L268 75 L275 72Z',black)
        detail(head,'M273 66 L279 66 L273 69Z','#AB3824',black,.44)
        strokes(s,head,black,.61,'M276 61 Q277 59 280 62 M276 64 L273 63 L276 60 M272 66 Q274 64 277 66 M290 58 L294 60')
        skin(upper,'M247 100 L253 100 L254 107 L239 105 L228 106 L222 103 L226 99 L234 97Z',face,umber,.43)
        strokes(s,upper,umber,.36,'M224 103 L230 101 L228 104 M229 99 L236 103 M233 99 L240 101')
        skin(upper,'M290 77 Q290 73 299 74 L302 78 L298 82 L302 91 L297 96Z',face,umber,.43)
        strokes(s,upper,umber,.43,'M291 77 L293 74 L294 76 M295 74 L297 76 M298 74 L299 76 M295 81 L298 81')
    },

    mokick(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('小姑娘屈膝候着，绣花鞋尖把毽子轻轻颠上去，彩羽在半空先散后合。','接毽','起脚','彩羽',[.21,.324,.562])
        const paper='#FFEDC1',black='#261D14',red='#D32C17',skinTone='#FFCCA1',peach='#E38D67'
        const green=[240,97,231,121,'#ABC788','#89A36E','#60794E','#ADBB8B']
        const coat=[274,89,266,108,'#F84822','#E83F21','#B02111','#E33B20']
        patch('M195 88 L219 89 L219 96 L252 92 L275 103 L275 117 L261 142 L234 139 L221 116 L198 117Z',paper,-184,0)
        patch('M196 49 L225 49 L227 82 L197 86Z M230 74 L267 77 L282 73 L302 80 L322 87 L359 94 L359 113 L318 117 L296 104 L279 101 L258 102 L233 87Z',paper,-157,0)
        patch('M271 73 L275 51 L295 43 L311 40 L347 53 L347 76 L319 89 L282 78Z',paper,-186,0)
        const kick=[
         [0,0,0,0],[.125,-9,-23,15],[.205,-10,-19,8],[.29,0,6,5],[.362,4,5,4],
         [.44,1,-7,-1],[.603,-17,-32,3],[.737,-25,-38,18],[.846,-19,-27,8],[.947,-5,-9,6],[1,0,0,0]
        ]
        const path=i=>kick.map(p=>[p[0],p[i]])
        const leg=part('thigh',272,123,{r:path(1)})
        const knee=part('shin',239,112,{r:path(2)},leg)
        const foot=part('shoe',213,107,{r:path(3)},knee)
        paint(leg,'M275 113 Q252 97 235 101 Q218 109 237 125 Q259 140 273 137Z',green)
        skin(leg,'M274 114 Q276 130 269 137 Q262 141 247 130 Q231 137 226 107 Q235 94 256 105Z',green)
        line(leg,'M248 101 Q262 105 272 115','#7F4E6240',.73)
        paint('root','M269 116 Q265 129 262 140 L278 143 L296 120Z','#759267')
        skin('root','M270 123 L293 126 L288 141 L262 149Z',
            [264,145,278,129,'#A6BB77','#7D9963','#8AA775'])
        detail('root','M266 135 L270 128 L276 128 L267 147 L264 151Z','#576538')
        detail(leg,'M243 100 Q257 113 267 131 L261 110 L267 116 L270 107 Q255 102 243 100Z M254 111 L258 125 L251 119 L260 135 L250 131Z','#4B6148')
        strokes(s,leg,black,.76,'M261 107 L267 115 M238 127 Q250 131 261 137 M251 117 L257 127 L261 135')
        skin(knee,'M211 101 L227 103 L227 113 L211 110Z',skinTone,'#96522D',.46)
        skin(knee,'M222 104 Q235 91 245 102 L251 122 Q234 135 222 112Z',
            [230,99,239,126,'#AEC286','#789462','#99AB78','#C5C699'],black,.48)
        detail(knee,'M228 106 Q232 113 240 119 L237 124 L230 116 L234 123 L227 112 L223 115Z','#6D8352')
        strokes(s,knee,black,.8,'M226 102 L231 107 L225 111 L231 108 L230 117 M226 110 L225 105 L234 111 L232 103 M230 105 Q235 96 242 99')
        skin(foot,'M199 98 Q199 88 205 94 L210 101 L213.2 113 L207 115Z',black,'#775538',.48)
        strokes(s,foot,'#E7C798',1.22,'M201 94 Q198 101 206.5 113')
        detail(foot,oval(206.4,100,.96)+oval(207.5,99.2,1.1)+oval(207,101.5,1.12)+oval(205.5,101.9,.82),red,skinTone,.32)
        strokes(s,foot,'#A3CE9A',.65,'M207 102 L209 106 L209 103')
        const torso=part('balance',286,119,{r:[0,2,-3,-8,-4,2,4,0],y:[0,1,-.5,-2,0]})
        const head=part('head',294,82,{r:[0,-10,-19,-3,6,12,8,5,0]},torso)
        const ribbon=part('ribbon',312,58,{r:[0,17,-3,19,7,-8,13,0],sy:[1,.8,1.15,.87,1,.66,1],delay:.061},head)
        const left=part('left',282,92,{r:[0,6,8,-10,-9,3,13,0]},torso)
        const near=part('near',304,96,{r:[0,-1,-9,4,13,8,-8,0],sx:[1,1,.96,.97,.91,.96,1]},torso)
        const hand=part('hand',336,103,{r:[0,13,-23,4,-18,9,0]},near)
        const face=[282,60,292,75,'#FFEDC7','#FFCE98','#ED9B71']
        const cuff=[335,107,325,98,paper,'#FFDBA6','#F2B181']
        skin(left,'M234 75 L241 74 L247 81 L256 81 L255 88 L245 86 L233 80Z',face,'#903D23',.32)
        detail(left,'M237 77 L241 75 L246 81 L249 83 L242 85 L238 80 L235 79Z',skinTone)
        strokes(s,left,'#99512A',.45,'M235 79 L241 81 M239 76 L242 80 M238 82 L241 82 M240 76 L243 79')
        skin(left,'M252 89 Q250 76 263 80 L283 82 L280 95 Q260 100 252 89Z',coat,black,.52)
        detail(left,'M260 81 Q255 85 260 94 Q249 91 252 84 Q255 80 260 81Z',paper,black,.36)
        strokes(s,left,black,.68,'M264 94 L270 88 L272 95 M268 90 L274 83')
        paint(torso,'M270 109 Q281 77 294 80 Q310 81 304 104 Q303 113 297 117 L275 116Z',coat)
        skin(torso,'M268 114 L272 99 Q274 82 287 80 L299 79 L308 88 L295 119 Q280 120 268 114Z',coat)
        skin('root','M271 109 L283 108 L298 114 L294 125 L282 129 L271 123Z','#00FFFFFF')
        detail(torso,'M278 84 L285 84 L282 88 L286 87 L276 101 L270 111 L272 101Z','#CC3420')
        strokes(s,torso,black,.84,'M274 108 Q278 91 290 84 L301 80 M271 101 L277 102 M278 93 L283 94 M284 86 L290 87')
        for(const [x,y] of [[282,106],[294,93],[280,108]]){
            let p=''
            for(let k=0;k<5;k++)p+=oval(x+Math.cos(k*1.256)*2.36,y+Math.sin(k*1.256)*2,1.36,1.18)
            detail(torso,p,'#FFF2D0','#F58B82',.39)
        }
        skin(ribbon,'M308 52 Q319 43 325 55 L346 61 L346 69 L319 62 Q332 76 316 85 L313 69Z','#00FFFFFF')
        strokes(s,ribbon,red,1.57,'M311 56 Q323 63 331 55 M313 56 C323 57 343 55 345 68 M315 57 Q330 76 317 83')
        strokes(s,ribbon,'#EE6322',.74,'M313 56 Q330 71 319 82 M309 57 Q320 54 343 63')
        skin(head,'M281 80 Q277 74 283 61 L279 62 Q280 51 303 47 Q314 37 318 47 L316 60 Q311 73 300 78 L299 81 L289 84 L288 80Z','#00FFFFFF')
        detail(head,'M285 55 Q300 49 306 67 L299 79 L299 81 L289 84 L288 79 L282 78 L281 72 L279 69 L282 65Z',face,black,.29)
        detail(head,'M280 63 C278 53 292 47 304 51 Q310 57 311 66 Q310 77 297 77 Q300 71 295 66 L288 56 Q282 56 280 63Z',black)
        detail(head,oval(312,51,6.51,6.95),black)
        detail(head,oval(296,70,2.56,2.16),skinTone,'#BC6742',.43)
        strokes(s,head,black,.68,'M282 63 Q284 61 286 63 M282 66 Q284 64 285 66 M295 70 Q297 68 297 70 M282 61 Q281 56 285 54 M299 77 Q310 80 309 70')
        detail(head,'M281 71 Q284 72 285 71 Q284 77 281 75Z','#AF261B',black,.39)
        detail(head,'M281 71.7 L285 71.4 L282 73Z',paper)
        strokes(s,head,red,1.75,'M302 44 L308 59 M303 50 Q305 55 316 54')
        strokes(s,head,'#F47F57',.54,'M279 70 L282 71 M289 68 L292 64 M288 72 L292 70')
        line(near,'M309 95 L321 101','#BA2510',13)
        skin(near,'M303 86 Q314 92 325 93 L334 98 L328 113 Q316 118 303 101Z',coat,black,.55)
        strokes(s,near,'#941B0E',.8,'M308 93 L300 99 M321 111 Q321 101 331 95 M307 103 L318 112 M310 93 L317 93')
        strokes(s,near,'#FBE7B5',.49,'M310 92 L313 94 M316 94 L320 95 M309 103 L311 105')
        skin(near,'M322 111 Q324 99 332 96 L336 98 L330 114 Q326 116 322 111Z',cuff,black,.52)
        skin(near,'M328 105 L331 101 L340 102 L341 105Z',skinTone,'#8E3927',.39)
        skin(hand,'M337 101 L351 96 L355 102 L344 106 L336 105Z','#00FFFFFF')
        detail(hand,'M337 101 L345 100 L345 105 L337 106Z',skinTone)
        strokes(s,hand,'#B87552',1.38,'M344 101 L350 97 M344 102 L354 100 M343 103 L352 105')
        strokes(s,hand,skinTone,.83,'M344 101 L350 97 M344 102 L354 100 M343 103 L352 105')
        strokes(s,near,red,.96,'M309 92 L313 91 L322 93 M312 106 L320 110 M321 110 L323 103')
        strokes(s,torso,'#BD4424',.64,'M274 110 L278 108 M286 111 Q301 97 302 101')
        const feather=part('shuttle',205.4,80,{x:[[0,0],[.2,-7.3],[.295,1],[.35,7],[.572,8],[.751,-9],[.912,-5],[1,0]],
            y:[[0,0],[.112,13],[.209,32],[.282,7],[.412,-24],[.56,-43],[.64,-42],[.787,-26],[.898,-9],[1,0]],
            r:[0,-19,4,13,-6,-13,6,0]})
        for(const [i,c,d,v] of [[0,'#C82961','M205 78 Q195 65 210 51 Q204 61 205 78Z','M205 78 L202 66 L207 56'],
            [1,'#EB9D0F','M205 78 Q207 62 219 57 Q209 70 205 78Z','M206 76 Q210 65 215 62'],
            [2,'#2E867B','M205 78 Q215 63 224 68 Q213 70 205 78Z','M206 77 L216 69'],
            [3,'#794479','M206 77 Q211 69 219 73 Q212 73 206 77Z','M206 77 L213 72']]){
            const j=part('plume'+i,205,79,{r:[0,-8+i*7,17-i*8,6,-12+i*7,4,0],sy:[1,.67,.95,1.04,.86,1],delay:.026*i},feather)
            skin(j,d,c)
            strokes(s,j,black,.39,v)
        }
        skin(feather,oval(205.3,80,3.9,2.85),red,black,.48)
        strokes(s,feather,paper,.58,'M202 79 L208 80 M202 80 L209 81.5')
    },

    modistaff(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('摇柄带动木轮转过两圈，指间的棉絮向上牵出细纱，随俯身的目光一点点绕上纱锭。','转柄','引线','绕锭',[.215,.456,.768])
        const paper='#F3D5B7',wood='#754C2D',ink='#3F322A'
        const arm=[257,112,260,122,'#DF9E78','#EBC097','#F5CEAA','#BB7954']
        const coat=[267,105,277,120,'#617575','#3C5357','#677D7F','#434F52']
        // Leave the outside of the wooden rim, change the interior.
        patch('M211 91 C239 85 223 175 211.6 180 C182 185 192 97 211 91Z',paper,-131,0)
        patch('M227 116 L245 116 L277 90 L284 111 L277 129 L256 140 L227 140Z',paper,-189)
        patch('M268 44 L315 40 L315 71 L305 77 L293 82 L268 87Z',paper,-181)
        patch('M320 62 L348 63 L350 128 L327 116 L327 109 L331 98 L332 94 L323 84Z',paper,-184)
        patch('M245 149 L287 120 L289.5 123.8 L245 153Z',paper,-184)
        patch('M288.8 122.2 L299 114 L307.2 107.5 L315.2 99.4 L321.3 92.9 L325 88.2 L326.3 90.2 L321.1 95.6 L315.2 101.74 L307.3 110.1 L299 116.6 L289.7 124.4Z',[292,118,317,94,'#465657','#62716F','#5A6A6D'],0,-3.7)
        patch('M250 147 L267 137 L288.3 122 L289 124 L266 141 L251 149Z',paper,-166)
        const turn=t=>4*Math.PI*t
        const circle=part('projection',212.1,135.6,{sx:.355,r:3.6})
        const wheel=part('wheel',212.1,135.6,{r:t=>turn(t)*180/Math.PI},circle)
        paint('root','M214 91 C236 91 229 179 209 179 C187 179 195 91 214 91Z',paper,wood,.47)
        let light='',spokes=''
        for(let n=0;n<10;n++){
            const a=2*Math.PI*n/10
            const point=(len,offset)=>[212.1+len*Math.cos(a)-offset*Math.sin(a),135.6+len*Math.sin(a)+offset*Math.cos(a)]
            spokes+='M'+point(1,-2.15)+' L'+point(44.6,-1.72)+' L'+point(44.6,1.65)+' L'+point(1,2.3)+'Z'
            light+='M'+point(7,-1)+' L'+point(42,-1)
        }
        paint(wheel,spokes,'#765036','#4C3224',.68)
        line(wheel,light,'#AF7E55',.74)
        skin('root','M214 91 Q225 89 229 123 L229 134 L226 149 L224 151 Q227 99 214 91Z',
            [218,107,227,107,'#805232','#B07644','#DEB078','#C38352'],wood,.41)
        skin('root','M223 145 L227 145 L223 170 L217 170Z',
            [219,145,225,146,'#855231','#CE9656','#995329'],wood,.45)
        line('root','M219 138 L221.6 146 L217 166','#704527',2.1)
        paint('root','M219 145 L223 145 L221.5 164 L216.6 164Z',
            [219,148,224,149,'#855331','#C4834F','#784929'],wood,.5)
        skin('root','M219 144 L227 145 L224 167 L216 167Z','#8A5639',wood,.51)
        paint('root','M248 145 L251 145 L250 150 L247 151Z','#995F3B',wood,.5)
        skin('root','M194 123 Q191 137 195 153 L197 151 L197 126Z','#D6A26A',wood,.35)
        paint('root',oval(214.4,135.6,5.7,7.5),[209,129,218,134,'#704128','#DE9051','#AC7244'],wood,.5)
        skin('root','M209 130 L217 128 L222 132 L222 139 L217 143 L209 141Z','#A87348',wood,.39)
        detail('root',oval(216.5,136,2.68,5.6),'#BA8452',wood,.54)
        line('root','M221 136 L229.7 136',ink,3)
        line('root','M221.4 135.4 L229.2 135.4','#957053',.48)
        const zero=()=>0,ex=t=>1.72*Math.sin(turn(t)),ey=t=>6*(1-Math.cos(turn(t)))
        const x=t=>3.35*Math.sin(turn(t)),y=t=>9.54*(1-Math.cos(turn(t)))
        const lever=linkPins(s,'lever',229.6,136,229.6,126.46,zero,zero,x,y)
        line(lever,'M229.6 136 L229.6 126.46','#2F261F',2.16)
        paint('root',oval(229.6,136,1.43,1.68),ink)
        paint('root',oval(229.36,135.42,.45),'#D4AC79')
        const hand=part('crank',238.8,126.46,{x,y})
        line(hand,'M229.6 126.46 L241.6 126.46','#302423',2.55)
        paint(hand,oval(229.6,126.46,1.46,1.9),ink)
        paint(hand,oval(229.3,125.97,.45),'#F7DBAA')
        const shoulder=linkPins(s,'sleeve',260,115,284.7,97,ex,ey,zero,zero)
        const fore=linkPins(s,'forearm',238.8,126.46,260,115,x,y,ex,ey)
        paint('root','M274 102 Q277 95 285 90 L286 104 L281 109 L278 104Z',coat)
        skin(shoulder,'M256 112 Q256 108 264 105 L284 89 L285 109 Q276 112 274 124 Q262 141 258 120Z',
            coat,ink,.46)
        detail(shoulder,'M257 113 Q267 110 270 127 Q267 135 258 121Z','#34494D')
        strokes(s,shoulder,'#344548',.56,'M260 109 Q269 108 271 123 M265 106 Q275 104 279 112 M269 104 L276 106')
        skin(fore,'M246 119 Q253 115 258 111 Q264 110 264 119 Q258 122 247 125 L241 127 L238 123Z',arm,wood,.43)
        skin(hand,'M234 124 Q238 117 241 120 L248 119 L248 124 L243 127 Q241 131 235 129Z',
            [236,121,243,128,'#FFCC9E','#E6AB7E','#CC8855'],wood,.41)
        strokes(s,hand,'#8C4F31',.48,'M237 128 L237 124 L240 120 M242 122 L239 126 L242 126 L245 124 M238 128 L240 127 M240 129 L242 127')
        // Face and neck stay behind the chin. Pencil lines pick out
        // the glance, the fold of the eyelid and strands of grey hair.
        paint('root','M288 79 Q301 66 303 77 L299 86 L290.4 81Z',[292,75,298,86,'#BA815D','#E9B993','#F4C499'],wood,.32)
        const face=part('gaze',298,79,{r:[0,-6,2,-3,-8,0]})
        skin(face,'M274 68 C260 54 299 36 302 59 Q316 60 304 72 L298 70 L294 79 Q284 89 280 77Z',
            [281,60,292,80,'#D88D5C','#F6CCAC','#F4C195','#DE9E75'],wood,.46)
        detail(face,'M275 68 C259 54 299 35 302 59 C314 58 310 77 299 70 L296 65 Q291 70 277 60Z',
            [275,53,296,66,'#2A2321','#403D39','#625A57','#262322'])
        strokes(s,face,'#938881',.6,'M273 66 Q271 55 283 57 Q302 63 302 55 M278 53 Q287 61 300 53')
        strokes(s,face,ink,.58,'M279 72 L276 72 M279 71 L280 77 L283 76 M282 71 L286 70 M280 69 Q284 67 286 68')
        detail(face,oval(282.6,71.1,.67,.57)+oval(277.7,72.4,.56,.55),ink)
        strokes(s,face,'#A6543A',.63,'M282 78 Q285 80 287 77 M294 65 Q297 64 295 70')
        line(face,'M301 60 L309 56.7','#74655E',.49)
        paint(face,oval(308.7,56.8,1.03),'#EFE1D4','#877462',.4)
        const pick=t=>Math.sin(Math.PI*t)**2
        const lift=t=>-12*pick(t)+2.65*Math.sin(turn(t))
        const pull=t=>-6.4*pick(t)+3.5*Math.sin(turn(t))
        const elbow=part('elbow',340,106,{x:t=>pull(t)*.45,y:t=>lift(t)*.55,r:t=>5.7*pick(t)})
        paint('root','M323 97 Q331 88 335 99 Q339 111 334 111 Q327 113 323 97Z',coat)
        paint('root','M322 84 Q324 84 332 94 L329 103 Q325 97 322 84Z',coat)
        skin(elbow,'M331 98 Q345 89 346 106 Q344 129 333 115 Q329 114 331 98Z',coat,ink,.49)
        strokes(s,elbow,'#243636',.82,'M337 112 Q342 117 344 102 M333 101 L338 116')
        const bobbin=part('yarn',237,151.3,{sy:[1,1.15,1.34,1.02,1.21,1],x:[0,-.7,0,.57,0]})
        paint(bobbin,'M232 150 Q237 148.8 241 150 L241 152.8 Q236 153 232 152.6Z',
            [236,149,236,153,'#D7B6A3','#FFFDF8','#F6D8BD','#B7987A'])
        line(bobbin,'M233 150 L234 152 M235 150 L236 152 M237 150 L238 152 M239 150 L240 152','#FFFCF6',.42)
        const silk=linkPins(s,'silk',246,150.9,333,81,zero,zero,pull,lift)
        line(silk,'M246 150.9 Q306 116 333 81','#FFFCF5',.72)
        const cotton=part('cotton',333,81,{x:pull,y:lift})
        paint(cotton,oval(331,81,3.8,3.35)+oval(333,72,4.8,4.6),'#D8FFF7EA')
        skin(cotton,'M327 81 Q329 75 330 75 Q328 65 337 68 Q342 70 335 78 L334 81 Q330 90 327 81Z','#8CFFF9F2')
        const wrist=linkPins(s,'wrist',333,81,340,109,pull,lift,t=>pull(t)*.45,t=>lift(t)*.55)
        skin(wrist,'M337 83 L342 81 L344 102 Q344 113 338 111Z',
            [337,98,344,98,'#BC764A','#F0BD93','#DBA379'],wood,.37)
        skin(cotton,'M331 76 Q337 73 341 79 L341 86 L336 86 L334 81 L330 80Z',
            [332,75,340,84,'#E6AE86','#F1C49A','#DEA475'],wood,.32)
        strokes(s,cotton,'#9F603D',.47,'M332 77 Q336 76 341 79 M330 79 Q335 78 339 81 M333 81 L338 83')
    },

    moflutist(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('晚笛轻抬，指尖一开一合，金穗和赤足错拍轻摆。松梢的风将发带和宽袖一齐送起。','举笛','换指','扬袖',[.236,.463,.766])
        const night='#011E6D',white='#F4EEE0',gold='#FFE681',shadow='#A5695D'
        const flesh=[232,166,238,170,'#FFDEAD','#DFB38E','#AD7460']
        const silk=[317,116,321,133,'#DEE8F7','#6F9ACC','#527BAD','#F4E9D4','#B9B6BE','#3F699E']
        patch('M227 69 L275 69 L286.7 71.9 L287 74.6 L275 77.2 L279 89 L262 93 L259 89 L239 110 L226 108Z',night,-182)
        patch('M220 176 L228 161 L234 158 L237 154 L247 156 L251 167 L256 170 L241 189 L228 185Z',night,-173)
        patch('M304 53 L315 54 L358 57 L360 89 L314 85 L303 60Z',night,-176)
        patch('M307 111 L352 106 L355 130 L338 130 L321 140 L311 140 L304 134 L313 125Z',night,-177)
        const legs=part('backHeel',239.6,155,{r:[0,9,13,2,-4,-1,8,5,0]})
        const feet=part('nearHeel',245,158,{r:[0,4,17,5,2,14,7,-1,0],delay:.033})
        skin(legs,'M237 154.4 L242.7 155 L240 162 Q243 168 237 169 Q227 179 225.5 175.6 Q232 170 237 154.4Z',
            flesh,shadow,.46)
        strokes(s,legs,'#FCDBBA',.59,'M237 156 Q232 170 227 174 M229 173 L226 176')
        skin(feet,'M243 156.1 L248.2 158.5 Q246 164 249 170 Q250 172 246 175 Q243 183 238 184.5 L235 183 Q242 172 243 156.1Z',
            [239,169,246,170,'#FFDBB0','#DDAB87','#AE725E'],shadow,.39)
        strokes(s,feet,shadow,.45,'M242 168 Q241 171 244 170 M237 183 L239 180 M238.4 184 L240 181 M240 183 L241.5 181 M242 182 L243 180')
        skin('root','M234 146 Q247 128 254 158 L250 162 L244 158 L240 155 L234 157Z','#00FFFFFF')
        const tilt=t=>4*Math.sin(4*Math.PI*t)+1.35*(1-Math.cos(4*Math.PI*t))
        const flute=part('flute',286.8,73.2,{r:tilt})
        const string=part('string',238.4,81.4,{r:[0,6,11,-13,-24,10,12,-7,3,0],delay:.024},flute)
        const tuft=part('tuft',238.4,90,{r:[0,-5,8,12,-8,-20,-6,7,-9,-2,0],delay:.062},string)
        line(string,'M238.4 80.9 L238.35 90',gold,.33)
        paint(string,oval(238.4,89.5,.81,1.13),gold,'#B3884E',.31)
        skin(tuft,'M238.3 89 Q241 98 234.6 107 L231 105 Q237 99 238.3 89Z',
            [235,93,238,94,'#CD8D32','#FFE178','#B36314'],gold,.35)
        strokes(s,tuft,gold,.41,'M238 93 Q238 101 232 106 M238 94 Q236 100 231 105')
        // The elbows stay below the flute, the wrists travel on its arc.
        function forearm(name,x,y,i,j){
            const a=t=>tilt(t)*Math.PI/180,dx=x-286.8,dy=y-73.2
            return linkPins(s,name,x,y,i,j,
                t=>dx*(Math.cos(a(t))-1)-dy*Math.sin(a(t)),
                t=>dx*Math.sin(a(t))+dy*(Math.cos(a(t))-1),()=>0,()=>0)
        }
        const far=forearm('farArm',260.6,83.3,266.4,94)
        const near=forearm('nearArm',273.4,83,277.5,94)
        skin(far,'M259 80 L263 79 L264 84 L269 91 L266.6 96 L262 87Z',
            [259,92,270,91,'#EED5CD','#E4AC8A','#F4C8AD','#D5926D'],shadow,.29)
        skin(near,'M270 76 L275 76 L275 83 L279 90 L276 97 L270 84Z',
            [270,85,277,84,'#F9DEBE','#D99F81','#E8A985'],shadow,.35)
        paint(flute,'M237.5 80.6 L287 72.1 L287.5 73.9 L237.7 82.1Z',
            [253,77,254,80,'#D9AF6A','#FFE383','#714321','#46291B'],gold,.31)
        line(flute,'M239 80.5 L286.6 72.5','#FAE6B9',.39)
        line(flute,'M238 80.4 L238.4 82.2 M248 78.8 L248.3 80.5 M281 73.1 L281.5 74.8',white,.38)
        paint(flute,[250,255,258,261,269,272,275].map(x=>oval(x,81.1-(x-238)*.165,.52,.37)).join(''),'#34222C')
        skin(flute,'M256 77.8 L262 76.8 Q266 86 261 85 Q258 84 256 77.8Z',
            [256,77,264,80,'#DC9F77','#E9B186','#F6CB99'],shadow,.26)
        skin(flute,'M269 76 L275 74 L275 81 L271 82 L269 78Z',
            [268,76,275,77,'#DB9770','#FFE1B6','#D9A386'],shadow,.27)
        for(const [i,x,y] of [[0,260.4,80],[1,263,79.6],[2,271,78],[3,273.6,77],[4,274.7,76.5]]){
            const finger=part('finger'+i,x,y,{r:[0,9,19,1,0,-6,16,5,0,12,0],delay:.093*i},flute)
            const path='M'+[x,y]+' Q'+[x-1,y-3,x-3.8,y-3.6]
            line(finger,path,shadow,1.3)
            line(finger,path,'#F9CDA9',1.04)
        }
        skin('root','M266 89 L272 94 L269 110 L265 108 L264 101Z','#00FFFFFF')
        skin('root','M279 88 L286 94 L284 107 L278 106 L276 101Z','#00FFFFFF')
        const head=part('silkKnot',301,54,{r:[0,-6,-1,9,3,-6,-9,2,0]})
        const top=part('upperTie',324,72,{r:[0,7,12,5,-12,4,9,-3,0],delay:.043},head)
        const lower=part('lowerTie',324,72,{r:[0,7,3,-12,-5,-4,-17,4,0],sx:[1,.93,.86,.84,1],delay:.082},head)
        skin(head,'M298 52 C303 52 308 62 323.8 71 L325 73 Q314 67 308 64 Q319 77 324.5 71 L325 73 Q311 75 306 62 L300 56Z',
            [312,59,310,65,'#FFFFFF','#D0D6E8','#939FC8','#F5E3DF'],white,.33)
        skin(top,'M321.9 72 Q347 56 354.8 75 Q345 67 339 69 L322.2 73Z',
            [333,65,334,75,'#7A96CD','#F2EFE4','#9896AB'],white,.3)
        skin(lower,'M323 71 Q337 71 343.5 78 Q348 83 360 83 L360 85 Q349 87 342 80 Q334 80 323 73Z',
            [336,74,335,81,'#6381B9','#F9F2E5','#7B8BB0'])
        strokes(s,lower,'#DEDFEE',.43,'M325 73 C345 83 338 78 345 81 Q349 85 358 85')
        const cuff=part('cuff',305,126,{r:[0,4,-4,-12,-4,2,-9,-6,0]})
        const hem=part('hem',327,127,{r:[0,2,7,-7,-9,6,1,-8,6,0],delay:.021},cuff)
        skin(cuff,'M302 113 C309 119 316 119 329 117 L335 127 Q322 141 314 139 Q302 136 301 127 Q306 117 302 113Z',
            silk,white,.36)
        skin(hem,'M323 118 C334 112 351 109 352 130 Q343 120 328 131 Q318 142 312 136 Q319 135 316 128Z',
            [338,114,340,127,'#86A7D3','#1144A8','#3768B1','#C4D3D9','#FDEFE7'],white,.45)
        strokes(s,hem,'#CAD0DC',.55,'M327 117 Q344 109 351 126 M326 131 Q343 117 351 128')
        detail(hem,'M327 123 C334 121 344 113 350 126 C344 111 334 118 319 120Z','#1548A4')
        strokes(s,cuff,'#2B59A0',1.37,'M304 131 Q313 136 319 132 M302 117 Q311 125 324 122')
        wash(s,hem,white,340,115,[[1,1,.32],[2,2,.46],[4,1,.33],[6,3,.48],[8,4,.4]])
        skin('root','M292 119 L306 113 Q307 124 318 134 Q310 131 303 132 L291 128Z','#00FFFFFF')
        detail('root','M298 115 Q302 118 315 122 Q305 120 309 128 Q306 122 297 120Z',
            [302,118,310,126,'#194798','#7996C5','#E5DCDA'])
        strokes(s,cuff,'#CEDBE9',.67,'M302 120 Q312 127 321 125 M310 132 Q319 137 326 131')
        strokes(s,cuff,'#2157B6',.96,'M301 116 Q310 125 323 120 M307 133 Q314 140 321 136')
    }
}
