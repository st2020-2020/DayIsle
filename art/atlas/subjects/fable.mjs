// Tiny scenes for the storybook covers. Coordinates are in the original
// 360 × 240 composition. Hinges and occluders stay fixed in that space.
const gold='#F5C067',ivory='#FFF1CF',glitter='#FFF7B8',copper='#B36124'
const clockwork=(x,y,a,b)=>[x,y,a,b,'#8F4411','#FFD685','#BD721C','#FFE093','#693311']

export default {
    library(s) {
        const {describe,part,patch,paint,skin,detail,line,oval}=s
        describe('三本长翅膀的书沿着屋脊翻飞，天文镜转过去追踪它们。檐下提灯摇晃，门扇掩上又打开。','起飞','转镜','掩门',[.174,.41,.675])
        const straw='#B98345',sky='#CCCAF9',wood='#81421E'
        const flap=[0,53,-4,47,3,61,-2,48,0]
        for(const [i,x,y,k,palette] of [[0,269,20,1,['#F38D66','#A13936']],[1,248,38.8,.82,['#76C4D1','#1F5B83']],[2,226,54.6,.7,['#FFD170','#CC7624']]]) {
            const id='book'+i
            const X=v=>x+k*v,Y=v=>y+k*v
            const path=local=>{
                let j=0
                return local.replace(/-?[0-9.]+/g,n=>j++%2?Y(+n):X(+n))
            }
            patch(path('M-15 -16 L14 -16 L14 -4 L6 5 L-9 5Z'),sky,-119,0)
            part(id,x,y,{x:[0,-5,-13,-7,2,5,0],y:[0,1,8,9,5,-1,0],r:[0,-8,8,14,-5,-12,0],delay:i*.052})
            for (const [hand,d] of [['Left',-1],['Right',1]]) {
                const arm=id+hand
                part(arm,X(4*d),Y(-2),{r:flap.map(v=>v*d),delay:.035*i+(d<0?.02:0)},id)
                const wing=d===-1?'M-3 -1 C-6 -11 -11 -9 -13 -14 Q-14 -11 -12 -9 L-13 -9 L-10 -6 L-11 -6 L-8 -3Z':
                    'M2 0 C1 -9 9 -8 11 -13 Q11 -8 8 -7 L10 -7 L7 -5 L8 -5 Q6 -1 2 0Z'
                skin(arm,path(wing),[x,Y(-11),x,Y(-2),'#FFFDEA',ivory,'#F7BD73'],straw,.22)
                detail(arm,path(d<0?'M-12 -10 L-6 -5 M-10 -7 L-6 -4':'M10 -10 L5 -5 M8 -7 L4 -4'),null,'#D8A567',.39)
            }
            skin(id,path('M-7 1 L-2 -5 L3 -3 L7 -3 L8 -1 L3 4 L-2 4Z'),
                [X(-4),y,X(5),Y(4),...palette],wood,.38)
            detail(id,path('M-6 1 L-2 -4 L2 -2 L-2 3Z M-1 3 L3 -2 L7 -2'),null,'#FDE49C',.46)
            detail(id,path('M-1 -5 Q2 -5 3 -3 Q5 -4 7 -3 M-2 3 L2 -1'),null,'#FFFFD8',.56)
        }
        part('mirror',299,35,{r:[0,13,-9,-20,-4,12,0],delay:.035})
        paint('root','M292 39 Q294 18 307 19 L311 19 Q306 27 306 39Z',
            [294,31,308,26,'#321C1D','#1B1825','#241920'])
        paint('root','M305 32 Q307 22 311 22 L313 24 L312 30Z',[306,26,312,28,'#995323','#D98C4E','#B57344'])
        line('root','M306 32 Q307 24 311 21','#EFC079',.63)
        paint('root',oval(301,21,.5)+oval(295,31,.36)+oval(304,34,.4),gold)
        paint('root','M297 38 L300 33 L302 39Z',gold,wood,.5)
        skin('mirror','M292 38 L292 35 L306 23 Q311 21 311 27 L296 39Z',clockwork(299,29,303,35),wood,.39)
        detail('mirror','M295 33 L297 37 M298 30 L301 35 M304 25 L307 30',null,copper,.68)
        detail('mirror',oval(308.6,26.1,2.31),'#1E1C29',gold,.78)
        detail('mirror',oval(308,25.6,.65),ivory)
        skin('root','M287 44 Q303 40 317 43 L317 40 Q302 38 288 40Z',gold,wood,.4)
        part('lamp',230.2,94.5,{r:[0,-15,10,-6.7,12,-9,4,0]})
        patch('M224 101 L230 95 L235 100 L232 111 L227 111Z',[228,96,229,111,'#C2C5EA','#E8D6DF','#FFEBD5'])
        skin('lamp','M229.9 94 L234.8 100 L232 108 L230 110 L228 108 L226 100Z',
            [230,99,230,108,'#C77616','#FFF55E','#FFFEDA','#FECD42'],wood,.48)
        detail('lamp','M226 100 L235 100 M228 108 L232 108 M227 100 L230 108 L233 100 M228 97 L232 97',null,wood,.51)
        part('door',304.2,123,{sx:[[0,1],[.178,1.33],[.29,1.09],[.524,1.39],[.675,2.31],[.788,2.18],[.94,1.03],[1,1]]})
        const panel='M295.1 110 Q298 106 304.4 106 L304.3 140.7 L295.1 139.6Z'
        skin('door',panel,[295,121,305,123,'#C57431','#F8C581','#DB9751','#834318'],wood,.43)
        detail('door','M296.7 125 L296.7 112 Q299 107 302.6 110 L302.6 124Z',
            [296,111,302,126,'#8B5B44','#EDC888','#FBF5DF','#B67B48'],wood,.42)
        detail('door','M299.6 109 L299.6 124 M296 117 L303 116 M297 128 L302 128 L302 137 L297 137Z',
            null,wood,.63)
        detail('door',oval(301.6,126,1.03),gold,wood,.47)
    },

    mushrooms(s) {
        const {describe,part,patch,paint,skin,detail,line,oval}=s
        describe('小蜗牛伸长触角去看信箱，蘑菇屋的木门吱呀打开，小田鼠从暖光里探出头来挥手。','送信','开门','招手',[.23,.43,.673])
        const indigo='#081B25',wood='#5A2808',leaf='#5E6515',sun='#FBD764'
        const brass=clockwork(212,119,222,119)
        part('snail',180,173,{x:[0,2,5,6,5,3,0],y:[0,-.7,-1,-1.4,-1,-1,0]})
        part('shell',181,172,{r:[0,5,-7,6,-6,7,0]},'snail')
        part('neck',188,170,{r:[0,25,12,-8,-21,6,0],sy:[1,1.12,1.23,1.16,1.1,1.27,1]},'snail')
        part('feelers',191,158,{r:[0,-17,8,33,-28,3,-13,9,0],delay:.021},'neck')
        part('mail',203,152,{sy:[1,1,.12,.29,1,1,1],r:[0,1,-4,-1,0,0,0]})
        patch('M168 169 Q175 156 184 158 L187 153 L196 154 L195 172 L173 175Z',indigo,-75,0)
        paint('root','M173 175 Q185 170 199 171 L196 173Z',leaf)
        skin('snail','M172 175 C179 169 185 173 190 166 L192 169 Q190 174 172 175Z',
            [180,170,181,175,'#F0BE85','#AA682F','#56331C'])
        skin('neck','M184 171 Q188 168 189 159 Q191 156 194.5 158 Q195 160 193 161 Q195 168 190 173Z',
            [186,164,194,165,'#B6703D','#F8CE99','#A86938'])
        detail('neck',oval(191.6,159.5,.57),'#3B210C')
        line('feelers','M191 159 L187.5 155 M191.4 159 L190.4 154.5','#E8A259',.7)
        paint('feelers',oval(187.5,155,.61)+oval(190.4,154.5,.61),gold)
        skin('shell','M189 164 C184 154 172 160 173 168 Q174 176 183 173 Q188 171 189 164Z',
            [174,161,183,174,'#F6CD9A','#9F542A','#442014','#77461F'])
        detail('shell','M189 164 Q186 170 181 172 C174 175 172 162 178 163 C183 162 182 169 179 169 Q176 168 179 166',
            null,'#532315',.86)
        detail('shell','M173 166 Q174 160 181 160 M176 165 Q179 161 181 166 M182 165 L184 162 M183 169 L187 165',null,'#DB9F61',.6)
        paint('root','M199 151 L206 150 L206 157 L199 157Z','#23130F')
        paint('root','M198.8 153 L204 151.5 L206 155.7 L200 156Z',ivory)
        line('root','M199 153 L202 154.6 L204 152',copper,.45)
        skin('mail','M198.5 152 L207 152 L207 158 L198.5 158Z',
            [202,151,202,158,'#925019','#E39F4C','#69310B'],wood,.48)
        detail('mail',oval(202.4,155,.8),gold)
        part('lantern',217.8,109.2,{r:[0,9,-8,2,16,-10,5,0]})
        patch('M210 121 L215 110 L220 110 L226 120 L221 133 L215 133Z',
            [210,124,225,118,indigo,'#101F27','#13232A'])
        paint('lantern',oval(217.6,124,10),'#09FEC04F')
        paint('lantern',oval(217.6,124,6),'#15FEC04F')
        skin('lantern','M217 109 L220 115 L225 121 L222 122 L219 131 L217 132 L214 129 L212 121 L211 120 L216 114Z',
            [217,116,217,130,'#BC6B16','#F8BF3C','#FFFCAA','#C57625'],wood,.37)
        detail('lantern','M211 120 L217 113 L224 120Z M214 128 L221 128 L218 132 L216 132Z',brass,wood,.39)
        detail('lantern','M218 109 L218 114 M217 121 L217 128 M212 120 L224 120',null,wood,.55)
        // Dormouse and floor lie inside the opening. The closing door
        // physically hides the wave before the character retreats.
        const aperture='M236.3 166.2 L236.3 139.5 C236.3 121 263.3 121 263.3 139.5 L263.3 166.2Z'
        paint('root',aperture,[245,126,246,167,'#472213','#9F4A13','#FFB638','#FFF0A5','#BA6018'],wood,.62)
        paint('root','M239 164 L239 141 Q240 128 251 128 L246 129 L242 137 L242 165Z','#873719')
        line('root','M244 144 L257 144 M240 157 L261 157 M237 163 L263 163 M244 165 L251 158','#F2A43D',.63)
        part('mouse',248,166,{sx:[1,.8,.84,1,1,1,.85,1],sy:[1,.3,.53,1,1,.97,.72,1],
            x:[0,5,4,1.5,1.5,1.2,4,0],a:[[0,0],[.265,0],[.332,1],[.811,1],[.895,0],[1,0]]})
        part('wave',243,157,{r:[[0,0],[.398,-32],[.506,3],[.592,-31],[.683,5],[.755,-23],[.846,-32],[1,0]]},'mouse')
        part('ears',248,153,{r:[0,0,4,12,-9,3,-6,0]},'mouse')
        paint('mouse','M243 165 Q242 154 248 153 Q254 154 254 165Z',[243,158,254,161,'#65400F','#B2763D','#FFCA65'],wood,.38)
        paint('mouse',oval(247.1,161,2.86,3.46),'#FFE1A3')
        paint('wave','M243 160 Q239 158 238.5 154 Q238.5 151 240 152 Q242 156 245 157Z','#9F5523',wood,.33)
        paint('wave',oval(239.1,152.7,1.56),'#F4AF78',wood,.31)
        paint('ears',oval(244,146,2.93)+oval(252,146,2.63),'#F9A881',wood,.77)
        paint('ears','M240 151 Q244 149 245 147 Q254 143 254 151 Q254 156 246 156 Q243 156 240 151Z',
            [242,149,253,153,'#FFE8B6','#A46636','#77411F'],wood,.36)
        paint('ears',oval(240.5,151.6,.81)+oval(245.2,149.8,1)+oval(250.2,149.8,.96),'#2D1610')
        line('ears','M244 154 Q245 155 247 154 M240 151 L238 150 M241 152 L238 153',wood,.28)
        paint('mouse','M243 155 Q248 157 253 155 L252 158 L244 157Z','#BD2010')
        part('door',262.8,150,{sx:[[0,1],[.185,1],[.345,.47],[.451,.245],[.677,.22],[.785,.354],[.955,1],[1,1]]})
        skin('door',aperture,[237,139,265,139,'#361B09','#954A19','#73360D','#AF6322','#58240B'],wood,.56)
        detail('door','M239 165 L239 138 Q239 127 249 127 Q260 127 260 139 L260 165 M243 131 L243 165 M248 128 L248 165 M253 129 L253 165 M258 134 L258 165',null,wood,.47)
        detail('door',oval(250,136.7,5.2,5.91),[250,131,250,142,'#F99E13','#FFFBC5','#FFB32D'],wood,.88)
        detail('door','M245 137 L255 137 M250 131 L250 142 M257 139 L262 139 M257 158 L262 158',null,wood,.81)
        detail('door',oval(240.6,148.3,2.4),clockwork(239,146,242,151),wood,.61)
        part('light',249,166,{a:[0,0,.15,.6,.5,.15,0]})
        paint('light','M236 166 L262 166 L252 172 L222 173Z',[242,166,242,173,'#FFFF8A','#00FFAC33'])
    },

    flyingfish(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('金鱼摆动胸鳍游上云端，薄纱般的尾鳍层层舒展。吊篮滞后摆动，提灯和两道丝带顺风转向。','划鳍','展尾','荡篮',[.194,.42,.746])
        const sky=[319,10,270,171,'#6CD0E1','#77D5E5','#78D9E6','#7EDCE9','#89E1EE']
        const porcelain=[208,86,217,123,'#FFFDF5','#F6C393','#A1D5E4','#F1E9CD','#C58D5B']
        const red=[209,79,222,115,'#D92B10','#AD140A','#FF5A22','#EBC78F']
        const scarlet='#C62E16',wine='#8E1A16',pearl='#FFFCDF',glass='#D3F5FA'
        const veil=[277,77,307,25,'#B6130C','#FD3F27','#F7996C','#DAE5E9','#FFF5EB','#ADEAF3']
        const lace=[279,87,302,134,'#DC1608','#F76F3C','#D9CFD0','#EBF4EF','#C0DAE3','#FCD2A7']
        const goldwork=clockwork(218,141,246,156),bronze='#824713'
        const air=[[0,0],[.155,1],[.328,-.91],[.448,.82],[.598,-.9],[.777,.86],[.907,-.56],[1,0]]
        const flex=(a,b)=>air.map(([t,v])=>[t,v>0?v*a:-v*b])
        part('hull',235,129,{r:[0,-1.4,1,-.8,.5,-1,0],x:[0,-1.9,-2.2,.1,1.4,0],y:[0,.8,-2.3,-4,-3,.7,0]})
        part('dorsal',234,63,{r:flex(-12,9)},'hull')
        part('upper',269,80,{r:flex(11,-3),axis:-31,sx:[1,.9,.943,.91,.947,.903,1]},'hull')
        part('upperSilk',298,47,{r:flex(7,-5),delay:.063},'upper')
        part('lower',269,84,{r:flex(6,-11),delay:.042},'hull')
        part('lowerSilk',298,107,{r:flex(13,-9),delay:.115},'lower')
        part('frill',271,82,{r:flex(11,-15),delay:.087},'hull')
        part('port',193,109,{r:flex(-16,22),delay:.031},'hull')
        part('fan',216,102,{r:flex(22,-24)},'hull')
        const swing=[0,-8,2,10,-4,-10,5,0]
        part('basket',233,129,{r:swing,delay:.087},'hull')
        part('lamp',233,134,{r:[0,9,-7,-15,5,9,-7,0],delay:.15},'basket')
        part('streamer',249,143,{r:[0,-8,7,-6,6,-8,9,0],delay:.057},'basket')
        part('streamerEnd',266,145,{r:[0,18,-15,21,-15,6,-8,0],delay:.098},'streamer')
        patch('M161 113 L168 97 Q168 66 196 57 L208 55 L212 23 L272 19 L268 35 Q318 -10 358 28 L350 50 L357 87 L341 90 L353 115 L335 113 Q313 167 301 147 L292 128 L265 126 L241 136 L201 136 L179 139Z',sky)
        patch('M205 120 L259 119 L253 140 L292 138 L291 149 L275 152 L274 158 L260 158 L259 171 L241 176 L217 175Z',
            [230,122,235,175,'#7DDCE8','#85DFEB','#90E2EC'])
        // Each support cord is anchored to the harness, even at full swing.
        for(const [i,x,y,a,b] of [[0,207,122,221,158],[1,217,123,226,160],[2,249,121,242,159],[3,257,119,245,159]]) {
            const dx=a-x,dy=b-y,bearing=Math.atan2(dy,dx)
            const points=swing.map(deg=>{
                const t=deg*Math.PI/180,c=Math.cos(t),d=Math.sin(t)
                const u=233+(a-233)*c-(b-129)*d-x, v=129+(a-233)*d+(b-129)*c-y
                return [(Math.atan2(v,u)-bearing)*180/Math.PI,Math.hypot(u,v)/Math.hypot(dx,dy)]
            })
            part('rope'+i,x,y,{r:points.map(p=>p[0]),sx:points.map(p=>p[1]),axis:bearing*180/Math.PI,delay:.087},'hull')
            line('rope'+i,'M'+x+' '+y+' L'+a+' '+b,'#B17531',.69)
        }
        paint('streamer','M248 143 C254 137 259 147 267 142 L269 144 C260 150 255 141 248 145Z M246 148 Q253 145 257 149 Q262 150 265 149 L266 151 Q261 152 256 151 Q250 147 246 149Z',
            [251,143,267,145,'#C33725','#FD9388','#E25B40','#F17A70'])
        paint('streamerEnd','M265 143 Q274 137 280 142 Q284 145 291 142 Q285 148 279 144 Q273 141 266 145Z M263 149 Q268 148 270 153 Q272 155 276 154 Q272 157 268 154 Q265 151 263 151Z',
            [266,142,283,147,'#DC563F','#FC9291','#CC3215','#FB987D'])
        line('lamp','M233 131 L233 138',bronze,.78)
        paint('lamp',oval(233,142,3.22,4.06),[233,138,233,146,'#F2A338','#FFFFD5','#FFC963'],copper,.61)
        line('basket','M225 158 Q225 134 233 134 Q241 134 241 159','#CE9341',.49)
        line('lamp','M231 139 L235 139 M233 138 L233 146 M231 145 L235 145',copper,.46)
        skin('basket','M217 157 Q220 173 231 173 L237 173 Q248 172 248 157 L244 153 L229 153 L227 156Z',
            [218,164,247,164,'#F9DB6C','#A86A17','#6C3913','#DEA43B','#915518'])
        detail('basket','M227 157 L230 153 L241 153 L244 157Z','#FF7D68')
        detail('basket','M219 159 L247 159 M220 162 L248 162 M223 159 Q222 168 229 172 M231 159 L231 172 M238 159 L237 172 M244 160 Q244 166 241 169',
            null,gold,1.04)
        skin('basket','M237 157 Q239 153 248 150 L247 154 L252 153 L250 157 L255 158 L251 159 L258 164 L252 162 L251 165 L248 161 L245 163 L242 160 L237 161Z',
            [244,154,248,163,'#AEC341','#608C2C','#486221'])
        detail('basket',oval(242,158,1.3)+oval(248,155,1.14)+oval(247,161,.96),ivory)
        skin('port','M194 111 Q180 97 170 108 Q166 114 170 120 Q173 131 190 135 Q183 132 189 123 Q195 120 194 111Z',
            [191,107,179,124,'#EF300E','#FF8C58','#FFF9E4','#B6E9ED'])
        detail('port','M188 108 Q169 109 171 122 M187 110 Q171 118 184 132 M188 110 Q185 121 186 125',null,pearl,.82)
        skin('dorsal','M216 67 Q204 44 235 27 Q242 23 250 27 Q260 29 269 24 Q259 28 256 36 L264 46 L262 48 L274 63 L276 77 Q263 73 248 70Z',
            [236,64,240,25,'#AB1816','#F14022','#FC9A73','#CAECED','#FFFBEA'])
        detail('dorsal','M220 61 Q213 30 251 26 M225 63 Q224 37 252 33 M231 66 C232 41 259 47 258 35 M242 66 Q251 52 264 55 M248 68 Q258 60 271 68',
            null,'#FFE6BC',.83)
        skin('upperSilk','M277 61 Q277 30 295 25 C308 21 306 12 320 13 Q330 11 335 21 Q344 30 355 30 C354 41 337 45 333 37 Q325 28 316 34 Q309 42 315 49 L297 60Z',veil)
        detail('upperSilk','M283 49 Q293 34 299 32 Q311 31 314 22 M291 54 Q317 2 333 23 Q342 35 352 31 M307 41 Q320 17 335 28 Q343 35 350 36',null,glass,1.03)
        skin('upper','M262 80 C273 67 260 41 289 38 Q302 28 306 26 Q307 38 301 47 C323 37 340 47 341 65 Q337 57 331 56 Q351 62 353 85 Q343 81 333 79 C319 66 295 77 279 90Z',veil)
        detail('upper','M270 74 Q277 71 280 55 C283 46 299 48 304 33 M276 73 C297 44 316 42 335 55 M292 64 Q317 46 341 72 L349 81',null,pearl,.91)
        skin('lowerSilk','M290 92 C317 89 309 73 331 82 Q338 87 334 94 Q344 110 350 110 Q339 116 328 104 C335 118 318 140 308 149 Q311 140 299 130 L292 117Z',lace)
        detail('lowerSilk','M309 94 Q326 89 334 98 M310 95 Q331 104 344 107 M308 99 Q335 114 314 135 M303 111 Q318 117 310 140',null,ivory,.87)
        skin('lower','M263 84 C278 74 297 92 308 94 Q323 103 328 107 Q320 108 315 104 C323 114 318 127 311 138 Q304 124 288 125 Q275 124 267 107 L268 97 Q262 99 260 95Z',lace)
        detail('lower','M266 91 Q271 119 294 123 M270 90 Q278 111 296 114 Q309 117 313 130 M273 88 C288 100 308 96 318 107 M278 89 Q286 107 309 108',null,pearl,.8)
        skin('frill','M264 78 Q283 75 290 66 C302 51 323 53 333 52 Q321 57 321 69 Q321 79 312 80 C304 99 281 99 264 85Z',
            [276,76,311,83,'#BA130E','#FC4222','#F27759','#FCE5D5','#CCEDF2'])
        detail('frill','M269 80 Q299 86 307 65 Q313 57 325 55 M272 84 Q299 97 310 76 M279 85 Q295 86 307 72',null,'#FFDEAF',.9)
        detail('frill','M267 83 Q299 78 309 69 M268 84 C291 98 306 94 315 78 M302 63 L322 56',null,'#FFAE7A',.71)
        const hull='M177 92 Q172 75 187 68 Q202 55 214 62 C235 59 246 65 260 73 Q266 75 272 79 L271 83 Q262 86 260 93 C263 112 254 135 232 134 C206 134 201 117 185 103Z'
        skin('hull',hull,porcelain)
        detail('hull','M177 81 Q179 68 190 68 Q198 55 215 64 Q235 56 255 73 L271 79 L271 83 L260 88 L251 79 Q239 88 226 79 Q230 91 213 102 Q194 96 177 81Z',red)
        detail('hull','M189 69 Q196 63 203 67 Q207 58 214 67 M185 74 Q190 66 198 74 Q205 67 213 77 M192 88 Q201 98 210 84',
            null,'#FFB16B',1.05)
        let scales=''
        for(let j=0;j<4;j++) for(let i=0;i<4;i++) {
            const x=216+j*7-(i%2)*2,y=74+i*5
            scales+='M'+x+' '+y+' Q'+[x+4,y+5,x+7,y+2].join(' ')
        }
        detail('hull',scales,null,pearl,1.05)
        detail('hull',oval(196.2,81.1,5.33),gold,wine,.83)
        detail('hull',oval(196.2,81.1,4.1),'#0D2032','#23779A',.52)
        detail('hull',oval(194.8,79.3,1.06),pearl)
        detail('hull','M175 88 Q177 79 186 88 Q180 86 175 88Z',scarlet,'#FFDC9D',1.07)
        detail('hull','M207 119 Q211 123 217 120 Q218 134 233 134 Q248 134 250 119 L257 113',null,bronze,1.75)
        detail('hull','M207 119 Q211 122 217 119 Q218 133 233 133 Q248 133 250 118 L257 112',null,gold,.7)
        // The moving pectoral fin exposes iridescent scales underneath.
        paint('hull','M215 103 C226 98 238 92 248 108 Q252 112 256 114 Q257 120 248 121 Q237 123 225 117Z',
            [232,99,237,119,'#CFA39A','#A3CDDF','#ECEDCF','#CD924F'])
        for(const [j,x,y,n] of [[0,222,102,3],[1,225,106,3],[2,228,110,3],[3,231,114,2]]) {
            let row=''
            for(let i=0;i<n;i++) {
                const a=x+i*6.1,b=y+i*.67
                row+='M'+a+' '+b+' Q'+[a+3,b+9,a+7,b+1].join(' ')+'Z'
            }
            paint('hull',row,[x,y,x+1,y+6,...(j<2?['#CB8F89','#BCE4E9','#FFF7CC']:['#D4B798','#FADDA7','#9AB4BF'])],
                '#88FEEDBC',.39)
        }
        line('hull','M249 110 Q248 120 241 120 M218 106 Q219 111 225 112','#FFD289',.95)
        paint('hull','M252 115.5 Q255 117 258 114 L256 121.5 Q254 124 251 121 L248 120Z',goldwork,bronze,.32)
        line('hull','M250 119 L254 121 L256 119',glitter,.7)
        skin('fan','M214 103 C224 95 238 95 245 108 Q250 112 260 117 L267 123 Q255 119 247 119 C238 122 232 124 222 114Z',
            [224,98,244,120,'#E22913','#FF7957','#D8EAF0','#FFF3D7','#E9D4C5'])
        detail('fan','M216 102 Q232 99 243 110 M216 103 C229 104 235 112 252 116 M216 104 Q233 121 246 117 Q259 117 266 122 M219 108 Q236 121 241 120',null,pearl,.83)
    },

    clocktower(s) {
        const {describe,part,patch,paint,skin,detail,line,oval}=s
        describe('发条蜂振翅靠近葵花，花盘里的黄铜齿轮咬合转动，左右两朵小花也跟着上弦。','悬停','啮合','回弹',[.176,.474,.77])
        const bronze='#653410',dark='#211506',brass=clockwork(313,58,325,72)
        const wind=[[0,0],[.126,33],[.205,31],[.343,92],[.396,89],[.56,175],[.619,171],[.794,59],[.935,-7],[1,0]]
        // Draw cog teeth around the common pitch circle. A tooth takes up
        // half a pitch. The mate advances by the opposite tooth-count ratio.
        function wheel(parent,id,x,y,r,teeth,ratio,phase,spokes) {
            const pitch=Math.PI*2/teeth,clearance=r*pitch*.26
            const p=(a,d)=>(x+d*Math.cos(a)).toFixed(2)+' '+(y+d*Math.sin(a)).toFixed(2)
            let ring='',bars=''
            for(let j=0;j<teeth;j++) {
                const a=phase+j*pitch
                ring+=(j?'L':'M')+p(a-pitch*.27,r-clearance)+'L'+p(a-pitch*.17,r+clearance)+
                    'L'+p(a+pitch*.17,r+clearance)+'L'+p(a+pitch*.27,r-clearance)
            }
            for(let j=0;j<spokes;j++) {
                const a=phase+j*Math.PI*2/spokes
                bars+='M'+x+' '+y+' Q'+p(a+.32,r*.48)+' '+p(a,r*.73)
            }
            part(id,x,y,{r:wind.map(([t,v])=>[t,v*ratio])},parent)
            paint(id,ring+'Z',clockwork(x-r,y-r,x+r,y+r),bronze,.22)
            paint(id,oval(x,y,r*.73),[x-r,y-r,x+r,y+r,'#291402','#0A0904','#3E1E07'],gold,.27)
            line(id,bars,[x-r,y-r,x+r,y+r,'#A66B2B','#FFDA65','#A66821'],r*.158)
            paint(id,oval(x,y,r*.29),clockwork(x-1,y-1,x+2,y+1),bronze,.35)
            paint(id,oval(x,y,r*.16),dark,gold,.39)
        }
        // These three work faces are laid into their existing elliptical
        // bezels. Fade the inserts away to leave the painted still intact.
        const appear=[[0,0],[.073,1],[.93,1],[1,0]]
        part('dial',272.5,69.5,{axis:47,sy:.736,a:appear})
        paint('dial',oval(272.5,69.5,20.75),[251,49,288,88,'#120D03','#55320C','#1D1007','#382207'],gold,.53)
        line('dial','M252 69 L288 57 M253 65 L285 84 M276 49 L265 89 M254 76 Q267 61 289 80','#110C06',2.35)
        line('dial','M252 69 L288 57 M253 65 L285 84 M276 49 L265 89 M254 76 Q267 61 289 80',clockwork(256,59,277,86),1.53)
        wheel('dial','pinion',268.3,56.4,6.4,16,-20/16,.05,5)
        wheel('dial','second',265.65,78.05,7.2,18,-20/18,.25,6)
        wheel('dial','axle',277.25,68.1,8,20,1,0,6)
        paint('dial',oval(277.25,68.1,3.75),clockwork(276,65,278,71),'#552D06',.68)
        paint('dial',oval(277.25,68.1,1.96),[277,66,277,70,glitter,'#CB892A','#452000'])
        part('small',214,120,{axis:-45,sy:.712,a:appear})
        wheel('small','left',214,120,10.65,22,-20/22,.06,7)
        part('bud',317.2,129.1,{axis:43,sy:.78,a:appear})
        wheel('bud','right',317.2,129.1,6.08,16,20/16,.08,5)
        patch('M302 54 Q312 52 319 46 Q338 36 343 50 L333 61 L337 75 L312 76 L306 64Z',[302,63,334,61,'#10200D','#08180D','#04150B'])
        part('bee',320,62,{x:[0,-3,-6,-12,-10,-4,3,0],y:[0,-6,0,3,1,-12,-4,0],r:[0,-8,-16,-21,-18,10,4,0]})
        part('hive',323,63,{r:[0,7,13,4,14,-9,-6,0],delay:.045},'bee')
        const buzz=[0,38,-20,42,-18,33,-14,42,-21,28,9,31,-22,37,-21,42,-17,33,0]
        part('far',319,59,{r:buzz},'bee')
        part('near',320,59,{r:buzz.map(a=>a*.74),delay:.024},'bee')
        part('legs',318,64,{r:[0,-15,21,32,0,-28,-7,0]},'bee')
        skin('hive','M322 61 Q333 60 333 74 Q321 71 322 61Z',brass,bronze,.55)
        detail('hive','M322 66 Q326 66 327 62 M324 69 Q329 68 330 64 M329 72 L332 69',null,dark,1.04)
        line('legs','M318 63 L315 67 L316 68 L315 71 M321 64 L320 69 L323 72 L322 74 M319 65 L318 68 L320 71',bronze,1.07)
        line('legs','M318 63 L315 67 M321 64 L320 69 M320 69 L323 72',gold,.36)
        for (const [id,path,lattice] of [
            ['far','M318 59 Q322 45 332 43 C335 44 329 55 318 59Z','M319 58 L331 45 M323 53 L328 53 M326 51 L327 47'],
            ['near','M319 60 C323 52 342 43 341 48 C336 57 331 59 319 60Z',
                'M320 59 L339 48 M327 55 L334 55 M331 53 L337 52 M332 52 L333 49']
        ]) {
            skin(id,path,[325,47,331,58,'#FFEF9C','#A2682B','#FFD181','#925A1A'],gold,.43)
            detail(id,lattice,null,'#744511',.46)
        }
        skin('bee','M310 59 Q313 55 317 57 C324 55 327 63 322 65 Q318 67 315 63 Q308 69 310 59Z',
            [310,56,321,65,'#FFE57F','#B36822','#451F0C','#C87E28'],bronze,.43)
        detail('bee',oval(320.6,61.4,2.72),clockwork(318,59,324,64),dark,.54)
        detail('bee',oval(320.6,61.4,1.19),bronze,gold,.45)
        detail('bee',oval(313.1,59.9,1.57,2.27),dark,gold,.47)
        detail('bee',oval(312.9,59,.68),ivory)
        line('bee','M311 58 Q308 53 305 54 M313 57 Q310 52 307 53',gold,.37)
        paint('bee',oval(305,54,.51)+oval(307,53,.46),gold)
    },

    treehouse(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('树屋顶的燕尾旗鼓起，秋千接住一片金叶。蓝围巾在木梯上晃动，叶子随着木板荡到高处。','起风','落叶','荡高',[.169,.447,.734])
        const sky=[229,121,236,168,'#F5EDD5','#F5EEDD','#F1EBD9']
        const cord='#9D692E',bark='#704323',sail='#D83322'
        const pendulum=[[0,0],[.141,21],[.318,-15],[.444,0],[.58,17],[.736,-22],[.865,12],[1,0]]
        // Parallel suspension lines have distinct fixed knots. Undo their
        // common rotation about the seat's left knot to keep the plank level.
        part('west',232.8,128,{r:pendulum})
        part('east',246,127.5,{r:pendulum})
        part('seat',232.8,166.3,{r:pendulum.map(([t,v])=>[t,-v])},'west')
        part('leaf',240,164,{x:[[0,20],[.136,23],[.24,-2],[.31,-10],[.44,0],[.58,.8],[.73,-1],[.82,-1],[.879,-17],[.94,-20],[1,-28]],
            y:[[0,-36],[.136,-30],[.24,-28],[.31,-18],[.437,0],[.478,-1.3],[.51,0],[.793,0],[.844,-6],[1,24]],
            r:[0,33,131,12,43,65,72,68,51,160,259],a:[[0,0],[.067,0],[.126,1],[.904,1],[.986,0],[1,0]]},'seat')
        const wind=[0,-19,12,-14,7,-9,18,-11,0]
        part('flag',296,48,{r:wind.map(v=>v*.64),sy:[1,.95,.87,1,.93,.86,.98,1]})
        part('tips',303,50,{r:wind,delay:.063},'flag')
        part('scarf',309,142,{r:[0,16,-19,-33,5,-23,21,-5,0],delay:.047})
        part('fringe',308.5,149,{r:[0,14,-7,-19,5,-14,11,-7,0],delay:.085},'scarf')
        part('pendant',299.5,81,{r:[0,17,-6,-12,8,-13,12,-5,0]})
        patch('M232 128 L233.7 128 L234.7 164 L245 165 L245 128 L246.8 128 L250.6 170 L228.5 170Z',sky,-85,0)
        for(const [id,x,y] of [['west',232.8,128],['east',246,127.5]]) {
            line(id,'M'+x+' '+y+' L'+x+' 159 L'+(x-1)+' 166 M'+x+' 159 L'+(x+1.3)+' 166',cord,.75)
            line(id,'M'+(x+.25)+' '+y+' L'+(x+.25)+' 158',gold,.24)
            paint(id,oval(x,158.6,.93,1.25),'#BF873D',bark,.32)
        }
        skin('seat','M229.7 165.3 L249 165 L249 167.8 L230 168Z',
            [240,165,240,168,'#FFE7AA','#BF803A','#77441F'],cord,.45)
        detail('seat','M233 165 L233 168 M246 165 L246 168 M236 166 L241 166',null,bark,.57)
        const leaf='M240 164 Q235 160 237 156 L239 157 L240 153 L242 155 L244 154 Q245 160 240 164Z'
        paint('leaf',leaf,[237,156,244,161,'#E0A216','#F6D630','#A5660C'],cord,.35)
        line('leaf','M240 166 L242 155 M240.6 161 L238 158 M241 159 L243 157',glitter,.4)
        patch('M296 44 L305 45 L314 50 L310 54 L296 53Z',[303,43,302,55,'#F3E6C5','#F7EBCE','#EBD895'])
        skin('tips','M302 47 L311.5 50 L307 51 L311 52 L302 52Z',
            [303,48,308,50,'#852510','#FC5130','#B12D19'])
        skin('flag','M296 45 Q302 45 305 49 L305 52 Q299 50 296 52Z',
            [296,48,305,47,'#B41710','#E73E23','#F46A37','#992012'])
        detail('flag','M296 46 L296 51 M299 46 L303 49',null,'#FF9164',.44)
        patch('M304 140 L312 140 L314.5 148 L310.5 153 L305 152Z',
            [304,145,314,144,'#47361F','#49452C','#655A37'],-2,-12)
        line('root','M302 143 L313 142','#8E562D',2.32)
        line('root','M302 142.5 L313 141.6','#E5B473',.55)
        skin('fringe','M306 148.5 L311 148 L310.6 152 L308.6 151.8 L306.4 152Z',
            [306,148,311,151,'#799FC5','#355983','#507397'])
        detail('fringe','M307 148.5 L307 151 M308 149 L308 151 M309 149 L309 151 M310 149 L310 151',null,'#A9D7F5',.35)
        skin('scarf','M304 141 L311 140 L313 147 L311 147 L310.5 149 L306 149 L306.5 145 L305 148Z',
            [305,142,311,145,'#4276A3','#839DC1','#376189','#214766'])
        detail('scarf','M307 145 L310 147 M307 147 L310 145 M308.5 144 L308.5 148 M306 148 L311 148',null,ivory,.42)
        paint('root','M297 83 L302 83 L302 89 L297 89Z','#C9873E')
        skin('pendant','M299.5 81 L302 84 L301 88 L299 89 L297.8 88 L297 84Z',gold,bark,.39)
        paint('pendant',oval(299.5,86,1.05,1.34),glitter)
    },

    ship(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('瓶中三桅船迎浪抬头，风从船尾依次鼓满三面帆。浪尖托起黄铜罗盘，指针摆正航向。','鼓帆','破浪','定向',[.174,.477,.786])
        const mahogany='#522B1A',sun='#FFE8AD',pearl='#C8E2ED',sea='#103243'
        const linen=[198,123,212,129,'#8E6244','#D2AB7D','#FCECC7','#CEAB82']
        const swell=[[0,0],[.128,2.3],[.31,-3.9],[.481,2.66],[.64,-2.6],[.816,2.4],[.919,-1.55],[1,0]]
        const breeze=[1,1.033,.84,.936,1.035,.9,.977,.81,1]
        part('boat',230,146,{x:[0,1.6,4,6.7,3.6,1,-2,0],y:[0,.85,-1.12,1.88,-1.35,-.16,1.1,0],r:swell})
        part('stern',211,128,{axis:-9,sx:breeze,r:[0,4,-1.9,2.6,-1,1.4,0]},'boat')
        part('mid',225,125,{axis:-8,sx:breeze,r:[0,2,-2.3,1.8,-1.1,1.8,0],delay:.062},'boat')
        part('main',244,120,{axis:-10,sx:breeze,r:[0,1.25,-2,2.77,-1.4,2.9,0],delay:.091},'boat')
        part('jib',262,130,{axis:34,sx:[1,1.04,.89,.93,1,.9,.96,1],delay:.12},'boat')
        part('case',292,151,{x:[0,-1.4,-2.8,-.34,1,0],y:[0,-2,.6,1.8,-2.6,-1,0],r:[0,-9,10,-5,14,-11,0]})
        part('needle',292.1,151,{r:[0,20,-14,-5,11,-29,12,0]},'case')
        part('swell',225,153,{x:[0,2,-3,1,-4,2,0],y:[0,.38,-1.22,.92,-.89,.67,0]})
        part('wake',212,157,{x:[0,-6,-1,6,1,-5,0],y:[0,-1,.72,-.2,1.3,0],delay:.044})
        part('east',293,157,{x:[0,-3,0,-2,2,0],y:[0,-1.32,.76,-1,.4,0]})
        patch('M193 142 L197 124 L205 110 L218 102 L243 98 L277 130 L281 135 L268 146 L260 149 L197 150Z',
            [224,101,223,149,'#061E2E','#092234','#092536','#0B283C','#264459'])
        patch('M194 148 Q228 146 262 147 L268 150 L255 151 L250 155 L213 152 L200 155 L195 154Z',[223,146,223,155,'#2D5261','#053040','#082032'],0,8)
        line('root','M191 147 L201 147 M247 147 L263 147 M257 145 L271 145 M193 144 L203 144','#3894B3C1',.38)
        // The stays remain attached to the hull. Only the curved panels
        // fill and slacken in sequence as wind reaches the forward mast.
        line('boat','M196 139 L208 111 L255 142 M207 111 L221 102 L278 133 M196 139 L240 99 L279 133 M207 111 L240 99 L266 141 M221 102 L198 143 M242 100 L274 135',
            '#ABBD8756',.31)
        line('boat','M208 111 L213 146 M221 102 L226.5 145 M240.5 99 L246.5 145 M196 139 L199 145 M264 142 L278 133',
            mahogany,1.18)
        line('boat','M208.2 111 L213.3 146 M221.4 102 L226.8 145 M241 99 L247 145 M262 140 L278 133',
            '#DBB97B',.45)
        line('boat','M208 111 L200 144 M208 111 L217 144 M221 102 L223 145 M221 102 L229 145 M221 102 L218 145 M240.5 99 L238 145 M240.5 99 L243 145 M240.5 99 L249 143 M240.5 99 L252 143 M242 103 L266 138 L257 135 L243 125 M196 139 L208 142 L215 141','#BE9868',.32)
        const panels=[
            ['stern',204,118,10.5,6],['mid',218,105.3,8.4,6],['mid',216.8,111.4,12.2,10],
            ['mid',216,122,17,18],['main',237.6,103,9.3,6],['main',236.5,109,13,12],
            ['main',235.6,121.4,17.2,17.2]
        ]
        for(const [joint,x,y,w,h] of panels) {
            const p=(u,v)=>[(x+w*u).toFixed(2),(y+h*v).toFixed(2)].join(' ')
            const shape='M'+p(.04,0)+' Q'+p(.36,.48)+' '+p(0,1)+' Q'+p(.81,.73)+' '+p(1.09,1)+' Q'+p(1.16,.52)+' '+p(.81,.04)+'Z'
            skin(joint,shape,[x,y+h*.5,x+w,y+h*.39,'#865837','#C6A274','#F9E8C1','#FEF2CE','#AD8764'],mahogany,.33)
            detail(joint,'M'+p(.3,.04)+' Q'+p(.5,.5)+' '+p(.34,.88)+' M'+p(.6,.05)+' Q'+p(.83,.5)+' '+p(.68,.88),null,'#B89969',.3)
            line(joint,'M'+p(-.07,0)+' L'+p(.92,.067),'#8B5B34',.65)
        }
        skin('stern','M199 124 Q203 132 197 139 Q205 138 212 140 L211 129Z',linen,'#653C20',.46)
        detail('stern','M204 127 Q205 133 201 139 M208 128 L208 139',null,'#B69167',.39)
        skin('jib','M252 117 Q259 130 260 137 Q266 133 274 135Z',
            [254,132,269,126,'#996941','#F4DBAF','#EDD1A7','#AF8154'],mahogany,.43)
        detail('jib','M257 123 L267 133 M257 129 L259 137',null,'#BF986B',.39)
        skin('boat','M197 144 Q235 145 262 142 L278 133 L262 144 L257 151 Q230 157 198 152Z',
            [233,142,233,151,'#F7BB68','#64351B','#2B1C16','#46291B','#1D1916'])
        detail('boat','M197 144 Q231 147 261 142 M199 146 Q238 149 262 145 M205 143 L207 143 M217 143 L225 143 M241 143 L248 142',
            null,'#CF9352',.56)
        let portholes=''
        for(let i=0;i<12;i++) portholes+=oval(202+i*4.4,148.25-.013*(i-4)**2,.52)
        detail('boat',portholes,sun)
        line('boat','M198 140 L213 142 L232 142 L254 140 L265 138 M201 140 L201 144 M206 141 L206 144 M218 142 L218 145 M224 142 L224 144 M233 142 L233 144 M247 141 L247 143 M256 140 L256 142 M261 138 L261 141','#BD9566',.41)
        patch('M281 149 Q286 142 293 141 Q298 133 302 140 L303 157 L288 159 L282 157Z',
            [290,139,290,158,'#0D2A3A','#20445C','#153649'])
        skin('case',oval(292.1,151,9),[286,144,300,154,'#3D2D17','#0A171B','#201D1B'],gold,.58)
        skin('case',oval(298,140.75,2.5),null,gold,.69)
        detail('case',oval(298,140.75,1.9),'#122B39')
        detail('case',oval(292.1,151,7.86),null,'#B37A2C',.46)
        paint('needle','M292 143.7 L293 149 L298 147 L294 151 L299 155 L293 153 L292 158 L291 153 L286 155 L290 151 L286 147 L291 149Z',
            clockwork(289,145,295,156),mahogany,.39)
        paint('needle',oval(292,151,1.8),sun,mahogany,.56)
        skin('swell','M188 151 Q193 150 196 154 Q204 152 213 154 Q224 152 231 150 Q235 153 246 149 L259 153 L264 151 L274 154 L267 159 L244 161 L207 158 L197 160Z',
            [224,152,223,160,'#3E6674','#143C48','#072334','#14364A'])
        line('swell','M192 150 Q203 154 207 153 L209 154 Q216 155 228 152 L227 153 L231 151 L235 152 L241 151 L245 149 L247 150 L250 150 L256 153 L259 152 L265 154','#9DBAC3',.52)
        skin('wake','M182 145 Q195 149 198 158 Q210 166 224 157 Q231 157 242 166 L228 166 Q197 165 186 154Z',
            [209,151,206,163,'#91B1BB','#0C3746','#143F4C','#0A2834'])
        line('wake','M183 147 Q191 146 194 153 L196 153 Q199 160 207 159 L211 160 Q223 151 231 161 M224 159 L232 163',
            '#9CBED5E2',.51)
        skin('east','M275 156 Q283 152 290 157 Q300 154 308 155 L302 159 L284 164Z',sea)
        line('east','M274 156 L281 154 L289 157 L296 154 L301 157 L306 154 M281 159 L289 158 M276 161 L285 160',
            '#BCD3E0',.49)
        // Indented whitecaps sit in front of the ship and the brass case.
        for (const [id,x,y,w] of [['wake',186,148,18],['wake',214,158,21],['swell',221,154,24],
            ['swell',237,151,23],['swell',196,153,28],['east',282,157,22]]) {
            let curl='',foam=''
            for(let i=0;i<=21;i++) {
                const t=i/21,phase=Math.sin(14*t+y),u=x+w*t
                const v=y-1.45*Math.sin(t*3.15)+.52*phase+.29*Math.sin(49*t)
                curl+=(i?' L':' M')+u+' '+v
                if(i%3!==1) foam+=oval(u+.22,v-.45*phase,.18+i%3*.093)
            }
            detail(id,curl,null,'#6891A1',.85)
            detail(id,foam,pearl)
        }
    },

    bear(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('小熊抬起网兜，把星星抛上夜空。它仰着脸等星星落回网里，手臂顺势一沉再回弹。','抛星','仰望','接住',[.16,.351,.635])
        const purple='#2B1236',honey='#F9A632',russet='#933D0F',clove='#55211A'
        const fleece=[270,84,295,102,'#FFC042','#F28C25','#BA5113','#72301A']
        const fur=[272,70,297,93,'#FABB3B','#E27121','#C0541A','#802E16','#582420']
        const toss=[[0,0],[.069,-6],[.188,13],[.279,8],[.445,2],[.56,7],[.626,-10],[.721,3],[.827,-3],[.934,1.5],[1,0]]
        part('reach',284,101,{r:toss})
        part('mesh',227,55,{axis:-25,r:[[0,0],[.1,2],[.24,-2],[.415,1],[.57,-.5],[.652,2],[.738,-1],[.843,.6],[1,0]],
            sy:[1,1.06,1,.91,1,1.09,1,.975,1]},'reach')
        part('look',287,92,{r:[[0,0],[.091,-3],[.29,12],[.356,14],[.55,6],[.669,-6],[.826,4],[1,0]]})
        part('ears',303,78,{r:[0,-4,5,2,-3,-17,3,-4,0],delay:.065},'look')
        part('star',227,54,{x:[[0,0],[.156,0],[.257,1],[.375,-7],[.5,-5],[.573,0],[1,0]],
            y:[[0,0],[.158,0],[.24,-14],[.34,-31],[.421,-31],[.501,-18],[.578,0],[.647,4],[.745,0],[1,0]],
            r:[[0,0],[.16,0],[.386,-108],[.561,-29],[.625,7],[.758,-9],[1,0]]},'reach')
        part('light',227,54,{a:[.7,.68,1,.93,.76,.84,1,.7,.7]},'star')
        part('trail',227,54,{a:[[0,0],[.18,0],[.32,.96],[.49,.75],[.553,0],[1,0]],y:[0,3,8,13,15,24]},'star')
        part('tail',305,125,{r:[0,-21,3,16,-17,15,-8,0]})
        patch('M151 0 L205 0 Q237 30 252 37 L271 76 L283 95 L268 106 L248 88 L212 94 L200 82 L191 36Z',purple,-131,0)
        patch('M266 67 L282 57 L299 57 L318 76 L314 87 L297 101 L269 88Z',purple,-121,0)
        patch('M306 117 Q319 124 308 135 L306 131 L305 119Z',purple)
        skin('tail','M304 123 Q309 119 312 124 Q315 130 304 131Z',[310,121,311,130,'#F7992E','#A94618','#622414'])
        skin('root','M304 119 Q308 123 307 135 L302 132 L300 119Z','#473953')
        paint('root','M268 98 Q277 79 292 89 Q300 93 300 107 L277 111 L270 106Z',fur)
        skin('root','M269 109 L270 101 L280 95 Q289 90 299 102 L302 112 L277 116Z',[269,101,300,112,'#B69D8A','#535885','#242641'])
        skin('look','M285 65 Q285 56 293 59 Q300 60 298 68Z',fur)
        skin('ears','M302 76 C307 67 317 75 315 82 Q312 89 304 86Z',[311,73,310,86,'#F79935','#AC4519','#82371E'])
        detail('ears',oval(309.2,79.7,3.79),'#802F13','#D46918',1.04)
        skin('look','M270 84 Q266 70 279 69 C286 63 299 61 305 72 C313 85 303 99 292 99 Q281 94 275 91Z',fur)
        detail('look','M269 74 Q277 65 284 75 Q288 83 279 88 C272 88 267 80 269 74Z',
            [272,74,282,85,'#FFF6A4','#FFBF51','#D17022'])
        detail('look','M272 71 Q275 67 277 71 Q277 73 274 73Z M280 69 Q282 68 282 70 Q282 72 280 71Z',clove)
        detail('look','M274 73 C271 76 275 81 278 79',null,'#833617',.68)
        detail('look',oval(286.8,76.3,1.44),clove)
        detail('look',oval(286.2,75.7,.53)+oval(275.3,70.3,.56),ivory)
        detail('look',oval(289.4,82.5,2.42,1.28),'#A0F65128')
        // The handle and both paws have a common shoulder pivot. The net
        // hangs from its rim with a lag independent of the bear's reach.
        skin('reach','M267 84 Q270 85 274 99 L269 104 Q257 97 253 81 Q254 71 261 76Z',
            [256,78,269,105,'#EE9B24','#B54712','#702611'])
        detail('reach','M254 79 Q256 74 261 78 M254 81 Q258 77 261 80',null,honey,1.08)
        line('reach','M243 57 L267 91','#6E2D0E',3.38)
        line('reach','M243 57 L267 91','#D97318',2.44)
        line('reach','M242.5 57 L266.5 91','#FFD064',.76)
        skin('reach','M281 94 Q264 78 260 87 C254 92 277 108 289 108 Q293 102 289 98Z',fleece)
        detail('reach','M261 86 Q265 82 270 87 M260 89 Q263 85 267 88 M267 92 Q278 100 284 101',null,'#F5B638',.82)
        skin('root','M280 92 Q297 92 295 112 L290 115 L289 110 Q292 102 280 92Z',
            [286,94,294,108,'#BFB2A7','#5F638C','#2D354E'])
        detail('root',oval(292,111,1.92),gold,copper,.44)
        let weave='',dust=''
        const cubic=(a,b,c,d,t)=>a*(1-t)**3+3*b*t*(1-t)**2+3*c*t*t*(1-t)+d*t**3
        for(let i=0;i<=11;i++) {
            const t=i/11
            const x=cubic(206,202,246,246,t),y=cubic(58,73,68,45,t)
            const u=cubic(205,204,242,246,t),v=cubic(64,49,26,46,t)
            weave+='M'+x+' '+y+' Q'+[x-1,73-18*t,213+12*t,86+Math.sin(t*3)*2].join(' ')
            weave+='M'+u+' '+v+' Q'+[u+6,72-15*t,219+16*t,87-17*t].join(' ')
        }
        for(let i=0;i<5;i++) {
            weave+='M'+(206+i)+' '+(68+3.55*i)+' Q'+[227,73+4*i,244-i*4.1,56+i*6].join(' ')
        }
        paint('mesh','M205 62 Q208 88 218 88 Q227 88 245 51Z','#2273463F','#A6724B',.5)
        line('mesh',weave,'#8DFDB875',.33)
        line('reach','M205 64 C204 49 242 26 246 46','#FFBB50',1.35)
        for (const [r,alpha] of [[20,'05'],[17,'09'],[14,'10'],[12,'18'],[9,'25']]) paint('light',oval(227,54,r),'#'+alpha+'FFAD2E')
        const star='M224 44 Q224 42 226 44 L229 48 L236 46 L234 53 L238 58 L230 59 L226 65 L224 58 L217 56 L222 51Z'
        skin('star',star,[225,45,226,64,'#FFF5BA','#FFF782','#FFB01D'],gold,.82)
        detail('star','M226 46 L228 53 L223 56 L226 55 L228 61 L230 55 L235 56 L231 52 L234 49 L228 51Z','#FFFBE5')
        for(let i=0;i<28;i++) dust+=oval(227+Math.sin(i*9.2)*(7+i*.14),54+Math.cos(i*7.2)*(9+i*.22),.31+i%3*.15)
        paint('trail',dust,'#F9AE4A')
        let sparkles=''
        for(let i=0;i<32;i++) {
            const f=i/31
            sparkles+=oval(224-f*37+4*Math.sin(i*24)*f,48-51*f+Math.sin(i*62)*3,.31+i%3*.118)
        }
        paint('light',sparkles,'#BFFDB855')
        line('reach','M206 58 C201 75 246 68 246 45','#9B4816',2.55)
        line('reach','M206 58 C202 73 246 68 246 45',gold,1.27)
        line('reach','M208 66 Q218 72 234 61','#FFD57A',.63)
    },

    elephant(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('纸片小象甩起长鼻浇花，水珠沿着抛物线飞出去。虞美人迎水点头，前排花瓣慢慢张开。','吸气','喷水','花开',[.19,.38,.697])
        const sun='#FFDF87',sky=[260,25,278,102,'#FFE08E','#FDE38F','#FFDF8B']
        const navy='#293A61',rose='#F49166',petal='#F55F2A'
        const blue=[198,157,214,182,'#41638D','#5D80A4','#375986','#25456D']
        const coral=[266,34,308,74,'#FF6A36','#ED4B1C','#E0531F','#CF3414']
        const tangerine=[288,51,313,85,'#FFAC6D','#FF8044','#F5622E','#D5471D']
        const nod=[[0,0],[.165,-8],[.331,6],[.462,2],[.554,-4],[.68,7],[.829,-3],[1,0]]
        part('head',202,171,{r:nod})
        part('nose',222,160,{r:[[0,0],[.164,28],[.298,-14],[.456,-4],[.542,19],[.661,-18],[.849,12],[1,0]]},'head')
        part('end',231,147,{r:[0,20,46,-12,-17,-3,25,-24,9,4,0],delay:.029},'nose')
        part('ear',198,163,{r:[0,-7,19,-2,-19,16,0,-13,9,0],delay:.033},'head')
        part('tail',181,183,{r:[0,-14,37,-8,27,-10,32,-17,0]})
        part('poppy',302,76,{r:[0,.56,0,1,5.7,-2,4.7,-1.25,0]})
        part('cup',303,74,{r:[0,.6,1,-3,6,11,-1,2,0],delay:.146},'poppy')
        part('heart',285,62,{r:[0,5,-3,1,-9,12,0,-8,1,0],delay:.133},'poppy')
        patch('M214 84 L215 46 L250 28 Q294 -9 340 16 L356 34 L346 63 L327 80 L301 87 L272 105 L251 121 L249 133 L225 138 L225 99Z',sky,-185,0)
        patch('M223 111 L269 96 L286 96 L272 105 Q261 110 257 139 L225 141Z',sun,-144,0)
        line('root','M310 88 Q308 82 298 75','#535A26',5.3)
        // Overlapping pieces of torn paper. Offsetting the cast shadows
        // behind the front piece keeps the depth when the flower opens.
        paint('poppy','M220 84 Q226 39 265 45 Q284 9 327 23 Q373 61 290 94 Q254 111 220 84Z','#1DAD3609')
        skin('poppy','M222 82 C214 54 222 59 229 51 Q237 30 256 37 Q275 35 285 52 L304 77 C289 93 268 98 260 98 Q246 94 236 87Z',
            [230,43,267,96,'#FFB36D','#FF8047','#ED5B25','#D04213','#F57A37'])
        detail('poppy','M222 83 Q233 59 251 66 L262 64 L282 78 L263 78 L253 84 L247 77Z',
            [225,73,265,80,'#FEA765','#FFCB8C','#F17F4D'])
        paint('poppy','M247 91 Q257 88 269 82 L282 93 Q264 103 247 91Z',[259,86,261,98,'#D3521D','#F16528','#F68C3F'])
        skin('poppy','M271 49 C305 23 324 12 341 25 Q354 35 345 45 Q335 67 320 74 L288 80Z',coral)
        skin('poppy','M255 50 L257 31 Q261 21 271 17 L281 14 L287 14 Q293 7 301 8 L307 7 L314 9 L322 13 Q328 21 316 40 L303 59 L286 69 L266 56Z',
            [267,27,328,43,'#EF4E23','#FA6233','#F46B38','#FF9864','#FFC384'])
        detail('poppy','M263 31 Q275 16 286 16 Q278 28 286 43 Q298 21 292 13 L307 11 Q316 26 299 54 L271 56Z',coral)
        detail('poppy','M262 30 L271 23 M306 9 Q311 22 306 40 M309 47 L317 31 M254 52 L249 51 L244 54',null,'#FFB171',.67)
        skin('heart','M263 57 Q283 26 303 45 L305 62 L268 72Z',navy)
        let stems='',pollen=''
        for(let i=0;i<14;i++) {
            const t=i*.237+2.57,x=285+Math.cos(t)*(i%2?18:22),y=57+Math.sin(t)*(i%2?13:17)
            stems+='M285 57 L'+x+' '+y+' '
            pollen+=oval(x,y,i%2?1.58:2.16)
        }
        detail('heart',stems,null,gold,.52)
        detail('heart',pollen,'#FFC036','#D76D11',.36)
        detail('heart',oval(285,57,8,7.6),[279,52,290,62,'#FFF79F','#D6BE36','#A28427'])
        detail('heart','M284 51 L286 64 M278 53 L292 59 M277 58 L292 53 M280 62 L288 51',null,'#736C20',.62)
        const opening='M255 85 L261 77 Q276 67 286 66 Q293 55 304 47 Q318 44 330 29 L343 24 L350 32 L345 44 Q341 57 331 63 L323 67 L315 67 Q310 76 295 84 Q274 96 255 85Z'
        paint('cup','M254 86 Q267 79 289 72 L329 33 L351 33 Q320 100 254 89Z','#23A52100')
        skin('cup',opening,tangerine)
        detail('cup','M263 78 Q301 63 305 54 Q306 73 287 89 Q274 94 258 86 L279 84 L277 80Z',
            [264,77,290,90,'#FF9572','#F9793D','#DB450F'])
        detail('cup','M294 62 Q318 40 332 29 L320 48 L323 47 L305 74Z','#FF824A')
        detail('cup','M265 75 L279 70 M293 62 L310 53 M295 79 L311 68 M335 32 L341 28 M328 43 L318 55',null,'#FFBA7B',.75)
        patch('M160 188 L176 182 L179 164 L193 150 L227 147 L228 132 L236 132 L239 166 L213 182 L182 179 L176 196 L160 199Z',
            [197,145,199,195,'#FFE28D','#FFDE84','#FCDD85'],-130,0)
        skin('tail','M161 194 Q163 188 169 189 L180 182 L171 192 Q169 199 161 194Z',blue)
        paint('root','M179 186 C179 169 207 164 218 170 Q212 182 214 190 Q199 192 179 186Z',blue)
        skin('root','M178 191 Q178 179 192 177 L213 171 L214 190 Q195 195 178 191Z',blue)
        skin('head','M192 167 Q193 149 209 153 Q232 147 224 167 Q218 183 201 181Z',blue)
        detail('head','M199 166 Q200 158 210 158 Q207 161 205 166Z','#7399AB')
        skin('nose','M216 155 Q228 156 229 145 L235 144 Q237 161 224 167 L217 166Z',
            [224,151,234,167,'#547EA5','#305B89','#43649A'])
        skin('end','M229 150 L229 142 L228 138 Q229 137 231 138 L234 137 L235 149Z',
            [227,149,236,144,'#326395','#537198','#2F4F79'])
        detail('end','M229 143 L232 143 M230 146 L234 145',null,'#88AEBA',.46)
        detail('head','M213 165 Q212 160 216 162',null,navy,1.46)
        detail('head','M221 166 Q222 168 225 167',null,navy,.73)
        detail('head',oval(215.5,169.8,3.13),rose)
        skin('ear','M198 160 C179 160 171 183 195 187 C208 191 208 171 198 160Z',
            [183,168,204,178,'#547499','#678BAD','#497496','#38517A'])
        detail('ear','M184 172 Q186 165 195 164 M198 184 Q202 179 202 175',null,'#83A9BC',.52)
        part('sprout',231,139,{r:[0,-6,14,5,3,-7,11,0],sx:[1,.8,.26,.9,.53,.18,.95,.72,1],sy:[1,.6,.19,.89,.4,.25,.9,.6,1],
            a:[1,.6,0,.9,.32,0,.87,.52,1]},'end')
        const silver=[232,118,237,129,'#D9E9EF','#9FAEB7','#F3FCFF']
        paint('sprout','M232 136 Q237 118 242 123 Q245 127 238 128Z M231 127 Q225 117 231 117 Q235 118 231 127Z M236 121 C242 103 251 105 247 111 Q243 114 236 121Z',silver,ivory,.39)
        paint('sprout',oval(229,132,.91,1.66)+oval(236.6,132,1.22,.74)+oval(239,117,.6,1.05),'#E4F8FF')
        // Each stream leaves the moving trunk before the blossom dips.
        for(const [i,start] of [.245,.576].entries()) {
            const end=start+.235
            part('jet'+i,231,139,{x:[[0,0],[start,0],[end,30],[1,30]],y:[[0,0],[start,0],[start+.18,-23],[end,-19],[1,-19]],
                r:[[0,0],[start,0],[end,31],[1,31]],sx:[[0,1],[start,.13],[start+.13,1],[end,.66],[1,1]],
                sy:[[0,1],[start,.13],[start+.12,1],[end,.76],[1,1]],
                a:[[0,0],[start,0],[start+.04,1],[start+.173,.97],[end,0],[1,0]]})
            const drops='M232 136 Q239 113 242 125 Q243 126 238 128Z M236 120 Q247 99 251 105 C257 110 242 110 236 120Z M236 116 Q234 99 240 102 Q244 102 236 116Z M246 106 Q261 90 270 100 Q271 106 260 105Z M230 137 Q227 128 231 130Z'
            paint('jet'+i,drops,[232,112,238,133,'#B0BFC6','#D8F3FB','#AFBAC0','#DEEAF1'],ivory,.44)
            line('jet'+i,'M237 111 Q236 103 240 103 M243 111 L248 107 M252 101 Q262 96 266 100','#F9FCFF',.68)
        }
    },

    dragon(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('杯中睡龙随着呼吸轻抬脑袋，耳尖动了一下。薄翼舒展开又收拢，鼻息化成卷曲的白雾。','吸气','展翼','吐息',[.213,.427,.735])
        const blush='#FBBEA5',clay='#99516D',lilac='#E39FBC'
        const lavender=[252,97,278,64,'#793D5B','#B77594','#E598B7','#FFC8DF']
        const pink=[193,96,218,114,'#98475D','#EAA9C0','#A55D72','#6E3C4D']
        const ear=[250,77,247,94,'#F5AAC0','#8F3F52','#C97076','#E19AAF']
        const peach=[199,73,219,101,'#9E536A','#F49D95','#FFE2B9','#B76254']
        const cocoa=[249,50,272,72,'#80340F','#BD7144','#E48C56','#9F461D','#64200E']
        const inhale=[[0,0],[.208,1],[.442,.1],[.611,-.15],[.742,.7],[.938,.02],[1,0]]
        const lift=d=>inhale.map(([t,v])=>[t,d*v])
        part('face',250,88,{r:lift(-7.9),x:lift(-.65),y:lift(-1.96)})
        part('ear',257,85,{r:[[0,0],[.2,-7],[.426,4],[.554,23],[.611,-14],[.679,12],[.745,-2],[1,0]],delay:.026},'face')
        part('chin',280,99,{y:lift(1.37),r:lift(3.2),delay:.052},'face')
        part('rib',230,106,{y:lift(-2.58),r:lift(-2)})
        part('wing',231,78,{r:[[0,0],[.139,3],[.329,6],[.449,17],[.608,6],[.72,7],[.87,-1],[1,0]]},'rib')
        part('tip',200,87,{r:[0,-2,4,15,21,4,-4,0],delay:.051},'wing')
        part('paws',271,109,{r:[0,8,0,-7,5,0],x:[0,-2.1,.4,-1,-2,0],delay:.03})
        part('steam',296,100,{r:[0,-6,4,9,2,-4,0],sx:[1,.77,.84,.92,1,.89,1],
            sy:[1,.82,.96,1.15,.86,1,1],a:[.58,.22,.73,1,.38,.66,.58]},'face')
        part('curl',305,55,{r:[0,9,-11,-14,-2,5,0],x:[0,2,-1,1,0],delay:.044},'steam')
        patch('M286 2 L330 1 L323 72 L302 95 L286 90Z',blush,-156,0)
        patch('M227 64 L244 46 L256 51 L270 41 L291 53 L302 92 L270 98 L225 86Z',blush,-151,0)
        patch('M172 95 Q185 58 213 55 L237 48 L247 76 L218 93 L188 103 L178 105Z',blush,-125,0)
        paint('root','M172 100 Q177 88 197 83 Q221 76 242 72 L285 89 Q297 88 304 95 L296 107 L199 115 Q177 114 172 100Z',
            [230,86,226,112,'#E9895B','#AD6040','#823911','#562011'])
        paint('root','M171 104 Q168 97 182 91 L198 89 Q167 97 178 108Z',
            [171,96,177,104,'#D48958','#FFD8A1','#AC5B30'])
        paint('root','M292 102 Q295 93 302 94 Q312 96 308 102 L304 107 Q309 93 292 102Z','#FFE7B6')
        paint('root','M187 110 C184 73 220 42 251 62 Q273 74 298 108 Q280 95 253 100 C237 103 198 122 187 110Z',pink)
        skin('root','M187 110 Q185 102 203 95 Q213 88 218 91 C225 110 260 109 274 116 Q255 124 208 120 Q194 116 187 110Z',pink)
        detail('root','M192 104 Q204 93 214 102 Q219 114 253 116 L242 120 Q203 119 192 104Z',
            [211,105,209,118,'#FDAFC3','#D38BA4','#9D536E'])
        detail('root','M206 109 C224 109 264 113 273 116 Q258 123 235 120Z',[237,112,237,120,'#FCC2CC','#DB99AC','#AD637E'])
        detail('root',oval(193,100,3.5,4)+oval(198,106,3,4.7)+oval(206,112,4,3)+oval(216,116,4.2,3),lilac)
        // Leave a rounded shoulder under the lifted membranes.
        paint('rib','M190 93 C187 73 204 58 223 55 C254 48 276 88 247 100 Q242 101 237 105 Q219 102 211 99 Q190 103 190 93Z',
            [222,56,225,104,'#F9A5C2','#A25377','#A5637C','#E095AD','#A65873'])
        paint('rib',oval(229,92,15,15),[218,94,239,87,'#B36C8A','#CE8C9D','#8D455F'])
        skin('rib','M219 89 Q221 83 234 82 Q242 79 244 89 Q246 95 238 101 Q235 109 225 104 Q216 101 219 89Z',
            [218,102,236,87,'#844761','#D589A5','#D792AD','#A95F7D'])
        skin('root','M188 110 Q189 96 208 95 Q215 96 221 102 Q228 109 251 113 L261 119 Q229 124 188 110Z',
            [209,95,210,116,'#CF83A3','#F1ADC2','#C97D91'])
        detail('root','M209 96 Q219 97 221 104 Q229 110 249 114 M197 97 Q197 101 196 105 M200 108 L204 111',null,'#F4AEB7',.8)
        skin('root','M235 110 Q243 98 255 101 Q265 103 266 114Z',
            [246,98,254,116,'#EDAF8B','#FFEDC7','#EBA97B'])
        detail('root','M242 104 Q252 105 252 112 M249 101 Q258 105 258 112',null,'#E5AA7D',.6)
        skin('tip','M176 103 C176 84 202 65 226 62 Q210 71 204 94 Q195 88 189 94 Q181 97 180 104 Q177 109 176 103Z',peach)
        detail('tip','M178 104 Q180 81 219 64',null,'#CF89A0',3.74)
        detail('tip','M178 103 Q183 80 215 65',null,'#F7B4CA',.8)
        skin('wing','M199 92 Q213 65 226 61 Q234 57 231 69 Q231 76 238 79 Q235 84 228 83 Q216 83 203 96Z',
            [216,68,226,93,'#713653','#DF8A94','#FCD4B8','#AA655D'])
        detail('wing','M202 94 Q212 70 227 63 Q228 62 229 69 Q231 80 235 81',null,'#A35A71',4.4)
        detail('wing','M202 94 Q212 70 227 63 Q228 62 229 69 Q231 80 235 81',null,'#F3ADBF',2.38)
        paint('root',oval(278,103.6,15.3,4.8),[275,98,277,109,'#52283F','#7E4153','#C5808B'])
        skin('root','M284 107 Q290 103 295 104 Q302 107 299 110 Q294 114 286 113Z',
            [294,104,292,115,'#BC7696','#EDA2B0','#A25160'])
        skin('paws','M264 109 C264 104 274 104 280 106 C288 105 291 113 284 114 L279 116 L275 117 Q270 113 266 114Z',
            [279,103,278,116,'#773850','#EAA5B1','#AF596A'])
        skin('root','M171 101 C181 127 299 126 310 100 Q304 115 291 117 C258 130 179 127 171 104Z', [254,110,257,123,'#DE9459','#F2BD82','#FFEDBD'])
        detail('paws','M274 106 Q280 108 280 115 M280 106 Q285 108 285 113',null,'#91375B',.78)
        for (const [id,path] of [
            ['far','M267 58 C260 54 268 42 271 47 Q272 52 278 54 Q290 57 290 70Z'],
            ['near','M247 67 C235 64 244 45 248 51 Q247 60 264 63 Q274 71 267 77 Q258 77 247 67Z']
        ]) {
            if(id==='near') {
                skin('face','M251 70 Q268 52 283 64 Q296 72 298 91 Q307 102 295 107 Q287 106 284 104 Q255 108 251 84Z',lavender)
                detail('face','M256 77 Q282 62 293 87 Q300 89 299 99 Q293 106 263 96 Q252 90 256 77Z',
                    [275,72,273,102,'#FFC5DF','#EBADD0','#CE8CA1','#A44C5B'])
                detail('face','M270 66 Q262 54 275 60 L283 68 Q281 58 287 62 L291 74 L295 82 Q291 85 286 77 L276 74Z',
                    [287,61,278,78,'#FFD9EF','#E39AB8','#C978A1'])
                detail('face','M269 91 Q276 98 284 93',null,'#662B29',1.22)
                detail('face','M270 92 Q277 99 284 94',null,'#F39895',.43)
                detail('face',oval(293.55,99.6,1.32,.87),'#78393C')
            }
            skin('face',path,cocoa)
            detail('face',id==='near'?'M242 57 Q245 55 248 56 M246 67 Q246 61 253 60 M251 69 Q252 62 258 62 M259 74 Q258 67 265 65':
                'M264 53 L270 51 M268 58 L273 54 M275 59 Q277 55 281 56',null,'#8F4219',.62)
        }
        skin('ear','M258 82 Q250 70 240 71 Q237 74 243 78 Q239 82 247 85 Q244 92 255 91Z',ear)
        detail('ear','M242 74 Q251 72 257 83 Q249 79 244 79Z M246 83 L255 85 L249 88Z','#EF9CAC')
        paint('chin','M280 103 C286 104 293 108 299 102 C299 108 290 111 280 103Z',[287,103,287,108,'#904555','#B9717A','#A85F6A'])
        const wisp='M297 100 C297 78 319 80 306 61 Q303 58 305 51'
        const top='M305 52 C307 41 336 36 308 21 Q287 16 296 8'
        for(const [id,path] of [['steam',wisp],['curl',top]]) {
            line(id,path,'#12FFF9FA',4.96)
            line(id,path,'#28FFFFF4',1.89)
            line(id,path,'#58FFF2F4',.61)
        }
    },

    carousel(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('木马上升时扬起前蹄，后腿交替蹬开。落下时鬃毛和流苏仍在摆动，檐下的灯一盏盏亮起。','腾空','蹬腿','回落',[.215,.441,.798])
        const plum=[251,51,260,171,'#28102D','#29102D','#2C1230','#2E1431','#371932']
        const brassInk='#AB7228',wineSaddle='#903F3D'
        const bronze='#874325',tea='#9C5A3E',rim='#F3C374',umber='#492027'
        const silk=[232,104,257,123,'#DC9B86','#FFF9D7','#EBC7AD','#AB7061']
        const mane=[325,109,344,120,'#A85937','#ECB179','#FFE5B6','#AD5736','#FBBF83']
        const trim=[268,96,284,125,'#853235','#FFA690','#BC5A48','#823333','#C97061']
        const cycle=[[0,0],[.092,.36],[.211,1],[.342,.25],[.457,-1],[.577,-.36],[.725,.7],[.865,-.45],[1,0]]
        const stride=(up,kick)=>cycle.map(([t,v])=>[t,v>0?v*up:-v*kick])
        part('ride',274,111,{y:[[0,0],[.106,-6],[.23,-15],[.337,-12],[.455,-10],[.551,-4],[.695,-11],[.796,-6],[.929,-1],[1,0]],
            r:stride(2.3,-2.45)})
        part('chest',246,101,{r:stride(6.5,-6.4),delay:.034},'ride')
        part('mane',251,71,{r:stride(-11,9),delay:.064},'chest')
        part('rein',228,83,{r:stride(-17,16),delay:.05},'chest')
        part('tail',311,104,{r:stride(8,-9)},'ride')
        part('tress',332,127,{r:stride(13,-8),delay:.059},'tail')
        part('bow',305,108,{r:stride(-10,22),delay:.068},'ride')
        part('fringe',267,123,{r:stride(-8,13),delay:.11},'ride')
        // Alternate diagonal pairs. The long pasterns follow their own
        // knees and hocks after the higher joints have begun to turn.
        for(const [name,x,y,u,v,a,b,c,d,delay] of [
            ['offFore',236,117,208,114,-14,14,23,-27,.052],
            ['nearFore',245,120,218,130,12,-17,-28,34,0],
            ['offHind',290,121,309,144,-16,13,-13,18,0],
            ['nearHind',301,120,322,143,6,-14,11,-12,.032]
        ]) {
            part(name,x,y,{r:stride(a,b),delay},'ride')
            part(name+'Foot',u,v,{r:stride(c,d),delay:delay+.036},name)
        }
        patch('M211 82 Q208 54 227 47 L244 46 Q274 53 274 82 L286 86 L342 87 L350 115 L355 138 L342 158 L312 160 L287 152 L239 147 L218 112Z',plum)
        patch('M197 106 L234 96 L255 108 L257 154 L236 159 L204 146 L197 132Z',plum)
        patch('M286 131 L331 136 L312 175 L302 175.6 L286 172Z',plum)
        paint('root','M301 175.4 L315 175 L315 176.5 L301 177Z',[305,175,305,177,'#693338','#B77045','#824132'])
        paint('root','M275 43 L280 43 L280 97 L273 123 L273 158 L269 158 L269 120 L275 96Z',
            clockwork(271,99,277,99),bronze,.3)
        paint('root','M275 43 L280 43 L280 98 L275 98Z',clockwork(275,52,280,52))
        paint('root','M269 116 L273 116 L273 158 L269 158Z',clockwork(269,115,273,115))
        let thread=''
        for(let j=0;j<18;j++) {
            const y=47+6*j,x=y<96?275.5:y>118?269:275-(y-96)*.26
            thread+='M'+x+' '+(y+4)+' Q'+[x+.1,y+1,x+4.1,y-.4].join(' ')
        }
        line('root',thread,'#783511',.72)
        const joints=[
            ['offFore', 'M239 114 Q225 115 213 110 Q205 106 204 115 L208 119 Q211 114 217 118 Q232 128 244 122Z',
                [217,109,216,122,'#AF755E','#FAE1BE','#C38973','#914639']],
            ['offForeFoot','M204 113 L200 128 Q199 132 204 140 L210 144 L211 136 L207 134 L207 129 L210 115Z',
                [201,127,210,130,'#AC7662','#FCEBCE','#AE7054']],
            ['offHind','M284 120 Q286 134 303 141 L307 148 Q315 151 316 144 L301 127Z',
                [293,134,299,124,'#783F35','#B77B61','#FAD1A0']],
            ['offHindFoot','M307 141 Q308 147 297 153 Q293 159 290 165 L290 171 L299 166 L297 161 L300 159 Q307 151 316 146 L314 142Z',
                [294,153,305,157,'#915645','#ECB48F','#B3785B','#734036']]
        ]
        for(const [id,shape,finish] of joints) skin(id,shape,finish,tea,.24)
        detail('offForeFoot','M204 139 L207 134 L211 136 L210 144Z',clockwork(204,139,209,137),bronze,.46)
        detail('offHindFoot','M290 165 L297 161 L298 166 L291 171Z',clockwork(290,164,298,168),bronze,.46)
        skin('tress','M333 113 Q330 124 344 126 Q350 125 351 132 Q348 126 343 130 Q354 139 339 145 Q331 152 340 152 C335 155 329 149 335 144 Q342 141 334 137 Q319 132 333 113Z',mane)
        detail('tress','M327 122 Q326 135 342 135 Q350 138 337 145 M330 121 Q325 129 344 125 M332 149 Q331 155 340 154',
            null,'#F5D49E',.73)
        skin('tail','M308 101 Q316 103 322 96 C328 90 340 89 338 98 Q343 104 345 105 Q350 112 340 121 Q330 127 339 131 Q318 134 329 118 C334 108 320 106 311 108Z',
            [322,98,338,120,'#FFDFAC','#C37650','#F7CA91','#A86746','#EAAF75'])
        detail('tail','M314 104 C338 85 339 104 335 115 M318 102 Q341 94 344 112 Q337 122 328 124 M329 120 Q323 128 335 131',
            null,'#FFE4A5',.78)
        paint('ride','M229 114 Q230 97 251 91 L276 97 L305 99 Q318 104 312 120 Q275 133 241 125Z',silk)
        skin('ride','M226 111 L232 95 L265 87 L274 101 L300 98 L314 106 Q320 118 309 121 L291 126 Q258 135 234 120Z',silk)
        skin('nearFore','M250 113 Q243 112 235 119 Q228 124 218 125 Q212 129 217 134 Q227 130 240 130 Q251 129 250 113Z',
            [227,123,230,132,'#BE755E','#FFF3D9','#DCA183','#A66D57'])
        detail('nearFore','M223 127 Q237 124 237 121 Q243 117 242 124 Q238 127 238 124 M233 125 L240 125',null,'#A36324',.69)
        skin('nearForeFoot','M216 126 Q212 131 217 136 L223 150 L231 154 L239 155 Q238 148 232 147 L228 148 Q220 138 221 131 L221 127Z',
            [220,142,228,139,'#AC765E','#FFFFEA','#EDCEAF','#A85E51'])
        detail('nearForeFoot','M232 147 Q237 147 239 155 L232 154 L233 151Z',clockwork(232,150,238,153),bronze,.47)
        skin('nearHind','M297 109 C285 126 301 133 320 145 Q329 147 325 140 Q316 133 315 119Z',
            [295,128,312,118,'#99614B','#E8BC94','#FFF5D7','#DCB39B','#8F5246'])
        detail('nearHind','M295 126 Q303 127 300 123 Q297 123 300 127 L309 132 Q304 125 311 129 L317 137 M313 133 L309 134',
            null,'#A56423',.81)
        skin('nearHindFoot','M319 141 Q321 143 309 157 Q305 160 304 170 L303 177 L311 174 L311 167 Q315 163 316 159 L326 144 L326 141Z',
            [310,150,319,156,'#A35D45','#FFF8DA','#F0CEA7','#9D5B43'])
        detail('nearHindFoot','M303 171 Q307 171 310 168 L311 173 L303 177Z',clockwork(303,171,311,174),bronze,.45)
        skin('mane','M233 59 C247 44 257 56 261 63 C269 60 273 72 269 77 C265 79 279 84 268 89 C277 91 264 98 260 90 Q244 86 233 59Z',
            [262,55,246,76,'#814128','#EAB578','#FFF0BD','#DAA56D','#9D522D'])
        detail('mane','M239 56 Q246 49 253 57 Q259 64 263 61 M241 58 C257 57 254 71 266 67 Q270 64 271 73 M250 65 Q261 78 268 72 M252 72 Q258 84 270 80 M255 80 Q262 88 266 85 M256 84 Q267 94 272 90',null,'#FFDEA4',1.28)
        const face='M213 77 L220 67 L224 62 Q218 61 226 55 L226 49 L231 54 L232 49 Q238 53 239 58 C259 58 254 84 264 95 L244 106 L228 105 Q239 81 237 76 L224 79 Q214 88 213 77Z'
        skin('chest',face,[224,72,253,82,'#F4C4A6','#FFE8C6','#A25842','#FFEDCD','#CE957C'])
        detail('chest','M225 60 Q219 57 230 54 Q234 53 237 63 L230 59 Q225 57 225 63Z',
            [221,57,237,59,'#AB6142','#F8D7AC','#86401C'])
        detail('chest','M221 68 L226 73 L237 62 L238 76 M226 55 L237 62 L247 67',null,'#A13D29',2.17)
        detail('chest','M228 72 L237 62 M238 64 L239 73 M244 67 Q258 76 243 91 Q237 90 241 94 L246 90 Q248 84 252 82 M247 70 L250 75 L246 74 M248 84 L245 81',
            null,brassInk,.72)
        detail('chest',oval(236.7,63,2.72),trim,rim,.59)
        detail('chest',oval(228.2,65.7,1.45)+oval(216,77,1.14),umber)
        detail('chest',oval(228.1,65.4,.42),ivory)
        detail('chest','M215 81 Q218 80 221 78 Q224 79 224 77',null,tea,.48)
        line('rein','M226 80 L228 84',rim,.64)
        skin('rein','M227 80 L229 80 L232 93 L226 94Z',trim,rim,.28)
        detail('rein',oval(228.4,83,1.39),gold,bronze,.37)
        // The saddle blanket is the last layer over the four pivots.
        skin('ride','M226 111 Q232 97 259 96 L266 91 Q281 103 295 93 Q307 83 304 98 L307 113 Q303 132 273 127 L254 122 L241 110Z',trim)
        detail('ride','M227 110 Q235 101 265 94 L265 98 Q240 106 230 115Z M263 96 C256 120 291 137 300 102 Q287 133 260 120 L254 113Z',wineSaddle,rim,.52)
        detail('ride','M264 94 C265 119 289 119 296 94 Q301 86 304 94 C298 108 292 115 283 115 C265 117 263 103 264 94Z',gold,tea,.63)
        detail('ride','M272 107 L278 105 L276 100 L281 103 L284 99 L285 104 L291 104 L285 107 L286 111 L280 108 L277 111 L277 107Z',rim,bronze,.41)
        detail('ride','M239 107 L241 110 L244 105 M248 104 L252 108 L254 103 M264 119 L270 124 L272 121 L276 125 L280 122 L284 125 L289 120 L292 123 L296 117',null,ivory,.79)
        skin('bow','M298 109 Q296 96 306 105 Q323 101 318 118 L315 120 L329 138 L322 139 L313 123 L312 128 L303 127Z',trim)
        detail('bow','M305 107 L302 103 M305 108 L300 109 M307 108 L313 106 M308 109 L317 114 M305 112 L309 124 M312 114 L322 130',null,'#F9D2B3',1.1)
        detail('bow',oval(305.3,108,2.06),wineSaddle,rim,.51)
        for(const [x,y] of [[246,108],[257,127],[281,130]]) {
            const path='M'+(x-1)+' '+y+' L'+(x+1)+' '+y+' L'+(x+4)+' '+(y+11)+' Q'+[x,y+13,x-4,y+11].join(' ')+'Z'
            skin('fringe',path,[x-3,y,x+4,y,wineSaddle,'#FFBC8F',wineSaddle],tea,.32)
            paint('fringe',oval(x,y,1.54),rim,bronze,.52)
        }
        for(const [i,x,y] of [[0,250,29],[1,267,39],[2,292.3,49.4],[3,314.1,55.4],[4,342,61]]) {
            const id=i%2?'odd':'even'
            if(i<2) part(id,x,y,{a:[0,.71,.14,.55,.07,.62,0],delay:.115*i})
            paint(id,oval(x,y,7),'#34FFBA5D')
            paint(id,oval(x,y,3.9),'#FDFFA6')
        }
    }
}
