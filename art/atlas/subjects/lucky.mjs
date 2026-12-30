import {arc,field,point,shine,star,tau,ripple} from './stellar-light.mjs'

export default {
    vxguard(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('门神迈开云靴，一抬腕将金如意高高举起。福袋在另一手晃出半圈，红绸紧跟着在门槛外打了一个卷。','蹬靴抬腕','福袋递出','垂绸拂地',[.23,.53,.82])
        const dark='#391e1d',gold='#ffcf56',red='#ce3024',paper='#fbe0b5',sea='#12616a'
        const shoe='M183 187L189 181L214 189L212 199L201 211L201 222L179 214L170 201Q168 181 183 187Z'
        const leg='M184 192L191 177Q210 176 216 192L211 198L201 210Q204 226 190 221Q178 217 170 199Q169 179 184 192Z'
        patch(shoe,paper,-91,0)
        const lift=part('cloudBoot',206,179,{x:[0,-1,-2,0,0],y:[0,-1,0,0,0],r:[[0,0],[.25,20],[.54,12],[.75,-3],[1,0]]})
        paint(lift,'M189 180Q204 168 217 187Q215 194 208 198L198 207Z','#224967',dark,.76)
        skin(lift,leg,[182,185,214,202,'#13395c',sea,'#1c3554'],dark,.85)
        detail(lift,'M173 191Q178 191 195 220Q179 214 173 200Z','#e6ae63',dark,.67)
        detail(lift,'M188 187Q196 191 198 184Q192 174 199 173L210 178Q202 183 214 189L210 192Q202 191 199 195Z',gold,dark,.73)
        line(lift,'M197 213Q200 205 210.5 198',dark,1.1)
        line(lift,'M186 194Q194 201 198 210M193 184Q196 177 202 181',gold,.82)
        const bootRim=part('knee',204,171,{r:[0,3,1,-1,0],y:[0,-.6,0,.3,0]})
        skin(bootRim,'M182 174Q179 153 200 163Q229 170 223 194Q218 202 209 198Q212 188 206 184Q197 174 188 182L186 180L190 175Z',red,dark,.64)
        detail(bootRim,'M184 175Q199 164 211 175Q226 183 216 197',null,'#ff9133',2.15)
        const wrist='M202 61Q197 46 211 41Q225 39 222 59L227 72L218 83L205 90L202 67Z'
        const baton='M189 79L208 41L216 31L210 11L228 2L242 2L252 19L248 35L227 40L218 54L205 68L199 82Z'
        patch(baton+'M163 101Q165 78 189 77L195 73L200 81Q181 91 183 104ZM199 64L204 40L221 39L224 50L220 61L211 67Z',paper,-97,4)
        const forearm=part('elbow',210,87,{r:[0,-4,2,1,-1,0],y:[0,.6,-1,-.5,.3,0]})
        skin(forearm,wrist,[217,52,210,92,'#ffba82','#f9b253','#194454','#cb2916'],dark,.83)
        detail(forearm,'M204 58Q201 49 210 43Q223 38 220 56Q216 69 204 58Z','#ffbf8e',dark,.67)
        detail(forearm,'M206 62Q216 71 221 61L223 69Q219 79 203 71Z',red,dark,.63)
        line(forearm,'M203 78Q212 84 221 76',gold,1.7)
        const staff=part('sceptre',211,54,{r:[0,-12,11,3,-4,0]},forearm)
        skin(staff,'M213 44L219 33Q204 23 218 11Q224 7 229 8Q234 0 243 8Q256 23 243 32Q239 37 228 36L219 48ZM199 61L204 56L209 59L198 79L194 76Z',[211,6,244,34,'#a94510',gold,'#fff29c','#ea951b'],dark,.75)
        detail(staff,oval(232,20,11,9),'#e9a52c','#854216',.7)
        line(staff,'M225 26Q218 15 229 14Q236 8 239 19Q240 27 232 25Q226 21 233 19',gold,1.33)
        const fringe=part('silk',195,77,{r:[0,15,-23,-5,14,-6,0],sx:[1,.82,.96,.77,1]},staff)
        skin(fringe,'M194 76Q192 81 182 80Q172 80 169 92L180 100Q180 88 192 84L197 78Z',red,dark,.55)
        line(fringe,'M193 80Q175 84 174 95M191 82Q176 87 178 97','#ff9d49',.65)
        const ribbon='M220 107Q222 127 199 127Q190 128 197 141Q202 155 184 152L169 159L163 149L177 140L192 146Q178 117 204 118Q214 117 211 105Z'
        patch('M204 114L208 109L218 112L211 124L196 134L201 146L194 155L181 155L167 161L161 148L178 137L187 140Q180 115 204 114Z',paper,-100,-13)
        const sash=part('flutter',215,107,{r:[0,8,-7,5,-4,0],sy:[1,.89,1.07,.95,1]})
        skin(sash,ribbon,red,dark,.69)
        line(sash,'M191 143Q188 121 205 122Q221 120 216 107','#ff603c',.76)
        const present=part('pouch',305,128,{r:[0,8,-14,9,-6,2,0],y:[0,-1,-3,-1,0]})
        // A narrow glimpse of the carved door behind the embroidered bag.
        patch('M291 139L321 133L332 146L329 152L325 154L327 173L315 173L316 163L300 161L294 159Z',[291,144,323,143,'#94342a','#8d251c','#761d14','#a12519'])
        skin(present,'M291 135Q296 129 306 131Q325 128 320 136Q329 159 307 161Q284 162 291 137Z',[303,134,306,161,'#db3026','#ea4921','#931d1c'],dark,.86)
        detail(present,oval(306,149,7),gold,'#702621',.46)
        for(let i=0;i<6;i++)detail(present,oval(...point(306,149,4.5,4.5,tau*i/6),2.39),'#db6a40')
        line(present,'M295 136Q301 140 317 135',gold,1.4)
        const tassel=part('string',320,138,{r:[0,-11,14,-19,-4,7,0]},present)
        line(tassel,'M317 137Q326 142 320 158L318 168M319 157L323 169M321 157L320 169',gold,1.11)
        const sun=part('fire',235,15,{a:[0,.14,.95,0,.35,0]},staff)
        shine(api,sun,235,15,4.7,'#ffffd7','#fff591')
    },
    vxwish(api) {
        const {describe,part,patch,paint,skin,line,detail,oval}=api
        describe('案前的橙柿挨着另一只轻轻滚回。玉如意的结头转了半圈，丝穗顺着桌面铺开，映光沿玉脊蜿蜒上行。','双柿相依','玉穗曳案','云头生辉',[.24,.51,.81])
        const red='#ac2917',cream='#ecd3b6',brass='#cd8d3d'
        patch('M325 145L330 139Q340 143 340 153Q355 167 339 172L337 181Q342 190 331 199Q330 228 283 228Q225 231 206 228L195 219C207 209 204 197 259 201Q284 208 320 190L329 180Q333 174 322 167Q317 160 330 155Z',[324,152,327,225,cream,'#e4c6a5','#b59777','#efd2ae','#dcc0a2','#e9ccad'])
        const shade=part('shade',272,218,{sx:[1,.89,1.04,.83,.95,1],x:[0,8,-1,5,-2,0]})
        paint(shade,oval(277,217,59,9),[287,208,290,226,'#00a78554','#3260220f','#00965530'])
        const fruit='M204 170Q201 160 209 151Q211 142 223 144L229 142Q239 141 244 149Q259 151 258 173C254 196 205 198 204 170Z'
        // Keep the lacquered stand and the back fruit visible at the margins.
        patch('M205 164Q205 149 218 146L237 147L254 154Q263 179 242 186L211 185Z',[222,145,226,190,'#7d471f','#653823','#4c291d','#87603d','#dfbc92'])
        const roll=part('persimmon',231,167,{x:[0,-1.61,-.7,.66,-.4,0],r:[0,-8,-2,3,-1,0],y:[0,.18,.4,.2,0,0],sx:[1,1.03,1.02,1]})
        skin(roll,fruit,[207,149,248,187,'#ffde84','#fb990c','#ca5b0f','#86351b'],'#a7652c',.4)
        detail(roll,'M209 155Q211 145 221 147Q227 138 231 148Q245 140 248 154L236 157L230 165L224 157Z',[215,144,222,164,'#e1b757','#77531b','#ae953c'])
        detail(roll,'M211 159L216 155L221 159L216 164Z','#9bfefbbd')
        detail(roll,'M230 156L229 146',null,'#603318',2)
        line(roll,'M227 164Q225 170 227 183','#60ffa241',.57)
        const knot=part('knot',328,140,{r:[0,7,-5,-12,4,-1.4,0],sx:[1,.6,.96,.76,1]})
        skin(knot,'M324 139L329 138Q335 138 336 154L345 158L346 169Q332 174 325 167Q319 161 329 157L331 155Z',red)
        detail(knot,'M327 140Q334 139 334 163M326 150Q333 161 334 163',null,red,1.65)
        for(let i=0;i<6;i++)detail(knot,oval(...point(334,163,6,4.8,tau*i/6),3,3),null,'#cc3a18',1.46)
        const bead=part('ivory',333,169,{r:[0,-7,4,10,-7,2,0]},knot)
        paint(bead,oval(333,177,4.65),[331,173,335,181,'#fff7d8','#e5c480','#fffbcb'],brass,.65)
        paint(bead,oval(331,174.8,1.15),'#fffde2')
        line(bead,'M334 170L334 172M332 182L328 189',red,2.2)
        const hem=part('crown',328,187,{r:[0,-7,6,8,-4,0]},bead)
        paint(hem,'M329 184L333 188L325 199L316 193Z',[319,189,329,197,'#6f3311','#fad673','#8c3910'],brass,.8)
        line(hem,'M318 192Q325 190 328 197','#ffee9b',.78)
        const silk=part('fibre',321,194,{r:[0,3.2,-1,-7,3,-2,0],sx:[1,.97,1.04,.94,1]},hem)
        const veil='M323 192Q316 193 291 201Q274 209 250 206Q222 201 207 218L198 220Q218 219 213 226Q241 221 255 224C309 232 329 212 325 197Z'
        skin(silk,veil,[210,216,329,198,'#de5330','#a3200e','#ce3e1a','#852114'],red,.32)
        for(let i=0;i<13;i++){
            const lag=part('end'+i,299,207,{r:[0,3.4-i*.24,-3+i*.4,2.3+i*.34,-3.1,0],delay:.012*i},silk)
            line(lag,'M'+[318+i*.62,193+i*.45]+'C'+[284+i,213+i,243-i,193+i*2.7,201+i*1.5,219+Math.sin(i*1.9)*6],
                ['#bb59300e','#b8c93515','#ecffe0a2','#c8f46932'][i%4],i%3===0?.35:.64)
        }
        const gleam=part('jade',324,139,{
            x:[0,-16,-34,-51,-71,-93,-97,-85,-77,-77],
            y:[0,-5,-24,-35,-44,-57,-80,-102,-107,-107],a:[0,.54,.65,.49,.63,.74,1,.77,0,0]})
        shine(api,gleam,324,139,6.2,'#fffdea','#ffffb7')
        const cloud=part('fungus',238,46,{a:[0,0,.14,.1,.19,.75,0],sx:[1,.98,1.04,1]})
        line(cloud,'M204 47Q204 33 226 28Q253 15 263 32M224 59Q233 49 244 59M259 49C246 48 243 66 262 66Q273 63 270 55','#dcfffbde',1.17)
    },
    vxfragrance(api) {
        const {describe,part,patch,paint,detail,line,skin,oval}=api
        describe('一阵端午的风摇起香囊，艾叶在结边弯腰。绣燕忽然掠翅，两枚玉珠下的丝缕先后落下。','叶尖迎风','燕过玉兰','双穗分飞',[.19,.46,.73])
        const pine='#0b2116',gold='#e5b66b',silk='#9d130c',sage='#96a051'
        patch('M263 0L276 0L277 20Q294 17 289 41L294 63Q321 80 323 107Q301 162 266 160Q226 149 210 122Q194 99 239 64L237 47Q244 46 247 39L247 20L264 16Z',[242,132,328,78,pine,'#0e2015','#192314'])
        patch('M281 155Q279 201 255 227Q239 234 224 227L201 216L199 193L243 182L255 157Z',[240,202,247,237,'#0a1c11','#122315','#202d1a','#434625','#162c1f'])
        patch('M283 37Q303 4 309 25Q349 38 315 48L325 67L291 60L278 52Z',[301,26,327,47,'#1b2b17','#2c371f','#202e1a'])
        const bag=part('loop',269,1,{r:[0,6.2,-7.7,5.2,-3.3,1.9,-.77,0]})
        const twig=part('mugwort',279,62,{r:[0,-9,8,-8,4,-2,1,0],sx:[1,.86,1.07,.97,1]},bag)
        const leaf='M273 61L276 44L282 49L288 40L286 25L296 34L303 16L308 31L325 36L302 44L320 60L293 55L288 65Z'
        skin(twig,leaf,[286,32,319,48,'#3a5222',sage,'#656e38'],sage,.3)
        detail(twig,'M278 60Q305 41 304 25M294 47L319 35M296 46L309 52M302 37L290 29',null,'#bdc47a',1.04)
        const tie=part('braid',269,37,{sx:[1,.94,1.07,.98,1]},bag)
        skin(tie,'M264 0L274 0L272 22Q280 22 280 29L284 32L285 40L277 41L273 48L266 48L259 40Q247 42 253 30L260 28L266 18Z',silk)
        detail(tie,'M265 -2Q269 24 269 56M273 -2Q269 24 269 56',null,silk,3.1)
        detail(tie,'M267 20L272 20M267 48L272 48',null,gold,2.34)
        for(let i=0;i<6;i++) {
            const [x,y]=point(269,35,11,6.5,i*tau/6)
            detail(tie,oval(x,y,i%3===0?5.8:3.12,4.1),null,'#ba3218',1.7)
            line(tie,arc(x,y,5,4,3.58,5.55),'#ee5b35',.33)
        }
        const belly=part('sachet',269,61,{r:[0,1.4,1.1,-1.8,2,-.9,0],sx:[1,.91,.99,.94,1]},bag)
        const d='M240 70Q237 58 250 58Q239 46 272 47L276 60Q305 53 299 69Q316 82 318 95Q327 107 310 124Q285 152 267 155Q231 146 215 114Q207 94 240 70Z'
        const satin=[228,70,288,150,'#4c130a','#bb2311','#89130c','#500804']
        skin(belly,d,satin,'#b9834f',1.34)
        detail(belly,'M248 65Q260 83 265 68Q273 87 289 72M235 76Q217 80 225 90Q209 92 218 103Q211 115 225 118Q221 129 238 132Q239 144 251 142Q258 158 268 153Q279 157 285 145Q299 145 302 130Q316 125 314 116Q325 104 315 99Q315 84 305 81',null,gold,1.27)
        detail(belly,'M268 64C230 49 234 78 268 64C307 46 302 75 268 64Q238 76 231 97',null,gold,1.79)
        detail(belly,'M245 136Q269 149 278 122M298 116Q283 76 313 92',null,'#b09b52',.84)
        for(const [i,x,y] of [[0,250,125],[1,291,95]]){
            let petals=''
            for(let j=0;j<6;j++){
                const a=j*.518+.48
                petals+='M'+[x,y]+'Q'+point(x,y,-10,-10,a-.45)+' '+point(x,y,-15,-15,a)+'Q'+point(x,y,-10,-10,a+.46)+' '+[x,y]+'Z'
            }
            detail(belly,petals,[x-7,y-17,x+4,y,'#fff4d1','#bc9369'],'#d5a77b',.46)
            detail(belly,oval(x,y-2,3.75,2.4),gold)
            const bird=part('flight'+i,i?280:258,i?120:102,{r:[0,3,-7,5,-4,0],delay:.11*i},belly)
            const u=i?287:255, v=i?120:102, dir=i?1:-1
            detail(bird,'M'+[u-10*dir,v-2]+'Q'+[u,v-7,u+6*dir,v+2]+'L'+[u+20*dir,v+5,u+9*dir,v+5,u+19*dir,v+12]+'Q'+[u,v+7,u-10*dir,v-2],'#4d9383','#c0b67a',.55)
            const wings=part('wing'+i,u,v,{sy:[1,1,.17,.89,.31,1,1],r:[0,-2,dir*19,0,dir*-12,1,0]},bird)
            const p='M'+[u,v]+'Q'+[u+3*dir,v-10,u+15*dir,v-(i?11:18)]+'Q'+[u+14*dir,v-6,u,v]+'Z'
            paint(wings,p,[u,v-16,u,v,'#838e62','#387566','#135045'],'#c2ba80',.48)
            line(wings,'M'+[u,v]+'L'+[u+12*dir,v-13],'#bcb785',.46)
        }
        for(const [i,x,y] of [[0,256,171],[1,269,173]]){
            const a=part('bead'+i,267,151,{r:[0,-8,13,-17,10,-6,2,0],delay:.071*i},belly)
            line(a,'M266 151Q'+[x,159,x,y+13],'#a02417',1.4)
            paint(a,oval(x,y,5),[x-3,y-3,x+2,y+4,'#c1c594','#91a07a','#5b6946'],gold,.34)
            paint(a,oval(x-2,y-2,.91),'#fffdb3')
            paint(a,oval(x,y+10,3.8,4.4),[x-3,y,x+4,y,'#884114',gold,'#96451b'])
            const end=part('tassel'+i,x,y+11,{r:[0,-7,16,-19,8,-4,2,0],sx:[1,.72,1,.64,.92,1],delay:.071+.07*i},a)
            const dx=i?31:36
            paint(end,'M'+[x-3,y+11]+'C'+[x-9,y+33,x-dx,y+26,x-dx-12,y+36]+'L'+[x-dx-2,y+46]+'Q'+[x+1,y+31,x+4,y+12]+'Z',[x,y+11,x-31,y+38,'#760906','#bd1a10','#86130c'])
            for(let j=0;j<7;j++)line(end,'M'+[x-3+j,y+12]+'C'+[x-6+j,y+36,x-dx-1+j,y+24+j,x-dx-12+j*1.6,y+37+j*1.72],j%2?'#e35025':'#560c07',.43)
            line(a,'M'+[x-4,y+12]+'L'+[x+4,y+13],gold,.82)
        }
    },
    vxfivefold(api) {
        const {describe,part,skin,patch,paint,line,detail,oval}=api
        describe('窗花中间的牡丹舒开，五只纸蝠依次把云翼折起，向花心飞近。翅面再次摊开，剪影重新围成一个圆。','牡丹开扇','五翼齐折','合成团花',[.17,.49,.78])
        const paper='#fbdfc6',red='#b91919',rust='#8a0913',cut='#ffe1c5'
        const X=252.6,Y=119
        patch('M156 114Q156 81 187 62L201 51Q225 16 296 34Q356 78 344 142Q324 211 267 204L203 204Q159 188 156 114Z',[174,42,236,208,'#fce2c7',paper,'#fbdcc0'])
        // These five cuts are asymmetric in the original paper. Keep the two
        // wing masks registered to each cut, including the pauses between bats.
        const outlines=[
            ['M249 41Q243 31 229 38Q211 44 208 61Q220 55 222 65L222 74Q230 59 238 73Q238 81 251 83Z',
             'M257 41Q263 32 279 39Q300 47 298 62Q287 50 285 70L283 75Q273 61 268 74Q265 83 255 83Z'],
            ['M293 110Q300 97 303 96Q308 88 294 83Q316 84 307 68Q331 68 337 100L329 106Z',
             'M292 107Q301 124 312 122L310 132Q329 117 331 137Q347 119 337 101L327 98Z'],
            ['M274 146Q282 141 295 153Q305 157 308 143Q313 164 325 144Q332 168 307 183L298 173Z',
             'M273 150Q265 158 271 169L259 175Q268 182 257 194Q283 210 305 186L306 176Z'],
            ['M234 152Q237 163 240 172L245 174Q236 184 245 195Q213 210 196 185L200 174Z',
             'M233 146Q222 141 209 152Q197 158 197 143Q191 161 177 143Q169 170 194 183L202 173Z'],
            ['M215 112Q211 124 193 122L197 132Q177 116 171 138Q157 116 167 99L175 99Z',
             'M212 110Q218 99 206 94Q202 86 211 82Q195 84 199 69Q176 68 168 100L177 108Z']
        ]
        const ring=part('circle',X,Y,{r:[0,-4,6,10,5,-2,0],sx:[1,1.01,.99,.95,1],sy:[1,.99,1.02,.96,1]})
        const petal=part('rosette',X,Y,{r:[0,11,-14,-8,5,0],sx:[1,1.12,.95,1.07,1],sy:[1,1.12,.95,1.07,1]})
        const flower='M220 121Q220 116 225 114L227 102L220 94L223 80L239 85L242 93L253 91L268 91L280 78L288 86L284 101L281 107L286 118L286 123L296 126L301 139L277 141L263 147L252 165L242 147L227 141L204 144L207 132L221 124Z'
        skin(petal,flower,red)
        for(let j=0;j<9;j++){
            const a=tau*j/9
            const pt=(r,b=0)=>point(X,Y,r,r,a+b)
            detail(petal,'M'+pt(11)+'Q'+pt(28,-.44)+' '+pt(25,-.15)+'Q'+pt(31)+' '+pt(25,.15)+'Q'+pt(28,.44)+' '+pt(11)+'Z',cut)
            detail(petal,'M'+pt(8)+'Q'+pt(17,.21)+' '+pt(20)+'Q'+pt(14,-.25)+' '+pt(8)+'Z',rust)
        }
        detail(petal,oval(X,Y,9.5,8.5),red,cut,1.5)
        for(let j=0;j<6;j++)detail(petal,oval(...point(X,Y,5,4,j*tau/6),1.9),cut)
        for(let i=0;i<5;i++){
            const a=i*tau/5
            const arm=(x,y)=>[X+x*Math.cos(a)-y*Math.sin(a),Y+x*Math.sin(a)+y*Math.cos(a)]
            const [dx,dy]=point(0,0,1,1,a-Math.PI/2)
            const pos=arm(0,-52)
            const bat=part('bat'+i,...pos,{x:[0,3*dx,-4*dx,.9*dx,-2*dx,0],y:[0,3*dy,-4*dy,.9*dy,-2*dy,0],r:[0,4,-5,3,-2,0],delay:i*.044},ring)
            for(const s of [-1,1]){
                // Fold the two wings toward the paper normal, seen edge-on.
                const wing=part('fan'+i+(s>0?'R':'L'),...arm(6*s,-54),{
                    axis:72*i,sx:[1,.89,.48,.35,.58,.97,.64,1],r:[0,3*s,-6*s,9*s,-7*s,s,0,0],delay:.046*i},bat)
                const q=(x,y)=>arm(s*x,y)
                const shape='M'+q(3,-79)+'Q'+q(30,-94)+' '+q(46,-58)+'L'+q(32,-55)+'L'+q(32,-45)
                    +'Q'+q(23,-61)+' '+q(15,-34)+'L'+q(3,-35)+'Z'
                const under='M'+q(5,-77)+'Q'+q(33,-97)+' '+q(44,-59)+'Q'+q(28,-73)+' '+q(30,-47)
                    +'Q'+q(16,-61)+' '+q(13,-37)+'L'+q(4,-40)+'Z'
                skin(wing,outlines[i][s<0?0:1],'#00ad190f')
                detail(wing,shape,'#1ae49854')
                detail(wing,under,[...q(6,-79),...q(20,-37),'#d0241b',red,rust])
                for(let k=0;k<4;k++){
                    let e=q(17+k*5.2,-72+k*3.3)
                    detail(wing,'M'+q(7,-45-k*4)+'Q'+q(10,-66)+' '+e+'Q'+q(15,-57)+' '+q(7,-45-k*4)+'Z',cut)
                }
                detail(wing,oval(...q(22,-69),4.1),cut)
                detail(wing,oval(...q(21,-68),2.33),red)
                detail(wing,oval(...q(16,-74),2.4),cut)
            }
            const torso='M'+arm(-6.4,-80)+'Q'+arm(0,-94)+' '+arm(6.4,-80)+'L'+arm(6.5,-48)+'Q'+arm(13,-34)+' '+arm(0,-27.8)+'Q'+arm(-14,-34)+' '+arm(-6.5,-48)+'Z'
            skin(bat,torso,red)
            detail(bat,'M'+arm(0,-47)+'Q'+arm(-8,-75)+' '+arm(0,-80)+'Q'+arm(8,-75)+' '+arm(0,-47)+'Z',cut)
            detail(bat,'M'+arm(0,-51)+'L'+arm(0,-73),null,red,.98)
            detail(bat,oval(...arm(-3,-37),1.4)+oval(...arm(3,-37),1.4),cut)
            const [x,y]=point(X,Y,74,74,a-.9415)
            const leaf=part('fourLeaf'+i,x,y,{r:[0,19,69,84,90],sx:[1,.86,1.14,1]},ring)
            let o=''
            for(let k=0;k<4;k++)o+=oval(...point(x,y,4,4,.785+k*Math.PI/2),2.87)
            line(leaf,o,red,1.14)
            paint(leaf,oval(x,y,1.08),'#c38125')
        }
    },
    vxcalabash(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('墨叶轻颤，两只葫芦荡开又挨拢。伏在瓜肩的秋虫弹起，舒开后腿，顺着藤蔓落回。','葫芦分开','鸣虫一跃','瓜藤回荡',[.2,.48,.76])
        const umber='#664523',paper='#f6ede4'
        patch('M191 118L226 112L235 111L232 94L238 84L248 82L253 103L268 116L275 89L282 92L288 105Q313 112 317 145L311 172L285 176Q272 213 230 209Q173 203 191 118Z',paper,-150,4)
        const twig=part('breeze',312,57,{r:[0,6,-7,3,-4,1.2,0],sy:[1,.95,1.05,.99,1]})
        const darkGreen='#303a31'
        patch('M289 77Q314 45 351 50L360 64L360 96L334 121L316 119L294 103Z',[323,65,347,85,'#f0e8dc','#f6ede3'])
        skin(twig,'M288 77Q297 62 311 61Q338 45 354 54L359 79L354 87L348 83Q350 95 339 102L332 119L324 115L320 110Q290 114 288 77Z',[295,68,342,100,'#222f28','#445147','#85906e'],darkGreen,.4)
        line(twig,'M319 77Q340 91 345 86M321 79Q323 89 327 93','#9a22251d',.6)
        detail(twig,'M301 94L318 77L347 65M323 78L330 112',null,'#373b28',.67)
        const tendril=part('tendril',331,113,{r:[0,7,-16,13,-6,0],sy:[1,1.13,.76,.95,1]},twig)
        patch('M299 120L332 114L339 136L318 141L312 132Z',paper,-196,5)
        line(tendril,'M330 113C336 127 310 140 320 128Q324 131 319 132','#917e33',.67)
        const small=part('small',279,93,{r:[0,-11,3.2,-7.2,1,0],x:[0,.5,1,0,-1,0]})
        const orange='M276 93L284 95L281 107C304 108 289 131 296 131C319 135 314 171 286 169Q259 164 274 136Q262 123 277 107Z'
        skin(small,orange,[273,129,303,159,'#d8a94b','#7c421c','#d89842','#b85124'],umber,.6)
        detail(small,'M279 95Q284 105 278 113M276 107L280 115L285 111',null,umber,1.7)
        line(small,'M307 151Q308 162 292 165','#8e5021',.56)
        field(api,small,7293,19,r=>[274+r()*28,157+r()*7,r()*.98],['#60372a1c','#50832913'])
        const large=part('sunGourd',246,87,{r:[0,9,-1.4,6,-3.9,2,0]})
        const shape='M241 85L250 85L251 108C269 118 271 126 263 143C295 174 269 207 240 205C195 207 195 161 228 142C218 133 223 119 238 108Z'
        skin(large,shape,[210,123,259,203,'#d99b2a','#fff09b','#f6bb37','#ae7428','#7a5327'],umber,.54)
        detail(large,'M240 109Q240 89 246 86Q246 108 253 110L245 113Z',umber)
        detail(large,'M211 177Q210 142 232 152Q242 159 225 168Q218 171 211 177','#72fffce7')
        detail(large,oval(235,122,4.2,2.7),'#96fff8df')
        line(large,'M242 92Q238 102 243 107M247 100L251 109M237 198Q209 193 209 178','#93432e15',.68)
        field(api,large,1829,24,r=>[218+r()*42,187+r()*8,r()*.85],['#a0602012','#51a02109','#75535622'])
        // Leave its old perch blank during the grasshopper's ascent.
        paint(large,'M194 133L209 113L217 115L224 133L225 142Q216 146 213 157L201 162Z',paper)
        const bug=part('cricket',216,145,{x:[0,0,0,-13,-17,3,0,0,0],y:[0,1,3,-28,-43,-32,-1,1,0],r:[0,4,-20,-13,29,44,7,-5,0]},large)
        for(const s of [-1,1]){
            const knee=part('fold'+(s+1),216,145,{r:[0,0,18,-26,-39,18,2,0],delay:.03*(s+1)},bug)
            line(knee,'M216 145L'+[212+s*2,149,212+s*2,154,209+s*2,158],darkGreen,.68)
            const tip=part('antenna'+(s+1),218,140,{r:[0,7,-10,22,-7,0]},bug)
            line(tip,'M219 140Q'+[215+s*6,124,214+s*11,126-s*6],'#9442271b',.37)
        }
        paint(bug,'M210 154Q212 140 218 139Q223 139 219 147Z',[210,150,219,142,'#443121','#b48634','#201f17'],darkGreen,.43)
        paint(bug,oval(220,140,1.83),'#3b2914')
        paint(bug,oval(220.5,139.6,.67),'#ffffde')
        line(bug,'M213 150L218 143M218 144L221 147L225 145',umber,.62)
    },
    vxfishlantern(api) {
        const {describe,part,skin,patch,paint,line,detail,oval}=api
        describe('灯杆向巷口一送，鱼灯仰头游出一道弧。前鳍划过烛光，绸尾一上一下拂过徽州的马头墙。','起杆','仰首摆鳍','绸尾落下',[.18,.44,.73])
        const cloth='#a6261c',indigo='#102135',warm='#feae42',light='#fff4bf',painted='#8b261c'
        const sky=[237,54,241,174,'#0c1d30',indigo,'#13263b','#162941']
        patch('M161 98Q175 86 206 80Q229 45 274 50L281 78L292 81Q290 43 346 38L338 78L352 83Q350 121 304 107L292 117L300 137L266 138L259 155L209 158L164 135Z',sky)
        patch('M151 105L161 94L174 91L181 105L174 118L151 119Z',indigo)
        patch('M257 126L265 139L275 174L270 174L257 143Z',sky)
        const cane=part('bamboo',274,175,{r:[0,4,1,-2,3,1,0]})
        line(cane,'M274 175L252 117','#271710',2.73)
        line(cane,'M274 174L253 117','#ac774a',.59)
        const body=part('lamp',254,125,{r:[0,4,10,3,-5,2,0],y:[0,1,-2,-5,2,0]},cane)
        const fan=part('dorsal',249,86,{sy:[1,.67,1.09,.89,.7,1],r:[0,-9,4,-1,2,0]},body)
        skin(fan,'M211 92Q216 70 230 66Q247 51 263 52L246 63Q253 74 276 64Q256 74 286 89L275 97Z',[244,55,243,91,'#852423','#b33020','#fdab44'],cloth,.47)
        for(let i=0;i<6;i++)line(fan,'M'+[214+i*9.2,89]+'Q'+[219+i*7,71,246+i*3.1,56+i*3.5],'#9eda6325',.72)
        const rear=part('fork',296,96,{r:[0,10,-22,12,-13,7,0],sy:[1,.88,1,.91,1]},body)
        for(const [s,d,v] of [
            [1,'M291 99Q298 96 298 75Q306 53 326 49Q333 50 343 41Q337 56 328 57Q331 76 314 86L298 101Z',49],
            [-1,'M292 96Q302 72 324 82Q337 93 349 86Q342 122 317 101Q310 95 294 101Z',102]]){
            const fin=part('silk'+(s+1),299,93,{r:[0,-6*s,6*s,-8*s,11*s,-3*s,0],sy:[1,.72,1.06,.82,1],delay:s>0?.044:.11},rear)
            skin(fin,d,[297,93,334,v,'#b03522','#feae68','#98211e','#896964'],'#de8250',.45)
            for(let j=0;j<4;j++)line(fin,'M'+[297+j,94]+'Q'+[306,84-s*(9+j*2),333,v+4*j*s],'#a2f6b276',.49)
        }
        for(const [i,x,y] of [[0,214,136],[1,269,124]]){
            const fin=part('far'+i,x,y,{r:[0,-28,12,-14,21,-7,0],sy:[1,.8,1.08,.73,1]},body)
            const d=i?'M267 123Q282 114 290 123Q287 132 300 133Q276 138 267 123Z':'M212 138Q219 134 224 137Q222 150 235 156Q215 154 212 138Z'
            skin(fin,d,cloth,'#d7793e',.54)
            line(fin,'M'+[x,y]+'Q'+[x+3,y+3,x+17,y+10],'#ffb259',.62)
        }
        const core='M168 113C186 88 221 78 240 81C264 78 283 101 299 90Q300 116 270 124C247 129 209 156 170 131Q165 128 172 124Q164 119 168 113Z'
        skin(body,core,[222,81,230,140,'#b53a1b','#fd953a','#ffcb70','#fce5a3'],painted,.97)
        detail(body,'M170 111Q188 86 220 89Q237 106 217 134Q190 140 170 129Q192 125 170 111Z',[191,91,194,130,'#a62e19','#cf3818','#ffb949','#fedb88'],painted,.79)
        for(let i=0;i<6;i++){
            const x=216+i*12,y=[85,82,83,87,92,95][i]
            const h=[50,50,47,39,30,19][i]
            detail(body,'M'+[x,y]+'Q'+[x+18,y+16,x+7,y+h*.42]+'Q'+[x+22,y+h*.51,x+6,y+h*.73]+'Q'+[x+17,y+h*.79,x+5,y+h],null,'#b8371b',1.24)
            detail(body,'M'+[x+2,y]+'Q'+[x+12,y+h*.4,x+4,y+h],null,'#96491f',.56)
        }
        detail(body,oval(198,109,9.3),warm,painted,1)
        detail(body,oval(196.6,108,6.6),'#35170f',light,.56)
        detail(body,oval(194,105,1.8),light)
        const lip=part('lip',180,121,{r:[0,17,-4,12,-6,0]},body)
        line(lip,'M173 115Q158 103 163 98M171 117Q162 112 159 112','#e8a160',.55)
        detail(lip,'M181 123Q161 106 169 119Q178 121 172 127Q173 134 181 123Z',cloth,warm,.96)
        const glow=part('flame',230,113,{sx:[1,.69,1.13,.91,1.15,.73,1],sy:[1,.95,.82,1,.91,1],a:[0,.95,.39,.98,.14,.7,0]},body)
        for(let i=0;i<4;i++)paint(glow,oval(235,112,35-i*7,16-i*3),'#29ffeda1')
        const front=part('near',223,132,{r:[0,26,49,-13,26,-8,0],sy:[1,.91,.68,1,.76,1]},body)
        skin(front,'M220 132Q240 123 249 132Q248 145 261 151Q228 152 220 132Z',[221,131,256,149,'#bd3615','#a83f28','#bf6540'],painted,.6)
        for(let j=0;j<4;j++)line(front,'M224 132Q'+[234+j*3,140-j*3,250+j*1.3,148-j*1.3],'#c7f2a973',.54)
        const spark=part('firefly',306,73,{y:[0,-9,-18,-24],a:[0,.4,.93,0]})
        field(api,spark,55045,17,r=>[204+135*r(),69+80*r(),.76*r()],[warm,light])
    },
    vxlongevity(api) {
        const {describe,part,patch,paint,skin,line,detail,oval}=api
        describe('送寿的小仙童一起屈膝，踮脚把漆盘往上一托。蟠桃稳稳升起，绿衣童子踢了踢鞋尖，红衣童子慢半拍跟上。','沉肩蓄力','齐心托桃','错步向前',[.18,.42,.72])
        const paper='#fbe0d8',sepia='#77452e',gold='#eec17b'
        const jade='#749588',ink='#24211c',flame='#ba3424',skinTone='#fac498'
        patch('M206 92Q219 33 291 14L328 45L341 98L306 109L206 111Z',paper,-178,0)
        patch('M196 92L228 88L255 95L255 143L191 139L191 106ZM272 95L328 93L346 108L347 137L304 150L273 148Z',paper,-176,0)
        const arch=part('spring',274,150,{y:[0,3.7,-3.4,-2.6,1,-2.3,0],sy:[1,.96,1.032,1.018,.99,1.02,1]})
        const tray=part('offering',265,95,{y:[0,1,-1.3,0,.3,-.6,0],r:[0,-.85,.9,-1.06,.6,0]},arch)
        const peach='M228 92C215 57 250 36 271 26Q282 16 286 22Q303 40 314 50Q324 39 302 36Q324 33 320 60Q329 74 312 95Z'
        skin(tray,peach,[279,22,270,93,'#e56375','#f6b3ae','#fff4dc','#e9d79b'],'#bd755c',.4)
        detail(tray,'M283 23Q285 33 298 47M279 28Q260 58 266 76',null,'#86e79990',1.46)
        const leaf=part('peachLeaf',262,92,{r:[0,-.5,-5,3,-2,1,0]},tray)
        skin(leaf,'M258 93Q270 66 306 61L321 54Q322 83 258 93Z',[292,63,299,87,'#6b7637','#9aac73','#586a43'],gold,.65)
        detail(leaf,'M262 90Q292 81 318 56M285 78L290 69M289 76L306 77',null,'#f2cf85',.63)
        const platter='M220 92Q221 89 314 92L307 106L230 107Z'
        skin(tray,platter,[242,90,242,105,'#873822','#c45426','#630f0b'],gold,.71)
        line(tray,'M221 92Q262 91 314 93M227 101Q271 103 310 101',gold,1.1)
        detail(tray,oval(270,97,5.6,3),gold)
        for(const [s,key,col] of [[1,'left',jade],[-1,'right',flame]]){
            const left=s>0
            const x=left?221:309,waist=left?227:297
            const robe=part('robe'+key,waist,149,{r:[0,-2*s,2*s,0,-1.9*s,1*s,0]},arch)
            const torso=left?'M212 128L233 112L239 118L244 144L241 152L210 151Z':'M310 128L294 113L284 119L278 149L311 153L314 129Z'
            skin(robe,torso,col,sepia,.54)
            const head=part('cheeks'+key,x,127,{r:[0,4*s,-8*s,-3*s,5*s,0]},robe)
            const face=left?'M201 123L196 135L193 131L193 112Q196 107 203 108L211 101Q209 91 228 102Q238 112 233 122Q215 139 201 123Z':
                'M301 117Q302 105 309 104Q315 92 324 105L330 108Q349 108 338 130L331 137L326 129Q309 137 301 117Z'
            skin(head,face,[x,105,x+9*s,126,'#50251d','#ffecbb',skinTone,'#e38b68'],sepia,.56)
            detail(head,oval(x-s*18,116,6)+oval(x,104,6,5),ink)
            detail(head,left?'M202 114L194 132L202 129ZM202 117L199 135L205 126Z':'M328 115L340 130L332 128ZM326 120L327 134L333 133Z',col,gold,.54)
            detail(head,'M'+[x-s*14,107]+'Q'+[x-19*s,117,x-9*s,127]+'L'+[x-11*s,115]+'Q'+[x-12*s,107,x+3*s,105]+'Q'+[x+7*s,98,x-14*s,107]+'Z',ink)
            detail(head,oval(x-14*s,116,2.3),gold)
            for(const d of [-1,1])detail(head,arc(x+s*5+d*4,115-2*s*d,1.86,1.37,3.4,6.1),null,sepia,.75)
            detail(head,oval(x+8*s,119,1.53,1.67),'#9b3c30')
            detail(head,oval(x-2*s,122,2.4),'#caec8066')
            const arm=part('wrists'+key,left?234:289,130,{r:[0,-1*s,-3*s,1*s,0]},arch)
            skin(arm,left?'M219 126L239 110Q246 96 258 101L249 108L253 125Q253 142 234 146Z':
                'M280 125L286 117L284 109Q264 98 288 100L294 115L309 130L296 146Q275 140 280 125Z',col,sepia,.6)
            detail(arm,left?'M239 115Q245 93 260 102L250 109L251 120Z':'M296 115Q288 94 277 101L286 110L286 120Z',skinTone,sepia,.5)
            detail(arm,left?'M238 113Q247 116 251 124M231 118Q239 122 241 134':'M285 125Q287 116 298 114M288 135Q293 130 299 128',null,gold,1.14)
            // The knees travel in opposite order. The planted shoes keep contact with the cloud.
            const knee=part('kick'+key,left?205:275,left?181:182,{r:[0,4,0,15,-5,11,0],y:[0,.8,-2,-1,0,-1,0],delay:left?0:.107})
            if(left)patch('M176 178L201 171L214 184L192 202L182 202L174 190Z',[186,181,186,202,paper,paper,'#f8ecdc'])
            else patch('M249 184L267 176L293 180L274 205L250 201Z',[264,188,264,204,paper,'#f9e6d6','#e6c1a4'])
            const leg=left?'M190 183Q204 169 214 183L191 200Q185 206 178 189Q177 180 190 183Z':
                'M270 181Q290 173 292 188L270 205Q256 202 256 190L264 186L270 188Z'
            skin(knee,leg,[199,181,188,193,'#c8ab7e','#ffeece',col],sepia,.48)
            detail(knee,left?'M181 182Q196 182 199 194L192 202Q186 202 179 188Z':'M266 188Q274 188 278 198L271 205Q265 204 256 193Z',col,sepia,.53)
            detail(knee,left?'M181 184L193 199':'M258 191L272 203',null,gold,1.27)
            const hem=part('brocade'+key,waist,145,{sy:[1,.97,1.045,1,.982,1.036,1],r:[0,-.77,1.28,-.7,.8,0]},arch)
            skin(hem,left?'M210 146L240 146L253 178Q234 200 220 181L212 191L191 181Z':'M278 147L311 150L325 184Q305 202 298 183L289 194L265 186Z',col,sepia,.66)
            detail(hem,left?'M193 178L212 188L228 161M220 180Q228 190 251 178M207 149L239 154':'M270 183L289 190L302 157M298 182Q311 194 323 183M278 152L311 155',null,gold,1.37)
            for(const [xx,yy] of left?[[226,135],[211,167],[239,177]]:[[302,134],[285,169],[310,178]]){
                let d=''
                for(let j=0;j<6;j++)d+=oval(...point(xx,yy,3.4,3.4,j*tau/6),2.44)
                detail(yy<140?arm:hem,d,'#f6c692','#ffeeca',.4)
                detail(yy<140?arm:hem,oval(xx,yy,2.4),'#d96427')
            }
        }
    },
    vxsilverlock(api) {
        const {describe,part,patch,paint,skin,line,detail,oval}=api
        describe('三只银铃在长命锁下交错荡开。链节一环牵一环，中间重一些的铃铛晚一步回摆，松石接住了铃面的一点银光。','银铃错开','垂链交会','余韵渐息',[.16,.42,.7])
        const indigo='#101929',ash='#3c3838',silver='#c7c6bb',white='#fff8e4'
        for(const [i,x,y,n,ox,oy] of [[0,219,136,7,218,196],[1,264,149,7,265,208],[2,309,136,7,311,196]]){
            const center=i===1
            const background=center?[238,168,282,225,indigo,'#0c1424','#192238','#121a27'] :
                [x-8,143,x+13,214,'#0f1929','#101726','#141e30','#111828']
            patch('M'+[x-4,y]+ 'L'+[x+4,y,x+5,oy-15,x-4,oy-15]+'Z'+oval(ox,oy,16.6,16.88),background,-Math.round(x-98),0)
        }
        for(const [i,x,y,n,ox,oy] of [[0,219,136,7,218,196],[1,264,149,7,265,208],[2,309,136,7,311,196]]){
            const left=i===0,center=i===1
            paint(null,oval(x,y,.88,2.53),silver)
            const amp=left?1:center?.63:-.88,delay=center?.075:left?0:.032
            let link
            const step=6.33
            for(let j=0;j<n;j++){
                const cx=x+(ox-x)*j/(n-1),cy=y+3.2+j*step
                const rr=j===0?17.5:2.25
                const swing=(t)=> {
                    const q=Math.max(0,(t-delay-.009*j)/(1-delay-.009*j))
                    return amp*rr*Math.sin((center?2.51:2.82)*tau*q)*Math.pow(1-q,1.53)*Math.min(1,q*11)
                }
                const prev=link
                link=part('chain'+i+'_'+j,cx,cy-3.1,{r:swing},prev)
                const w=j%2===0?.48:2.37
                line(link,oval(cx,cy,w,4.65),ash,2.23)
                line(link,oval(cx,cy,w,4.65),[cx-3,cy-3,cx+3,cy+3,'#58545c',silver,'#827770',white,'#544944'],1.22)
                if(w>1)line(link,arc(cx,cy,w,4.65,2.87,4.22),white,.66)
            }
            const bell=part('bell'+i,ox,oy-16,{r:[0,-9*amp,11*amp,-7*amp,5*amp,-4*amp,3*amp,0],delay:.05+delay},link)
            const mask=oval(ox,oy,15.7,16.21)
            skin(bell,mask,[ox-4,oy-16,ox,oy+15,'#686564','#bbaf9f','#51463f','#100e10'],'#242125',.88)
            detail(bell,'M'+[ox,oy+15]+'L'+[ox,oy+7],null,'#131214',1.63)
            detail(bell,oval(ox,oy+7,2.8),'#131214',silver,.64)
            detail(bell,'M'+[ox-15,oy+2]+'Q'+[ox,oy-.4,ox+15,oy+2],null,silver,.94)
            detail(bell,'M'+[ox-15,oy+4]+'Q'+[ox,oy+1.6,ox+15,oy+4],null,ash,1)
            let flowers=''
            for(let k=0;k<7;k++)flowers+=oval(...point(ox,oy-7,4.4,3.8,k*tau/7),2.5,1.86)
            detail(bell,flowers,silver,'#564b49',.41)
            detail(bell,oval(ox,oy-7,2.28),white)
            for(let t of [-1,1])detail(bell,arc(ox+t*9,oy-4,3,2,-1.7,2.7),null,silver,.8)
            const gleam=part('specular'+i,ox,oy,{x:[0,-4,5,-2,1,0],a:[0,.6,.3,.9,.1,.5,0],delay},bell)
            shine(api,gleam,ox-4,oy-9,3.24,white,silver)
        }
        const gem=part('turquoise',265,110,{x:[0,3,-1,-2,3,0],y:[0,-2,1,-2,2,0],a:[0,.56,.06,.8,.14,.71,0]})
        shine(api,gem,263,105,5.2,'#d7fffe','#77e8e8')
        line(gem,arc(265,111,6,8,2.9,4.1),'#fffaea',.66)
        const filigree=part('rabbits',260,103,{a:[0,.47,.23,.8,.27,0]})
        line(filigree,'M210 111Q215 101 230 101L241 95L229 94Q235 88 245 96Q249 101 259 97M277 96Q281 90 300 103Q288 93 278 99M279 108Q286 117 295 118','#85fffada',1.04)
        for(let [x,y] of [[244,99],[285,99]])paint(filigree,oval(x,y,.65),white)
    },
    vxgate(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('锦鲤收尾借力，沿金弧逆着瀑布跃入龙门。鱼影没入山光，下一朵水花又托起一尾红鲤。','卷尾蓄力','跃入金阙','破浪再起',[.15,.46,.78])
        const gold='#ffe498',lapis='#032a37',orange='#e35411'
        patch('M179 170Q179 146 196 143L215 141L204 122Q213 107 235 103Q240 94 261 94Q274 109 263 142L242 148L227 168L196 180L186 180Z',[222,128,270,139,'#0a3039','#0b3138','#0d363d','#143c43'])
        patch('M176 177Q175 158 185 149Q196 141 225 145L217 172Q193 189 196 199L188 198Q190 169 176 177Z',[194,150,194,195,'#0b3138','#0f3540','#183e44','#23556a'])
        paint(null,'M271 86Q248 85 244 100Q256 88 247 125Q259 101 261 114Q265 129 258 148Q268 140 273 123Z',[258,87,266,135,'#194440','#113b41','#0e3840','#144448'])
        line(null,'M258 88Q245 92 244 110M265 95Q262 95 261 105M268 125Q263 146 257 159','#674b7459',.37)
        const mist=part('mist',207,162,{x:[0,1.5,-.65,0],y:[0,-6,0],a:[.4,.72,.36,.5,.4]})
        field(api,mist,9014,70,r=>[178+r()*45,148+r()*43,r()*.7],['#beeacf9c','#bcd3edf3','#9ab38165'])
        for(let i=0;i<8;i++){
            const water=part('fall'+i,290,111,{y:[0,23,52,67],x:[0,-4,-9,-15],a:[0,.6,.23,0],delay:i*.061})
            const x=294+i*1.32
            line(water,'M'+[x,89+i%2*5]+'Q'+[x-3,99,x-(i%3+2),104+i%3*3],i%2?'#b7fff3cd':'#b2c9fdff',.44+i%3*.26)
        }
        const ex=part('trajectory',257,103,{
            x:[[0,0],[.13,-5],[.31,10],[.47,41],[.56,49],[.64,-19],[.76,-10],[.9,1],[1,0]],
            y:[[0,0],[.13,8],[.3,-21],[.45,-45],[.57,-49],[.62,78],[.75,41],[.91,-3],[1,0]],
            r:[[0,0],[.13,-10],[.3,-17],[.46,17],[.57,42],[.62,-22],[.77,-6],[.9,5],[1,0]],
            sx:[[0,1],[.15,.92],[.28,.9],[.49,.34],[.59,.02],[.62,.72],[.85,1],[1,1]],
            sy:[[0,1],[.15,1.04],[.28,.96],[.49,.34],[.59,.02],[.62,.72],[.85,1],[1,1]],
            a:[[0,1],[.48,1],[.56,0],[.63,0],[.74,1],[1,1]]
        })
        const tail=part('peduncle',229,137,{r:[0,-20,15,-19,17,-17,30,-10,16,0],a:[[0,1],[.49,1],[.54,0],[.77,0],[.85,1],[1,1]]},ex)
        const fin=part('caudal',223,149,{r:[0,-31,24,-27,13,4,-29,17,-8,0],sy:[1,.83,1.04,.93,1]},tail)
        const silk=[225,151,179,168,'#8b280f','#dc5312','#f9ba4d','#fff7b7']
        skin(fin,'M228 145Q222 151 204 148Q181 144 179 173Q191 156 205 160Q185 166 195 193Q201 178 218 172Q228 160 228 145Z',silk,gold,.4)
        for(let j=0;j<7;j++){
            const up=j<4
            line(fin,'M225 150C'+(up?[204,159+j*1.2,195,137+j*4,180+j*2,167-j*2]:[223,166,185+j*4,159+j,194+j*.79,189-j]),'#ceffd074',.67)
        }
        skin(tail,'M226 130L244 134Q233 159 214 161L216 150L222 146Z',[222,131,232,153,orange,'#aa210c',gold],'#e6a048',.38)
        const back=part('backFin',240,115,{r:[0,26,-14,21,-25,9,20,-9,0],sy:[1,.7,.9,.74,1]},ex)
        skin(back,'M242 112Q208 115 205 127Q219 121 226 121L215 141Q233 122 242 112Z',[240,113,213,133,'#d57621',gold,'#ffeaa8'],gold,.45)
        const side=part('fin',258,119,{r:[0,-18,32,-16,14,8,-36,7,0],sx:[1,.65,1.03,.79,1]},ex)
        skin(side,'M256 116Q271 129 255 145Q260 137 254 130L253 133Z',[256,120,255,146,'#b8340a','#e58625',gold],gold,.49)
        line(side,'M258 121Q262 132 257 142','#ffeb8d',.73)
        const body='M221 146Q227 128 234 115Q243 101 263 98Q275 109 224 148Z'
        skin(ex,body,[239,110,257,126,'#9c260e','#dc3c10','#f28224','#ffe48c'],gold,.55)
        const throat=part('gills',257,114,{r:[0,8,-3,6,0,-1,9,3,0]},ex)
        detail(throat,'M254 101Q260 99 264 99Q266 107 257 116Q251 118 249 113Z','#f78b2f',gold,.41)
        detail(throat,oval(259,105,1.95),'#2f1f1a',gold,.64)
        detail(throat,oval(259.3,104.2,.69),'#fffccc')
        for(let i=0;i<5;i++){
            const [x,y]=[229+i*3.92,133-i*4.68]
            detail(ex,arc(x,y,3.1,3.5,.34,4)+arc(x+4,y+2.71,3.1,3.4,.34,4),null,'#fbc568',.62)
        }
        const silkthread=part('whisker',262,100,{r:[0,9,-12,9,-4,6,12,-14,0]},ex)
        line(silkthread,'M262 100C252 90 241 104 236 102M264 102Q267 107 264 111',gold,.47)
        const rise=part('wake',215,169,{a:[0,.77,.33,0,0,.12,.35,.9,.29,0],x:[0,-4,8,0],y:[0,-7,-13,0,3,-6,-14]})
        field(api,rise,4507,47,r=>[181+r()*59,137+r()*50,.21+r()*.93],[gold,'#fff1b8','#d1872f'])
        const foam=part('foam',210,210,{a:[[0,0],[.15,1],[.29,0],[.46,0],[.62,1],[.8,1],[.9,0],[1,0]]})
        paint(foam,'M175 204Q195 213 217 192Q235 181 241 202Q232 185 222 203Q188 228 175 204Z','#1c4b62',gold,.64)
        skin(foam,'M155 197Q190 191 205 195Q219 193 240 192L266 209L267 240L154 240Z','#0031567f')
        const surf=part('breaker',212,196,{sy:[[0,1],[.3,1.18],[.53,.86],[.64,1.37],[.76,1.12],[.94,.93],[1,1]]})
        skin(surf,'M183 196L196 197Q216 168 250 176L262 191Q258 201 240 192L214 206L197 212Z',[231,179,219,204,'#ffe9be','#1b6781','#0e445e','#0f2a42'],gold,.53)
        detail(surf,'M188 198Q202 211 217 190Q226 177 247 183Q259 187 254 194Q250 196 249 190Q241 185 237 189Q227 181 213 199Q197 213 188 198Z','#e5ddb6',gold,.6)
        line(surf,'M202 193Q227 166 251 181M205 200Q220 185 229 188','#efefd7',.88)
        const light=part('glory',299,64,{a:[[0,0],[.31,.1],[.48,.79],[.54,1],[.66,.07],[.82,0],[1,0]],sx:[1,.5,1.1,1],sy:[1,.6,1.4,1]})
        shine(api,light,299,64,19,'#fffbd2','#ffda56')
        line(light,arc(302,68,23,24,1.34,5.55),gold,.73)
        field(api,light,1305,48,r=>[276+r()*52,42+r()*41,r()*.95],[gold,'#fffff3'])
    },
    vxtwinlotus(api) {
        const {describe,part,skin,patch,paint,line,detail,oval}=api
        describe('同一枝头的两朵莲花向彼此轻轻颔首，卷起的花瓣慢慢摊开。露珠滚下荷叶，水下的红白小鱼追着涟漪游来。','莲蕾颔首','展瓣落露','双鱼逐波',[.22,.53,.79])
        const rose='#cd6a70',warm='#fff0dc',leaf='#82783b',paper='#f3e4cf'
        patch('M172 62L191 40L188 24L215 23L226 0L271 2L286 10L313 31L294 51L281 71L256 81L233 94L189 98L189 72Z',paper,-167,39)
        patch('M278 95Q277 30 317 40Q351 45 342 93L308 96ZM248 74L263 72L278 95L286 105L308 82L321 85L298 110L290 124L284 124Q278 109 252 94Z',paper,-181,2)
        line(null,'M287.6 127L288 120','#877b42',3)
        line(null,'M287.6 127L288 120','#b5b567',1.14)
        // Both pedicels meet the same stem. Only the outer petals open.
        for(const [i,cx,cy] of [[1,322,79],[0,249,72]]){
            const joint=part('fork'+i,288,120,{r:i?[0,-9,-6,-4,1.3,-2,0]:[0,5.8,8.1,1,-3,1,0]})
            const stalk=i?'M288 121C290 110 302 102 306 95Q310 90 320 89L327 81':
                'M288 121C281 97 261 108 253 79L248 69'
            line(joint,stalk,leaf,2.47)
            line(joint,stalk,'#bbbf68',.69)
            const bud=part('heart'+i,cx,cy,{r:i?[0,-6,-5,3,0]:[0,5,-4,2,0]},joint)
            const base=i?'M283 83Q279 63 301 50Q323 37 338 60Q348 88 315 91Z':
                'M211 55Q197 46 194 27Q203 24 220 30Q215 4 235 13L246 20Q256 6 270 6L276 18L289 12L282 33L302 27L281 60Q294 77 252 73Q231 93 211 55Z'
            const tint=[cx-22,cy-54,cx-14,cy,rose,'#f0979c','#fff2d5','#f8baaf']
            skin(bud,base,tint,rose,.5)
            detail(bud,i?'M305 86Q324 91 332 54Q355 82 323 88L307 95Z':'M239 70L255 61L260 82L244 79Z',leaf,'#ac964a',.54)
            const x=i?303:239,y=i?71:49
            for(let k=0;k<6;k++){
                const a=(k-2.7)*.41-(i?.66:0)
                const p=(r,v)=>point(x,y,r,v,a-Math.PI/2)
                const q=p(i?16:22,i?21:36)
                const d='M'+[x,y]+'Q'+point(x,y,24,25,a-2.1)+' '+q+'Q'+point(x,y,24,23,a-.96)+' '+[x,y]+'Z'
                detail(bud,d,[...q,x,y,'#e6838c','#f9c4ae','#fff4dc'],'#cd6868',.4)
                detail(bud,'M'+[x,y]+'Q'+p(10,12)+' '+q,null,'#a3ffc1b1',.55)
            }
            detail(bud,oval(x,y,8,5),'#f9c354','#df922c',.54)
            field(api,bud,912+i,23,r=>[x-10+r()*20,y-7+r()*13,r()*.8],['#fff6cf','#dca733'],true)
            const edge=part('cup'+i,cx,cy,{r:i?[0,5,17,9,3,0]:[0,-4,-18,-14,3,0],sx:[1,.98,1.02,1.03,1]},bud)
            const outline=i?'M293 51Q316 29 335 61Q343 85 313 89L292 89L301 85Q305 61 325 60Q301 42 293 51Z':
                'M179 58Q195 42 209 54C223 62 230 68 251 71Q230 94 192 94Q198 76 212 74Q196 72 179 58Z'
            skin(edge,outline,[cx-25,cy-23,cx,cy+13,'#d56580','#ffada7','#fde4ce'],rose,.49)
            detail(edge,i?'M296 87Q316 81 332 62M307 86Q326 72 332 65':'M190 91Q223 74 246 71M183 57Q201 56 222 69',null,rose,.52)
            const tip=part('rim'+i,cx-4,cy-1,{r:[0,4,7,-2,1,0],sy:[1,.91,1.08,1]},bud)
            if(!i)skin(tip,'M199 61Q215 69 232 62Q243 57 249 57L274 33Q275 64 253 70Q221 85 199 61Z',[209,47,225,72,rose,'#f7acaa','#fbdac4'],rose,.56)
            else line(tip,'M323 85Q332 77 334 71','#db7881',.7)
        }
        const water='#fff7e9'
        paint(null,oval(226,172,6,6.2),[221,169,231,176,'#94a387','#8c9e84','#859d86'])
        line(null,'M220 174Q227 176 231 170M222 177Q229 170 230 166','#63879872',.58)
        const drop=part('dew',226,172,{x:[[0,0],[.24,2],[.44,-12],[.62,-21],[.77,-21],[.78,0],[1,0]],
            y:[[0,0],[.16,-1],[.41,9],[.53,20],[.59,41],[.76,41],[.8,0],[1,0]],
            a:[[0,1],[.57,1],[.62,0],[.78,0],[.97,1],[1,1]],sy:[1,.91,1.14,1,.89,1]})
        paint(drop,oval(226,172,4.78),[226,167,226,177,'#41c7dbaf','#576c927c','#e4f4f0d6'],water,.57)
        paint(drop,oval(224,170,.86),water)
        patch('M282 209Q285 203 296 199L312 191L319 195L316 209L295 215Z',[303,194,304,215,'#eee0c9','#e8dac1','#ded0bd'])
        ripple(api,'ring',205,212,45,6,.51,water)
        for(let i=0;i<2;i++){
            const x=i?299:287,y=i?209:206
            const minnow=part('minnow'+i,x,y,{
                x:[0,-3,-1,-19,-52,-29,-8,0],y:[0,3,0,2,8,12,8,0],r:[0,13,-9,0,19,195,219,360],delay:i*.044})
            const tail=part('tail'+i,x+12,y-4,{r:t=>22*Math.sin(9*tau*t)},minnow)
            const color=i?'#837e76':'#ce4026'
            paint(tail,'M'+[x+11,y-5]+'Q'+[x+19,y-6,x+25,y-13]+'L'+[x+23,y-9,x+26,y-8,x+10,y-3]+'Z',i?'#76959496':'#a3ee8157')
            paint(minnow,'M'+[x,y]+'Q'+[x+5,y-6,x+16,y-5]+'Q'+[x+3,y+3,x,y]+'Z',[x,y,x+14,y-5,color,paper],color,.29)
            paint(minnow,oval(x+2.3,y-.9,.5),'#392625')
            line(minnow,'M'+[x+6,y-1]+'L'+[x+8,y+1],color,.41)
        }
    },
}
