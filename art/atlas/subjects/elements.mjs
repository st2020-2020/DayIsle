// Studies in refraction, capillarity, cut paper, wind, waves and weight.
export default {
    prism(s) {
        const {describe,part,paint,patch,skin,line,oval}=s
        describe('三棱镜轻轻侧转，一束白光从切面滑过。七条色带沿不同的折射角散开，又在桌面上收拢。','入射','分光','合拢',[.14,.471,.825])
        const bg=[250,91,250,157,'#0D0D0F','#101012','#111115','#19191B']
        patch('M161 111 L222 114 L249 80 L270 79 L308 146 L306 159 L211 159 L227 132 L161 122Z',bg)
        patch('M292 155 L362 153 L362 242 L338 242 L311 196Z',[289,153,360,180,'#29272B','#1D1D21','#161619'],-169,0)
        paint('root','M269 142 L361 143 L362 242 Q306 229 287 166Z',[334,142,334,227,'#0017151B','#BA171619','#7F121115','#4F1B1519'])
        // Work in a local section perpendicular to the prism. Refract at
        // both interfaces, rebuilding each beam from its two end points.
        const rad=Math.PI/180
        const normalA=Math.atan((255.7-216.8)/75.5)
        const normalB=-Math.atan((296.3-255.7)/75.5)
        const f=t=>Math.sin(2*Math.PI*t)*Math.sin(Math.PI*t)
        const roll=t=>2.6*f(t)
        const h=t=>128-19*Math.sin(Math.PI*t)**2+6.2*f(t)
        const a=t=>(1.7-7*Math.sin(Math.PI*t)**2-roll(t))*rad
        const enter=t=>[216.8+(158.8-h(t))*Math.tan(normalA),h(t)]
        function optical(t,n) {
            const [x,y]=enter(t)
            const deflected=normalA+Math.asin(Math.sin(a(t)-normalA)/n)
            const dx=(296.3+(158.8-y)*Math.tan(normalB)-x)/(1+Math.tan(normalB)*Math.tan(deflected))
            const exit=normalB+Math.asin(Math.min(.998,n*Math.sin(deflected-normalB)))
            return {x:x+dx,y:y+Math.tan(deflected)*dx,deflected,exit,span:dx/Math.cos(deflected)}
        }
        const prism=part('glass',256.5,158.8,{r:roll,x:t=>-4*f(t),y:t=>-1.8*Math.abs(f(t))})
        paint(prism,'M216.8 158.8 L255.7 83.3 L265.6 86.2 L302 151 L296.3 158.8Z',
            [241,105,264,158,'#111216','#23242A','#26262A','#555355'],'#6D6866',.58)
        paint(prism,'M216.8 158.8 L255.7 83.3 L265.6 86.2 L230 153Z',
            [230,119,244,126,'#818280','#272931','#30282B','#6F6D71','#22272D'])
        paint(prism,'M255.7 83.3 L265.6 86.2 L302 151 L296.3 158.8Z',
            [282,103,269,144,'#222228','#4D464F','#F5E4D8','#66616D'])
        line(prism,'M229.2 153 L301 151 M229.2 153 L266 87','#93787B85',.47)
        paint(prism,'M217 159 L228 153 L302 151 L296 159Z',[234,152,235,160,'#795B626F','#932F3437','#BFE7DFDC'])
        const incoming=part('white',0,0,{x:t=>enter(t)[0],y:h,r:t=>a(t)/rad},prism)
        paint(incoming,'M-95 -4 L0 -3 L0 3 L-95 4Z',[-95,0,0,0,'#00FFFFFF','#14F7FFFF','#67F0F5FF','#E5FCF8FF'])
        paint(incoming,'M-75 -.45 L0 -1.01 L0 1 L-75 .4Z',[-76,0,0,0,'#00FFFFFF','#A4F8FDFF','#FFFFFF'])
        const bands=['#FF2710','#FF8A05','#F5F220','#43E942','#0DB3FF','#433FFF','#932AED']
        for(const [i,c] of bands.entries()){
            const sample=t=>optical(t,1.476+.013*i)
            const inner=part('inside'+i,0,0,{x:t=>enter(t)[0],y:h,r:t=>sample(t).deflected/rad,sx:t=>sample(t).span/60},prism)
            const outer=part('ray'+i,0,0,{x:t=>sample(t).x,y:t=>sample(t).y,r:t=>sample(t).exit/rad},prism)
            const pigment='#B3'+c.slice(1)
            const d=(i-3)*.36
            paint(inner,'M0 -1.2 L60 '+(d-.56)+' L60 '+(d+.56)+' L0 1.2Z',[0,0,60,0,'#45F9FAFF',pigment,c])
            paint(outer,'M0 -1.36 L150 -5.4 L150 5.4 L0 1.36Z',[0,0,150,0,c,pigment,'#10'+c.slice(1)])
            paint(outer,'M0 -3 L141 -9 L141 9 L0 3Z','#2C'+c.slice(1))
        }
        line(prism,'M216.8 158.8 L255.7 83.3 L296.3 158.8 L216.8 158.8Z','#D0E4E4E7',.54)
        paint(incoming,oval(0,0,3.4,2.68),'#DEE9F8FF')
        const glint=part('edge',0,0,{x:t=>optical(t,1.51).x,y:t=>optical(t,1.51).y,a:[0,.79,.41,.99,.63,0]},prism)
        paint(glint,'M0 -9 Q0 0 8 0 Q0 0 0 9 Q0 0 -8 0 Q0 0 0 -9Z','#FFFFED')
        part('halo',299,172,{x:[0,14,38,21,0],sx:[1,1.12,1.49,.92,1],a:[0,.71,.24,.61,0]})
        paint('halo','M289 161 Q309 159 324 159 Q331 182 348 216 Q312 191 289 161Z',[300,157,303,213,'#74FFCE89','#5A846CF0','#004D39B8'])
    },
    geode(s) {
        const {describe,paint,part,patch,skin,detail,line}=s
        describe('紫水晶沿晶轴一簇簇生长，新的小晶尖从缝里探出。亮光从左侧切面传到最高的一颗。','萌生','结晶','流光',[.18,.483,.768])
        const air=[195,104,355,78,'#290320','#2D0322','#2B0621','#2E0523']
        patch('M205 141 Q211 112 224 92 Q240 68 263 80 Q279 34 297 34 Q319 37 326 78 Q353 85 347 126 L322 162 L239 177Z',air)
        paint('root','M206 149 L221 129 L233 139 L256 112 L283 92 L308 84 L320 110 L345 118 L359 114 L340 157 L280 192Z',
            [272,99,276,172,'#591940','#621C52','#884067','#BD79A3','#52213F'])
        const shine='#A0FED9FF', quartz='#F2ADD2'
        function tip(name,x,y,height,angle,delay){
            const w=height*.26
            const k=part(name,x,y,{r:angle,sy:[1,.41,.75,1.14,1.22,1],delay})
            paint(k,'M'+[x-w,y]+' L'+[x-w*.95,y-height*.82]+' L'+[x,y-height]+' L'+[x+w,y-height*.74]+' L'+[x+w*.8,y]+'Z',
                [x-w,y,x+w,y,'#572459','#93487C','#F1ABCA','#6A234E','#B55186'],shine,.24)
            paint(k,'M'+[x-w*.95,y-height*.82]+' L'+[x,y-height]+' L'+[x,y-height*.71]+'Z',quartz)
            line(k,'M'+[x,y-height]+' L'+[x-w*.31,y],'#86EDC6EF',.48)
        }
        tip('far',311,132,37,16,.074)
        tip('split',277,146,67,-7,.046)
        part('peak',289.3,139,{sx:[1,.913,.863,1.057,1.08,1],sy:[1,.75,.81,1.143,1.11,1],axis:6})
        const spire='M264.4 103 L273.1 69 L277.1 58.9 L296.6 38.7 L322.3 63.4 L322.4 103 L296.7 142 L277 131Z'
        skin('peak',spire,[271,72,322,78,'#442349','#C991C1','#3D113F','#631574','#9D3D95'],'#DE8AC1',.44)
        const facets=[
            ['M296.6 38.7 L293 50.5 L273 69 L277 58.9Z','#6BEFC4E8'],
            ['M296.6 38.7 L293 50.5 L322 63.4Z','#42682170'],
            ['M293 50.5 L288 111 L269 91 L273 69Z','#529970B1'],
            ['M293 50.5 L322 63.4 L288 111Z','#4416003A'],
            ['M321 64 L319 99 L289 121 L288 109Z','#4FDE72C4']
        ]
        for(const [i,[p,c]] of facets.entries()){
            detail('peak',p,c,'#9F7DA0',.28)
            const g=part('prism'+i,290,90,{a:[0,0,.32,.94,.05,.65,0],delay:.092*i},'peak')
            paint(g,p,[279,52,318,88,'#4EFFEDE4','#64FEE4FF','#496875F4','#00FA94E0'])
        }
        detail('peak','M274 69 L292 57 L295 43Z M292 77 L315 89 L292 81Z M304 97 L291 102 L293 82Z','#ACFCCCF9')
        const crown=part('right',295.4,165,{axis:27,sy:[1,.64,.81,1.17,1.1,1],sx:[1,.82,.96,1.09,1],delay:.132})
        skin(crown,'M279 145 L308 109 L323 94 L334.4 87.6 L344.6 97 L344.9 104 L334 148 L313 180 L281 181Z',
            [295,149,341,143,'#4E2456','#864079','#4A183F','#AA548A','#F5ADCB'],'#D882AC',.47)
        detail(crown,'M334 88 L328 101 L308 109 L323 94Z M328 101 L344 98 L345 105Z','#D695B6')
        detail(crown,'M308 109 L327 101 L307 154 L281 158Z M341 99 L317 145 L337 119Z','#601F4D')
        detail(crown,'M311 134 L341 96 M299 122 L322 119 L327 102 M331 140 L308 158',null,'#9AD397CF',.52)
        part('central',269,169,{axis:-19,sy:[1,.79,.74,1.04,1.13,1.04,1],sx:[1,.9,1,1.14,1],delay:.083})
        skin('central','M228.8 94.5 L232.6 85.6 L238.6 78.5 L265 94.1 L279 113 L293 157 L272 182 L242 164Z',
            [234,132,290,119,'#BD6A9C','#EFABD6','#863E79','#8B3666','#36153F'],'#F1BAD3',.25)
        detail('central','M229 94 L238 79 L243 87 L234 115Z M238 79 L259 99 L265 94Z M239 90 L246 117 L250 118Z','#B4F6D4E3')
        detail('central','M239 90 L258 98 L280 148 L254 148Z M258 98 L266 95 L281 118Z','#6C245A')
        detail('central','M237 96 L267 138 L282 134 M238 80 L249 134 L274 175 M248 90 L253 126',null,'#AAFFC7DC',.47)
        part('left',249,174,{axis:-23,sy:[1,.64,.82,1.12,1],delay:.16})
        skin('left','M216 119 L221 111 L232 114 Q250 135 261 171 L245 173 L226 148Z',[221,126,240,117,'#814873','#DDA7CA','#60214D','#782058'],'#F494B9',.29)
        detail('left','M216 119 L221 111 L232 114 L224 121 Z M221 123 L239 164 L236 145Z','#D88EB6')
        tip('rose',277,183,38,41,.21)
        part('rosebud',293,169,{sy:[1,.79,1.27,1],axis:26,delay:.38})
        skin('rosebud','M269 172 L297 119 L309 114 L319 123 L301 166 L282.7 181Z',
            [291,142,312,159,'#330F36','#6C2851','#B45381','#3A1031'],'#F2B9C6',.28)
        skin('root','M200 152 L225 146 L241 152 L253 179 L264 172 L278 176 L288 167 L307 153 L314 155 L317 168 L348 133 L356 151 L335 170 L295 181 L277 194 L251 199 L225 164 L209 156Z',
            [273,153,281,192,'#55C35492','#DE8CA6','#B9994267','#22532143'])
        detail('root','M226 144 L233 165 L238 150Z M237 162 L256 194 L263 175Z M261 176 L293 173 L258 197Z M298 153 L314 153 L302 184 L279 191Z M318 171 L342 157 L306 190Z','#8EF9B1C9','#EBA0BA',.27)
        for(const [i,[x,y,up]] of [[239,87,'central'],[292,58,'peak'],[328,98,'right'],[307,119,'rosebud']].entries()){
            const spark=part('spark'+i,x,y,{a:[0,0,.07,1,.16,0,0],r:[0,8,37,68,102],delay:i*.15},up)
            paint(spark,'M'+[x,y-11]+' Q'+[x,y,x+7,y]+' Q'+[x,y,x,y+11]+' Q'+[x,y,x-7,y]+' Q'+[x,y,x,y-11]+'Z','#FFF4E9')
        }
    },
    ribbon(s) {
        const {describe,part,paint,line,patch}=s
        describe('一阵风从玫红色的薄纱穿过，扭结顺着绸面传到琥珀色的另一端。纱带翻面，地上的倒影跟着舒展。','起风','翻面','回旋',[.153,.409,.777])
        const silk=[232,72,307,151,'#FCCDDF','#FBCADD','#F9C8D9','#F8C4D3']
        patch('M191 95 C205 64 242 68 260 56 Q320 18 339 76 Q356 147 285 153 Q243 183 211 151 Q189 123 191 95Z',[214,65,336,159,'#FBCCDF','#FBCBDC','#FBC8D8','#F7BDD2'])
        // A travelling wave advects the tangent points of two continuous
        // selvedges. Each section follows its chord with an independently
        // changing normal height. End points always meet, even at a twist.
        const tau=2*Math.PI
        const swell=(t,q)=>Math.sin(t*tau*1.68+q)*Math.sin(Math.PI*t)
        function knot(x,y,order,span=1) {
            return {x,y,dx:t=>swell(t,order+.74)*span*11.6,dy:t=>swell(t,order-.41)*span*15.3}
        }
        const A=knot(218,87,0),B=knot(270,64,-.82),C=knot(318,101,-1.85,.77)
        const D=knot(275,126,-2.95,.92),E=knot(220,135,-4.21,.82),F=knot(263,79,-.97,.92)
        const G=knot(312,135,-2.29,.98),H=knot(216,115,-4.88,.68)
        const deg=180/Math.PI
        function segment(name,p,q,index){
            const u=q.x-p.x,v=q.y-p.y,d=Math.hypot(u,v)
            const axis=Math.atan2(v,u)*deg
            const du=t=>u+q.dx(t)-p.dx(t),dv=t=>v+q.dy(t)-p.dy(t)
            return part(name,p.x,p.y,{axis,x:p.dx,y:p.dy,
                r:t=>deg*Math.atan2(u*dv(t)-v*du(t),u*du(t)+v*dv(t)),
                sx:t=>Math.hypot(du(t),dv(t))/d,sy:t=>1+.43*swell(t,index*1.27)})
        }
        function veil(k,start,c1,c2,end,d1,d2,fill,thread){
            const path=(u,v)=>'M'+start+' C'+[...u,...v,...end]
            const mix=(u,v,t)=>u.map((x,i)=>x+(v[i]-x)*t)
            paint(k,path(c1,c2)+' C'+[...d2,...d1,...start]+'Z',fill)
            line(k,path(c1,c2),thread,.47)
            let weave=''
            for(const t of [.07,.14,.21,.29,.38,.48,.6,.76,.87,.96]){
                weave+=path(mix(c1,d1,t),mix(c2,d2,t))
            }
            line(k,weave,thread.replace(/^#../,'#28'),.31)
            line(k,path(d1,d2),'#62FFF7DD',.43)
        }
        const a=[218,87],b=[270,64],c=[318,101],d=[275,126],e=[220,135],f=[263,79],g=[312,135],h=[216,115]
        veil(segment('lowerBack',D,C,4),d,[282,113],[299,117],c,[311,129],[323,119],
            [281,115,324,120,'#4EFD8E58','#B5FA8E35','#5CFF8F1C'],'#A5FC7840')
        veil(segment('apricot',B,C,6),b,[319,26],[353,80],c,[301,30],[310,112],
            [281,57,336,88,'#E5ED2349','#85FF6A34','#DEFF6F17'],'#85E91E31')
        veil(segment('tuck',F,B,3),f,[265,71],[267,70],b,[262,76],[264,65],
            [253,74,272,72,'#86E71F53','#9CEC0D53'],'#B2DE1355')
        veil(segment('backFold',A,F,2),a,[229,67],[251,81],f,[234,101],[250,89],
            [219,74,260,79,'#B0E20B50','#9FEC0F65','#5FED094B'],'#A6D52158')
        veil(segment('rear',H,A,5),h,[210,99],[215,93],a,[224,99],[249,105],
            [209,98,234,121,'#AEEE0352','#51EF4883','#00FCB5D8'],'#ABC90038')
        veil(segment('crease',H,E,1),h,[213,124],[218,131],e,[226,116],[232,130],
            [215,117,229,135,'#99ED4B7A','#89ED3861'],'#AED91C5D')
        veil(segment('saffron',F,C,1),f,[284,63],[315,84],c,[275,73],[297,94],
            [271,73,307,99,'#68E71852','#CEFC3930','#F5FD6816'],'#A4CF0821')
        veil(segment('outerRight',C,G,3),c,[356,122],[324,147],g,[335,119],[326,132],
            [315,100,324,144,'#E7F94406','#D9FD8500','#F6FFCE22'],'#AEDB3815')
        veil(segment('turn',G,D,4),g,[292,133],[295,130],d,[304,127],[282,125],
            [279,126,305,137,'#88F96D2D','#CFEE8408','#BCFFBE00'],'#AAF47A2E')
        veil(segment('coral',E,D,5),e,[232,155],[260,113],d,[251,185],[278,153],
            [223,136,267,158,'#DFEF184E','#E6F84964','#67FE7433'],'#EAD31048')
        veil(segment('gold',D,G,6),d,[295,125],[304,140],g,[271,172],[285,133],
            [275,146,302,131,'#62FF814E','#A6FEB13F','#CAFB8328'],'#D8FF7D3C')
        veil(segment('wrap',E,A,7),e,[198,120],[188,103],a,[197,106],[223,83],
            [197,90,214,130,'#86CA0539','#BCDE054A','#FAF73468'],'#B9D90044')
        veil(segment('rose',A,B,8),a,[236,80],[246,101],b,[246,93],[244,115],
            [230,91,266,71,'#E9D30644','#CFF0104B','#62F52C69'],'#C5CB012D')
        veil(segment('crown',A,C,1),a,[260,94],[274,27],c,[245,110],[279,5],
            [255,91,308,78,'#9DF6034E','#AEE4083B','#77F54614'],'#9CDE093C')
        veil(segment('frontFold',E,C,3),e,[254,149],[315,150],c,[239,158],[340,156],
            [244,145,319,131,'#5FFA1456','#5FFF821E','#B5FFA324'],'#B5F5A72B')
        veil(segment('tulle',A,E,4),a,[195,103],[218,120],e,[184,96],[204,128],
            [197,99,221,119,'#B1DC0046','#51F4537C'],'#88EB2153')
        veil(segment('drift',E,D,3),e,[236,133],[253,116],d,[245,162],[249,118],
            [245,129,271,126,'#9BE81E51','#BCFD853E'],'#BBF58182')
        const glow=segment('glow',B,C,6)
        line(glow,'M270 64 C302 33 324 56 318 101',[268,51,316,90,'#F8FFF9FE','#81FFBBBB','#00FEB86C'],1.1)
        part('shadow',273,158,{x:t=>swell(t,.5)*8,sx:[1,.83,1.09,.75,1],a:[0,.6,.44,.78,0]})
        paint('shadow','M189 172 Q274 138 347 160 Q297 187 189 172Z',[289,150,287,180,'#037F1143','#13AE1544','#00EE8371'])
    },
    inkdrop(s) {
        const {describe,paint,part,patch,skin,detail,line,oval}=s
        describe('一线金墨穿入群青，蓝色墨团在水里下沉，两侧卷起方向相反的小涡，最细的墨丝最后才散开。','注入','下沉','回卷',[.166,.448,.751])
        const water=[216,25,289,206,'#DAF1FF','#D8F1FD','#D6F0FD','#D1ECFE']
        patch('M239 49 Q244 7 270 -3 L320 -3 Q349 24 335 62 Q324 95 339 104 Q350 119 342 146 Q333 158 323 154 Q323 173 303 171 Q269 200 220 166 Q178 160 192 132 Q193 121 213 122 Q212 91 230 80Z',water,-166)
        // Continue the existing veil above the pool under the bottom plume.
        patch('M205 133 Q231 113 269 126 Q296 127 308 159 C317 183 293 184 284 193 C275 219 257 203 242 196 Q226 194 222 178 Q222 165 205 149Z',
            [266,144,265,210,'#DAF1FE','#D8F0FC','#D8F0FD','#D2EDFD','#B8E2FC'])
        paint('root','M218 188 C272 188 265 214 307 196 C289 219 245 195 228 200 Q237 193 218 188Z',
            [279,186,276,207,'#0074B8F3','#1B97CCFD','#008DC9FF'])
        paint('root','M236 218 C270 215 313 201 284 187 C325 198 261 219 236 218Z',
            [240,206,307,199,'#0098C9EA','#2F73B8F8','#0099D4FF'])
        paint('root','M253 193 C270 180 306 187 301 203 Q287 192 254 201 C281 192 274 189 253 193Z',
            [289,186,283,201,'#00B4E0FF','#4E99D3FA','#00D0F0FF'])
        const blue=[262,122,277,188,'#2459AC','#063D9A','#031662','#143B81','#52A8ED']
        const swirl=[234,127,318,172,'#608CC2FA','#A51B53C8','#E4071379','#B11036AF','#605080DD']
        const source=part('jet',299,3,{r:[0,6,-3,8,1,-4,0],sx:[1,.71,1.22,.83,1],sy:[1,.85,1.14,.92,1]})
        skin(source,'M289 0 L309 0 Q303 2 304 9 L305 35 L294 64 L281 66 Q298 28 296 16Z',
            [288,19,307,21,'#08459E','#021864','#245DD4','#007AAEFD'])
        detail(source,'M292 0 Q302 18 291 53 M301 4 Q296 34 303 41',null,'#B147A1EE',.61)
        paint(source,'M290 0 C263 11 306 17 284 45 Q296 19 271 11 Q273 -1 255 0Z',[290,0,272,37,'#9D2B77D9','#2A50BBFF','#00B8DFF5'])
        paint(source,'M300 0 Q301 12 318 5 Q300 2 315 0Z','#6A327AD8')
        const top=part('firstCloud',294,53,{x:[0,5,-8,3,-3,0],y:[0,-13,-3,10,4,0],r:[0,-13,8,-5,0],
            sx:[1,.72,1.14,.95,1.08,1],sy:[1,.84,.91,1.13,1]})
        const co='M262 63 C248 44 287 61 279 35 Q291 27 297 51 C323 39 333 64 312 65 Q302 79 286 72 Q268 84 262 63Z'
        skin(top,co,[282,38,296,71,'#144D98','#043889','#0E3282','#4D97BD'])
        detail(top,'M267 48 C278 66 295 29 308 57 C320 62 297 79 291 68 Q265 79 267 48Z',
            [270,55,310,55,'#4595DC','#0A3084','#07185D','#134A92'])
        const run=part('fall',274,100,{x:[0,4,12,-6,-10,0],y:[0,-14,-2,18,7,0],
            r:[0,5,11,-9,6,0],sy:[1,.92,1.23,1.12,1]})
        skin(run,'M269 68 Q274 89 285 95 Q287 80 296 72 Q286 94 290 104 Q294 115 266 125 Q246 123 256 101 Q276 98 269 68Z',
            [274,74,274,119,'#008DD0F9','#6AA9D1F2','#284BC3','#061253'])
        paint(run,'M266 66 Q259 88 276 100 C271 113 250 88 265 112 C307 119 279 88 302 64 Q288 95 286 91 Q279 102 266 66Z',
            [276,71,281,120,'#003B91D9','#552B5AC7','#C4062E92','#6F05155B'])
        part('cloud',260,142,{x:[0,0,-3,3,5,-5,0],y:[0,-18,-7,15,13,1,0],
            sx:[1,.83,.92,1.04,1.01,1],sy:[1,.93,.95,1.01,.98,1],r:[0,6,-4,3,-1,0],delay:.055})
        skin('cloud','M235 137 Q215 115 238 108 Q251 112 260 97 C266 91 281 100 289 92 Q310 85 298 110 C286 116 336 108 318 138 Q315 156 290 164 Q243 178 235 137Z',blue)
        const fans=[
            ['upper',279,61,'M272 54 C254 36 256 45 264 56 Q269 58 278 74 Q266 91 258 73 Q247 52 270 66Z',-19,top],
            ['curl',301,53,'M300 62 Q301 41 323 31 C336 25 336 49 325 45 Q310 33 308 57 Q313 68 328 57 Q332 78 301 69Z',24,top],
            ['jetty',251,113,'M249 121 C241 101 214 97 228 89 Q246 79 252 97Z',-21,run],
            ['sprout',294,107,'M283 107 Q300 102 307 85 Q334 67 324 90 Q302 105 283 107Z',27,run],
            ['west',251,147,'M255 137 Q265 148 244 159 C224 149 220 170 213 155 Q189 159 196 137 Q199 131 209 134 C231 137 239 119 255 137Z',-16,'cloud'],
            ['east',303,129,'M298 120 Q325 99 324 119 C341 102 345 111 336 138 Q333 147 314 148 Q327 171 302 157Z',21,'cloud'],
            ['deep',261,153,'M245 152 Q249 142 264 147 C278 115 292 144 290 156 Q300 178 281 194 Q273 213 247 194 Q217 184 245 152Z',-23,'cloud'],
            ['crown',279,152,'M265 153 Q279 130 288 151 Q317 162 303 176 Q289 193 269 185Z',17,'cloud']]
        for(const [i,[k,x,y,p,amount,parent]] of fans.entries()) {
            const key=part(k,x,y,{r:[0,amount*.77,amount,-.36*amount,-.51*amount,0],
                sx:[1,.83,1.14,1.04,.89,1],sy:[1,.88,1.14,.96,1],delay:(i%4)*.065},parent)
            skin(key,p,i<4?[x,y-18,x,y+2,'#0065A9EB','#8852A1DE','#AE2373D7','#CE12307D']:swirl)
            const sign=amount<0?-1:1
            const w=i<4?9:15,dx=x+w*sign
            const tip=part('vortex'+i,dx,y-6,{r:[0,29*sign,-21*sign,33*sign,0],sy:[1,1.18,.79,1],delay:.095},key)
            const wave='M'+[x,y]+' C'+[dx,y-2,dx+w*sign,y+11,dx+w*sign,y-5]+
                ' C'+[dx+w*sign,y-22,dx-w*.6*sign,y-9,dx,y-4]+' Q'+[dx+w*.45*sign,y-16,dx+w*.83*sign,y-6]+' Q'+[dx+w*sign,y+6,x,y]+'Z'
            paint(tip,wave,[x,y-18,x,y+9,'#0043A8EF','#8D4196DF','#872344DC','#003459BA'])
            detail(tip,wave,null,'#6482BCCF',.58)
            detail(key,'M'+[x-4,y-7]+' Q'+[dx,y-13,dx+sign*w,y-7]+' C'+[dx,y-14,dx,y+18,x-4,y-7]+'Z',[x,y-13,x,y+7,'#1F1287C5','#71225AAE','#3B0432BB'])
            detail(key,oval(x,y+6,w*.93,w*.82),'#452D4CA7')
        }
        const amber=part('gold',291,48,{r:[0,-7,6,-8,7,0],x:[0,2,7,0],sy:[1,.84,1.21,1]})
        paint(amber,'M299 24 C278 46 319 47 284 76 Q275 83 282 91 Q272 84 282 75 C312 49 279 47 299 24Z',
            [294,28,279,88,'#00D67722','#95EE8F2C','#8EE1740A','#00C76119'])
        part('amber',283,91,{r:[0,11,-6,19,-15,0],sy:[1,.88,1.21,.78,1]},run)
        detail('amber','M284 82 Q295 89 279 109 C272 117 263 111 260 123 L273 137 Q238 123 257 118 C263 107 294 105 284 82Z',
            [270,83,259,130,'#00904515','#A47B3511','#DC833908','#791F1239'])
        detail('amber','M283 91 Q288 107 267 112 Q261 114 259 121',null,'#9FDC6C27',.89)
    },
    porch(s) {
        const {describe,part,paint,patch,skin,detail,line,oval}=s
        describe('午后的光斜穿过拱门，橘树迎风弯了弯。一颗橘子落在陶罐边，弹了两下，滚过蓝色台阶。','风过','果落','滚远',[.16,.442,.761])
        const wall=[311,102,335,148,'#F2A571','#F5AC7D','#F5AC79']
        // The sun opens a moving triangle under the fixed arch.
        const shade=part('sun',279.7,50.4,{r:[0,6,12,8,4.5,1,0],a:[0,.49,.88,1,.8,.39,0]})
        paint(shade,'M279.7 50.4 L233 148 L261 110 L297 85 Q298 60 279.7 50.4Z',
            [281,57,251,114,'#59FFDC8C','#69FFD284','#00FFD490'])
        part('steps',222,181,{sx:[1,1.24,1.76,1.52,1],a:[.04,.3,.63,.46,.17,0]})
        paint('steps','M222 182 L235 169 L250 169 L244 182Z M214 184 L258 184 L251 192 L214 192Z',
            [215,178,260,189,'#7CD3E1F6','#9ABCDDBD','#009EE4FF'])
        patch('M307 113 L319 112 L318 105 L336 103 L349 117 L343 132 L326 139 L306 147Z',wall,0,-44)
        patch('M300 117 L309 116 L309 141 L300 141Z','#BE7350')
        patch('M290 118 L300 118 L300 143 L290 143Z',[291,123,298,123,'#243D71','#1D335A'],-10,0)
        line('root','M289 129 L299.5 128.6 M288 137.5 L299.6 137','#8E98647A',.45)
        patch('M309 143 L333 135 L346 133 L347 144 L324 166 L311 166Z',wall,0,-68)
        const breeze=[0,8,-6,3,-6,2,-1.5,0]
        const tree=part('sapling',315.7,162.4,{r:breeze})
        paint(tree,'M316 166 Q311 155 316 150 L312 142 L315 146 Q318 138 320 138 Q316 144 318 149 Q313 156 318 166Z',
            [312,156,318,156,'#563628','#B87338','#4F2B15'])
        const shadow=part('silhouette',318,161,{r:breeze.map(v=>v*.61),sx:[1,.89,1.12,1.01,1],x:[0,1,2,-.9,0]})
        paint(shadow,'M317 162 L328 151 Q326 146 319 148 Q328 139 335 143 Q339 135 348 135 Q348 143 341 145 Q339 155 332 155 Q327 162 317 162Z','#47914A40')
        const olive=[294,115,306,137,'#58642B','#29371A','#425720','#222817']
        const branches=[
            [316,148,302,133,'M316 148 Q311 137 300 139 Q290 135 290 126 Q295 127 296 118 Q300 124 306 119 Q316 119 316 129Z',-5.3],
            [318,142,326,119,'M318 142 Q316 130 307 125 Q313 109 318 113 Q316 105 329 108 Q335 114 344 111 Q349 118 340 120 Q339 134 332 129Z',8.4],
            [316,147,315,134,'M316 144 C311 138 305 136 307 128 Q314 124 319 126 Q326 121 330 132 Q326 139 319 137Z',4.7]]
        for(const [i,[px,py,x,y,p,r]] of branches.entries()){
            const k=part('twig'+i,px,py,{r:[0,r,-r*.5,r*.78,-r*1.19,r*.66,0],delay:i*.047},tree)
            line(k,'M'+[px,py]+' Q'+[x+4,y+2,x,y],'#5F391C',1.13)
            skin(k,p,'#00283911')
            detail(k,oval(x,y,6.34,5.61),olive)
            let blades='',lit=''
            for(let j=0;j<25;j++){
                const a=2.4*j,d=Math.sqrt(j)*2.59,ax=x+Math.cos(a)*d,ay=y+Math.sin(a)*d*.76
                const leaf='M'+[ax,ay]+' Q'+[ax+2.7,ay-2.64,ax+Math.cos(a)*5.88,ay+Math.sin(a)*5.88]+
                    ' Q'+[ax-1.3,ay+1.4,ax,ay]+'Z'
                if(j%3===0)lit+=leaf
                else blades+=leaf
            }
            detail(k,blades,'#516020','#182816',.25)
            paint(k,lit,'#766816','#364917',.25)
        }
        const rim=[308,166,325,169,'#78321B','#E7955E','#833213']
        for(const [x,y] of [[311.6,127.3],[326.8,125.4],[319.7,133.2],[311,137.3]]){
            const g=x>322?'twig1':'twig2'
            detail(g,oval(x,y,2.9),[x-2,y-2,x+1,y+3,'#FAD950','#EC8514','#AC4005'])
            detail(g,oval(x-.9,y-1.6,.54),'#FFE9AA')
        }
        // Remove the baked orange when its stem releases it.
        paint('twig0',oval(302.4,134.7,3.33),'#3F4D19')
        const drop=part('fall',302.4,134.7,{x:[[0,0],[.119,3],[.22,-5],[.438,-13],[.615,-28],[.81,-58],[1,-94]],
            y:[[0,0],[.22,1],[.315,10.66],[.387,32.1],[.44,57.4],[.525,42],[.61,57.4],[.674,52.4],[.738,57.5],[1,58.7]],
            r:[0,-2,-56,-198,-429,-705],sy:[[0,1],[.423,1],[.44,.74],[.464,1],[.596,1],[.61,.84],[.634,1],[1,1]],
            a:[[0,1],[.84,1],[.965,0],[1,0]]})
        paint(drop,oval(302.4,134.7,3.58),[300,132,305,137,'#FEE07B','#F6991C','#E0600D','#982800'])
        paint(drop,'M302 131 C302 128 306 129 307 128 Q305 132 302 131Z','#505E14')
        paint(drop,oval(301.4,133.3,.65),'#FFEC9E')
        part('contact',301,195,{x:[[0,0],[.119,3],[.22,-5],[.438,-13],[.615,-28],[.81,-58],[1,-94]],a:[[0,0],[.34,0],[.442,.66],[.51,.16],[.62,.56],[.77,.59],[.935,0],[1,0]]})
        paint('contact',oval(303,195,5.2,.99),'#8C562F')
        skin('root','M309 166 L325 166 L325 169 L309 169Z',rim)
    },
    sumi(s) {
        const {describe,paint,part,patch,skin,detail,line,oval}=s
        describe('晚风从水面吹来，五枝金芒依次低头。细长的穗须比茎秆晚半拍抬起，抖落点点金粉。','风入芒丛','折腰','回弹',[.234,.514,.775])
        patch('M171 74 L215 36 L293 32 L304 55 L324 57 L325 77 L359 74 L359 157 L313 157 L291 166 L238 166 L173 154Z','#010101')
        const stems=[
            [330,162,310,86,207,83,'M330 162 Q332 116 310 86','M310 86 Q266 13 207 83 Q256 45 310 88Z',-9],
            [342,161,307,112,243,99,'M342 161 Q334 134 307 112','M307 112 Q279 78 243 100 Q282 105 307 112Z',-7],
            [334,164,348,118,318,88,'M334 164 Q355 130 348 118','M348 118 Q344 76 318 88 Q338 96 348 118Z',9],
            [293,173,251,119,180,137,'M293 173 Q276 139 251 119','M251 119 Q218 84 180 137 Q207 106 251 119Z',-15],
            [294,173,298,141,264,130,'M294 173 Q304 156 298 141','M298 141 Q288 117 264 130 Q277 136 298 141Z',-13]
        ]
        const gold=[211,89,325,80,'#9C652B','#FDD889','#FFEDB1','#D88E41','#9D6025']
        // Individual bristles are thin in silhouette. Brighter ones catch
        // the light independently along the two sides of the curved rachis.
        for(const [i,[x,y,a,b,c,d,stem,p,tilt]] of stems.entries()){
            const k=part('stem'+i,x,y,{r:[0,tilt*.23,tilt*.52,tilt*.2,tilt,tilt*.34,-tilt*.28,0],delay:i*.041})
            line(k,stem,[a,b,x,y,'#C6873A','#B46D2A','#503117','#DB9443'],.54)
            const head=part('plume'+i,a,b,{r:[0,-tilt*.45,tilt*.48,tilt*.18,tilt*.47,-tilt*.6,0],delay:.083},k)
            skin(head,p,'#00BE8945')
            const fine=part('tips'+i,a,b,{sy:[1,.78,1.08,.94,1.2,.92,1],r:[0,4,1,-4,3,0],delay:.11},head)
            for(let h=0;h<3;h++){
                let strands='',seeds=''
                for(let j=0;j<9;j++){
                    const m=j+9*h, u=(m*17%31)/31, v=(m*23%29)/29
                    const ex=a+(c-a)*(.38+u*.62),ey=b+(d-b)*u+(v-.5)*(a-c)*.35
                    const mx=ex+(a-ex)*.3,my=Math.min(b,ey)-.34*(a-c)*(.29+v*.59)
                    strands+='M'+[a,b]+' Q'+[mx,my,ex,ey]
                    for(let n=0;n<5;n++){
                        const t=.23+n*.119+u*.086,w=1-t
                        const fx=w*w*a+2*t*w*mx+t*t*ex,fy=w*w*b+2*t*w*my+t*t*ey
                        seeds+='M'+[fx,fy]+' L'+[fx-1.29,fy-.3-v]
                    }
                }
                const active=h===0?fine:head
                if(h===0)line(active,strands,'#A0DB9C51',.24)
                else detail(active,strands,null,h===1?'#91AB5D26':'#BDE5A556',.27)
                const shine=part('pollen'+i+h,a,b,{a:[.44,.78,.61,.98,.51,.82,.47],delay:h*.068},active)
                line(shine,seeds,[c,d,a,b,'#D68F45','#E9A956','#FFE6A5','#DFAE52'],.41)
            }
        }
        const arcs=['M293 173 Q263 113 208 163 Q268 117 293 173Z','M294 173 Q247 124 218 149 Q245 117 294 173Z',
            'M294 173 Q264 137 227 184 Q261 135 294 173Z','M336 162 Q318 88 277 91 Q318 84 336 162Z',
            'M335 162 Q326 101 295 121 C315 106 339 125 335 162Z','M294 173 Q324 136 337 161 Q322 131 294 173Z',
            'M293 173 Q320 105 348 155 Q319 113 293 173Z','M343 161 Q337 124 324 142 Q339 112 343 161Z']
        for(const [i,p] of arcs.entries()){
            const k=part('sedge'+i,i<3||i===5||i===6?294:336,i<3?173:162,{r:[0,-8,3,-9,-2,3,0],delay:i*.039})
            paint(k,p,gold,'#AD7433',.19)
        }
        for(let i=0;i<3;i++){
            const k=part('dust'+i,231,76,{x:[0,-7,-23,-31],y:[0,13,34,73],r:[0,-5,-12],a:[0,.86,.35,0],delay:i*.18})
            let p=''
            for(let j=0;j<14;j++){
                const x=220+(j*31+i*43)%100,y=60+(j*37+i*11)%66
                p+=oval(x,y,.24+.33*(j%3),.32+.16*(j%2))
            }
            paint(k,p,'#FFDB76')
            const lake=part('water'+i,263,193+i*8,{sx:[1,.79,1.13,.72,1],x:[0,-9,3,-4,0],a:[0,.86,.13,.49,0],delay:i*.076})
            skin(lake,oval(270.5,193+i*5,33.3,1.76),[239,196,300,196,'#00BA7D30','#8ACF8A2B','#00502B13'])
        }
    },
    foam(s) {
        const {describe,part,paint,patch,skin,detail,line}=s
        describe('青绿色的浪先在中央折卷，白沫分两路涌上黑沙。海水退去，细密的泡网还在岸边消散。','卷浪','上岸','退潮',[.21,.498,.82])
        const sand=[192,112,313,207,'#232323','#262626','#2F3031','#313136']
        patch('M290 0 L321 0 Q287 47 281 77 Q266 98 248 116 Q243 154 306 188 Q271 202 215 190 Q188 173 192 145 Q196 113 241 72 L273 30Z',sand)
        const leading='M296 -8 Q299 14 281 25 L258 51 Q254 67 241 76 Q238 86 227 94 Q213 100 209 118 Q211 131 199 146 Q200 153 212 152 C200 163 243 167 216 190 C245 191 258 208 274 205 Q305 223 328 216 Q348 231 367 236'
        const surge=part('swash',351,107,{x:[0,1,-5,-10,-16,-8,1,0],
            sx:[1,1,.996,1.04,1.05,1,.993,1],sy:[1,1.01,1.016,1.056,1.031,1.021,1.012,1]})
        skin(surge,leading+' L369 200 Q263 153 278 113 Q287 47 337 -1Z',
            [217,143,275,119,'#3D7D838A','#AD78878D','#D885939D','#8D2B565D'])
        line(surge,leading,'#90BACBD4',.57)
        part('undertow',266,125,{sx:[1,.92,1.12,1.04,.84,1],a:[0,.61,.96,.67,.91,.27,0],y:[0,3,6,-3,0]},surge)
        paint('undertow','M269 80 Q214 138 252 187 Q214 186 187 194 C236 176 189 146 214 111 Q249 73 266 43Z',
            [205,151,267,127,'#00313A42','#A889A3A8','#67497179','#0079AEAE'])
        line('undertow','M170 189 Q229 174 235 143 Q190 172 224 120 M183 196 Q251 179 267 195 M249 92 Q206 106 209 142','#9AE4F3FF',.47)
        const green=part('breaker',360,110,{sx:[1,1.104,1.236,1.267,1.153,1.017,1],y:[0,-1,4,1,-4,-1,0],sy:[1,1.04,1.14,1.125,1.05,1.03,1]})
        const breaker='M311 -5 Q303 19 296 36 C269 53 286 65 264 73 Q259 88 253 106 Q252 118 244 124 C232 143 264 156 282 170 Q296 193 319 196 Q346 213 365 220'
        skin(green,breaker+' L371 190 Q342 154 327 100 Q318 80 362 -5Z',
            [251,118,346,104,'#A5BDE6EB','#B675929E','#6B47898A','#550C7F80','#00498783'])
        // Follow the breaking lip, then draw the retreating capillary foam
        // as small branching paths in the same local frame as the water.
        const front=[[319,-6],[313,19],[300,40],[283,56],[276,75],[269,92],[266,109],[253,126],[258,142],
            [274,153],[287,166],[303,181],[321,191],[343,202],[365,211],[391,217]]
        const location=u=>{
            const i=Math.max(0,Math.min(14,Math.floor(u))),f=u-i
            return [0,1].map(j=>front[i][j]+f*(front[i+1][j]-front[i][j]))
        }
        let seed=3017
        const noise=()=>((seed=seed*16807%2147483647)/2147483647)
        for(let i=0;i<5;i++){
            const k=part('foam'+i,265,113,{x:[0,-2,-8,-1,4,0],y:[0,2,-3,4,-2,0],a:[.52,.61,.91,.78,.37,.51],delay:i*.074},green)
            let cap='',foam='',trails=''
            for(let j=0;j<54;j++){
                const [x,y]=location(i*3+3*noise())
                const radius=.76+noise()*2.5,cy=y+noise()*12-7,dx=x+noise()*14-7
                cap+='M'+[dx-radius,cy]+' Q'+[dx,cy-radius*1.68,dx+radius,cy]+' Q'+[dx+.6,cy+radius,dx-radius,cy]+'Z'
                const xx=dx-4-noise()*23,yy=cy+noise()*18-9
                foam+='M'+[xx,yy]+' Q'+[xx+5,yy-3,xx+4+noise()*6,yy+noise()*5]+
                    ' Q'+[xx-3,yy+noise()*9,xx,yy]+'Z'
                if(j%3===0)trails+='M'+[dx,cy]+' Q'+[xx+15,cy,xx,yy]+' Q'+[xx-4,yy+2,xx-9,yy-5]
            }
            detail(k,cap,'#B4DFE8F2')
            paint(k,cap,'#4EE4F7FF')
            line(k,foam,'#6BF1FEFF',.31)
            line(k,trails,'#88F4FEFF',.38)
        }
        part('curl',330,108,{y:[0,6,-2,7,0],x:[6,-4,-18,-13,0],a:[0,.8,.38,.68,0]},green)
        line('curl','M350 7 Q305 40 319 81 Q334 111 297 125 C267 138 315 156 366 146 M317 28 Q300 57 312 92 Q277 125 292 142',
            [297,53,348,125,'#70A4FDFF','#74B6D7D4','#005B9397'],.67)
    },
    origami(s) {
        const {describe,part,paint,patch,skin,detail,line}=s
        describe('纸飞机掠过第一道山脊，倾斜机翼，钻进山后。纸峰沿折线层层立起，飞机从云海里又飞了出来。','越岭','折峰','出云',[.183,.452,.713])
        patch('M239 107 L290 81 L304 75 L304 87 L263 104Z','#E6DBD4',-47)
        patch('M276 125 L312 60 L325 61 L349 101 L362 110 L362 136 L292 146Z',
            [283,61,334,128,'#E7DCD3','#E2DAD2','#E1DACC','#DCD6CD'])
        const ridge=part('far',319.6,135.5,{sy:[1,.82,.96,1.19,1.067,.96,1],sx:[1,.9,1.08,.97,1]})
        skin(ridge,'M279 124 L320.1 66.4 L343.8 103 L357 131 L292 139Z',
            [290,93,341,98,'#FFFBDE','#EBE9D6','#4D664B','#80A68D'],'#A3AD86',.19)
        detail(ridge,'M320 66.6 L315 108 L318 135 L298 125Z','#FBF9D7')
        detail(ridge,'M320 66.6 L324 136 L343.8 103Z','#4D6858')
        detail(ridge,'M320 67 L330 85 L339 110Z','#769772')
        line(ridge,'M280 124 L320 66.7 L325 127','#BCE9D5',.35)
        const mist=part('mist',257,144,{x:[0,-15,-24,-5,0],a:[0,.82,.61,.33,0]})
        paint(mist,'M150 160 Q228 140 253 143 Q298 130 368 114 L361 180 L192 180Z',
            [258,133,262,166,'#00FFFCED','#9AFFF5E3','#00FFFCEC'])
        const first=part('behind',297,84,{x:[0,13,23.8,35,48,51],y:[0,-9,-.4,21,36,40],
            r:[0,-14,59,87,105,104],sx:[1,1.1,.87,.66,.57,.5],sy:[1,1.13,.94,.8,.7,.5],
            a:[[0,1],[.328,1],[.42,0],[1,0]]})
        function dart(parent,name){
            const left=part('wing'+name,296,85,{axis:-31,sy:[1,.53,1.13,.34,.72,1]},parent)
            paint(left,'M290 83.4 L304.3 79.4 L294 85.1Z',[290,83,304,79,'#EA876C','#CC452E','#B12C18'])
            paint(parent,'M294 85.1 L304.3 79.4 L294.5 88.2Z','#7E301E')
            const right=part('tip'+name,295,85,{axis:-31,sy:[1,1.18,.48,1,.58,1.21,1]},parent)
            paint(right,'M295 85.8 L304.3 79.4 L296.8 87.4Z',[296,84,297,87,'#EB765C','#F6A281','#C14024'])
            line(right,'M294.9 85.9 L303.8 79.76','#FFC9A4',.24)
        }
        dart(first,'Far')
        const middle=part('middle',319.3,139,{sx:[1,.978,1.04,1.08,.994,1],sy:[1,.93,.87,1.23,1.04,1],delay:.141})
        paint(middle,'M297 142 L343.9 102.8 L367 118 L367 129 L351 132Z',[340,102,341,130,'#244A3E','#36624F','#A1B8A6'])
        skin(middle,'M277 134 L319.5 86.4 L322 128 L344 103 L366 116 L365 135 L305 144Z',
            [285,112,327,129,'#FCFCDC','#A4BD9E','#547455','#254C3C','#538365'])
        detail(middle,'M277 134 L319.5 86 L302 139Z','#D5DDB5')
        detail(middle,'M299 140 L343 103 L363 115 L344 128Z','#335D45')
        detail(middle,'M344 103 L357 127 L364 123 L363 115Z','#658B67')
        line(middle,'M277 134 L319.5 86 L323 128 M304 142 L344 103','#FFF6CA',.36)
        const low=part('valley',278,162,{sy:[1,.72,.89,1.31,.87,1],sx:[1,.96,1.03,1],delay:.23})
        skin(low,'M238 153 L277 131 L322 153 Q294 146 272 166Z',
            [276,131,276,166,'#30614A','#749782','#85B0CCAE','#00DCD8C9'])
        detail(low,'M277 131 L265 165 L250 158Z M277 131 L319 153 L282 148Z','#5F8563')
        line(low,'M241 153 L277 131 L266 162','#F4E6C7',.31)
        const foreground=part('near',269,176,{sy:[1,.98,.7,1.19,.97,1],delay:.31})
        skin(foreground,'M170 177 L229 154 L282 174 L330 162 L361 171 L361 179 L271 190 L210 188Z',
            '#00E1DDCF')
        detail(foreground,'M170 177 L229 154 L274 169 L223 170Z M285 181 L327 162 L361 173 L327 174Z',
            [224,155,226,180,'#386753','#A0B99C','#00ACC1A4'])
        // A second pass starts hidden behind the near ridge and grows as
        // the folded dart banks towards the viewer.
        const near=part('approach',297,84,{x:[[0,-94],[.39,-94],[.55,-77],[.74,-44],[.94,-9],[1,0]],
            y:[[0,62],[.39,62],[.642,30],[.789,21],[.93,8],[1,0]],
            r:[0,0,-12,-19,13,0],sx:[1,.6,.71,1.74,1.56,1],sy:[1,.6,.8,1.69,1.58,1],
            a:[[0,0],[.421,0],[.55,1],[1,1]]})
        const trail=part('trail',290,84,{sx:[.78,1,.89,.72,1],a:[0,.24,.81,.31,0]},near)
        line(trail,'M242 106 Q274 98 291 84 M264 100 L290 85',[242,106,291,84,'#00FFFFEA','#BDFFF7EB'],.42)
        dart(near,'Near')
    },
    bubblegum(s) {
        const {describe,part,paint,skin,patch,detail,line,oval}=s
        describe('小泡泡轻轻并入大泡，虹彩沿着薄膜流动。另一颗新泡从顶部拉出细颈，脱开后向上飘走。','相遇','涡旋','分离',[.163,.46,.785])
        const cx=263.1,cy=109.1
        const oil=[214,73,304,157,'#99E7F7','#14569C','#131038','#0EBFA8','#FCBF0C','#CB1639','#B317A1','#071B40']
        const rim=[206,152,306,62,'#F5EBFE','#28C1E6','#FFA833','#FDF3FF','#4971DD','#E9546D','#FBDB54']
        patch(oval(cx,cy,64,62.3)+oval(318.8,60,9.6)+oval(321,154,12.9),'#000000')
        // The volume pulse after coalescence is tiny. The visible action is
        // the moving meniscus and rotation of the bands inside the shell.
        const shell=part('sphere',cx,cy,{x:[0,-3,-9,-7,1,5,1,0],y:[0,4,10,-5,-11,-6,2,0],
            sy:[1,.99,1.051,.987,1.03,.985,1.008,1],sx:[1,1.01,.974,1.04,.98,1.02,.997,1]})
        const disk=oval(cx,cy,62.3,60.22)
        const film=part('film',cx,cy,{r:[[0,0],[.136,-6],[.31,-18.6],[.489,16],[.662,33.5],[.83,22],[1,0]]},shell)
        skin(film,disk,oil,rim,1.21)
        detail(film,'M208 103 C220 51 249 50 279 58 C297 65 304 85 318 90 Q292 69 274 97 C258 115 238 101 218 134Z',
            [244,63,274,109,'#62D5E9','#135BB9','#131C4F','#128793'])
        detail(film,'M213 101 C227 87 233 73 274 82 Q295 92 276 98 C254 107 233 91 221 131Z','#08132B')
        detail(film,'M238 67 Q271 42 302 74 Q312 83 320 102 C315 70 263 97 278 75 C282 69 261 64 238 67Z',
            [282,54,276,84,'#2C73AA','#FF9912','#FFC626','#C32249','#3E1845'])
        detail(film,'M236 155 Q225 122 272 116 C302 106 299 78 318 104 Q317 156 265 161 Q271 130 246 149Z',
            [254,111,278,155,'#E61560','#72219A','#032945','#00101F','#244571'])
        detail(film,'M213 115 Q203 142 251 158 Q222 149 230 126 Q219 149 213 115Z',
            [210,117,242,157,'#5019BC','#19A8FB','#FFD64A','#FC9F18','#AE1161'])
        part('eddy',261,112,{r:[0,7,18,-27,-21,17,0],sx:[1,.86,1.08,.97,1.06,1]},film)
        paint('eddy','M222 125 C238 96 274 111 295 87 Q291 104 263 112 C246 117 227 116 222 125Z',
            [233,124,288,90,'#000FC5CE','#882FAAE6','#B14ACA5E','#BBFFCB14','#00DF790B'])
        paint('eddy','M244 138 C245 116 277 133 289 101 Q277 123 258 121 Q238 119 244 138Z',
            [243,135,287,113,'#BCEA0CC1','#92FA1A4B','#9CD51286','#00FCBDD5'])
        for(let i=0;i<4;i++){
            let p=''
            for(let j=0;j<5;j++){
                const u=j*.87+i*3.1
                p+='M'+[222+u,130+u*.84]+' C'+[221+u*.5,97+u,287,116+u,297+u,81+u]
            }
            line('eddy',p,['#74268ADA','#75EADE09','#79FF620D','#7EBB10A0'][i],.36)
        }
        // Broad reflections remain attached to the environment.
        line(shell,disk,rim,.81)
        line(shell,oval(cx,cy,60.46,58.86),'#97F6DDE6',.52)
        paint(shell,'M219 96 Q226 69 260 65 Q234 72 225 96Z',[236,72,246,91,'#F3F8FEFF','#66E9FCFF','#00E3F2FF'])
        paint(shell,'M290 153 Q309 138 311 117 Q306 129 290 153Z','#9AF8F5D9')
        line(shell,'M214 89 Q218 78 235 65 M229 155 Q246 166 262 166','#F6E5DE',.76)
        function bubble(k,x,y,r) {
            skin(k,oval(x,y,r),[x-r,y-r,x+r,y+r,'#F9F4BA','#1384C9','#06031C','#432057','#D4692B'],rim,.46)
            detail(k,oval(x-r*.37,y-r*.52,r*.16),'#FFFFFF')
            line(k,'M'+[x-r*.79,y+r*.38]+' Q'+[x,y+r*1.28,x+r*.81,y+r*.37],'#CEFFC6E7',.33)
        }
        const bead=part('satellite',320.9,154.2,{x:[0,-7,-20,-30,-39,-22,-5,0],y:[0,1,-3,-13,-9,6,5,0],
            a:[[0,1],[.177,1],[.297,0],[.7,0],[.89,.86],[1,1]],sx:[1,.86,1.27,.16,.43,1,1.09,1],sy:[1,1.08,.77,.15,.7,1.04,.95,1]})
        bubble(bead,320.9,154.2,11.45)
        part('join',306,147,{sx:[1,.32,.9,1.1,1],a:[[0,0],[.143,1],[.275,0],[1,0]]},shell)
        paint('join','M318 140 Q304 144 304 159 L296 158 Q306 151 310 136Z',[305,146,315,155,'#700077C6','#D2FF71B6','#00F8CCF0'])
        const other=part('drift',318.8,60.1,{x:[0,5,7,1,-6,-4,0],y:[0,-11,-18,-24,-17,1,0],r:[0,17,6,-16,0]})
        bubble(other,318.8,60.1,7.9)
        part('neck',278,52,{a:[[0,0],[.43,0],[.56,1],[.66,.18],[.7,0],[1,0]],sy:[1,1,.9,1.4,1]},shell)
        paint('neck','M262 51 Q281 50 279 38 Q291 36 287 44 Q287 55 304 63Z',[269,40,292,48,'#65E22A91','#BDFBE868','#9A058FB2'])
        const baby=part('birth',284,51,{x:[0,0,0,0,2,1,-7,-12],y:[0,0,0,0,-6,-17,-31,-50],
            a:[[0,0],[.395,0],[.537,1],[.76,.98],[.947,0],[1,0]],sx:[.1,.1,.2,.37,1.07,1,.92,1],sy:[.1,.1,.17,.4,.98,1,1.06,1]},shell)
        paint(baby,oval(284,51,9),[274,44,290,57,'#19BDFF','#111751','#000000','#5B0F9E','#E39419'],rim,.57)
        paint(baby,oval(280.2,47.89,1.59,1.23),'#FFFFE9')
        part('floor',261,218,{x:[0,-4,-16,9,13,0],sx:[1,.91,1.32,1.24,.91,1],a:[0,.47,.14,.42,.68,0]})
        paint('floor',oval(260,219,58,2.7),[209,219,314,219,'#0061C5FF','#ABFB4E18','#DAFCCB19','#7730C7DA','#007030D8'])
    },
    zen(s) {
        const {describe,part,paint,skin,patch,detail,line,oval}=s
        describe('水珠顺着石头滑落，水纹一圈圈推开。红枫叶被风轻轻托起，翻过一面，重新贴回水面。','滑落','风起','归水',[.159,.434,.71])
        const white=[271,81,271,132,'#F2F1F4','#F1F0F3','#F3F2F3']
        const stone=[271,83,282,113,'#99989A','#646567','#33353A','#1D1C20','#070609']
        patch('M239 96 Q280 72 301 83 C321 107 285 117 264 116 Q234 115 239 96Z',white,-108)
        paint('root',oval(270,116,17,1.7),[252,116,286,116,'#00000000','#93110F11','#0028272C'])
        // The top stone rocks a few degrees about its contact patch. A drop
        // collects on the lower lip before its brief, accelerating descent.
        const rock=part('stone',269,114.4,{r:[0,-4.4,-2,2.5,-1.86,.71,0]})
        const body='M243.1 104 Q243.5 94 272 85 Q299 78 304 92 C310 108 277 117 263 115 Q243 113.1 243.1 104Z'
        skin(rock,body,stone,'#575457',.19)
        detail(rock,'M245 104 Q258 86 287 84 Q259 92 245 104Z M252 105 Q269 88 294 88 Q273 89 252 105Z',
            [255,90,279,98,'#DDE0E4','#6B939698','#301A1D22'])
        let highlights='',beads=''
        for(let i=0;i<31;i++){
            const x=250+(i*7.23)%47,y=103.6-(x-250)*.32+3*Math.sin(i*1.36),w=.41+.59*Math.cos(i*2)**2
            beads+=oval(x,y,w,w*.65)
            highlights+='M'+[x-w*.81,y]+' Q'+[x-w,y-w*.61,x,y-w*.54]
        }
        detail(rock,beads,'#93101115')
        detail(rock,highlights,null,'#E0E4E6',.29)
        part('wet',251,101,{x:[0,-2,-4,-7,-7,-7],y:[0,1,3.5,4.7,5,5],a:[[0,.39],[.127,1],[.216,0],[1,0]],sy:[1,2.1,1.2,1]},rock)
        paint('wet',oval(250,102,1.94,1.58),[248,100,250,104,'#E1FFFFFF','#63818CA2','#DF292F37'])
        const drop=part('drop',245,109,{
            x:[[0,0],[.139,0],[.191,-2],[.231,-4],[.27,-10],[.343,-26],[.394,-33],[1,-35]],
            y:[[0,0],[.155,0],[.214,7],[.235,10],[.26,12],[.34,23],[.389,39],[1,40]],
            sy:[1,1.12,.62,1.71,.39,1],a:[[0,0],[.147,0],[.167,1],[.375,1],[.401,0],[1,0]]})
        paint(drop,oval(245,109,1.42,2.16),[244,107,246,111,'#677888','#DCEBF2','#9BAAB5','#435362'])
        paint(drop,oval(244.6,108,.52),'#FFFFFF')
        // Repair only the few millimetres of the pool and the stone edge
        // revealed behind the floating original leaf.
        patch('M305 138 Q317 134 323 135 L329 162 Q310 168 297 168 L290 154Z',
            [317,137,318,166,'#EFEEF2','#EAE9ED','#C9C7C9','#E1E0E3','#CECCCC'],29,0)
        patch('M290 143 L301 141 L296 145 L301 146 L297 148 L301 149 L295 152 L302 154 L296 156 L301 158 L292 161 L297 164 L282 162Z',
            [292,143,295,161,'#353539','#49484B','#606063','#817F85','#97959A'],-23,0)
        paint('root','M289 141 Q297 140 304.3 138 Q302 143 297 146 L281 149Z',[302,139,300,147,'#3D3E43','#131416','#333738'])
        paint('root','M285 148 Q310 143 313 154 L308 159 L313 160 L303 162 Q296 166 279 169Z',
            [289,155,312,155,'#005D5C60','#A259595E','#AB88868B','#72C7C6CB','#00E1DFE0'])
        line('root','M285 149 Q301 147 306 146 M275 158 Q297 158 308 156 M283 161 Q311 160 322 156 M296 164 Q311 164 318 161','#BADADDDF',.47)
        line('root','M286 150 Q298 150 307 148 M289 152 Q299 153 310 150 M288 157 L295 156.7','#7D565457',.67)
        for(const [i,[x,y,t]] of [[212,149,.381],[212,149,.46],[315,154,.666],[315,154,.73]].entries()){
            const g=part('ripple'+i,x,y,{sx:[[0,.05],[t,.06],[t+.12,1],[1,3.62]],
                sy:[[0,.05],[t,.08],[t+.14,.96],[1,3.24]],a:[[0,0],[t,0],[t+.035,.79],[t+.116,.56],[1,0]]})
            line(g,oval(x,y,19.3,3.54),'#AAA6A3A6',.57)
            line(g,oval(x,y-.42,19.46,3.59)+oval(x,y,15.16,2.6),'#EEFFFFFF',.28)
        }
        const px=311.8,py=151.6
        const liftX=[[0,0],[.164,3.45],[.325,10.29],[.458,20],[.598,.34],[.681,5],[.82,10],[1,0]]
        const maple=part('leaf',px,py,{x:liftX,y:[[0,0],[.158,-1],[.316,-16],[.457,-36],[.51,-33],[.592,-19],[.69,1.82],[.774,2.3],[1,0]],
            r:[0,6,34,76,154,213,294,342,356,360],sx:[1,1.07,.97,1,1.19,.97,1.03,1],
            sy:[1,.91,1.37,.76,1.48,.57,1.04,.81,1]})
        const ink=[296,147,316,155,'#C94C38','#B9170B','#87100C','#CE2C1F']
        const shape='M312 151 L319 149 L316 151 L324 154 L315 153 L316 158 L312 154 L305 158 L308 154 L287 155 Q292 153 303 151 L291 143 L307 149 L305 141Z'
        part('image',px,py,{x:liftX,y:[0,1,1.7,3,2,0],a:[.64,.35,.12,.05,.13,.52,.58],sy:-.6})
        paint('image',shape,'#A9682421')
        line('image','M312 151 L318 139','#AB613635',.62)
        paint(maple,shape,ink,'#C33C33',.18)
        const blade=part('blade',px,py,{r:[0,-3,9,-15,4,-10,1,0]},maple)
        paint(blade,'M312 151 Q307 146 304 141 L307 143 L306.5 140 Q312 145 312 151Z',
            [305,141,312,151,'#CD6757','#B4261D','#8A1D11'])
        line(maple,'M311.5 151.4 Q315 146 319 139','#85221A',.63)
        line(maple,'M312 151 L297 153 M312 151 L297 146 M312 151 L306 157 M312 151 L319 153','#EC8873',.41)
        part('reflection',268,176,{sx:[1,.96,1.05,.89,1.08,1],x:[0,-1.3,1.8,-.7,0]})
        skin('reflection',oval(264,178,43,1.2)+oval(275,186,32,.8)+oval(248,169,23,1.1),'#59535459')
    },
}
