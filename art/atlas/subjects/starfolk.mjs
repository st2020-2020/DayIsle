// 星灵。关节、轮廓、星点都在原画空间定位。
import {arc,field,point,seeds,shine,star,tau,ripple} from './stellar-light.mjs'

// A line of gemstones belongs to the moving anatomy, not the sky.
function jewels(api,parent,name,pts,delay=0,color='#ffe297') {
    const light=api.part(name,pts[0][0],pts[0][1],{a:[0,.92,.26,.87,.57,0],delay},parent)
    api.line(light,'M'+pts.map(([x,y])=>[x,y]).join('L'),color,.51)
    let beads='',rays=''
    for(const [x,y,r] of pts) {
        beads+=api.oval(x,y,r*.35)
        rays+=star(x,y,r,r*1.24)
    }
    api.paint(light,rays,color)
    api.paint(light,beads,'#fffbea')
}
export default {
    stpegasus(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('天马以后蹄蹬离山脊，前蹄收拢。银翼从肩到翼尖依次下拍，鬃毛和长尾被风向后托起。','蹬地','振翼跃起','伸蹄滑翔',[.19,.43,.73])
        const gild='#dbbb84',snow='#f5f8ff'
        const hair=[283,124,326,166,'#e9e7dc','#f1fcff','#82879b','#dad7d0','#8e8591']
        const blue=[210,42,253,167,'#06122b','#08152e','#091935','#10204a']
        const ivory=[219,72,260,116,'#9c98a6','#e9f4ff','#b6b6c3','#f1f5fe','#8e8997']
        const silver=[240,125,268,158,'#686376','#999aaa','#767886','#a0aac4']
        const shank=[190,88,200,96,'#777d94',snow,'#9b9bac','#817c87']
        const feathers=[291,39,327,77,'#aba6ae','#fffefa','#b9c5dd','#9a9cab','#f7f7fc']
        // The hoofprints and the mountain are the stationary reference.
        patch('M175 101 L187 85 L193 81 L207 90 L224 67 L201 71 L200 61 L210 41 L217 37 L242 32 Q274 28 288 33 L290 48 L292 60 L275 94 L284 118 Q304 122 300 157 L268 155 L252 163 L239 145 L214 123 L204 106 L206 131 L195 128 L189 119 L190 99 L185 117 L174 117Z',blue)
        patch('M262 63 Q287 24 303 4 L310 1 L323 0 L339 1 L353 14 L356 52 L321 94 L274 117 L249 111Z',[290,8,332,108,'#06132b','#0b142c','#102343','#0b1d3a'])
        patch('M272 119 C327 90 352 113 353 135 Q364 150 360 169 Q346 210 301 178Z',[283,118,353,185,'#0c1938','#101f3b','#152342'])
        patch('M249 142 L267 118 L297 139 L295 172 L283 172 L267 159 L267 168 L258 167Z',[269,125,267,176,'#0f1e37','#10203c','#192f51'])
        patch('M248 159 Q259 164 267 166 L246 201 Q239 208 222 206 Q227 188 245 177Z',[257,164,235,204,'#17284a','#1b2e56','#27416a','#3e6290'])
        patch('M276 163 L297 163 Q293 190 294 197 Q285 216 270 213 Q269 205 279 192Z',[289,163,281,211,'#11213c','#1d2d53','#223865','#4873a4'])
        for(const [x,y,w,h] of [[178,115,6,8],[202,129,6,6],[233,201,13,6],[281,211,14,7]]) {
            field(api,null,x,43,rnd=>[x+(rnd()-.5)*w,y+(rnd()-.5)*h,.11+rnd()*.5],['#c8f2ffff','#9b94c1ff','#a4bddbff'])
        }
        for(let j=0;j<4;j++) {
            line(null,'M315 186 Q305 190 282 211 M259 187 L233 202','#094b89f1',13-3*j)
            line(null,'M203 130 Q179 128 178 114','#097eb0e4',6-j)
        }
        field(api,null,449,108,rnd=>{const x=178+rnd()*28;return [x,119+Math.sqrt(x-178)*2.64+rnd()*5,.11+rnd()*.32]},['#93a3cdff','#94ddedff'])
        field(api,null,874,152,rnd=>[223+rnd()*79,176+rnd()*33,.13+rnd()*.48],['#7dcee3fa','#9cb3d8ff','#4c94cffa'])
        // Restore the two wisps of sky that are revealed under the trailing
        // hair and forelegs when the hoofs leave the ridge.
        for (let i=0;i<3;i++) {
            line(null,'M327 191 Q318 180 338 173 Q344 169 352 155 M276 194 Q296 169 328 163',
                '#0b8ac0ff',10-4*i)
        }
        field(api,null,731,86,rnd=>{
            const t=rnd()
            return [285+64*t,188-25*t+(rnd()-.5)*14,.1+rnd()*.36]
        },['#6283b6fb','#7999ccff','#4ca3c4ff'])
        field(api,null,187,179,rnd=>[178+rnd()*178,27+rnd()*170,.12+rnd()*.32],['#8bcfd9f8','#789aaef3','#c6c4e8ff'])
        for (const [x,y] of [[233,203],[280,211]]) {
            const gleam=part('print'+x,x,y,{a:[.16,.32,.85,.44,.1,.16],sy:[.5,1,.73,.53,.5]})
            shine(api,gleam,x,y,4.62,'#e5fcff','#75ccff')
        }
        const leap=part('ribcage',249,113,{r:[0,2,1,-2,-2.4,-1,0],x:[0,2,-3,-9,-6,-2,0],y:[0,1,-3,-12,-8,-4,0]})
        // Far side first. Forelegs and hocks fold in opposite directions.
        const rear=part('farStifle',251,139,{r:[0,5,-11,-15,-2,1,0]},leap)
        skin(rear,'M242 129 Q241 151 255 163 L260 170 L267 168 L260 151 Q269 131 261 130Z',silver,gild,.35)
        const hock=part('farHock',260,166,{r:[0,-9,-24,-8,18,0],delay:.12},rear)
        skin(hock,'M255 162 Q260 169 238 185 L228 203 L237 201 L243 193 L260 176 L266 170 L265 164Z',[237,181,248,191,'#61677b',snow,'#746b79'],gild,.5)
        detail(hock,'M231 196 L237 197 L236 201 L228 203Z','#c5b6aa')
        const farFront=part('farElbow',219,104,{r:[0,-7,14,18,4,0]},leap)
        skin(farFront,'M219 94 L197 83 Q188 78 186 89 L196 92 L212 111 L222 109Z',silver,gild,.34)
        const farKnee=part('farKnee',191,86,{r:[0,13,-13,-24,-9,0]},farFront)
        skin(farKnee,'M197 86 L190 82 L175 99 L175 111 L178 116 L184 109 L180 103Z',shank,gild,.53)
        const tail=part('tailRoot',279,119,{r:[0,-2,-11,-16,-7,2,0],delay:.06},leap)
        skin(tail,'M274 116 Q292 123 306 113 Q320 105 343 114 Q318 112 316 116 Q334 116 344 121 Q322 119 307 127 Q301 149 290 151 Q302 131 274 121Z',hair,gild,.37)
        const veil=part('tailEnd',304,128,{r:[0,6,-8,-14,0,5,0],delay:.13},tail)
        skin(veil,'M285 118 Q314 123 325 125 C335 136 340 128 353 137 L333 135 Q355 140 360 153 C338 141 356 151 357 168 Q350 153 339 155 C354 163 354 192 325 191 Q352 182 322 171 Q288 172 300 143 Q296 152 306 156 Q293 150 288 145 Q309 143 285 118Z',hair,gild,.31)
        detail(veil,'M298 122 Q306 130 315 151 Q323 159 340 161 M298 124 Q314 135 309 158 C310 167 328 162 340 172 Q345 180 337 188 M304 124 Q340 140 348 147',null,snow,1.2)
        detail(veil,'M309 128 C327 152 351 141 354 160 M306 139 Q306 170 327 167 Q346 167 345 180',null,'#777892',.9)
        skin(leap,'M209 94 Q213 80 233 76 L250 93 Q262 109 278 112 Q290 122 285 141 L260 146 Q224 133 209 109Z',ivory,gild,.45)
        detail(leap,'M212 106 Q220 117 237 110 L255 129 L271 135 L259 141 Q220 132 212 106Z','#695e5f71')
        const leg=part('nearStifle',273,127,{r:[0,-2,-16,-22,-10,0,0]},leap)
        skin(leg,'M255 131 Q266 103 283 121 Q293 132 281 146 Q278 151 294 162 L289 171 Q273 155 261 153Z',[253,126,287,154,'#b8b2c4',snow,'#aba8b5','#cdc9c6','#817d89'],gild,.56)
        const hoof=part('nearHock',290,166,{r:[0,13,29,4,-11,0],delay:.105},leg)
        skin(hoof,'M286 160 L294 162 L290 187 L291 196 L284 205 L282 211 L273 211 L281 195 L285 189 L285 174Z',[282,182,291,184,'#817780',snow,'#7e7d91'],gild,.55)
        detail(hoof,'M276 204 L285 206 L282 211 L273 211Z','#c6b098',snow,.52)
        jewels(api,leg,'saddle',[[266,117,2.9],[279,128,4.5],[271,143,2],[262,124,2.6]],.15)
        const poll=part('neck',235,94,{r:[0,-6,7,10,0,-4,0]},leap)
        skin(poll,'M208 96 Q212 81 223 72 L227 52 Q231 39 241 53 L250 90 L247 103 L224 105Z',ivory,gild,.4)
        const mane=part('mane',242,59,{r:[0,-6,6,-13,-5,0],delay:.08},poll)
        skin(mane,'M217 42 Q231 29 244 39 C254 42 257 22 269 36 Q256 30 251 44 Q272 30 279 56 Q265 46 259 57 Q274 54 278 70 Q266 62 264 66 Q278 76 252 86 Q246 77 233 48Z',[243,32,259,86,snow,'#a89e9a','#dedbe1','#747380'],gild,.36)
        detail(mane,'M234 43 C247 64 267 32 275 51 M241 54 Q244 66 259 65 L271 70 M246 62 Q251 76 264 76',null,snow,1.37)
        const head=part('head',232,53,{r:[0,-4,-8,5,3,0],delay:.03},poll)
        skin(head,'M202 64 L214 51 L214 40 L219 44 L219 38 L227 45 Q241 46 238 60 L229 62 Q214 63 208 70 L202 67Z',[219,48,228,66,'#f5f2ec','#bcc7d9','#797084'],gild,.45)
        detail(head,oval(216.7,52,1.66,1.28)+oval(204.2,62.8,.97,1.26),'#29202d')
        paint(head,oval(217,51.7,.47),snow)
        detail(head,'M206 67 L212 63 M211 55 L216 54 L221 50',null,'#5c4c51',.78)
        const fore=part('nearElbow',224,100,{r:[0,-9,17,23,-6,0]},leap)
        skin(fore,'M227 89 Q234 100 221 111 L197 101 L193 93 Q205 91 218 98Z',shank,gild,.55)
        const foot=part('nearKnee',196,98,{r:[0,9,-24,-36,9,0],delay:.06},fore)
        skin(foot,'M200 96 L196 102 L196 115 L204 122 L203 131 L191 120 L192 102 Q190 95 200 96Z',[191,109,199,108,'#857887',snow,'#8a8993'],gild,.48)
        detail(foot,'M198 124 L203 121 L204 130Z','#b8a388',snow,.54)
        const shoulder=part('shoulder',245,97,{r:[0,3,21,27,18,9,2,0],axis:-41,sy:[1,.78,.73,1.08,.91,1],sx:[1,.93,.87,.92,1]},leap)
        const elbow=part('leadingEdge',277,74,{r:[0,-5,6,16,7,2,0],delay:.049},shoulder)
        const tips=['M273 75 Q276 58 285 47 L304 14 Q307 20 304 24 L315 7 Q316 20 300 38Z',
            'M279 66 C287 48 316 27 325 1 Q332 8 314 29 L333 6 Q339 19 298 55Z',
            'M283 63 Q333 16 335 13 L333 22 L346 11 Q352 23 321 45 L352 20 Q357 42 302 61Z',
            'M288 64 L354 33 Q357 48 322 54 L351 49 Q346 63 301 66Z',
            'M282 64 Q308 67 346 62 Q342 72 314 72 L337 74 Q329 83 305 79 L327 83 Q323 91 283 79Z']
        for(let i=0;i<tips.length;i++){
            const feather=part('primaries'+i,284,65,{delay:.02*i,r:[0,-2,4+i*1.3,8+i*1.6,2,-2,0]},elbow)
            skin(feather,tips[i],feathers,'#ecdabc',.47)
            detail(feather,'M286 62 Q'+[301,49+i*4,[307,325,344,344,334][i],[29,14,26,42,68][i]],null,'#fffff8',1)
        }
        skin(shoulder,'M244 96 Q270 85 279 67 L285 55 L303 49 L318 57 L304 74 L319 93 L310 94 L308 101 L300 101 L296 106 L287 105 Q281 117 251 106Z',feathers,'#f3e0c7',.51)
        for(let i=0;i<8;i++){
            const u=250+i*6,v=95-i*i*.57
            detail(shoulder,'M'+[u,v]+'Q'+[u+4,v+16,u+15,v+16]+'Q'+[u+5,v+4,u+8,v-3]+'Z',i%2?'#dee6ef':'#faf4ea','#a39285',.46)
        }
        jewels(api,shoulder,'crest',[[249,96,1],[275,79,2.5],[304,56,6.6]],.1,'#fff2c8')
        jewels(api,leap,'harness',[[224,91,3.8],[240,96,4],[245,119,4.7],[264,124,2.4]],.3)
        const dust=part('stardust',271,202,{x:[0,7,26,39],y:[0,-6,0,9],a:[0,.95,.68,0]})
        field(api,dust,542,55,rnd=>[230+58*rnd(),198+rnd()*14,.17+rnd()*.64],[snow,'#f7d6ab','#76c9ff'])
    },

    stscorpio(api) {
        const {describe,part,patch,skin,detail,paint,line,oval}=api
        describe('红宝石蝎子把尾节一节节弓起，双螯先后合拢。心宿二亮起，一线金光沿尾脊传到弯钩。','尾刺蓄势','合螯','点亮心宿二',[.22,.47,.71])
        const velvet=[192,109,232,224,'#290411','#240508','#32060b','#360b12']
        const gem=[175,153,204,180,'#410716','#a2200c','#4c0611','#a7130d','#78130c']
        const gold='#e2a750',pale='#fff0a6'
        patch('M230 138 L209 139 Q194 148 212 165 L211 202 L196 177 Q181 196 207 216 Q170 212 169 175 Q165 148 196 135 L215 132Z',velvet)
        patch('M269 155 Q304 149 298 186 Q288 225 221 225 L216 217 L225 204 Q242 174 271 172Z',velvet)
        patch('M296 68 L303 51 L294 40 L272 31 L253 42 L250 55 L239 61 L240 75 Q221 45 249 28 Q278 7 303 19 Q325 27 321 68 L312 81Z',[236,18,316,72,'#250806','#1c020a','#381019','#34040f'])
        field(api,null,232,50,rnd=>[193+106*rnd(),141+81*rnd(),.16+rnd()*.4],['#72e86d55','#63ffda97'])
        field(api,null,119,68,rnd=>[179+145*rnd(),27+181*rnd(),.12+rnd()*.41],['#88edac65','#74ec8a80'])
        // The two propodi turn towards the centre. The mobile fingers close
        // independently, a few frames apart, before the wrists uncurl.
        const wrist=part('leftPalm',215,136,{r:[0,6,-6,-17,-10,0],y:[0,-2,1,0]})
        skin(wrist,'M215 138 Q172 128 172 178 Q174 205 202 213 Q180 193 193 172 Q205 167 208 158 Q202 149 215 138Z',gem,gold,.73)
        detail(wrist,'M171 172 Q178 145 209 139 M176 194 Q176 149 208 155 Q193 150 194 143 M175 181 Q181 162 202 160',null,gold,.8)
        skin(wrist,'M176 164 Q179 145 191 151 Q194 162 178 168Z','#5d0611',gold,.82)
        detail(wrist,oval(183,155,1.72,2.3),pale)
        const claw=part('leftDactyl',195,165,{r:[0,-4,1,26,18,5,0],delay:.12},wrist)
        skin(claw,'M181 177 Q188 160 202 163 Q211 168 209 197 Q200 170 181 177Z',[195,162,190,194,'#570415','#cd2514','#481316'],gold,.63)
        detail(claw,'M185 171 Q206 155 209 189',null,'#f36930',.68)
        const far=part('rightPalm',282,160,{r:[0,-6,10,15,8,0],delay:.03})
        skin(far,'M281 159 Q309 165 282 201 Q255 225 224 221 Q260 213 261 198 L258 185 Q275 171 283 173Z',[251,184,274,211,'#78130a','#430615','#c52218','#3e030e'],gold,.71)
        detail(far,'M228 221 Q263 221 272 198 Q267 164 290 184 M273 176 Q284 171 284 164 Q295 171 293 181 M268 190 L254 187',null,gold,.87)
        skin(far,oval(281,189,6,9),'#710112',gold,1.08)
        detail(far,oval(282,185,1.29,1.78),'#ffdeb0')
        const finger=part('rightDactyl',263,191,{r:[0,6,-2,-19,-16,4,0],delay:.07},far)
        skin(finger,'M228 205 Q256 174 272 194 Q275 204 255 212 L261 201 Q249 192 228 205Z',[245,187,252,202,'#f04615','#690011','#ae1c0e'],gold,.67)
        detail(finger,'M231 201 Q264 182 265 201',null,gold,.64)
        const chain=[
            [310,66,'M299 66 Q301 41 308 33 Q326 35 319 65 L309 73Z'],
            [311,37,'M310 36 Q297 37 290 21 Q303 16 314 32Z'],
            [291,21,'M291 17 L289 27 Q274 33 264 21 Q279 11 291 17Z'],
            [266,21,'M269 23 Q268 37 248 40 L243 36 Q253 22 264 19Z'],
            [246,37,'M248 41 C266 57 231 54 240 71 C229 61 231 39 244 36Z']
        ]
        let base=null
        for(let i=0;i<chain.length;i++){
            const [x,y,path]=chain[i],amount=[-9,-10,16,17,22][i]
            const segment=part('segment'+i,x,y,{delay:.053*i,r:[0,amount*.71,amount,-amount*.52,-amount*.27,0]},base)
            skin(segment,path,[x-3,y-5,x+6,y+6,'#37030d','#b62d14','#6d0210','#490808'],gold,.66)
            detail(segment,oval(x,y,3,4),'#620612',gold,.72)
            detail(segment,'M'+[x-2,y-3]+'Q'+[x+7,y,x-2,y+3],null,pale,.43)
            const point=part('glint'+i,x,y,{a:[0,0,.19,1,.25,0],delay:.26+.08*i},segment)
            shine(api,point,x,y,3.7,pale,gold)
            base=segment
        }
        const pulse=part('antares',270,118,{a:[0,.21,.66,1,.11,.83,0],sx:[.4,.8,1.51,.8,1],sy:[.8,1.2,1.4,1]})
        paint(pulse,oval(270,118,13,12),'#44ff3b0e')
        shine(api,pulse,270,118,7.8,pale,'#ff6711')
        jewels(api,null,'spine',[[269,118,4],[281,100,2.5],[288,91,3.3],[295,80,3.4],[309,66,3]],.15)
    },

    stursa(api) {
        const {describe,part,patch,skin,paint,line,detail,oval}=api
        describe('小熊踩着云朵仰头叫唤，大熊俯身听了听，迈出前掌。北斗七星沿着柔软的背脊一颗颗亮起。','幼熊呼唤','低头回应','踏上云端',[.18,.48,.74])
        const milk='#fff1d5',shadow='#364872'
        const fur=[185,76,179,107,'#fff2cf','#c7cdea','#889dc3','#fff2cf']
        const frost=[177,142,205,163,'#ffdfba','#bfcde7','#546f99']
        patch('M161 81 Q183 70 199 70 Q206 65 212 72 L208 105 L201 116 L175 98 L162 93Z',[168,70,186,115,'#113561','#11355b','#0d3158'])
        patch('M198 116 L220 135 Q218 147 194 154 L182 165 L175 160 Q173 134 193 128Z',[177,122,182,161,'#102953','#10375b','#1c4673'])
        patch('M231 128 L235 119 L248 123 Q258 139 268 136 Q287 133 286 170 L269 170 L264 164 L248 165 L236 171 L231 170 L238 149Z',[265,124,268,171,'#7c90b9','#6a86b0','#17436e','#5174a2'])
        paint(null,'M194 103 Q207 104 215 72 L232 80 Q232 101 219 118 L206 110 L202 112Z',[214,72,216,117,'#fff2cf','#a1aec8','#839bc5','#d3bba9'])
        skin(null,'M199 109 L217 78 L230 80 L221 121Z',fur)
        paint(null,'M231 150 Q242 149 252 166 L254 179 L229 175Z',[237,151,243,176,'#52819bc5','#9299aac4','#69ead9bd','#08d8dcf5'])
        const paw=part('frontPaw',209,122,{r:[0,-9,-5,8,16,10,0],y:[0,0,2,4,0]})
        skin(paw,'M202 107 Q206 124 188 131 Q177 136 178 158 Q184 164 191 151 Q207 150 221 136 L228 115Z',frost,milk,.29)
        detail(paw,'M179 157 L184 161 M183 154 L188 157 M187 152 L190 155',null,shadow,.94)
        detail(paw,'M199 128 Q205 136 188 143 Q182 145 178 153 Q178 139 199 128Z','#67feebd2')
        const nose=part('mother',211,96,{r:[0,3,-1,-9,-8,0],y:[0,-1,1,2,1,0]})
        skin(nose,'M163 84 L180 77 Q189 70 207 71 L216 76 Q216 81 226 99 L220 115 L211 111 L211 117 Q201 114 199 106 L198 111 Q193 103 183 98 Q166 96 163 84Z',fur,milk,.42)
        detail(nose,'M167 84 Q182 80 183 76 Q201 69 212 73 Q197 73 185 81Z','#fff2d8')
        detail(nose,'M163 84 Q166 82 169 85 L166 88Z M181 79 Q184 75 186 79Z','#162238')
        detail(nose,'M165 88 Q172 94 180 90',null,'#242641',.83)
        const ear=part('bearEar',205,79,{r:[0,7,-16,4,-9,0]},nose)
        skin(ear,'M200 76 Q204 66 210 71 Q217 79 206 82Z',fur,milk,.53)
        detail(ear,oval(207,75.3,2,2.2),'#6778a1')
        const calf=part('cub',257,166,{r:[0,2,5,1,-1,2,0],y:[0,-1,-1,0,0,-1,0],sy:[1,1.06,1.06,.96,1]})
        const legs=['M242 150 Q241 161 232 168 Q231 172 240 170 Q249 168 252 157Z','M259 154 Q261 164 254 168 Q251 171 263 170 Q268 166 272 158Z','M269 154 Q279 162 278 170 Q292 172 279 148Z']
        legs.forEach((path,i)=>{
            const x=[246,265,277][i]
            const paw=part('cubPaw'+i,x,155,{delay:.12*i,r:[0,i%2?-21:16,i%2?12:-19,0]},calf)
            skin(paw,path,[248,152,250,169,'#c3cde2','#8195ba',milk])
        })
        skin(calf,'M237 133 L252 132 Q255 141 270 138 Q281 140 281 158 Q259 164 243 157Z',[247,137,279,159,milk,'#9faed0','#788fba'],milk,.31)
        const cub=part('call',246,140,{r:[0,9,11,-4,6,0],y:[0,-2,1,0,-1,0]},calf)
        skin(cub,'M234 129 L236 121 Q246 122 254 131 L251 137 Q259 141 254 146 Q238 150 238 144Z',[235,125,252,135,milk,'#e6dcd3','#8394b4'],milk,.54)
        detail(cub,oval(237.6,122,1.35,1.02)+oval(243.1,125.9,.94,.87),'#121c32')
        detail(cub,oval(251.2,132.7,2.85,2.4),'#98a3c6',milk,.72)
        const jaw=part('cubJaw',238,128,{r:[0,-13,-4,0,-16,0,0],sy:[1,1.15,1.4,1]},cub)
        paint(jaw,'M239 130 L234 127 L234 126 L238 127Z',milk,'#473047',.33)
        const pts=[[248,95],[264,99],[282,100],[294,90],[305,82],[318,82]]
        for(let i=0;i<pts.length;i++){
            const [x,y]=pts[i]
            const dot=part('dipper'+i,x,y,{delay:.15+i*.096,sx:[.42,1.2,.71,1],a:[0,.93,.43,0]})
            if(i)line(dot,'M'+pts[i-1]+'L'+pts[i],'#ecb872',.63)
            shine(api,dot,x,y,4.85,'#faeaad','#feba52')
        }
        const arcLight=part('boreal',260,47,{r:[1,6,0,-3],x:[-13,0,14,20],a:[0,.65,.33,.5,0]})
        skin(arcLight,'M219 60 C263 11 272 66 319 2 L355 1 Q313 14 303 33 Q254 43 219 60Z',[230,40,310,37,'#0461b767','#6378fdcc','#4478fadc'])
    },

    stcygnus(api) {
        const {describe,part,patch,skin,detail,line,paint,oval}=api
        describe('天鹅曲颈俯望湖面，双翼一前一后舒展。最外侧的飞羽收回时，倒影被水纹轻轻揉开。','曲颈','舒展飞羽','涟漪散开',[.23,.48,.77])
        const ivory='#fcf5ff'
        const lavender=[280,81,303,137,'#f8f1ff','#bab5d2','#8a88ab','#b9aec9','#766987']
        const pearl=[222,67,236,93,'#ffebfa','#dfddee','#8a839c','#a7a6bd']
        const sky=[240,57,210,125,'#434670','#343859','#262a49','#2d314f']
        patch('M206 94 C221 34 283 67 242 108 Q226 120 229 135 L199 142 Q196 119 219 104 C261 77 237 67 222 85 L211 97Z',sky)
        patch('M211 83 C216 50 258 57 258 80 Q259 101 235 111 L225 90 L242 79Z',sky)
        patch('M224 130 L230 120 L249 110 L261 116 L238 129Z',sky)
        patch('M234 125 Q253 86 286 61 Q307 53 321 34 Q353 39 354 79 L342 103 L352 114 Q347 146 267 147Z',[267,73,347,88,'#37395c','#333659','#272943','#191b2f'])
        field(api,null,206,213,rnd=>[210+136*rnd(),35+103*rnd(),.12+rnd()*.39],['#79f5ecfb','#769da4dc','#81cabbf6'])
        const neck=part('neck',218,127,{r:[0,-8,-3,5.7,2.7,0],y:[0,3,5,-1,0]})
        skin(neck,'M200 142 C195 112 245 100 244 81 L255 76 Q267 91 236 111 Q215 125 231 138Z',[206,102,246,116,'#fcfaff','#c3bdd4','#837e99','#b3a8b8'],ivory,.5)
        detail(neck,'M206 131 C206 115 258 95 246 79',null,'#f7efff',1)
        const bill=part('bill',245,79,{r:[0,-19,-6,3,-4,0],delay:.055},neck)
        skin(bill,'M210 92 Q215 59 238 61 Q254 64 256 83 L243 84 Q241 66 225 81 L211 93Z',pearl,'#f1dfde',.45)
        detail(bill,'M210 92 L216 78 L224 79 L220 84Z','#c26d64')
        detail(bill,'M214 81 Q216 72 226 70 L223 80 L218 78 L216 83Z','#231f31')
        paint(bill,oval(223.4,71.5,1.12,.88),'#1e1622')
        paint(bill,oval(223.6,71.2,.37),'#e2d0e7')
        const high=part('farWing',258,104,{r:[0,7,-7,-13,-8,3,0],axis:-42,sy:[1,.77,1.02,.93,1]})
        skin(high,'M251 119 Q267 80 296 68 Q316 51 323 35 Q326 38 324 44 L331 37 Q335 41 332 48 L339 41 Q344 47 336 56 L346 51 Q348 58 344 66 L350 63 Q352 68 347 77 L351 76 Q350 86 336 91 L345 89 C334 108 286 110 251 119Z',[306,56,328,102,'#ece4ff','#afa5c7','#7d739a','#a191bc'],ivory,.35)
        for(let i=0;i<6;i++)detail(high,'M'+[257+i*3,100-i]+'Q'+[322+2*i,75+5*i,323+5*i,39+i*8],null,'#e9e0ff',.67)
        skin(null,'M200 136 Q222 124 244 125 Q259 114 281 123 Q308 156 337 142 C327 161 277 159 211 157 Q199 157 200 136Z',lavender,ivory,.53)
        detail(null,'M201 143 Q212 158 258 153 Q289 162 328 151 Q315 161 216 157 Q199 156 201 143Z','#867c9a')
        const shoulder=part('nearWing',244,132,{r:[0,4,9,-14,-17,-7,1,0],x:[0,2,1,0],sy:[1,.87,.94,1.04,.93,1]})
        const primaries=[
            [332,108,349,114,339,116],[324,113,346,121,336,123],[319,120,341,127,329,128],
            [312,124,331,133,319,134],[302,126,320,137,312,137],[292,132,312,140,300,140]
        ]
        for(let i=0;i<primaries.length;i++){
            const [a,b,u,v,c,d]=primaries[i],root=282-i*2
            const feather=part('feather'+i,root,102,{r:[0,3.5,7-i,-9+i,-3,0],delay:.035*i},shoulder)
            const p='M'+[root,99]+'C'+[306,78,a,b,u,v]+'Q'+[c,d,root,114+i*5]+'Z'
            skin(feather,p,lavender,'#f7f0ff',.41)
            detail(feather,'M'+[root,101]+'Q'+[a,b,u,v],null,'#d9d4f2',.72)
        }
        skin(shoulder,'M216 145 Q250 117 258 96 Q284 65 316 100 L331 120 Q302 139 266 144 L226 143Z',lavender,'#f4ebff',.55)
        for(let i=0;i<8;i++){
            const a=241+i*8,b=121-25*Math.sin(i*.37)
            detail(shoulder,'M'+[a,b]+'Q'+[a+13,b+1,a+19,b+17]+'Q'+[a+13,b+22,a-1,b+9]+'Z','#9fc5c2de','#f8efff',.48)
        }
        jewels(api,shoulder,'cygnusCross',[[248,135,2.6],[263,131,3.4],[278,130,3.7]],.21,'#f7f5ff')
        jewels(api,shoulder,'tailStar',[[263,116,3.5],[263,131,2.63],[260,149,4.4]],.27,'#eeeeff')
        for(let i=0;i<6;i++) {
            const reflection=part('mirror'+i,252,164+i*7,{x:[0,4-i,-2-i,8,0],sx:[1,1.03,.99,.97,1],delay:.07*i,a:[0,.58,.84,.4,0]})
            const y=164+i*7
            skin(reflection,'M'+[188,y]+'Q'+[235,y-3,335,y]+'L'+[338,y+5]+'Q'+[210,y+8,188,y+6]+'Z',
                [190,y,342,y,'#00535f70','#9dbab2cc','#739691bf','#13e2deff'])
        }
        ripple(api,'billows',207,154,45,5,.08,'#b5eee3ff')
        ripple(api,'wake',279,156,94,8,.27,'#94d1c5f5')
    },

    stleo(api) {
        const {describe,part,patch,skin,paint,line,detail,oval}=api
        describe('雄狮眯眼昂首，张口长啸。太阳冠的火舌和耳后的鬃毛被声浪逐次推开。','眯眼蓄力','仰首长啸','鬃毛回落',[.19,.45,.76])
        const copper=[201,93,238,148,'#f8aa3a','#8a4811','#572108','#451505']
        const gold='#f9bd5c',flame='#ffdb67'
        const mane=[272,135,329,178,'#3d0d0a','#a02e07','#ff991f','#73200b','#591405']
        patch('M179 109 L204 92 Q224 77 242 71 L267 93 L257 143 Q232 156 196 161 Q180 154 182 137Z',[182,127,259,127,'#140915','#220917','#430e0a','#712106'])
        patch('M198 139 L230 138 L220 153 L201 161 L193 163 L186 155Z','#1b0816',-48,0)
        const rays=[
            [229,47,'M226 56 Q211 32 199 35 Q210 33 230 47Z'],
            [253,28,'M248 33 Q252 14 245 3 Q252 6 256 29Z'],
            [277,25,'M273 26 Q273 13 287 1 L279 25Z'],
            [304,28,'M301 27 Q305 15 321 12 L334 2 Q318 24 315 31Z'],
            [329,47,'M325 44 Q334 36 345 34 L354 20 Q352 41 332 51Z']
        ]
        for(let i=0;i<rays.length;i++){
            const [x,y,outline]=rays[i]
            const spike=part('corona'+i,x,y,{delay:.18+i*.046,r:[0,-14,16,-2,0],sy:[.81,.58,1.28,.94,1],a:[0,.62,1,.68,0]})
            skin(spike,outline,[x,y,x,y-20,'#ffe570','#f88925','#78dc561a'])
        }
        const waves=[
            [273,79,'M267 73 Q283 55 306 69 C322 77 343 52 359 84 Q341 66 324 79 Q305 91 278 71Z'],
            [281,88,'M275 86 C315 65 327 106 360 91 Q342 114 312 92 L287 91Z'],
            [259,115,'M253 119 C275 151 337 108 314 87 C350 128 327 151 308 162 Q330 125 295 134 L263 142Z'],
            [278,133,'M270 130 Q289 148 315 117 Q339 146 301 175 Q269 193 275 223 Q256 191 298 163 L310 145 Q284 161 270 130Z'],
            [255,133,'M254 125 Q282 168 310 141 Q299 163 271 172 Q236 189 262 225 Q240 203 251 185 L273 152Z'],
            [252,115,'M251 109 Q271 138 247 178 Q212 213 231 229 C210 209 234 179 243 157 Q223 178 196 204 Q202 179 236 164Z']
        ]
        for(let i=0;i<waves.length;i++){
            const [x,y,path]=waves[i]
            const lock=part('mane'+i,x,y,{delay:.11+i*.047,r:[0,3,-5-i*1.2,-1,7,0],sx:[1,1.05,1.16,1.02,1],a:[0,.55,.93,.8,0]})
            skin(lock,path,mane,gold,.4)
        }
        const jaw=part('jaw',236,132,{r:[0,3,0,-12,-21,-14,-4,0,0],y:[0,0,3,5,2,0]})
        const mouth=part('throat',213,136,{sy:[.05,.3,.4,1,1,.48,.3,.05]})
        paint(mouth,'M188 132 Q215 121 238 133 Q231 155 196 155Z','#270811')
        paint(mouth,'M193 149 Q215 137 230 148 Q213 157 193 154Z','#8a3424')
        skin(jaw,'M184 140 L193 133 L224 136 L235 129 Q243 149 226 150 Q190 175 184 140Z',[200,134,224,158,'#fff1bb','#d18431','#682809','#370e08'],gold,.42)
        detail(jaw,'M184 148 L191 143 Q203 148 224 142 Q217 152 207 154 L191 158Z','#fcc76d')
        const canine=part('lowerTooth',198,143,{a:[0,.01,.87,1,.49,0]},jaw)
        paint(canine,'M191 138 Q204 127 228 139 Q217 142 191 138Z',[199,134,191,143,'#be5537','#8d1e18','#641627'])
        paint(canine,'M194 137 L194 130 L198 138Z','#fee8ad')
        const brow=part('head',253,113,{r:[0,-1,-3,3,8.8,6,3,0],y:[0,3,0,-3,0]})
        const fang=part('upperTooth',199,138,{a:[0,.01,.66,1,.48,0]},brow)
        paint(fang,'M197 133 L201 144 L205 136Z','#ffebbe','#be6b24',.4)
        skin(brow,'M182 112 Q186 105 207 94 Q225 76 247 72 Q269 67 274 111 Q263 147 232 149 L221 139 Q199 139 194 133 L185 135Z',copper,gold,.43)
        detail(brow,'M183 112 Q226 76 240 84 L216 101 L205 104 L199 118 Q213 125 238 137 Q201 144 188 126Z','#f1b056')
        detail(brow,'M182 112 Q188 115 200 111 Q190 123 186 122Z','#290d13')
        detail(brow,'M216 100 Q240 81 249 94 L238 94 Q227 101 216 100Z','#401109')
        detail(brow,'M186 122 L189 133 L199 136 Q209 141 221 140',null,'#531312',.72)
        const lid=part('eyes',232,93,{sy:[1,.92,.07,1,.84,1,1]},brow)
        paint(lid,'M222 99 Q231 87 240 93 Q232 100 222 99Z','#640516')
        shine(api,lid,232,93.6,3.2,'#ffdc74','#ff2e17')
        const ear=part('ear',281,86,{r:[0,7,1,14,-7,0],delay:.12},brow)
        skin(ear,'M267 74 Q279 54 294 67 Q303 77 282 95Z',[267,71,291,87,'#ce652a','#2d0807','#8d330c'],gold,.44)
        const moustache=part('whiskers',213,122,{r:[0,3,-9,2,0]},brow)
        line(moustache,'M201 123 Q222 122 250 141 M203 126 Q230 130 238 146 M203 120 Q223 118 247 126','#d8ffdf99',.52)
        jewels(api,brow,'regulus',[[226,121,2],[252,109,4.58],[257,128,2.6],[296,116,3.8],[307,94,4.7]],.18)
    },

    stpisces(api) {
        const {describe,part,patch,skin,detail,paint,line,oval}=api
        describe('两尾斗鱼绕着一颗珍珠相向游来，吻尖在珠光里停留片刻。长尾依次扫过，带起一圈小气泡。','展尾','双鱼衔珠','摆尾游开',[.21,.5,.75])
        const space=[254,18,325,178,'#042234','#082535','#062632','#051f2b']
        patch('M210 97 Q198 64 221 39 L244 25 C278 13 302 -3 327 15 Q362 38 358 89 Q357 142 314 139 L283 118 L259 103 Q235 119 210 97Z',space)
        patch('M166 128 C174 63 219 93 237 120 L268 128 L274 112 Q307 110 317 138 Q310 187 261 207 Q225 209 195 185 L196 169 Q164 161 166 128Z',
            [196,101,219,199,'#0e3442','#052b32','#082832','#0c303c'])
        line(null,arc(261,108,91,95,1.37,5.26,.49),'#53729792',.63)
        line(null,arc(261,108,94,92,4.1,7.43,.49),'#5bebb75a',.48)
        field(api,null,928,90,rnd=>{const p=point(261,109,89+rnd()*10,90+rnd()*8,rnd()*tau,.35);return [...p,.18+rnd()*.38]},['#82f6bf6f','#74c7faff'])
        field(api,null,427,126,rnd=>[183+rnd()*149,19+rnd()*178,.13+rnd()*.4],['#85aed9d5','#827acadb','#a1f4c073'])
        const gold='#f2d6a2',amber='#e49343',teal='#6adec9'
        const colours=[
            [231,50,277,95,'#532e43','#e14a18','#6e2026','#ff983b','#652239'],
            [267,142,295,176,'#ffc574','#2dada7','#24676f','#0c4254','#39b9c7']
        ]
        const glass=[
            [312,12,318,132,'#897789b6','#caedc6a2','#beaa362e','#b8803344','#abffb54f'],
            [190,103,238,197,'#b2e5d3a9','#82248891','#bd77e2dc','#a94696b2','#caa493a9']
        ]
        const bodies=[
            'M243 107 C224 113 210 83 222 64 Q233 54 276 56 L279 67 Q226 70 243 107Z',
            'M276 115 C309 108 315 154 272 160 L247 163 L251 155 Q307 147 276 115Z'
        ]
        const silk=[
            ['M237 60 Q265 9 279 25 Q291 35 300 11 C335 11 323 35 344 39 Q318 39 280 63Z',
                'M251 61 L309 42 Q341 25 342 54 Q359 68 355 92 Q351 71 332 82 L313 84Z',
                'M258 61 C306 38 347 75 332 105 Q348 134 315 134 Q334 121 313 118 Q307 86 258 77Z'],
            ['M273 159 Q263 205 237 202 L223 194 Q213 193 196 178 C226 179 221 161 252 158Z',
                'M259 155 C210 144 232 185 173 155 Q184 138 166 127 C183 136 241 141 259 155Z',
                'M242 160 C206 155 137 111 195 91 Q205 87 217 105 Q202 117 233 134Z']
        ]
        const eyes=[[233.3,101.9],[282.5,119.2]]
        const bases=[[267,62],[258,157]]
        for(let i=0;i<2;i++){
            const [u,v]=bases[i],sign=i?-1:1
            const fish=part('fish'+i,u,v,{r:[0,5,-3,-8,-6,3,0],delay:i*.032,
                x:[0,-3*sign,9*sign,12*sign,11*sign,1,0],y:[0,sign*(-3),sign,sign*2,sign*1,0]})
            for(let j=0;j<3;j++){
                const fold=part('fold'+i+j,u,v,{r:[0,5,8-j*3,-3,-7,1,0],sx:[1,.90,.76,.82,.94,1],sy:[1,.86,.98,-j*.06+1.03,1],
                    delay:.06*j+.04*i},fish)
                skin(fold,silk[i][j],glass[i],gold,.44)
                const [tx,ty]=(i?[[214,191],[177,150],[197,93]]:[[317,19],[340,48],[331,116]])[j]
                for(let m=0;m<3;m++){
                    detail(fold,'M'+[u,v]+'C'+[u+sign*21,v-15+15*j,tx-sign*25,ty+23-m*5,tx,ty],null,m%2?gold:'#8ee1f8f3',.66)
                }
            }
            const root=i?'M234 156 Q252 159 268 152 L263 161 Q251 158 232 168 L247 161Z':'M244 58 L292 59 L274 70 Q263 64 244 69Z'
            paint(fish,root,i?'#d8339b9c':'#c788241d')
            line(fish,i?'M238 158 Q252 161 267 155 M242 164 L262 157':'M250 62 L280 59',gold,.71)
            skin(fish,bodies[i],colours[i],gold,.59)
            const [x,y]=eyes[i]
            const fin=part('pectorals'+i,x+sign*3,y-sign*9,{r:[0,13,-11,-25,13,0],sy:[1,.53,.88,1.09,.77,1],delay:.067},fish)
            skin(fin,i?'M294 131 Q277 125 269 137 Q262 136 262 147 Q278 150 294 131Z':'M230 90 Q231 70 255 71 L252 79 L258 88 Q245 84 230 90Z',glass[i],gold,.4)
            for(let k=0;k<4;k++){
                line(fin,'M'+[x+sign*2,y-sign*12]+'Q'+[x+sign*6,y-sign*18,x+sign*(13+2*k),y-sign*(22-2*k)],'#9cf4cb89',.54)
            }
            let scales=''
            for(let k=0;k<6;k++){
                const [a,b]=(i?[[290,123],[297,130],[299,138],[294,146],[286,150],[277,155]]:
                    [[226,96],[222,89],[220,80],[223,71],[231,66],[241,63]])[k]
                scales+=arc(a,b,3.23,2.2,.1,3.3,k*.48)+arc(a+2.5,b-2,2.7,2.3,.3,2.8,k*.32)
            }
            detail(fish,scales,null,gold,.74)
            paint(fish,oval(x,y,2.07),'#06121f',amber,.53)
            paint(fish,oval(x-.93,y-.44,.72),'#fffcd9')
            const wake=part('bubbles'+i,x,y,{x:[0,-sign*6,sign*6],y:[0,-12,-29],a:[0,1,.46,0],delay:.46+i*.13})
            for(let k=1;k<=4;k++)line(wake,oval(x+k*sign+sign*14,y+6*k,1+k*.3),i?teal:gold,.4)
        }
        const pearl=part('pearl',260,110.8,{a:[.45,.61,.71,1,.61,.58,.45],sx:[1,.7,1,1.42,.8,1],sy:[1,.7,1,1.42,.8,1]})
        shine(api,pearl,260,110.8,6.62,'#fff5d2',amber)
    },

    stcorvus(api) {
        const {describe,part,patch,skin,paint,detail,oval,line}=api
        describe('月牙上的渡鸦抬头递出星星，喙尖的吊线来回摆动。翅膀略微撑开，蓝色飞羽逐片归位。','抬起鸟喙','星坠摇摆','收拢蓝羽',[.21,.46,.72])
        const dark='#0b1e33',pewter='#9eb0ce',blue='#4967a2',white='#e7ebff'
        patch('M193 69 Q194 58 219 54 Q238 41 254 60 L263 81 L225 84 L221 69Z',[199,61,254,70,'#091729','#0f2238','#17273f'],-28,-29)
        patch('M197 65 L200 66 L200 92 C213 95 203 108 195 104 Q187 94 197 90Z',[197,68,197,104,'#142133','#18283e','#1b2a3b','#1b2d3d'])
        patch('M248 81 Q281 71 325 143 L338 166 L293 146 L266 131Z',[284,89,307,148,'#122033','#0b1c2c','#10243b'])
        skin(null,'M222 66 Q240 66 255 73 L251 94 L226 86Z','#0f1929')
        const head=part('beak',245,75,{r:[0,6,13,9,-7,-3,1,0],y:[0,-2,1,0]})
        skin(head,'M195 68 Q198 59 221 55 Q244 39 260 73 L266 82 Q234 96 220 68Z',[225,49,235,81,'#8192be','#162843','#0c1321','#030915','#1e3452'],pewter,.38)
        detail(head,'M195 68 Q199 59 221 58 L231 62 L220 67Z',[217,58,217,68,white,'#172137','#34435a'])
        detail(head,'M200 65 L226 63 M246 57 Q251 64 253 65 M217 66 Q226 66 232 69',null,pewter,.5)
        detail(head,oval(233.4,58.8,2.5,2.19),'#00070f',blue,.66)
        const eye=part('blink',233,59,{sy:[1,1,1,.07,1,1,1,1,.23,1]},head)
        paint(eye,oval(233.1,59.1,1.89,1.57),'#06152c','#5a95ac',.35)
        paint(eye,oval(233.6,58.7,.62),white)
        const chain=part('thread',198.6,64.9,{r:[0,-28,-21,13,25,-6,-13,6,0]},head)
        line(chain,'M198.6 64.9 L198.6 97.3','#ebce90',.49)
        const stone=part('gem',198.6,97.3,{r:[0,-13,25,6,-26,13,0]},chain)
        skin(stone,'M198.6 89.7 L200 94.6 L205 95.4 L201 98.4 L202.8 103 L198.5 100.2 L194 103 L195.5 98.4 L192 95.4 L197 94.7Z','#ffdf9b','#fff5c4',.8)
        const blink=part('burnish',198.6,97.3,{sx:[1,1.82,.65,1.26,1],a:[0,.48,1,.56,0]},stone)
        shine(api,blink,198.6,97.3,5.87,'#fffbe3','#f6ca60')
        const tail=part('tail',284,134,{r:[0,2,6,4,-1,-4,0],delay:.12,axis:45,sx:[1,.98,.95,.97,1]})
        skin(tail,'M268 124 L304 133 L351 190 L322 168 L338 186 L295 147Z',[296,151,321,138,'#050815','#2a436c','#132037','#030711'],blue,.6)
        detail(tail,'M287 134 L342 183 M292 133 L341 176 M305 152 L325 174',null,'#8295c9',.49)
        const elbow=part('shoulder',250,93,{r:[0,-4,-14,-9,-3,2,0],y:[0,-2,-3,0]})
        for(let i=0;i<4;i++){
            const tip=part('tip'+i,277,119,{r:[0,2,-7-i*1.52,-3,4,0],axis:32,sx:[1,.96,.8,.93,1],delay:.062*i},elbow)
            const x=349-i*8,y=169-i*9
            skin(tip,'M268 104 Q'+[302+i,115-i*4,x,y]+'Q'+[288,141-i*7,268,123-i*4]+'Z',[279,107,298,144,'#1e3460','#3d6ca9','#050a1a','#201e32'],blue,.6)
        }
        skin(elbow,'M241 93 Q239 76 267 82 Q286 87 310 117 Q286 124 297 128 Q252 121 241 93Z',[259,83,279,125,blue,'#273650','#162643','#081023'],dark,.38)
        for(let i=0;i<7;i++){
            const x=242+6.3*i,y=89+2.3*i
            detail(elbow,'M'+[x,y]+'Q'+[x+3,y+9,x+16,y+11]+'Q'+[x+13,y+1,x,y]+'Z',i%2?'#466eac':'#203b6b',pewter,.44)
        }
        jewels(api,null,'constellation',[[267,44,2.5],[277,30,2],[307,16,3.8],[300,39,2.7]],.44)
    },

    stlynx(api) {
        const {describe,part,patch,skin,detail,paint,oval,line}=api
        describe('小猞猁盯住落星，伸爪去够。星星擦过肉垫又弹回空中，两簇耳毛跟着抖了抖。','盯住星光','肉垫碰星','耳尖轻抖',[.2,.43,.73])
        const honey='#fbcd89',brown='#6d3c20',tan='#b9793a'
        const fur=[183,88,200,128,'#ffecb6','#cd9750','#854427','#e69b4c','#bcab95']
        patch('M166 103 C161 88 183 69 196 90 Q205 111 219 111 L235 114 L236 145 Q196 151 185 125Z',[177,86,197,148,'#171629','#141528','#101327','#11162c'])
        patch(oval(185,63.6,8.44),'#29202b')
        paint(null,oval(185,63.6,11.32),'#b2332227')
        paint(null,oval(185,63.6,16.41),'#871c1427')
        patch('M229 66 Q241 33 257 29 L267 25 L253 44 L258 55 L251 61Z M268 66 L283 54 L304 42 L306 53 L291 68 L291 88 L286 89Z','#0d0e1f')
        field(api,null,174,36,rnd=>[165+113*rnd(),43+rnd()*86,.17+rnd()*.36],['#5bffb964','#68abc9fa'])
        skin(null,'M221 110 Q242 100 244 119 Q246 152 219 140 Q227 126 221 110Z',[221,110,246,144,'#80461f','#b67948','#c8a57b'])
        const root=part('shoulder',233,125,{r:[0,-3,9,15,9,1,0],x:[0,2,-2,-3,0],y:[0,2,-8,-3,0]})
        skin(root,'M192 124 Q199 145 211 142 Q238 147 239 140 L234 114 Q226 116 209 108Z',[208,113,210,142,'#efc26d',tan,'#734532','#c4aea1'],brown,.55)
        detail(root,oval(215,126,1.5,3)+oval(205,123,1.45,1.72)+oval(222,129,2,1.45),'#4a2a1b')
        const elbow=part('elbow',203,125,{r:[0,1,12,23,13,-4,0],delay:.034},root)
        skin(elbow,'M190 96 Q194 104 213 113 Q218 133 200 135 Q189 110 177 106Z',fur,'#ae7a4a',.44)
        detail(elbow,oval(195,113,1.3,2.1)+oval(201,125,1.8,4),brown)
        const pad=part('pad',190,106,{delay:.1,r:[0,5,-13,-5,3,0],sx:[1,1.04,1.21,1.04,1],sy:[1,.97,1.16,1]},elbow)
        skin(pad,'M169 103 C163 89 180 75 191 88 Q200 98 197 106 Q188 117 169 103Z',fur,honey,.52)
        detail(pad,oval(182,99,6,5)+oval(174,95,2.44,3)+oval(179,91,2.62,3.41)+oval(186,91,2.45,3.1)+oval(192,95,2.01,3.15),'#57352c')
        const ears=[
            [243,68,'M229 72 L243 42 Q250 40 263 69Z','M231 69 L243 48 L252 63Z','M244 47 Q243 38 247 31 M245 44 Q246 34 258 28 M245 48 Q251 32 255 31'],
            [280,78,'M258 71 L288 55 Q298 74 282 99 L270 92Z','M269 70 L285 62 L282 87Z','M285 59 Q294 45 304 43 M287 61 Q293 51 301 50 M286 57 Q292 48 295 47']
        ]
        for(let i=0;i<ears.length;i++){
            const [x,y,path,lining,bristles]=ears[i]
            const ear=part('tuft'+i,x,y,{delay:.29+i*.16,r:[0,-10,7,-3,6,0]})
            skin(ear,path,[x-8,y-9,x+6,y+1,honey,tan,brown],honey,.61)
            detail(ear,lining,'#603c37')
            line(ear,bristles,'#96612d',.86)
        }
        skin(null,'M226 72 Q249 56 262 67 L254 79 L234 78Z',[230,65,247,75,'#fad098','#b07b39','#653015'])
        detail(null,'M229 75 L241 68 L241 72 L248 65',null,'#543520',1.72)
        const eye=part('watch',244,85,{x:[0,-1,1,1.5,0],y:[0,-1,-1,.6,-1,0],sy:[1,1.08,1.09,.31,1]})
        paint(eye,oval(244,84.6,3.75,2.65),'#ad6418','#361c12',.61)
        paint(eye,oval(243.8,84.2,2.16),'#15121d')
        paint(eye,oval(244.8,83.6,.99),'#fff6de')
        const whisker=part('whiskers',223,92,{r:[0,2.3,13,7,-1,0]})
        line(whisker,'M219 89 Q206 86 197 90 M221 90 Q210 91 204 96 M226 90 Q239 95 245 107 M227 87 Q240 91 246 97','#ffedb8',.52)
        const starlet=part('fallingStar',185,63.7,{x:[0,3,11,19,13,6,-3,0],y:[0,-5,-2,4,-3,-8,-2,0],
            r:[0,-16,34,94,150,180],sx:[1,.8,1.08,.7,1.17,1]})
        paint(starlet,oval(185,63.7,13),'#11f7901b')
        paint(starlet,oval(185,63.7,8),'#22f7901b')
        shine(api,starlet,185,63.7,8.8,'#fff8b6','#ffae2e')
        for(let i=0;i<3;i++){
            const spark=part('flakes'+i,208,74,{delay:.4+i*.025,x:[0,-8+i*8,-18+i*18],y:[0,-12,3],a:[0,.94,.7,0]})
            field(api,spark,151+i,8,rnd=>[204+9*rnd(),67+rnd()*8,.2+rnd()*.71],['#ffdb79','#fef9d7'])
        }
        jewels(api,null,'spots',[[302,108,2.6],[311,99,1.8],[320,106,1.3],[333,114,2.5]],.46)
    },

    stlyra(api) {
        const {describe,part,patch,skin,paint,line,detail,oval}=api
        describe('七根琴弦从左至右依次被拨响，每根弦的两端都扣在原来的弦轴上。蓝宝石轻摆，星屑沿琴身落进花心。','拨动第一弦','弦波相接','花心转动',[.2,.49,.78])
        const amber='#fcae42',light='#ffeac5',sky='#13203b'
        patch('M243 61 L294 61 L294 136 L243 136Z',[250,62,265,136,'#09122e','#161a33','#1b1f3d','#0c1936'])
        field(api,null,196,44,rnd=>[244+rnd()*48,65+rnd()*68,.12+rnd()*.49],['#84dabace','#5cffe4aa','#9bb7d6ff'])
        // Two equal projected half-strings bend in opposite directions at
        // a shared moving midpoint. Both endpoints remain attached to the pins.
        for(let i=0;i<7;i++){
            const x=245.6+7.69*i, y=98.75,delay=i*.083
            const a=t=>5.9*Math.sin(tau*(4+i*.5)*t)*Math.exp(-3.5*t)
            const top=part('stringTop'+i,x,60,{r:a,delay})
            const bottom=part('stringFoot'+i,x,137.5,{r:t=>-a(t),delay})
            for(const [joint,pin] of [[top,60],[bottom,137.5]]){
                const path='M'+[x,pin]+'L'+[x,y]
                line(joint,path,amber,1.26)
                line(joint,path,light,.67)
            }
            const flash=part('pearl'+i,x,100,{delay,x:[0,-2.6,1.4,0],y:[0,-4,14,40],a:[0,1,.67,.24,0]})
            paint(flash,star(x,100,3,5),light)
            field(api,flash,i+69,4,rnd=>[x-2+rnd()*4,88+rnd()*17,.33+rnd()*.6],[amber])
        }
        patch('M264 33 L273 33 L274 44 L264 45Z',sky,11,-7)
        const gem=part('pendant',268.6,33,{r:[0,26,-17,13,-9,4,-2,0]})
        skin(gem,'M269 33 Q276 42 269 44 Q262 43 269 33Z',[266,35,270,43,'#57e4ff','#0a1b98','#3673df'],amber,.72)
        paint(gem,oval(267.7,39.1,.69),light)
        const starlet=part('vega',268.6,17.4,{r:[0,12,27,50,90],a:[0,.66,.34,.94,0],sx:[.82,1.43,.91,1.3,.92]})
        shine(api,starlet,268.6,17.4,13.5,'#fffde5','#fff3c3')
        const flower=part('rosette',268.4,158.4,{r:[0,5,14,43,74,90],delay:.09})
        skin(flower,oval(268.4,158.4,9.68),[260,149,278,167,'#8f4410','#bb6d0c','#6b2906'],amber,.63)
        for(let i=0;i<8;i++) {
            const f=i*tau/8
            const p=(d,a)=>point(268.4,158.4,d,d,f+a)
            detail(flower,'M'+p(1.6,0)+'Q'+[...p(8,-.68),...p(10,0)]+'Q'+[...p(8,.68),...p(1.6,0)]+'Z',
                i%2?'#eeeadb':'#d5cfbf',amber,.55)
        }
        const sun=part('centre',268.4,158.4,{a:[0,.46,.96,.45,0],delay:.47,sx:[.6,1.24,.88,1]})
        shine(api,sun,268.4,158.4,6.8,light,amber)
    },

    stcetus(api) {
        const {describe,part,patch,skin,paint,detail,oval,line}=api
        describe('蓝鲸抬起尾鳍，再用胸鳍轻点行星的晨昏线。星雨从尾缘滑落，海平面荡出一圈金色的光。','尾鳍蓄力','胸鳍划水','拂过晨光',[.2,.44,.73])
        const blue=[253,79,263,147,'#3e27acc5','#d820588b','#cf142a56','#e30e1734','#888c91bb']
        const silver='#dbecff',teal='#60e0ff'
        const space=[278,12,295,33,'#2f608c','#1d4467','#162a4e','#122346']
        patch('M273 13 Q274 6 285 12 Q306 13 319 21 Q348 7 354 1 C358 26 330 33 329 45 L332 68 L298 79 Q322 56 309 41 Q271 35 273 13Z',space)
        patch('M245 115 Q277 91 311 68 Q334 55 334 89 Q326 137 265 146Z',[286,95,326,134,'#0e2248','#1a3052','#473a67'])
        patch('M250 134 L284 134 Q284 174 254 188 L204 210 Q200 198 218 182 Q253 157 250 134Z',
            [268,147,273,188,'#142345','#1c3056','#273660','#333e69','#48527e'])
        patch('M201 207 Q210 187 231 177 L238 190 Q222 193 206 210Z',[211,180,211,208,'#303b60','#44527a','#67698e','#cbabb0'])
        field(api,null,127,68,rnd=>[273+rnd()*81,7+rnd()*30,.15+rnd()*.53],['#8ab6defa','#8278b6de','#a3cddff6'])
        field(api,null,386,173,rnd=>[275+rnd()*79,5+rnd()*135,.17+rnd()*.44],['#8ce1e3ff','#72b9cdf6','#6c98edff'])
        field(api,null,711,87,rnd=>[208+rnd()*70,139+rnd()*62,.18+rnd()*.4],['#9fe0daff','#58b8d4fa'])
        const back=part('spine',247,124,{r:[0,-1,-2,1.3,2.2,1.5,-1,0]})
        skin(back,'M212 109 Q259 82 301 71 Q317 65 319 44 L326 44 Q354 118 275 142 Q233 151 222 130 Q255 112 212 109Z',blue,'#6ea2cf',.35)
        detail(back,'M241 145 C284 135 316 127 330 91 C324 123 282 148 258 144Z','#8a87ac')
        detail(back,'M245 144 C281 135 314 129 331 81 M253 145 Q312 132 326 93',null,'#a7adc4',.75)
        field(api,back,423,47,rnd=>[249+57*rnd(),88+rnd()*35,.18+rnd()*.53],[silver,'#6da9e5'],true)
        detail(back,arc(290,90,10,4,0,tau,-.58)+'Z','#6bb2748d')
        detail(back,arc(290,90,6,2,0,tau,-.58)+'Z','#f5c997')
        detail(back,'M234 98 Q272 86 304 71 Q265 80 234 98Z',teal)
        const stock=part('peduncle',314,74,{r:[0,3,8,5,-7,-4,0],delay:.064},back)
        skin(stock,'M285 76 Q322 71 318 41 L325 38 Q335 55 333 83 L307 88Z',[303,56,331,69,'#399cb7','#112950','#0c1233','#3d416e'],teal,.36)
        const tail=part('flukes',320,42,{r:[0,-8,-12,-8,9,7,0],x:[0,-1,-3,-1,0],y:[0,3,1,4,0],axis:-7,sx:[1,.89,.78,.94,1],sy:[1,.56,.71,.9,.82,1],delay:.08},stock)
        const flukes=['M320 51 Q320 42 297 38 Q269 31 277 9 C283 21 313 10 320 28Z','M318 42 C313 10 352 17 352 3 Q359 17 334 32 L324 45Z']
        for (let i=0;i<2;i++){
            const fin=part('fluke'+i,320,41,{r:i?[0,12,4,-4,0]:[0,-6,3,13,0],delay:i*.04},tail)
            skin(fin,flukes[i],[302,8,309,42,'#2e89ab','#665d86','#154c7e','#0b2c4c'],silver,.56)
            detail(fin,i?'M321 37 Q325 27 347 13':'M317 38 Q307 36 281 21',null,'#7ccded',.86)
            field(api,fin,569+i,18,rnd=>[i?329+rnd()*13:289+rnd()*22,18+13*rnd(),.16+rnd()*.64],[silver,'#67bcd5'],true)
        }
        for (let i=0;i<4;i++){
            const x=[282,295,336,344][i],y=[31,38,34,26][i]
            const stream=part('rain'+i,x,y,{x:[0,3,5],y:[-3,7,39],delay:.12+.04*i,a:[0,.96,.78,0]})
            line(stream,'M'+[x,y-7]+'L'+[x,y+5],'#8deab8a6',.55)
            field(api,stream,130+i,11,rnd=>[x+rnd()*6,y-9+rnd()*18,.22+rnd()*.49],['#ffe4b1','#f6f3fa'])
            paint(stream,star(x,y+6,1.7,3.17),'#ffdfbc')
        }
        const shoulder=part('flipper',263,133,{r:[0,3,12,21,12,0,3,0],x:[0,-1,-5,0],delay:.045})
        skin(shoulder,'M251 129 Q264 150 238 169 L257 179 Q290 158 274 132Z',[238,155,270,176,'#0e213f','#0c576d','#145385','#b1acd7'],silver,.5)
        const tip=part('flipperTip',249,166,{r:[0,-7,6,12,5,1,0],delay:.11},shoulder)
        skin(tip,'M239 166 Q260 157 275 155 Q266 180 235 190 Q212 199 204 208 C205 195 218 188 239 166Z',[221,177,235,200,'#6fc6d4','#2b4370','#686195','#fbe0b3'],silver,.4)
        detail(tip,'M212 198 C221 188 239 172 259 170 M225 190 L249 179',null,'#b3bfe4',.75)
        field(api,tip,79,16,rnd=>[237+20*rnd(),169+rnd()*11,.2+.48*rnd()],[silver,'#bfd4e9'])
        const pulse=part('glow',203,208,{a:[0,.2,.94,.32,0],sx:[.5,1.15,2.25,1],delay:.53})
        line(pulse,arc(204,290,125,81,4.41,5.02),'#fde0ae',1.12)
        shine(api,pulse,204,208,6,'#fff7d6','#ffdab2')
        jewels(api,back,'whale',[[245,114,2.3],[261,109,3.2],[282,112,4.5],[307,99,2.48],[320,84,3.15]],.14)
        const eye=part('blink',224,121.5,{sy:[1,.14,1,1,1,.16,1]})
        paint(eye,oval(224,121.5,2.21,1.42),'#091129','#183957',.55)
        paint(eye,oval(224.7,121,.36),silver)
    },
}
