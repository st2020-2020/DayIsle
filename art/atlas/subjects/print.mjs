// Pixel tiles, screen-print ink, gouache and offset halftones.
export default {
    pixel(s) {
        const {describe,part,paint,skin,patch,detail,line}=s
        describe('流星越过山城，黑猫歪着脑袋追看。尾巴从木栏边卷起，檐下的小灯笼也晃了晃。','流星','歪头','卷尾',[.223,.42,.736])
        const ink='#0D092C', copper='#FF9050'
        const tile=(x,y,w,h=w)=>'M'+[x,y]+' L'+[x+w,y]+' L'+[x+w,y+h]+' L'+[x,y+h]+'Z'
        patch(tile(252,25,21,15),'#050742',-35)
        part('star',260,36,{x:[0,-8,-23,-42,-61,-85],y:[0,4,13,21,30,37],a:[1,1,1,.76,0,0]})
        for(let i=0;i<3;i++){
            let p=''
            for(let j=0;j<4;j++){
                const u=4*i+j
                p+=tile(259.6+u*1.72,35.1-u,1.81,1.03)
            }
            paint('star',p,['#FFD399','#C48BA0','#565194'][i])
        }
        paint('star',tile(259,34.2,1,3.8)+tile(257.6,35.4,4,1),'#FFF9BC')
        patch(tile(295,53,32.2,32.9),[298,53,298,86,'#080947','#0F0A4E','#0B0949'],-32)
        part('lamp',311.6,44,{r:[0,7,-4,8,-7,4,-2,0]})
        const globe='M296 62 L298 62 L298 59 L302 59 L302 57 L306 57 L306 54 L317 54 L317 57 L321 57 L321 59 L325 59 L325 62 L327 62 L327 73 L325 73 L325 76 L321 76 L321 78 L316 78 L316 81 L306 81 L306 78 L301 78 L301 76 L298 76 L298 73 L296 73Z'
        paint('lamp',tile(310.5,44,1.7,11),'#72272D')
        skin('lamp',globe,[296,63,327,62,'#C32B23','#FC7435','#FFE999','#FF772F','#C62F23'])
        let ribs=''
        for(let i=0;i<6;i++)ribs+=tile(296+Math.abs(3-i)*2,57+i*4,31-Math.abs(3-i)*4,.99)
        detail('lamp',ribs+tile(306,52,11,3)+tile(306,81,11,4),'#A72D1F')
        part('light',311,69,{a:[0,.3,.62,0,.48,.15,.52,0]},'lamp')
        paint('light',tile(303,63,17,13)+tile(306,59,11,18),'#82FFCE54')
        const town=[267,125,263,157,'#252058','#4E2669','#482460','#432263','#713A69']
        patch(tile(252.7,126,27,27.8)+tile(252,136,29.5,12),town)
        paint('root',tile(253,137,6,14)+tile(260,140,12,6)+tile(272,134,9.5,20),'#492250')
        paint('root',tile(252,138,6.8,.97)+tile(275,132,8.7,2),'#291B4A')
        patch(tile(290.2,174,16.9,26),[294,175,294,201,'#30194F','#5D3173','#452665','#7F3D79'])
        paint('root',tile(291,182,8.3,8.6)+tile(301,185,7,11),'#552966')
        paint('root',tile(301.4,193,2.2,2.9)+tile(294,186,2.1,2.6)+tile(276,139,1.6,2.6),'#FFA262')
        const tail=part('tail',284.9,201,{r:[0,-11,-6,18,8,-26,-29,2,0]})
        const tip=part('tip',302.4,188,{r:[0,-9,5,21,18,4,-28,-12,0],delay:.049},tail)
        const hook='M282 199 L290 199 L290 197 L294 197 L294 195 L296 195 L296 193 L298 193 L298 189 L299 189 L299 185 L305.6 185 L305.6 194 L304 194 L304 198 L302 198 L302 200 L299 200 L299 202 L294 202 L294 204 L282 204Z'
        const curl='M299 189 L299 182 L295 182 L295 181 L292.8 181 L292.8 177 L295 177 L295 175 L301 175 L301 177 L303 177 L303 179 L305 179 L305 183 L306 183 L306 189Z'
        paint(tail,hook,ink)
        paint(tip,curl,ink)
        line(tip,'M293 181 L293 177 L295 177 L295 175 L301 175 L301 177 L303 177 L303 179 L305 179 L305 183','#D37862',.82)
        line(tail,'M286 199 L290 199 L290 197 L294 197 L294 195 L296 195 L296 193 L298 193 L298 189','#CE695F',.86)
        part('purr',266,171,{sy:[1,1.069,1.096,1.09,1.015,.982,1]})
        paint('purr','M252 172 L252 164 L254 164 L254 158 L256 158 L256 150 L278 150 L278 156 L281 156 L281 164 L284 164 L284 170Z',ink)
        const head=part('head',267,153,{r:[0,-6,-13,-8,6,13,-3,0],y:[0,-1,1,0]},'purr')
        const ear=part('ears',266,141,{sx:[1,.92,1,.99,1],r:[0,1,4,-.6,0]},head)
        paint(ear,'M253 142 L253 128 L254 128 L254 127 L257 127 L257 129 L260 129 L260 131 L262 131 L262 134 L270 134 L270 132 L272 132 L272 130 L274 130 L274 128 L276 128 L276 127 L278 127 L278 140Z',ink,copper,.83)
        paint(head,'M252 140 L255 140 L255 137 L278 137 L278 139 L280 139 L280 150 L278 150 L278 153 L275 153 L275 155 L257 155 L257 153 L254 153 L254 150 L252 150Z',ink)
        line(head,'M254 138 L254 140 L252 140 L252 149 L254 149 L254 151 L257 151 M279 140 L280 140 L280 148 L278 148 L278 151','#FF965A',.83)
        for(let i=0;i<3;i++){
            const k=part('house'+i,235,150,{a:[0,.46,.02,.89,.87,.54,0],delay:.17*i})
            let p=''
            for(const [x,y] of [[244,135],[292,139],[289,167],[224,167],[301,103],[213,181],[291,120]])p+=tile(x+i*1.3,y,1.32,2.36)
            paint(k,p,'#FFDC83')
        }
    },
    canyon(s) {
        const {describe,part,paint,skin,detail,line,oval,patch}=s
        describe('敞篷车沿峡谷公路入弯，白边轮胎飞转。乘客回过头，金发和白丝巾接连被风挑起。','入弯','回头','风扬起',[.195,.442,.689])
        const sand=[246,145,248,164,'#D75430','#D5582D','#C44B2A','#D65B28','#E16930']
        patch('M236 165 L241 157 L253 156 L251 154 L255 153 L254 149 L262 146 L268 146 L267 149 L277 148 L285 146 L294 147 L299 151 L313 150 L322 153 L318 159 L304 161 L313 169 L234 170Z',sand,1,-26)
        detail('root','M250 156 L270 153 L277 150 L280 151 L286 149 L293 152 L300 151 L288 154 L278 154 L267 157Z M300 158 L307 155 L322 154 L315 155Z','#9C89322A')
        detail('root','M259 148 L268 146 L266 148 M278 157 L284 155 L307 154 M302 151 L307 148 L313 150',null,'#9FEB7D46',.53)
        patch('M185 166 L233 165 L263 163 L311 167 L324 169 L323 179 L184 196Z',
            [247,163,250,188,'#CB4924','#FC8832','#EF8233','#F7A33F'])
        // The exposed shoulder follows the slope of the printed strata.
        patch('M182 166 L205 164 L214 193 L185 196 L183 187 L176 187 L184 183 L182 181 L179 181 L186 178 L178 175 L186 172 L180 170 L185 168Z',
            [181,165,185,196,'#D35033','#E75F30','#B34530','#C95338','#EE7433','#F07025','#FB8C32','#FA973C'],-31,3)
        patch('M185 166 L189 160 L192 164 L194 166Z','#DC5D34',-8,1)
        patch('M197 191 L323 175 L325 183 L316 196 L293 204 L211 205 L188 197Z',
            [217,190,256,205,'#674130','#3B2B25','#1F1A17','#211C18'])
        patch('M182 191 L213 188 L218 200 L181 201Z',
            [183,191,184,200,'#F79032','#FC993D','#FB9937','#633B2C','#573328','#533328'],-36,3.8)
        detail('root','M178 171 L185 169 L187 170 L192 169 L194 167 L196 168 L204 167 L215 171 L207 171 L203 173 L197 172 L194 174 L176 176Z','#8A9E372A')
        detail('root','M175 184 L182 184 L184 181 L186 182 L195 180 L197 181 L198 179 L201 178 L203 179 L212 178 L199 182 L193 182 L190 184 L184 184 L183 186 L179 185Z','#AC8D4125')
        detail('root','M179 185 L188 183 M184 180 L195 178 M190 189 L197 188 M196 187 L201 187 M183 190 L186 189 M189 172 L195 170 M195 173 L199 172',null,'#A5A83E27',.75)
        detail('root','M179 191 L193 190 M189 183 L197 181 M178 179 L182 178 M184 168 L190 167 M182 195 L193 193',null,'#B1FFD778',.56)
        detail('root','M175 198 L216 193 M181 201 L192 200 M186 199 L203 197',null,'#94E99753',.48)
        let grit=''
        for(let i=0;i<68;i++){
            const x=i<36 ? 180+(i*17)%23 : 254+(i*17)%59
            const y=i<36 ? 169+((i*7)%24)-.12*(x-180) : 149+(i*11)%13
            grit+='M'+[x,y]+' L'+[x+.3+(i%4)/3,y-.35]
        }
        detail('root',grit,null,'#90712F1F',.58)
        paint('root','M194 203 Q243 192 302 187 L315 193 L293 203 L206 211Z','#A6221517')
        // Surface markings travel in the opposite direction to the car.
        for(let i=0;i<3;i++){
            const k=part('road'+i,258,198,{x:[55,10,-18,-60,-112],y:[-8,-3,4,14,24],sx:[.43,.79,1.24,1.32],a:[0,.72,.9,.11,0],delay:i*.18})
            paint(k,'M197 205 L244 196.8 L248 197.3 L200 207Z','#E3893D')
            line(k,'M216 211 L247 205 M248 209 L275 203','#A3FFBC5D',.46)
        }
        const ride=part('turn',264,192,{x:[0,4,8,4,-2,0],y:[0,-1,-3.1,-4.4,-1,0],
            r:[0,1.6,-1,-2.5,-.71,0],sx:[1,.97,.909,.942,1.02,1],sy:[1,.99,.958,.93,.984,1]})
        paint(ride,'M174 211 Q217 202 268 196 L307 189 L320 195 Q290 202 196 218 L161 222Z','#AC170D0E')
        paint(ride,'M211 192 L231 192 L227 204 L216 205Z M280 188 L294 179 L295 195 L282 202Z M313 177 L319 175 L319 190 L311 195Z','#1F1717')
        for(const [i,[x,y,rx,ry]] of [[287.7,194.3,4.58,9.42],[317.6,187.3,2.78,7.19]].entries()){
            paint(ride,oval(x,y,rx,ry),'#FFE3AA','#38211C',1.26)
            paint(ride,oval(x,y-.32,rx*.71,ry*.65),'#574536','#C75028',.59)
            const wheel=part('wheel'+i,x,y,{sx:rx/ry},ride)
            const spokes=part('spokes'+i,x,y,{r:[[0,0],[.35,399],[.65,758],[1,1080]]},wheel)
            let p=''
            for(let j=0;j<5;j++){
                const theta=2*j*Math.PI/5
                p+='M'+[x,y]+' L'+[x+.52*ry*Math.cos(theta),y+.52*ry*Math.sin(theta)]
            }
            line(spokes,p,'#F7CCA1',.85)
            paint(spokes,oval(x,y,1.61),'#E1B372','#B84A2B',.27)
        }
        part('suspension',258,179,{y:[0,-.78,.42,-.62,-.16,-.9,.3,-.3,-.7,0],r:[0,-.46,.56,0,-.22,.3,0]},ride)
        const chassis='suspension'
        paint(chassis,'M238 166 L241 159 Q277 156 306 165 L313 170Z',[272,159,271,171,'#321916','#69271B','#170F0F'],'#E28C51',.44)
        part('driver',261,164,{r:[0,-5,6,8,-4,0],sx:[1,.94,1,.89,1]},chassis)
        skin('driver','M249 165 L251 161 L257 159 L256 149 L258 147 L265 147 L267 149 L265 158 L272 162 L276 165Z',
            [262,147,263,165,'#1B1211','#3C271E','#973F24','#E4B77A','#FFE6A1'])
        detail('driver','M256 154 Q255 145 265 148 L264 151 L262 155 L258 157Z','#221B16')
        detail('driver','M263 152 L267 151 L267 153 L264 154Z','#160E0C')
        detail('driver','M253 161 Q260 158 269 161 L275 165 L250 165Z','#FFE2A2')
        part('passenger',286,165,{r:[0,1,-9,-10,1,0],sx:[1,1.03,.852,.91,1]},chassis)
        skin('passenger','M277 166 L278 161 L282 160 L280 154 L283 149 Q292 150 293 162 L298 166Z',
            [287,151,286,165,'#50231A','#C36231','#682618','#CF8D50'])
        detail('passenger','M279 162 L283 159 L285 163 L289 160 L293 165 L279 164Z','#AA281D')
        paint('passenger','M279.7 153.3 L284 153.4 L283.5 155.3 L281 155.3Z','#2A1516')
        const hair=part('hair',284,151.2,{r:[0,3,-25,-6,-20,7,-18,0],sy:[1,.82,1,.9,1]},'passenger')
        skin(hair,'M281 152 C283 145 288 151 290 149 Q292 148 295 150 Q299 152 294 155 Q289 159 286 157 L285 154Z',
            [289,148,289,157,'#FFD869','#FFAD36','#CA5420','#FCBD51'])
        detail(hair,'M282 151 Q285 149 289 151 Q295 154 297 151 M286 154 Q291 157 294 152',null,'#FFF1A8',.52)
        part('scarf',285,160,{r:[0,-16,-4,-14,4,-7,2,0]},'passenger')
        part('silk',301,156.9,{r:[0,25,-11,-14,14,5,-22,0],delay:.057},'scarf')
        paint('silk','M299 156 Q304 152 309 154 Q314 156 318 153 L315 156 L318 156 Q312 161 300 158Z',[306,153,307,159,'#FFF3B5','#FFC77F','#FDDBA4'])
        paint('scarf','M282 160 C289 158 295 158 302 154 L305 158 C298 157 293 164 282 161Z','#FFDEA4')
        const outer='M186 168 L239 165 Q267 163 304 167 L323 170 L324 181 L320 183 Q319 171 315 181 L314 187 L294 193 Q292 179 286 186 L282 196 L190 196 L185 194 L185 188 L189 186 L189 178 L193 178Z'
        skin(chassis,outer,[247,164,248,196,'#FFC47B','#F0472D','#AE0D13','#E04328','#940F0A','#420F10'],'#541A19',.42)
        detail(chassis,'M187 167 L220 167 L195 171 L196 178 L192 178Z M263 179 L272 165 L301 167 L276 168 L269 178Z','#FFE7A8')
        detail(chassis,'M193 175 Q213 169 269 168 Q247 173 193 175Z M271 177 Q302 169 323 171 L277 180Z','#EE8461')
        detail(chassis,'M186 190 Q225 188 272 188 L279 186 L275 195 L188 195Z',[200,188,200,196,'#FFEBB0','#DF955F','#49251B','#EBB576','#3F1811'])
        detail(chassis,'M198 184 L252 184 M198 187 L250 187 M279 183 L314 177 M297 189 L313 184',null,'#FFD391',.82)
        for(const x of [193.5,201.4,257.3,266.1]){
            detail(chassis,oval(x,182.9,3.86),'#68120D','#EFD697',.79)
            detail(chassis,oval(x,182.8,2.28),'#D53E22','#36090C',.41)
        }
        const shine=part('chrome',275,175,{x:[-3,15,46],y:[0,-2,-8],a:[0,.6,.95,.17,0]},chassis)
        paint(shine,'M274 172 L275 175 L284 175 L275 176 L274 180 L273 176 L267 176 L273 175Z','#FFFDD3')
    },
    vinyl(s) {
        const {describe,part,paint,skin,line,oval}=s
        describe('唱片加速转起来，岛与飞鸟的金色压印绕着轴心旋转，细密音沟上的反光掠过纸套。','起转','满速','缓停',[.175,.495,.839])
        const x=291.4,y=114.75
        const t=part('platter',x,y,{axis:-43,sy:.858})
        const r=part('rotation',x,y,{r:[[0,0],[.08,9],[.25,110],[.49,335],[.736,566],[.94,709],[1,720]],
            a:[0,1,1,1,1,1,1,.76,0]},t)
        const gold='#FFDBA9'
        for(const [i,rad] of [41.4,48,51.5,59,70,81,88,92].entries()){
            line(t,oval(x,y,rad),i%2?'#29362C37':'#3844364B',i%3===0?.88:.45)
        }
        // Short specular dashes on different grooves rotate with the record.
        const trace=(r,a,b)=>{
            const step=(b-a)/8
            let p=''
            for(let i=0;i<=8;i++)p+=(i?' L':'M')+[x+r*Math.cos(a+i*step),y+r*Math.sin(a+i*step)]
            return p
        }
        for(let i=0;i<3;i++){
            let p=''
            for(let j=0;j<12;j++){
                const q=(12*i+j)*1.73
                p+=trace(41+(i*17+j*11)%53,q,q+.054+(j%6)*.13)
            }
            line(r,p,['#73D880B0','#6A8F6684','#49F3C8ED'][i],.38)
        }
        // A tiny foiled island, gulls and two concentric printed rings.
        line(r,oval(x,y,33.6)+oval(x,y,31.9),'#D8FFE0BE',.43)
        line(r,trace(28,3.32,5.91)+trace(28,.63,2.45),'#96FFD8BA',.69)
        paint(r,'M273 108 Q277 106 282 101 Q286 98 291 100 Q297 96 304 105 L311 108Z',gold)
        paint(r,oval(301.3,98.1,4.1),'#FF935B')
        line(r,'M280 96 Q282 94 285 97 Q287 94 290 95 M277 110.1 L296 110.1 M299 110.1 L305 110.1',gold,.8)
        paint(r,'M286 132 L291.5 125 L296 132 L292 132 L291 135Z M278 128 L283 128 L281 129Z M300 128 L305 128 L303 129Z',gold)
        line(r,oval(x,y,5.51),'#872040',.81)
        part('light',x,y,{r:[0,-4,8,-3.4,4.7,-2.2,0],a:[0,.63,.42,.81,.35,.82,0]},t)
        paint('light','M258 86 L222 66 Q230 59 246 46 L264 83Z M321 141 L363 156 L346 184 L314 147Z',
            [226,69,243,51,'#00F18CF2','#78F196CF','#C1FDE9FB','#98BCA2ED','#009397F8'])
        paint('light','M250 117 L204 111 L207 135 L249 122Z M331 113 L375 110 L374 133 L331 117Z',
            [328,112,327,134,'#00EB9FFF','#89FEAFFE','#009965BD'])
        // The sleeve sits on top, hiding all grooves below its thumb notch.
        const sleeve='M185 156 L267 174.4 Q281 192 294 174.6 L361 161.6 L361 184.7 L177 184.7Z'
        skin('root',sleeve,[278,162,282,186,'#F14B05','#FF5D00','#FE4E01'])
        const twinkle=part('foil',336.6,26.8,{r:[0,21,40,13,0],sx:[1,.42,1.3,.71,1],sy:[1,1.31,.42,1.17,1],a:[0,.84,.4,1,0]})
        paint(twinkle,'M336.6 9 Q336.6 26.4 354 26.8 Q336.9 27 336.6 44 Q336 27 320 26.8 Q336.4 26 336.6 9Z','#FFF4DA')
    },
    citrus(s) {
        const {describe,part,paint,patch,skin,detail,line,oval}=s
        describe('海风抬起柠檬叶，两颗果子一前一后晃起来。山脚下的小帆船驶过蓝色海湾。','风至','叶翻','果沉',[.185,.417,.69])
        const blue=[251,49,271,144,'#B6F5FA','#BFF9FB','#C1FBF9']
        patch('M219 117 L237 87 L255 77 L286 81 L294 85 L291 54 Q313 25 347 58 L359 44 L361 43 L361 126 L335 129 L327 152 L306 138 L281 146 L267 145 L263 116Z',blue,-167,0)
        patch('M226 110 L267 93 L263 119 L229 115Z',blue,-112)
        const branch=part('branch',360.2,49.1,{r:[0,4.6,1.3,-3.1,3.7,-.84,2.6,0]})
        skin(branch,'M284 97 Q322 79 334 68 Q355 58 362 43 L362 52 Q341 78 279 99Z',
            [323,71,325,77,'#603014','#BC6C12','#5E320E'])
        line(branch,'M293 90 Q329 75 346 63 L354 59 L361 50','#854611',.84)
        const emerald=[280,81,286,105,'#023E41','#038267','#34843D','#A1C634','#17639A']
        const honey=[263,105,304,126,'#FFE528','#FFD407','#FFCE00','#F77B07','#F8960B']
        const leaves=[
            [348,60,'M348 60 Q339 57 328 65 Q300 71 299 84 C282 46 326 34 348 60Z','M348 60 Q314 49 299 84 M331 58 L333 50 M311 64 L305 54 M320 60 L315 67',18],
            [293,89,'M293 89 L288 90 Q278 107 258 109 Q246 106 229 112 C237 85 257 70 293 89Z','M293 89 C268 88 253 96 229 112 M249 100 L256 90 M261 96 L269 104 M277 89 L270 85',12.8],
            [317,82,'M317 82 L319 104 Q339 112 324 140 L325 149 Q303 133 308 121 Q314 109 317 82Z','M317 82 Q320 105 324 114 L324 148 M324 128 L319 119 M324 131 L330 124',-15]
        ]
        for(const [i,[x,y,p,v,max]] of leaves.entries()){
            const k=part('leaf'+i,x,y,{r:[0,max,-max*.56,max*.33,max*.66,-max*.32,max*.21,0],
                sy:[1,.78,.95,1.08,.83,1.04,1],axis:[-18,-22,74][i],delay:i*.059},branch)
            line(branch,'M'+[x,y]+' L'+[[351,297,319][i],[59,88,79][i]],'#59370F',.77)
            if(i===2) paint(k,p,[309,117,334,123,'#104E38','#076279','#25763A','#59971C','#116459'],'#406925',.39)
            else skin(k,p,i===0?[308,51,316,73,'#044456','#067659','#68A637','#A9C533']:emerald,'#345311',.47)
            line(k,v,'#9DAED053',.57)
            line(k,v,'#787E5423',.28)
            part('shine'+i,x,y,{a:[0,.11,.69,.12,.5,0],delay:i*.131},k)
            paint('shine'+i,p,[x-21,y-8,x+3,y+15,'#0079D978','#99EFE566','#00DDEC60'])
        }
        const zest=part('farFruit',349.1,66.1,{r:[0,-1,7,1,-5,-8,2,0],y:[0,-.8,0,1,0],delay:.055},branch)
        const lemon=part('fruit',302.4,91.7,{r:[0,-7,12,-3,5.8,-6,3,0],delay:.106},branch)
        line(branch,'M350 61 L348 70 M306 86 L302 96','#4D5B22',1.43)
        paint(zest,'M349 69 Q372 73 362 93 L349 102 L337 92Z',[354,70,359,93,'#FFC70D','#FFDF1C','#F39906'])
        skin(zest,'M349 68 Q365 69 362 89 Q359 107 337 111 Q330 119 327 110 Q313 101 320 86 Q325 70 349 68Z',
            [329,74,356,104,'#FFF175','#FFD318','#FFA304','#E87500'],'#DD8B13',.73)
        detail(zest,'M327 90 Q329 75 344 74 L335 80 L334 84Z','#FFF8CF')
        detail(zest,'M330 110 Q345 106 354 96 L358 91 Q355 108 330 110Z','#F67B07')
        skin(lemon,'M303 94 C325 94 321 129 296 136 Q288 137 285 140 L279 141 L277 135 Q265 125 274 111 Q284 94 303 94Z',honey,'#D1840F',.59)
        detail(lemon,'M288 134 Q311 127 316 107 Q320 133 288 134Z M279 135 Q295 134 302 128 Q283 135 280 140Z','#D87508')
        detail(lemon,'M276 118 Q278 101 298 97 Q287 104 284 116Z M288 113 Q290 107 298 105 L294 111Z','#FFF6CE')
        detail(lemon,'M294 126 L305 120 M302 129 Q312 120 315 110 M281 129 L280 122 M287 135 L295 130',null,'#F6AD0C',.67)
        part('glint',287,107,{a:[0,.42,.12,.81,.36,.52,0],x:[0,2,4,0],y:[0,2,-1,0]},lemon)
        paint('glint','M283 115 Q284 103 299 99 Q292 107 283 115Z','#FFFBD8')
        part('sail',213,224,{x:[-20,-4,12,37],y:[0,-1,.8,1.3,.7,1,0],a:[0,.91,1,1,.64,0]})
        paint('sail','M206 223 L223 223 L220 225 L209 225Z','#235573')
        line('sail','M214 223 L214 210','#555D79',.42)
        part('canvas',214,211,{sx:[1,.57,.96,.74,1]},'sail')
        paint('canvas','M214.4 211 Q215 215 221 222 L214.5 222Z M213 213 L213 222 L207 222Z','#FFFAE8')
        line('sail','M199 225 L212 225 L206 226','#DBFDFC',.47)
        for(let j=0;j<3;j++){
            const k=part('water'+j,194,220+j*5,{x:[-9,1,6,11],sx:[1,.7,1.61,1],a:[0,.8,.22,.81,0],delay:j*.171})
            paint(k,oval(188+j*20,218+6*j,7,.37)+oval(210+j*15,217+j*7,3,.32),'#E8FCFF')
        }
    },
    sport(s) {
        const {describe,part,skin,line,paint,patch,detail,oval}=s
        describe('网球带着上旋落地，触地瞬间微微压扁，随后弹起。每次回弹都低一点，球影随高度收紧、散开。','落地','高弹','余跃',[.155,.354,.701])
        const cx=271.3,cy=94.6,r=51.93
        patch('M214 96 C214 44 264 22 310 51 C328 63 364 107 359 146 Q352 186 311 185 Q278 187 261 164 Q208 125 214 96Z',
            [216,60,336,169,'#03256F','#032471','#02236C','#002268'],-153)
        const cxTrack=[[0,0],[.15,-12.2],[.36,-16.6],[.555,-7],[.7,6],[.85,9],[1,0]]
        // Ballistic arcs between impacts, with a 40 ms contact compression.
        const hits=[.153,.556,.847]
        const dt=t=>Math.min(...hits.map(h=>Math.abs(t-h)))
        const squash=t=>Math.exp(-((dt(t)/.013)**2))
        const stretch=t=>Math.exp(-(((dt(t)-.031)/.021)**2))
        function height(t) {
            if(t<hits[0])return 24.5*(1-(t/hits[0])**2)
            if(t>hits[2])return 24.5*(1-((t-1)/(1-hits[2]))**2)
            const i=t<hits[1]?0:1
            const f=(t-hits[i])/(hits[i+1]-hits[i])
            return 4*f*(1-f)*[62,35][i]
        }
        const shadow=part('shadow',cx,cy,{x:cxTrack})
        part('penumbra',cx,cy,{x:t=>16+height(t)*.58,y:t=>37-height(t)*.082,sx:t=>1.014-height(t)*.003,
            sy:t=>.92-height(t)*.002,a:t=>.91-height(t)*.006,r:36},shadow)
        paint('penumbra',oval(cx,cy,55.2,44.6),[cx-50,cy,cx+50,cy,'#F3000923','#CE000825','#C7000B30'],'#34010D32',2.21)
        part('contact',cx,cy+47,{sx:t=>1-height(t)*.011,a:t=>Math.exp(-height(t)/19)},shadow)
        paint('contact',oval(cx+5,154,35,9),'#B9000619')
        const ball=part('ball',cx,cy,{x:cxTrack,y:t=>24.5-height(t)+squash(t)*2.9,
            sy:t=>1-.124*squash(t)+.029*stretch(t),sx:t=>1+.064*squash(t)-.013*stretch(t)})
        const spin=part('topspin',cx,cy,{r:[[0,0],[.153,54],[.38,148],[.556,217],[.74,286],[.847,322],[1,360]]},ball)
        const round=oval(cx,cy,r)
        skin(spin,round,[cx,43,cx,144,'#D9E90B','#9AB005','#83AA00','#6B7F00'])
        // Neutralise the baked-in light of the felt as it rotates. The new
        // key light and the occlusion crescent are fixed in court space.
        paint(spin,round,[240,55,307,133,'#41809000','#0A929807','#419FBA00','#9BC2DC00'])
        const thread='M222.28 89.9 C229 63 274.5 78 299 54.78 M251.51 139.35 Q265 108 316.48 114.26'
        detail(spin,thread,null,'#9A9420',5.46)
        line(spin,thread,'#E3FFF5B8',4.1)
        let fibres=''
        for(let i=0;i<96;i++){
            const angle=Math.PI*i/48
            const px=cx+51.3*Math.cos(angle),py=cy+51.3*Math.sin(angle)
            fibres+='M'+[px,py]+' Q'+[px+.86,py-1,px+1.36*Math.cos(angle+.67),py+1.86*Math.sin(angle+.71)]
        }
        line(spin,fibres,'#B7F3EE76',.23)
        paint(ball,round,[236,58,304,135,'#A2FFFF62','#7DFFF33A','#219DAD0A','#71496200','#D2132400'])
        paint(ball,'M221 81 Q259 14 308 60 Q258 37 221 85Z',[238,51,246,70,'#59FDF99C','#00FEFE7F'])
        for(const [i,t] of hits.entries()){
            const k=part('dust'+i,cx,cy,{x:cxTrack,sy:[1,.92,1],a:[[0,0],[t-.01,0],[t+.02,.47],[t+.084,0],[1,0]]})
            line(k,'M221 159 L233 156 M213 154 L225 154 M311 154 L324 151 M320 159 L328 159','#6EC0EA',.53)
        }
    },
}
