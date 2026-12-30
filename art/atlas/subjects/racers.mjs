// 驰行。转动、抓握与着地点全部采用原画坐标。
function turn(x,y,u,v,r){
    const a=r*Math.PI/180
    return [x+(u-x)*Math.cos(a)-(v-y)*Math.sin(a),y+(u-x)*Math.sin(a)+(v-y)*Math.cos(a)]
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

// 轮毂的辐条跟随车轴转，轮缘保留环境在金属上的固定高光。
function wheel({part,skin,paint,line,oval,detail},name,x,y,r,hub,n,spins,palette,parent) {
    const [tire,ground,spoke,lit,hubcap]=palette
    const roll=t=>t*t*(3-2*t)
    const turn=part(name,x,y,{r:t=>-360*spins*roll(t)},parent)
    const metal=[x-hub,y-hub,x+hub,y+hub,lit,spoke,ground,spoke,lit]
    const point=(q,a)=>[x+q*Math.cos(a),y+q*Math.sin(a)].join(' ')
    const mark=(i,k)=>2*Math.PI*i/k
    const paths=Array.from({length:n},(_,i)=>{
        const a=mark(i,n)
        return `M${point(.2*hub,a-.4)} L${point(hub,a-.075)} L${point(hub,a+.06)} L${point(.2*hub,a+.39)}Z`
    })
    skin(turn,oval(x,y,r),[x-r,y-r,x+r,y+r,tire,ground,tire],tire,.35)
    detail(turn,oval(x,y,hub),tire,spoke,.65)
    detail(turn,paths.join(' '),metal,spoke,.3)
    detail(turn,Array.from({length:n*2},(_,i)=>`M${point(r-.3,mark(i,n*2))} L${point((r+hub)*.5,mark(i,n*2)+.06)}`).join(' '),null,ground,.79)
    detail(turn,oval(x,y,hub*.27),hubcap,lit,.4)
    line(parent,oval(x,y,hub+.36),metal,1.31)
    line(parent,`M${x-r*.61} ${y-r*.78} Q${x-r*.14} ${y-r*1.13} ${x+r*.37} ${y-r*.92}`,'#72ffecbc',.47)
    paint(parent,oval(x,y,hub*.117),hubcap,lit,.29)
    return turn
}

export default {
    vtlionkart(brush) {
        const {describe,part,patch,skin,paint,detail,line,oval}=brush
        describe('狮头挑眉睁眼，金扣牵动下颌，咬合两次再一声长啸。车轮越转越快，尾旗与青绸顺着风各自翻飞。','挑眉睁眼','狮口咬合','扬旗冲线',[.206,.356,.552])
        const gold='#f6aa2f',red='#bb0a05',dark='#400116',iron='#29110d',white='#fff3d1'
        const gilt=[165,159,176,174,'#e87804','#fdf8b7','#fbaa12','#b7520c']
        const lacquer=[148,170,165,183,'#ff3105','#b30c05','#8b0603','#670a08']
        const wool=[174,125,182,146,white,'#ffc98a','#a65319']
        patch('M139 175 L152 168 L163 164 L179 161 L178 170 L161 181 L156 188 L139 188Z',dark,-85,0)
        patch('M211 108 L234 105 L238 114 L237 136 L228 139 L211 132Z',dark,-131,0)
        patch('M167 128 L187 121 L214 123 L211 136 Q170 154 168 148Z',dark,-104,0)
        patch('M285 105 L292 94 L312 105 L312 107 L286 108Z',dark,-146,0)
        paint(null,'M176 136 L193 125 L207 126 L218 134 L218 144 L198 151 L180 150Z',lacquer)
        const ear=part('ear',218,131,{r:[0,-12,9,19,-4,12,-14,7,0]})
        const earTip=part('earrim',228,120,{r:[0,-9,12,-16,17,-4,11,0],delay:.05},ear)
        skin(ear,'M213 129 L218 122 C222 112 230 107 234 113 L237 124 Q232 144 213 129Z',wool,'#b15a18',.42)
        detail(ear,'M217 130 Q223 128 226 115 L230 114 Q235 129 223 133Z',red,iron,.92)
        skin(earTip,'M217 125 C218 111 226 105 234 111 L235 117 Q227 106 222 123Z',wool)
        detail(earTip,'M219 125 L224 114 L222 121 Q226 111 231 113',null,white,.74)
        skin(null,'M162 133 Q162 122 172 124 Q182 126 175 132 L168 138 L164 137Z',[164,126,171,136,'#c5e4f1','#fff3ce','#dda14f','#b02003'],gold,.47)
        const base='M173 149 Q177 132 199 134 Q206 152 186 154 Q178 154 173 149Z'
        paint(null,base,[177,141,196,152,'#f9d495','#fff2d6','#d38028'],iron,1.1)
        const iris=part('eye',185.7,146.1,{x:[0,-.4,-2.5,1,3,1,-3,-1,0],y:[0,0,-1,-2,-2.3,-1.6,-2,0]})
        paint(iris,oval(185.8,145.7,6.82,6.12),[184,141,187,151,'#341108','#170601','#d0600b'],iron,.62)
        paint(iris,oval(185.6,145,4.61),iron)
        paint(iris,oval(183.4,143,1.34)+oval(187,146,.56),white)
        const lid=part('blink',190,135,{sy:[[0,1],[.18,.44],[.27,.42],[.37,1.61],[.44,.59],[.48,1.56],[.57,.55],[.76,.35],[.86,.64],[1,1]],r:[0,5,-3,5,-4,0]})
        const brow=part('brow',208,136,{r:[0,18,4,-6,12,9,17,9,0],y:[0,1,-1,1,2,-2,1,0]})
        skin(lid,'M173 148 Q181 132 201 133 C199 141 191 146 173 149Z',[178,136,200,145,'#8a370d','#f5b53d','#ffedac','#ab4006'],iron,.61)
        line(lid,'M174 149 Q192 145 200 135',iron,1.57)
        skin(brow,'M169 149 Q175 121 196 123 Q210 123 212 137 C201 141 197 129 180 141 L174 148Z',wool,'#bc6229',.29)
        detail(brow,'M170 147 Q173 134 184 129 L180 133 Q186 128 196 127 L191 130 Q200 127 207 134 L199 132',null,'#fff3d5',1.29)
        line(null,'M175 150 Q184 157 195 151 Q202 146 202 138','#9c4a0c',.54)
        const bite=t=>Math.sin(Math.PI*t)**.74*(-5-16*Math.sin(4.7*Math.PI*t)+9*Math.sin(9*Math.PI*t))
        const jaw=part('jaw',182,166,{r:bite})
        const strut=link(part,'piston',()=>[172.4,188.4],t=>turn(182,166,176.8,171.3,bite(t)))
        paint(null,'M160 159 L181 164 L170 171 L162 170Z','#350408')
        skin(jaw,'M146 176 L163 168 L173 162 L179 163 Q180 173 158 183 Q139 191 144 177Z',lacquer,iron,.47)
        detail(jaw,'M145 181 Q154 182 173 166 L166 175 L173 170 L157 181 L163 176Z',gold)
        skin(jaw,'M146 172 Q155 178 163 167 L168 165 Q168 173 152 177 L146 177Z',[149,171,157,179,'#c27843',white,'#e1a460'],iron,.32)
        detail(jaw,'M149 173 L150 177 M154 174 L155 177 M159 172 L160 175 M163 168 L165 172',null,iron,.45)
        skin(null,'M146 158 L160 158 L166 164 L162 162 L155 163 L149 165Z',white,iron,.3)
        skin(null,'M142 158 Q150 140 168 156 Q184 147 194 165 L178 163 Q161 168 153 158 L146 163Z',wool)
        line(strut,'M172.4 188.4 L176.8 171.3',gilt,2.1)
        paint(null,oval(182,166,2.71),gilt,iron,.62)
        paint(null,oval(182,166,1.21),iron)
        const flag=part('pennon',290,101,{r:[0,-12,7,-14,5,-3,-7,0],sy:[1,.72,1.16,.59,1.03,.87,1]})
        skin(flag,'M292 96 L310 105 L288 106Z',lacquer,gold,.48)
        detail(flag,'M292 98 Q300 101 304 104 L293 103Z','#ef3f09')
        line(null,'M283 112 L292 94',gold,.96)
        patch('M284 118 L307 109 L318 111 L331 120 L340 116 L349 125 L333 131 L324 128 L305 117 L284 129Z',[307,112,313,128,'#6e3935','#64332f','#3d211f'],6,11)
        for(let x=292;x<348;x+=11){
            line(null,`M${x} 119 L${x} 126`,'#572826',1.55)
            paint(null,oval(x,121,1.39,1.96),[x,119,x,123,gold,'#ee5111','#8f2711'])
        }
        const blue=[295,117,297,126,'#63edff','#0385c1','#002d67','#45caff']
        const silk=part('silk',284,122,{r:[0,-7,5,-6,4,-8,3,0]})
        const wave=part('ripple',310,114,{r:[0,12,-18,-28,-18,7,-13,0],delay:.08},silk)
        const tail=part('fringe',331,125,{r:[0,-29,31,-22,11,-21,22,0],delay:.102},wave)
        skin(silk,'M283 119 Q290 121 302 112 L311 110 L311 117 C302 114 293 130 282 126Z',blue,gold,.35)
        line(silk,'M284 125 C295 127 300 110 311 113','#77dffe',.75)
        skin(wave,'M309 110 C320 109 319 121 334 120 L333 129 Q321 128 317 119 L309 117Z',blue,gold,.35)
        line(wave,'M310 113 Q315 112 323 121 L332 125','#94edff',.86)
        skin(tail,'M330 120 L338 117 L334 124 L345 122 L348 126 Q339 122 334 129 L329 128Z',blue,gold,.36)
        const alloy=['#140906','#562815','#e69b27','#ffe593','#46281e']
        wheel(brush,'front',212,184.9,14.15,9.6,9,3,alloy)
        wheel(brush,'rear',316,169.3,23.54,15.12,10,2,alloy)
        for(let j=0;j<2;j++){
            const x=j?321:216,y=j?193:199
            const spark=part('spark'+j,x,y,{sx:[.12,.94,.51,1,.35,1.02,.25,.12],a:[0,1,.4,1,.47,.93,.6,0],delay:.074*j})
            line(spark,`M${x} ${y} L${x+26} ${y-12} M${x} ${y} L${x+35} ${y-6} M${x+5} ${y-1} L${x+28} ${y-9}`,[x,y,x+33,y-8,white,gold,'#14ef4c07'],.78)
        }
    },

    vttractor(brush) {
        const {describe,part,patch,skin,paint,detail,line,oval}=brush
        describe('皮带传动，车轮碾过田埂。掌把的瓜农抬头笑了，斗笠在肩上晃荡，车斗里的花皮西瓜也跟着颠了两颠。','皮带起转','抬起斗笠','西瓜轻颠',[.18,.41,.678])
        const straw=[259,103,263,118,'#ffeca7','#ffbd44','#955420','#82461b']
        const sky='#fcdfa7',brown='#622c0c',dark='#422618',skinTone='#db662a',sun='#fff1c9'
        const blouse=[271,128,282,142,sun,'#ffe2b1','#d89f67','#9e612d']
        patch('M251 99 L282 99 L291 122 L286 128 L258 121Z',sky,-139,0)
        patch('M232 137 L266 132 L279 128 L281 144 L264 149 L242 152 L234 149Z',sky,-72,-53)
        patch('M232 137 L195 155 L183 161 L190 166 L201 165 L223 155 L233 152 L240 151 L245 155 L251 147 L241 137Z',sky,-74,-59)
        const bob=t=>Math.sin(3*Math.PI*t)**2
        const pitch=t=>2.5*bob(t)+3.6*Math.sin(Math.PI*t)**2
        const rock=part('neck',275,123,{r:[0,-4,8,14,7,-6,-1,8,0]})
        const hat=part('hat',275,111,{r:[0,-8,11,5,-14,5,17,-5,0],delay:.03},rock)
        skin(hat,'M253 105 Q265 100 282 109 L289 122 Q287 125 271 118 Q258 112 253 105Z',brown,dark,.4)
        skin(rock,'M265 109 Q269 103 279 110 L280 117 L277 122 L271 127 L270 122 L265 121 L265 118 L263.6 115 L265 113Z',[265,114,279,121,'#f78e46','#c64817','#802408'],brown,.32)
        detail(rock,'M264 109 L271 111 L274 114 L276 118 L282 119 L280 111 L276 106Z',dark)
        detail(rock,'M265 112 L269 112 M265 117 Q268 119 270 116 M274 113 Q278 111 276 115',null,dark,.54)
        detail(rock,'M265 117 L269 117',null,sun,.72)
        skin(hat,'M253 105 Q259 102 267 103 C279 96 282 103 282 110 L289.3 121 Q271 108 253 105Z',straw,brown,.47)
        detail(hat,'M257 104 Q271 103 283 113 M270 102 L279 104 M270 103 L274 101 L273 106 L279 102 L278 109 L281 106 M264 104 L269 108',null,'#a95e1b',.47)
        const hubX=183,hubY=169
        const handle=part('lever',hubX,hubY,{r:pitch})
        const holdBar=(a,b,t)=>{const [u,v]=turn(hubX,hubY,a,b,pitch(t));return [u-a,v-b,pitch(t)]}
        const [rear,back,second]=hold(part,'back',[275,131,258,137,238,141],t=>holdBar(238,141,t),1)
        const [shoulder,elbow,palm]=hold(part,'fore',[280,129,268,143,246,146],t=>holdBar(246,146,t),1)
        const bars='M183 169 L226 145 L236 142 L241 142 M184 170 L229 149 L245 146 L251 147'
        line(handle,bars,dark,2.23)
        line(handle,bars,'#da480e',1.42)
        line(handle,bars,'#ffb35f',.52)
        line(handle,'M196 165 L229 151 L243 148 M197 161 L229 144 L236 143',brown,.35)
        line(handle,'M234 142 L241 142 M244 146 L251 147',dark,2.17)
        skin(rear,'M270 128 L257 134 L260 141 L275 137Z',blouse,brown,.39)
        skin(back,'M258 134 L237 138 L240 142 L261 141Z',skinTone,brown,.44)
        skin(second,'M238 138 L243 138 L241 142 L239 145 L234 142Z',skinTone,brown,.41)
        skin(shoulder,'M264 136 L278 122 Q287 124 281 135 L269 145Z',blouse,brown,.43)
        detail(shoulder,'M267 136 L274 138 L270 134 L277 134 L280 130 L274 131 L280 127',null,'#ce9855',.76)
        skin(elbow,'M244 144 L264 137 L267 144 L244 149Z',[252,142,254,150,'#f3ac6c','#da591a','#873407'],brown,.36)
        skin(elbow,'M262 136 L267 135 L271 143 L266 146Z',sun,brown,.38)
        skin(palm,'M243 143 L250 143 L250 148 Q241 152 242 147Z',skinTone,brown,.52)
        detail(palm,'M244 149 L245 145 M246 149 L247 145 M249 148 L249 145',null,brown,.46)
        const spokes=['#352414','#86664c','#ce581a','#f1bd71','#846038']
        wheel(brush,'tractor',182,197.3,21.55,11.54,9,2,spokes)
        wheel(brush,'trailer',321.5,199.2,18.03,9.32,7,2,['#6c4227','#c19358','#32669b','#ffdc8b','#373d3d'])
        const pulley=part('pulley',145,174.4,{r:t=>-1080*t*t*(3-2*t)})
        const clutch=part('clutch',182.5,169.6,{r:t=>-1440*t*t*(3-2*t)})
        const metal=[137,165,153,180,'#432311','#854a22','#eab870','#7f411b','#45210f']
        paint(pulley,oval(145,174.4,12.6),metal,'#ffdb88',1.03)
        for(let i=0;i<6;i++){
            const a=i*1.0472
            paint(pulley,oval(145+8.9*Math.cos(a),174.4+8.9*Math.sin(a),1.84),dark)
        }
        paint(pulley,oval(145,174.4,4.4),metal,sun,.62)
        paint(clutch,oval(182.5,169.6,4.4),metal,sun,.39)
        const belt='M144.8 170.8 L182 165.3 Q187 166 186.6 169.8 Q186.6 173 182 174 L146 179 Q140 179 140 175 Q140 171 144.8 170.8Z'
        line(null,belt,dark,1.84)
        line(null,belt,'#916349',.54)
        const loop=part('belt',145,174,{x:[0,28,0,0,28,0],y:[0,-4,0,0,-4,0],a:[0,0,.23,.53,0,0]})
        line(loop,'M148 170.4 L153 169.6','#fbcd8a',1.09)
        paint(null,'M299 136 Q310 120 320 132 Q334 124 343 138 L342 155 L304 156Z',[312,127,316,154,'#6b7b16','#38520e','#2a4110'])
        for(const [i,[u,v,a,b]] of [[309,135,12.8,10],[335,141,12.3,10.5],[323,149,13,10.3]].entries()){
            const melon=part('melon'+i,u,v,{r:[0,-15,-6,0,14,4,-11,0],y:[0,-2,1,-5,2,-3,-7,1,0],x:[0,1,0,-2,1,2,-1,0,0],delay:.051*i})
            paint(melon,oval(u,v,a,b),[u-a,v-b,u+a,v+b,'#c2bd41','#589237','#163c19'],dark,.42)
            for(let j=-2;j<=2;j++){
                const h=u+j*4.5
                line(melon,`M${h} ${v-b*.73} Q${h+8} ${v+1} ${h+2} ${v+7.2}`,'#dce264',1.75)
            }
            skin(melon,oval(u,v,a-.42,b-.42),[u-a,v-b,u+a,v+b,'#80fffdb0','#262fa500','#360e300c'])
            detail(melon,oval(u-5,v-4,3,.87),'#d5ffd7')
        }
        skin(null,'M302 161 L351 157 L351 160 L302 164Z',[302,159,302,164,'#bd9c53','#366994','#194776'])
    },

    vtwoodox({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('腹中木轮带动两根连杆，木牛抬蹄越过栈道上的缝隙。两只耳朵向外一张，榫接的尾巴甩过后腿。','曲柄起转','前蹄落下','甩尾抬头',[.122,.249,.69])
        const wood=[246,123,255,151,'#ffe295','#e69737','#b86c1e','#8d470b']
        const nut=[291,121,293,127,'#fcdc91','#b8751e','#60300a']
        const grain='#f6c36e',edge='#61320e',dark='#492003',sky='#f5e3d2'
        const stone=[323,104,345,154,'#dfc3a3','#efdbbf','#c2a88d']
        patch('M158 112 L173 91 L178 79 L185 70 L200 68 L211 66 L220 79 L223 89 L226 99 L215 132 L201 134 L190 124 L157 129Z',sky,-124,0)
        patch('M174 184 L193 149 L201 127 L224 135 L228 150 L204 177 L197 188Z',[204,143,205,186,sky,'#efe0d3','#e8d5c1'],-83,0)
        patch('M235 146 L252 143 L262 172 L254 187 L241 187 L240 165Z',[250,146,252,185,'#f2ded1','#eddbcb','#dfad78'])
        patch('M274 175 L286 141 L304 142 L296 163 L290 177Z M309 142 L335 140 L340 176 L320 174 L321 154Z',stone)
        patch('M329 108 L340 117 L346 147 L337 148 L327 125Z',stone,11,-5)
        paint(null,'M232 177 L295 165 L327 155 L342 146 L340 175 L233 187Z',[294,169,296,178,'#fad198','#975324','#cd8c44','#efc298'])
        line(null,'M234 184 L336 169 M268 171 L320 160 M324 164 L332 171 M246 176 L313 167',edge,.48)
        line(null,'M233 180 L336 163 M249 184 L325 171 M263 175 L318 168','#ffedc6',.68)
        // 抹去旧蹄的轮廓，补回栈桥跨栏。
        paint(null,'M270 149 L314 146 L342 159 L338 171 L291 171 L266 170Z',[282,148,283,170,'#ebded3','#dbcbbf','#e4c6aa'])
        paint(null,'M258 173 L342 157 L347 175 L284 179 L252 184Z',[316,166,317,175,'#d99756','#f4d290','#af743f','#e7bf91'])
        line(null,'M243 185 L341 165 M257 181 L345 164 M249 186 L338 172 M260 179 L284 174','#855624',.58)
        line(null,'M257 183 L330 167 M303 175 L341 169 M259 177 L327 166','#fcdda0',.67)
        line(null,'M281 166 L349 148',edge,3.31)
        line(null,'M281 165.5 L349 147.5',grain,1.55)
        const tread=t=>Math.sin(Math.PI*2*t)**2
        const lift=(t,j)=>Math.max(0,Math.sin(4*Math.PI*t)*(j?1:-1))**2
        const woodLimb=(id,points,movement,sign,paths)=>{
            const [upper,lower,hoof]=hold(part,id,points,movement,sign)
            const [x,y,u,v,p,q]=points
            const plate=(g,s,a,b)=>{
                skin(g,s,[a-7,b-1,a+6,b+1,'#ffdc88','#dc892c','#a15a18','#9a4b0e'],edge,.51)
                detail(g,`M${a-4} ${b-5} L${a-1} ${b-6} L${a+1} ${b-4}`,null,grain,.47)
            }
            plate(upper,paths[0],x,y)
            plate(lower,paths[1],u,v)
            plate(hoof,paths[2],p,q)
            paint(upper,oval(x,y,2.1),[x,y-2,x,y+2,'#efb348','#a56620','#68350e'],dark,.51)
            paint(lower,oval(u,v,1.89),[u,v-2,u,v+2,grain,'#aa6526','#5a350e'],dark,.51)
        }
        woodLimb('farfront',[218,137,202,158,191,177],t=>[27*tread(t),7*tread(t)-6*lift(t,0),-14*tread(t)],-1,[
            'M214 133 L225 141 L205 161 L191 158Z','M193 154 L206 158 L200 179 L184 175Z','M182 175 L197 179 L196 187 L177 184Z'
        ])
        woodLimb('farhind',[293,135,296,151,284,169],t=>[16*tread(t),-1*tread(t)-5*lift(t,1),9*lift(t,1)],1,[
            'M283 135 L303 138 L298 154 L288 152Z','M290 150 L299 153 L290 170 L277 167Z','M278 168 L291 169 L291 177 L273 177Z'
        ])
        skin(null,'M199 129 L221 99 L233 101 L224 128 L223 139 L213 141Z',[227,104,216,138,'#ebb66b','#74380d','#b45c10'],edge,.33)
        const head=part('head',217,113,{r:[0,-10,-1,-13,-4,-10,0]})
        const ear=part('ear',201,101,{r:[0,15,-12,18,-24,7,0],delay:.068},head)
        const jaw=part('snout',185,118,{r:[0,-8,-3,-10,0]},head)
        skin(head,'M176 94 Q177 80 187 72 L184 91Z M195 87 Q213 84 206 68 C216 71 221 90 197 96Z',[184,70,197,94,'#f6d290','#ab601b','#e39c51','#6e3413'],edge,.47)
        detail(head,'M180 82 L184 83 M208 73 L212 72 M208 79 L215 78 M205 85 L211 89',null,edge,.42)
        skin(head,'M163 115 L169 104 L171 97 Q191 77 203 91 L217 97 L215 133 L192 122 L174 124Z',[183,91,200,124,'#ffe8aa','#d6802d','#9b5118','#74370d'],edge,.45)
        detail(head,'M181 101 Q185 95 191 99 L188 106 L181 105Z',dark)
        detail(head,oval(185,102,1.2),'#fff4bd')
        detail(head,'M177 100 L181 96 L184 97 Q190 93 195 94 M181 109 L191 107 Q196 99 197 104 Q198 108 194 109 L193 114 L182 116 M198 116 L208 124 L210 107',null,grain,.94)
        skin(ear,'M199 103 Q203 87 226 93 Q218 112 199 103Z',wood,edge,.59)
        detail(ear,'M201 101 Q209 93 224 95 Q212 106 201 101Z',edge)
        skin(jaw,'M160.6 116 Q170 109 178 118 L176 126 Q162 131 160.6 122Z',[162,115,174,124,'#ffd799','#d67917','#853b0b'],dark,.4)
        detail(jaw,oval(168,118,1.82),dark)
        line(jaw,'M163 125 Q169 126 177 123',dark,.44)
        const tail=part('tail',328,113,{r:[0,-22,-13,3,-24,-8,0]})
        const tuft=part('tip',336,131,{r:[0,11,-15,24,7,-26,0],delay:.058},tail)
        skin(tail,'M326 110 C336 109 339 124 338 133 L334 132 Q334 120 326 117Z',wood,edge,.39)
        skin(tuft,'M335 129 Q344 134 345 146 Q331 143 335 129Z',wood,edge,.52)
        detail(tuft,'M336 132 L342 143 L337 139',null,edge,.71)
        const r=t=>720*t
        const cam=part('cam',291.5,125,{r})
        skin(cam,oval(291.5,125,15.2),[289,111,298,138,'#573009','#331402','#985014'],edge,.74)
        for(let i=0;i<3;i++){
            const a=i*2.0944
            const point=(x,y)=>turn(291.5,125,x,y,a*180/Math.PI).join(' ')
            detail(cam,`M${point(291,125)} Q${point(277,124)} ${point(282,116)} Q${point(291,109)} ${point(291,125)}Z`,wood,edge,.39)
        }
        line(null,oval(291.5,125,15.2),wood,2.2)
        const front=link(part,'frontcrank',()=>[253,134],t=>turn(291.5,125,287,125,r(t)))
        const rear=link(part,'rearcrank',()=>[317,131],t=>turn(291.5,125,297,129,r(t)))
        for(const [g,path] of [[front,'M253 134 L287 125'],[rear,'M317 131 L297 129']]){
            line(g,path,edge,3.55)
            line(g,path,'#dc8124',2.83)
            line(g,path,grain,.51)
        }
        paint(null,oval(291.5,125,3.87),nut,dark,.48)
        woodLimb('nearfront',[245,128,249.8,157,253.4,178],t=>[-20*tread(t),-3*tread(t)-6*lift(t,1),8*tread(t)],1,[
            'M238 123 L250 123 L252 151 L239 154Z','M239 155 L252 151 L262 176 L247 179Z','M245 177 L262 178 L262 186 L242 187Z'
        ])
        woodLimb('nearhind',[319,131,329.5,147.5,331.4,167.5],t=>[-22*tread(t),-.4*tread(t)-5*lift(t,0),-5*lift(t,0)],1,[
            'M314 128 L322 126 L332 144 L323 153Z','M320 150 L332 143 L338 166 L325 168Z','M324 167 L338 167 L338 175 L321 176Z'
        ])
    },

    vticesail({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('掌帆人双手轻提横杆，六道帆骨从下到上依次兜住湖风，梅枝渐渐舒展。桅顶的红绸翻过一阵细雪。','双腕提杆','梅帆迎风','飘带翻转',[.223,.521,.81])
        const sky=[228,42,230,167,'#b8b7bb','#bababe','#c0bfc3','#bdbcc1']
        const silk=[237,89,266,115,'#e3a461','#ffd59b','#eeb679','#e5aa60']
        const blue=[314,155,325,171,'#29394a','#516281','#344359']
        const ruddy=[293,165,316,173,'#efc197','#bd8057']
        const red='#b95949',wood='#67462e',fur='#a38060',gold='#ffdc98'
        patch('M187 165 L223 95 L250 35 L279 42 L279 113 L254 161 L213 159Z',sky,-168,0)
        patch('M246 38 L283 38 L308 48 L353 50 L358 68 L323 66 L310 58 L266 52 L251 46Z',sky,-163,0)
        patch('M186 162 L197 154 L253 150 L267 161 L289 166 L294 172 L213 161 L185 169Z',sky,-171,0)
        patch('M289 165 L313 159 L324 163 L326 181 L307 182 L297 171 L285 170Z',sky,-132,0)
        paint(null,'M292 170 Q313 172 320 155 L325 176 L312 183 L292 182Z',blue)
        skin(null,'M278 183 L292 169 L310 177 L319 183Z',blue)
        detail(null,'M287 181 L291 173 L296 181 L297 173 L299 180 L303 176',null,fur,.66)
        const pressure=t=>Math.sin(Math.PI*t)**2
        const angle=t=>-4.82*pressure(t)+1.59*Math.sin(4*Math.PI*t)
        const lever=part('boom',213,157,{r:angle})
        const span=i=>t=>1-(.225+.024*i)*Math.sin(Math.PI*t)**2-.027*Math.sin(4*Math.PI*t)
        const corner=(u,v,t)=>{
            const [x,y]=turn(213,157,u,v,-17.4)
            return turn(213,157,213+(x-213)*span(5)(t),y,17.4-2.65*pressure(t))
        }
        const sheet=link(part,'sheet',()=>[179.2,180],t=>corner(190,164,t))
        line(sheet,'M179.2 180 L190 164',wood,.58)
        const cord=link(part,'clew',t=>turn(213,157,253.4,162.7,angle(t)),t=>corner(254.1,159,t))
        line(cord,'M253.4 162.7 L254.1 159',wood,.57)
        const ribs=[
            [234,79,246,63,269.6,44.2],[223.4,98.5,244,74,273.8,65.5],
            [217,111.5,246.2,87,276.6,85.6],[209.4,126,241.4,104.6,274.4,105.7],
            [200.1,144.9,231,122.9,269.4,125.8],[190.5,163.7,216.5,142.6,261.6,145.2],
            [189.9,164.5,213,152.9,255,159]
        ]
        for(let i=0;i<6;i++){
            const [x,y,h,k,u,v]=ribs[i]
            const [a,b,c,d,e,f]=ribs[i+1]
            const panel=part('batten'+i,213,157,{sx:span(i),axis:17.4,r:t=>-i*.53*pressure(t),delay:(5-i)*.016})
            const path=`M${x-.77} ${y+1.16} Q${h} ${k-2.8} ${u} ${v-.9} Q${(u+e)/2-3} ${(v+f)/2} ${e} ${f+1.7} Q${c} ${d+2.88} ${a} ${b+1}Z`
            skin(panel,path,silk)
            const branch=`M${x} ${y} Q${h} ${k} ${u} ${v}`
            line(panel,branch,wood,.87)
            line(panel,branch,'#ebbe86',.32)
            const bx=x+(u-x)*.66,by=(y+v)*.5-5
            detail(panel,`M${bx-11} ${by+9} Q${bx-2} ${by+3} ${bx} ${by-5} L${bx+7} ${by-7} M${bx-5} ${by+4} L${bx+7} ${by+4}`,null,'#ad6842',.61)
            for(const [cx,cy] of [[bx+7,by-6],[bx-4,by+4],[bx+5,by+3]]){
                const flowers=Array.from({length:5},(_,j)=>oval(cx+1.21*Math.cos(j*1.257),cy+1.21*Math.sin(j*1.257),.83)).join(' ')
                detail(panel,flowers,'#c07448')
            }
        }
        skin(null,'M209 178 Q211 119 251 41 L253 42 Q220 111 213 178Z',[228,95,233,96,'#764832','#694226','#b17a47'],wood,.47)
        line(null,'M216 145 L218 143 M220 131 L223 131 M224 114 L227 115 M228 101 L232 102 M233 89 L236 90 M237 76 L241 76 M243 63 L246 63 M246 54 L249 54 M250 45 L253 45',gold,.56)
        let parent=null
        const folds=[
            [251,40,'M249 41 Q258 36 272 43 L271 45 Q256 41 249 42Z'],
            [270,44,'M269 42 Q280 43 294 52 L295 54 Q280 54 269 44Z'],
            [294,53,'M293 52 C302 54 311 44 326 54 L326 56 Q311 52 302 56 L293 54Z'],
            [325,55,'M324 54 Q338 57 342 59 Q334 55 327 56 Q340 66 355 60 Q339 70 324 55Z']
        ]
        for(let i=0;i<4;i++){
            const [x,y,s]=folds[i]
            const bow=part('pennon'+i,x,y,{r:[0,-9,3,7,-8,9,2,-6,0].map(a=>a*(1+i*.47)),delay:.038*i},parent??undefined)
            skin(bow,s,[x,y-2,x,y+6,'#973832','#ba5f4e','#d08765'],red,.37)
            detail(bow,`M${x} ${y} Q${x+14} ${y+1} ${x+20} ${y+4}`,null,'#dc9976',.42)
            parent=bow
        }
        for(const [i,[x,y,u,v]] of [[314,161,290,167.8],[322,173,305.8,169.9]].entries()){
            const wrist=t=>turn(213,157,u,v,angle(t))
            const fore=link(part,'fore'+i,()=>[x,y],wrist)
            const cuff=part('fur'+i,u,v,{x:t=>wrist(t)[0]-u,y:t=>wrist(t)[1]-v,r:angle})
            const path=i?'M306 166 Q316 171 323 164 L325 174 Q322 180 306 176Z':'M295 163 L314 157 L315 166 L294 170Z'
            skin(fore,path,blue,wood,.36)
            detail(fore,i?'M308 172 L320 175 L314 171 L323 171':'M297 164 L307 168 L302 162 L310 165',null,'#8992a3',.56)
            skin(cuff,i?'M309 166 Q317 164 318 180 L312 179 L309 176Z':'M292 163 Q299 160 300 171 L295 171Z',[u+1,v,u+8,v+3,'#d9b993',fur,'#76563b'],wood,.4)
        }
        line(lever,'M213 157 L309 170.3',wood,1.75)
        line(lever,'M213 156.6 L309 170','#f4bd89',.49)
        for(const [u,v] of [[290,167.8],[305.8,169.9]]){
            skin(lever,oval(u,v,3.42,1.92),ruddy,wood,.32)
            detail(lever,`M${u-1} ${v} L${u-1.8} ${v+1.8} M${u+.6} ${v} L${u} ${v+2}`,null,wood,.41)
        }
        skin(null,oval(213,157,4.47),wood,gold,.53)
        paint(null,oval(213,157,1.23),gold,wood,.4)
        const powder=part('spray',307,196,{x:[0,3,9,12,16,0],y:[0,-2,-4,-5,-6,0],a:[0,.34,.73,.28,0,0]})
        line(powder,'M307 196 L327 193 M314 196 L341 190 M329 194 L337 193','#fff4e3',.48)
    },

    vtzippy({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('滑轮顺着钢索溜过怒江。吊带先吃紧，背篓里的重量把人带向前方，两脚一伸一收，彩穗朝后扬起。','绳索吃紧','荡腿过江','缓缓收脚',[.137,.517,.813])
        const sky=[235,11,317,154,'#c9e6da','#d2eade','#d3eade','#d8ebe1']
        const black='#1b1d27',red='#b63627',blue='#425b6e',cream='#f9d4a0',gold='#bd8a4a'
        const jacket=[282,88,302,106,'#344054','#152433','#25314b','#0f111b']
        const copper=[275,8,289,21,'#755125','#edcb81','#936230','#5c3e22']
        const flesh=[277,63,298,68,'#f7cf9d','#b96537','#713419']
        const leather=[284,105,308,112,'#543e2b','#896842','#c5935f','#67442b']
        patch('M267 0 L298 0 L307 14 L305 34 Q339 59 342 83 Q341 115 324 138 L295 141 L273 181 L256 181 L253 165 L266 144 L271 137 L248 128 L237 164 L211 165 L210 150 L224 139 L225 134 L239 109 L258 109 L269 86 L258 77Z',sky,-155,0)
        patch('M266 80 L257 76 L259 65 L263 54 L268 42 L269 16 L305 16 L316 50 L324 58 L327 87 L301 109Z',sky,-196,0)
        patch('M229 10 L265 0 L360 0 L360 7 L298 21 L262 18 L229 14.5Z',sky,-180,25)
        patch('M223 139 L228 129 L240 114 L263 115 L263 139 L238 153 L229 152Z',sky,-171,0)
        paint(null,'M305 34 Q339 59 342 83 Q341 115 324 138 L295 141 L273 181 L256 181 L253 165 L266 144 L271 137 L248 128 Q305 92 305 34Z',[277,56,329,126,'#00edf8e8','#39e6f5e6','#8be3f0e5'])
        const travel=t=>-28*Math.sin(Math.PI*t)**2
        const center=t=>[288+travel(t),14+.055*travel(t)]
        const off=t=>[center(t)[0]+2,center(t)[1]]
        const left=link(part,'left',()=>[228,12.55],off)
        const right=link(part,'right',off,()=>[360,0])
        for(const [g,s] of [[left,'M228 12.55 L290 14'],[right,'M290 14 L360 0']]){
            line(g,s,black,1.85)
            line(g,s,'#847e70',.57)
        }
        const trolley=part('trolley',288,14,{x:travel,y:t=>.055*travel(t)})
        const disc=part('sheave',288,14,{r:t=>travel(t)*5.166},trolley)
        skin(trolley,'M269 14 Q270 2 281 3 L289 6 L291 23 L275 26Z',copper,black,.69)
        skin(disc,oval(287.7,13.7,10.28,10.72),copper,black,.41)
        detail(disc,oval(287.7,13.7,8.97),null,cream,.51)
        detail(disc,'M281 7 L294 20 M280 19 L295 8 M287 5 L288 22',null,'#805022',.84)
        paint(trolley,'M288 13 L292 13 L292 21 L301 21 L302 26 L270 32 L269 28 L287 24Z',copper,black,.46)
        paint(trolley,oval(290,14,2.78),leather,cream,.54)
        const angle=t=>(5.55*Math.sin(4*Math.PI*t-.45)+2.2*Math.sin(6*Math.PI*t))*Math.sin(Math.PI*t)
        const harness=part('pivot',286,28,{r:angle},trolley)
        const leg=part('rearhip',274,121,{r:[0,5,12,6,-5,-14,-9,5,0]},harness)
        const calf=part('rearshin',244,119,{r:[0,11,5,-13,6,18,8,-16,0]},leg)
        const boot=part('rearshoe',232,153,{r:[0,-11,9,-5,17,7,-9,0]},calf)
        const near=part('hip',298,124,{r:[0,-7,-12,4,9,13,3,-8,0]},harness)
        const shin=part('shin',282,129,{r:[0,-23,6,14,-4,-12,15,-11,0]},near)
        const shoe=part('foot',269,168,{r:[0,12,6,3,17,-7,-14,0]},shin)
        const head=part('look',293,76,{r:[0,6,-9,-3,5,11,6,-3,0]},harness)
        const basket=part('basket',311,86,{r:[0,-6,3,-8,6,-7,2,0],delay:.064},harness)
        const tassel=part('sash',308,111,{r:[0,-26,-13,12,-35,-19,8,0],delay:.069},harness)
        const strap=(g,s)=>{
            line(g,s,'#432e20',1.86)
            line(g,s,'#b59168',1.12)
            line(g,s,'#574434',.43)
        }
        skin(basket,'M312 77 Q322 69 341 82 L325 122 L309 116Z',[316,82,328,114,'#9b7145','#f8c484','#81542b','#422f22'],black,.49)
        detail(basket,'M314 80 L338 87 M313 85 L336 93 M312 90 L334 98 M312 97 L331 105 M310 103 L329 110 M319 77 L313 114 M324 77 L316 117 M329 78 L319 118 M334 80 L323 117',null,'#6f4b26',.8)
        detail(basket,'M313 76 Q328 70 341 83 L339 86 Q329 78 314 80Z',gold,cream,.5)
        const cuff=(g,s)=>{
            line(g,s,'#decc8b',4.45)
            line(g,s,'#ad352c',3.86)
            line(g,s,'#7999be',1.78)
            line(g,s,'#dfd7c4',.49)
        }
        skin(harness,'M279 92 L268 85 L259 67 L271 63 Q273 76 290 78Z',jacket,black,.54)
        skin(harness,'M262 67 L267 50 L270 53 L269 65Z',flesh,black,.35)
        cuff(harness,'M260 71 L270 67')
        skin(head,'M282 59 L285 55 L298 58 L299 70 L297 77 L290 83 L287 76 L281 74 L282 70 L280 68 L282 66Z',flesh,black,.35)
        detail(head,'M282 59 Q285 54 296 57 L301 63 L298 72 L294 67 L293 61Z',black)
        detail(head,'M282 63 L285 63 L284 64 M281 71 L284 71 M294 65 Q296 63 295 67',null,black,.49)
        skin(head,'M282 58 Q289 45 304 60 L302 66 Q290 56 282 58Z',[286,56,300,63,'#ee6141',red,'#691722'],black,.42)
        detail(head,'M286 55 Q293 54 302 63',null,cream,.57)
        skin(harness,'M284 77 L290 80 L307 72 Q312 68 309 84 L309 115 L273 120 L276 99Z',jacket,black,.57)
        detail(harness,'M278 93 L286 78 L299 88 L281 87 M303 77 L290 96 L278 100 M286 91 L287 99 L301 103',null,blue,.82)
        cuff(harness,'M285 79 Q295 102 308 111')
        skin(tassel,'M305 109 L310 110 L323 130 L311 137Z',[313,113,319,131,red,gold,blue,red],black,.21)
        detail(tassel,'M307 110 L320 132 M306 111 L314 135 M306 110 L312 135',null,cream,.67)
        skin(leg,'M279 114 L275 133 L251 130 L239 115 Q246 105 279 114Z',jacket,black,.49)
        skin(calf,'M240 114 Q255 110 249 132 L242 148 L224 139Z',[232,118,245,135,'#474b5a','#12141f','#282c38'],black,.54)
        detail(calf,'M238 119 L242 128 L236 125 L237 135 L243 137',null,blue,.76)
        cuff(calf,'M229 134 L243 141')
        skin(calf,'M232 142 L238 146 L235 157 L227 154Z',flesh,black,.39)
        skin(boot,'M228 151 L236 155 L236 164 Q211 162 212 155Z',black,black,.41)
        line(boot,'M213 156 Q227 160 235 162','#bd9e71',1.17)
        skin(harness,'M256 127 L265 102 L298 107 L305 117 L306 133 L295 140 L273 136 Q261 134 256 127Z',leather,black,.46)
        detail(harness,'M264 107 L300 111 L303 129 L291 135 L265 131Z',black)
        skin(near,'M298 117 L301 129 L278 137 L274 124 L282 118Z',jacket,black,.44)
        skin(shin,'M272 127 Q283 112 299 128 L282 163 L266 155Z',[269,134,293,148,'#484b5b','#252635','#151626'],black,.47)
        detail(shin,'M279 122 L291 132 L279 128 L287 138 L276 133 L286 145',null,blue,.8)
        cuff(shin,'M268 149 Q277 150 284 157')
        skin(shin,'M271 155 L278 159 L272 173 L265 169Z',flesh,black,.52)
        skin(shoe,'M263 168 L272 171 L271 178 L268 180 L256 177 L258 172Z',black,black,.38)
        line(shoe,'M257 176 L269 179 L271 178','#d4b585',1.15)
        skin(harness,'M305 76 L309 56 L322 60 Q325 73 310 92Z',jacket,black,.46)
        skin(harness,'M300 44 L305 40 L318 61 L310 62Z',flesh,black,.48)
        cuff(harness,'M309 63 L320 65')
        strap(harness,'M271 28 L270 78 L263 106 L258 128 M270 78 L270 105')
        strap(harness,'M301 24 L298 101 L303 129 M298 101 L284 120')
        for(const [x,y] of [[270,48],[302,42]]){
            skin(harness,oval(x,y,4.43,5.36),[x-2,y-3,x+2,y+3,'#ffce9e','#b07648','#7a3e18'],black,.39)
            detail(harness,`M${x-3} ${y-2} L${x+2} ${y-1} M${x-3} ${y} L${x+2} ${y+1}`,null,'#783a18',.48)
        }
        paint(trolley,oval(270,30,1.35)+oval(301,24,1.54),leather,cream,.41)
    },

    vtfiretrain({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('三节车厢沿着弧形轨道依次转向，折棚在弯道内侧收拢。列车驶出楼洞，头灯掠过潮湿的梁面，阳台上的衣服也晃了起来。','收进楼洞','车头过弯','灯光扫过',[.348,.653,.847])
        const air=[230,95,235,152,'#103a3e','#103b41','#173e42']
        const concrete=[334,99,354,103,'#bf8760','#87614e','#322b22','#78665a','#574234']
        const teal=[203,104,209,138,'#5c9e8a','#095646','#064337','#003328']
        const gold='#ffac43',white='#fff2ce',dark='#091010',green='#0a4338',glass='#11363b'
        patch('M196 126 Q198 97 234 99 L277 100 L277 131 L201 145 L194 140Z',air,-138,0)
        patch('M274 102 L335 99 L336 122 L274 131Z',[297,103,305,119,'#161615','#050d0d','#261907'])
        paint(null,'M276 102 L292 97 L292 128 L276 131Z',[276,116,292,115,'#1c363c','#68533d','#413f3a'])
        line(null,'M278 104 L279 126 M282 102 L283 125 M287 100 L288 124 M276 116 L291 111','#282520',.53)
        line(null,'M181 160 Q191 148 238 139 Q298 126 337 121','#747778',1.62)
        // 每节车厢的前后转向架都落在同一条轨道上，折棚随两端车钩改变长度。
        const advance=t=>.5-.5*Math.cos(2*Math.PI*Math.min(1,t/.86))
        const distance=t=>51*advance(t)-10*Math.sin(Math.PI*t)**2
        const track=x=>146.33-.284*(x-201)+.00093*(x-201)**2
        const map=(x,y,t)=>{
            const z=distance(t),u=x+z*(1-(x-203)*.0033)
            return [u,track(u)+(y-track(x))*(1-.0025*z)]
        }
        const cars=[[203,143,269,132],[278,131,305,126],[310,126,333,122]]
        const plan=cars.map(([x,y,u,v],i)=>{
            const a=map
            const tilt=t=>Math.atan2(a(u,v,t)[1]-a(x,y,t)[1],a(u,v,t)[0]-a(x,y,t)[0])
            return part('car'+i,x,y,{x:t=>a(x,y,t)[0]-x,y:t=>a(x,y,t)[1]-y,
                r:t=>(tilt(t)-tilt(0))*180/Math.PI,
                sx:t=>1-.0033*distance(t),sy:t=>1-.0025*distance(t)
            })
        })
        const trainPath=[
            'M196.6 130 Q199 101 223 101 L270 102 L272 130 L229 141 L206 144 Q195 144 196.6 130Z',
            'M274 103 L302 103 Q306 103 306 125 L276 130Z',
            'M308 103 L328 102 Q332 102 332 121 L309 125Z'
        ]
        for(let j=2;j>=0;j--){
            const c=plan[j]
            skin(c,trainPath[j],teal,dark,.64)
            const [x,y,u,v]=cars[j]
            detail(c,j===2?'M311 117 L331 113 L331 116 L311 120Z':j?'M276 121 L304 116 L304 118 L276 125Z':'M198 138 L237 124 L271 120 L271 123 L242 127 L222 139 L201 142Z',white)
            const count=[5,5,4][j],left=[239,278,310][j],gap=[6,5.14,4.72][j]
            for(let i=0;i<count;i++){
                const a=left+i*gap,h=[119.3,117.6,115][j]-i*.25
                detail(c,`M${a} 108 L${a+gap-.95} 108 L${a+gap-.4} ${h} L${a+.44} ${h+.25}Z`,[a,108,a,h,'#9b672a','#ffce62','#ea9328'],dark,.58)
                detail(c,oval(a+2.55,h-3,1.17,1.64)+oval(a+2.5,h-.8,1.98,1.23),'#6e3b0e')
            }
            detail(c,`M${j?x:x+18} 102 L${u-2} 103`,null,'#98a69c',.92)
            line(c,`M${x+2} ${y-1} L${u} ${v-1}`,dark,1.23)
            if(j===0){
                detail(c,'M198 129 Q204 99 230 103 Q222 110 221 127 L201 131Z',[202,111,213,130,'#98bcbc','#11383c','#0b1b22','#1d3b3a'],dark,.65)
                detail(c,'M205 121 L208 110 L213 107 M203 123 L204 118 M224 123 Q226 111 232 107 L233 120Z',null,'#cfeced',.67)
                detail(c,'M198 134 L200 136 L198 136Z M211 133 L218 129 L216 132 L210 134Z',white,gold,.6)
            }
            if(j===0||j===1){
                const [p,q,l,r]=j===0?[269,131,278,130]:[304,126,310,125]
                const join=link(part,'joint'+j,t=>map(p,q,t),t=>map(l,r,t))
                paint(join,`M${p-1} 103 L${l} 103 L${l+.7} ${r} L${p+1} ${q}Z`,dark)
                line(join,Array.from({length:4},(_,k)=>`M${p+k*1.48} 104 L${p+k*1.48+2} ${q-1.24}`).join(' '),'#464945',.47)
            }
        }
        const cab=plan[0]
        const beam=part('headlamp',209,133,{a:[0,.39,.31,.76,.43,.83,.95,.5,0]},cab)
        paint(beam,'M213 131 L177 148 L186 158 L217 133Z',[215,132,182,146,'#f7ffef98','#48ffce76','#00ffb440'])
        paint(beam,oval(215,132,3.9,1.35)+oval(198,134,1.43),white,gold,.54)
        const shine=part('reflection',216,147,{x:t=>distance(t)*1.11,y:t=>-.236*distance(t),a:[.15,.11,.76,.8,.17,.31,.91,.57,.15]})
        paint(shine,'M202 150 L223 143 L223 150 L202 157Z',[202,149,223,148,'#00ffb31b','#d5ffb23c','#00ffd860'])
        line(shine,'M214 147 L214 153 M217 146 L217 151',gold,.6)
        skin(null,'M335.85 80 L360 79 L360 135 L335.85 130Z',concrete,dark,.45)
        detail(null,'M344 82 L344 135 M352 81 L352 133 M337 91 L345 89 M336 112 L346 109 M336 121 L346 119',null,'#443830',.59)
        detail(null,'M347 85 L357 82 L357 91 L347 94Z M350 118 L359 115 L359 129 L350 130Z',glass,dark,.46)
        skin(null,'M181 161 Q190 150 219 143 Q265 130 335 121 L335 125 Q257 135 219 147 Q193 153 181 161Z',[226,136,228,147,'#6d6c61','#9f8272','#534338'])
        patch('M301 37 L323 28 L324 42 L301 48Z',[302,35,323,42,'#574642','#4c2f0c','#664d1e'])
        for(const [i,[x,y,clr]] of [[302,37,'#b79274'],[306,35,'#71717b'],[310,34,'#e9a692'],[315,33,'#8f2917'],[319,31,'#da7651']].entries()){
            const cloth=part('wash'+i,x,y,{r:[0,2,-3,-13,4,17,9,4,0].map(q=>q*(i%2?1.2:.9)),delay:.026*i})
            skin(cloth,`M${x} ${y} L${x+3} ${y-1} L${x+4} ${y+10} L${x} ${y+11}Z`,clr,'#39251c',.31)
            detail(cloth,`M${x+1} ${y+1} L${x+1.7} ${y+8}`,null,'#6dfce4cc',.52)
        }
        line(null,'M300 38 L324 29','#574739',.61)
    },

    vtcrankbird({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('木鸢师一前一后扳动操纵杆。竹骨从翼根向外折转，纸羽擦过尾翎再舒展开来，衣摆被气流托住。','扳动木杆','折翼蓄力','展翅滑翔',[.128,.273,.493])
        const ink='#592a14',gold='#f7b960',cream='#ffdf99',lacquer='#a42e11'
        const scarlet=[275,30,294,60,'#ff8262','#ef412c','#c72b16','#fa6135']
        const orange=[274,58,298,87,'#f8a44c','#ffd483','#ffb772','#fff0a3']
        const wood=[212,101,221,120,'#c76f30','#914217','#5d240d','#883b0b']
        const robe=[237,80,249,101,'#81a591','#2a625e','#21474b','#143639']
        const sky=[269,13,269,194,'#fcc9af','#ffcab0','#ffcfb5','#ffe3c5']
        patch('M171 99 L184 89 L218 87 L218 77 L231 75 L237 59 L254 60 L254 81 L267 42 L282 26 L311 9 L350 0 L359 34 L321 87 L272 108 L358 91 L358 143 L285 126 L286 147 L324 200 L307 199 L248 166 L223 133 L193 122Z',sky,-151,7)
        patch('M211 107 L252 63 L270 34 L310 5 L350 0 L343 24 L290 100 L254 114Z',sky,-205,0)
        patch('M227 106 L291 109 L321 99 L358 91 L349 114 L336 114 L358 140 L329 139 L290 124 L322 201 L296 197 L249 169 L228 143Z',sky,-209,-25)
        patch('M227 140 L285 123 L326 203 L304 202 Q247 189 227 140Z',[258,137,260,202,'#fcccb8','#ffdcc1','#ffeaca'],-184,-8)
        patch('M214 77 L220 74 L235 74 L235 94 L214 95Z M314 92 L360 88 L360 142 L327 137Z',sky,-208,0)
        patch('M169 96 L180 95 L185 91 L217 89 L220 97 L188 107 L185 102 L169 101Z',sky,-100,0)
        const flap=t=>Math.sin(Math.PI*2*t)**2
        const belly=t=>Math.sin(Math.PI*t)**2
        const bird=part('body',246,107,{x:t=>-5*belly(t),y:t=>-8.4*flap(t)-2*belly(t),r:t=>2.5*belly(t)-1.1*flap(t)})
        const fan=(id,x,y,amount,phase,parent)=>part(id,x,y,{
            r:t=>flap(t)*amount,
            delay:phase
        },parent)
        const leaf=(g,s,c,a,b)=>{
            skin(g,s,c,lacquer,.39)
            detail(g,a,null,cream,.55)
            detail(g,b,null,'#ffd396',.43)
        }
        const bamboo=(g,s)=>{
            line(g,s,ink,2.34)
            line(g,s,'#b76324',1.81)
            line(g,s,'#ffdba2',.65)
        }
        const pin=(g,x,y,r)=>{
            paint(g,oval(x,y,r),[x-r,y-r,x+r,y+r,cream,'#c5741c',ink,cream],ink,.4)
            paint(g,oval(x,y,r*.39),gold,ink,.35)
        }
        // 远翼先转肩，再向镜头收折，末节沿竹篾方向投影。
        const back=fan('backarm',248,93,13.6,.012,bird)
        const arch=part('backelbow',264,55,{r:[0,8,11,7,0,2,5,13,8,0,0],sx:[1,.94,.69,.74,.95,1,.81,.73,.94,1,1],axis:-34,delay:.044},back)
        const tip=fan('backfingers',290,25,10,.067,arch)
        leaf(back,'M249 89 Q265 75 262 54 L286 47 Q298 70 278 101 Q265 102 249 89Z',orange,'M259 83 Q277 78 279 58','M262 85 Q268 91 275 86 Q282 80 272 80 Q270 81 274 84')
        leaf(arch,'M263 55 Q268 35 289 24 L310 35 L286 69 L266 72Z',scarlet,'M265 62 L291 47','M272 62 Q284 56 282 52 Q279 49 277 55 Q271 53 275 51')
        leaf(tip,'M287 25 Q319 9 346 3 Q343 12 329 19 L344 16 Q339 33 311 36 L288 46Z',scarlet,'M289 42 Q305 27 322 24','M292 33 C300 32 304 34 311 25 Q299 25 311 21 Q316 19 317 24 Q316 27 313 25 M322 17 C330 21 329 10 341 8')
        leaf(arch,'M285 43 L338 31 Q334 42 321 46 L332 45 Q326 58 305 59 L286 63Z',orange,'M286 58 Q310 46 329 46','M293 50 Q307 50 307 46 Q301 46 306 43 Q314 41 316 45')
        leaf(arch,'M272 65 C288 57 305 58 324 58 Q323 68 309 70 L315 72 Q310 82 283 78 L270 77Z',scarlet,'M275 71 Q289 66 311 70','M277 65 Q287 65 291 69 C304 76 310 66 302 65 Q300 64 302 68')
        leaf(back,'M267 78 L306 81 Q304 90 292 87 L298 90 Q289 100 266 90Z',orange,'M267 83 Q283 87 297 91','M279 84 Q287 82 290 87 Q288 91 282 88')
        bamboo(back,'M248 93 Q267 81 264 55 M259 91 Q271 77 271 58')
        bamboo(arch,'M264 55 Q266 40 290 24 M265 56 Q282 44 289 44')
        bamboo(tip,'M289 24 Q308 12 332 6')
        pin(back,264,55,2.81)
        pin(arch,289,24,1.82)
        const fork=fan('tail',270,116,-4,.094,bird)
        const t1=fan('tailupper',296,116,14,.055,fork)
        const t2=fan('taillower',296,118,-10,.087,fork)
        leaf(t1,'M291 116 Q317 98 354 93 Q332 96 318 109 Q313 118 291 118Z',scarlet,'M299 115 Q312 105 331 100','M309 111 Q315 113 316 109 Q316 106 312 108')
        leaf(t2,'M292 117 Q313 116 319 128 Q335 136 354 140 Q319 138 292 121Z',scarlet,'M300 120 Q317 124 327 134','M304 121 Q313 121 313 126 Q308 128 308 125')
        skin(fork,'M251 102 L266 111 Q281 117 297 111 L303 119 L298 125 Q279 117 261 124 L252 113Z',wood,ink,.48)
        detail(fork,'M267 116 L294 120 Q295 125 299 119 Q295 114 293 119 Q286 114 284 118',null,gold,.74)
        skin(bird,'M181 99 Q191 85 210 92 L218 95 L223 101 L239 98 L265 110 L277 117 Q252 140 205 124 Q195 119 181 99Z',wood,ink,.52)
        detail(bird,'M184 103 L198 112 L221 122 L216 117 L244 125 Q221 137 198 119Z',[196,110,198,126,'#a35725','#f9c67c','#e79a50'])
        detail(bird,'M191 96 L207 94 L217 99 M195 103 Q213 111 223 110 Q215 102 204 103 Q202 99 197 102 Q194 104 200 105 M243 112 Q257 115 269 112 M251 111 C254 104 264 109 256 110',null,gold,.81)
        skin(bird,'M172 99.7 L182.5 97 L186 103Z',scarlet,ink,.31)
        line(bird,'M173 99.6 L184 100.5',ink,.43)
        paint(bird,oval(190.1,97.5,2.06),ink,gold,.43)
        paint(bird,oval(189.5,96.8,.54),cream)
        const rider=fan('pilot',241,95,7,.017,bird)
        const scarf=fan('hairtie',245,68,-29,.041,rider)
        skin(rider,'M221 88 Q239 87 240 72 L247 73 L252 87 L258 104 Q239 97 223 102Z',robe,ink,.41)
        detail(rider,'M239 90 L241 77 L247 74 L242 84 L248 81 L246 92 M230 101 L229 90 L235 98',null,'#7ea798',.89)
        skin(rider,'M237 70 L237 66 L240 62 L246 63 L249 72 L242 75Z',[237,67,245,66,'#e8a274','#d7924f',ink],ink,.33)
        detail(rider,'M238 65 L240 62 L246 63 L247 68 L243 69 L242 66Z',ink)
        detail(rider,'M238 67 L240 66 M237 69 L239 69',null,ink,.39)
        paint(rider,oval(247,64.4,2.24),ink)
        skin(scarf,'M245 66 C247 74 256 64 260 70 L256 69 L250 70 L258 74 L252 72 L246 69Z',ink)
        const other=fan('otherstick',217,94,-9,.017,bird)
        bamboo(other,'M217 94 L220 81')
        const second=link(part,'backarmgrip',t=>turn(241,95,238,86,7*flap(t)),t=>turn(217,94,219,87,-9*flap(t)),bird)
        line(second,'M219 87 L238 86',robe,3.13)
        paint(other,oval(219,87,1.62,1.74),'#ecb276',ink,.38)
        const sleeve=fan('robe',242,86,-16,.076,rider)
        skin(sleeve,'M234 83 L244 80 L254 89 Q277 83 284 98 Q275 94 269 102 Q263 108 245 98Z',robe,ink,.36)
        detail(sleeve,'M240 86 Q257 103 268 95 Q276 90 282 95 M260 96 C254 89 250 97 257 98',null,gold,.73)
        const stick=fan('handle',227,104,17,.015,bird)
        bamboo(stick,'M227 104 L229 78')
        const hand=link(part,'arm',t=>turn(241,95,245,82,7*flap(t)),t=>turn(227,104,229,84,17*flap(t)),bird)
        skin(hand,'M228 82 L238 84 L237 88 L227 85Z',[229,82,239,87,'#c68756','#f1b383','#1b3937'],ink,.32)
        skin(stick,oval(229,84,2.04,2.16),'#c17b4a',ink,.34)
        const arm=fan('armnear',222,111,-25,.016,bird)
        const fore=fan('forewing',233.4,140.7,-14,.052,arm)
        const fingers=fan('fingers',255,173,-12,.082,fore)
        leaf(arm,'M223 109 Q245 112 268 126 L252 124 L278 139 Q255 132 232 141 Q235 122 223 109Z',orange,'M228 114 Q253 121 263 124','M238 118 C237 115 245 116 245 120')
        leaf(arm,'M226 113 Q245 119 258 132 Q280 134 292 151 L274 148 L277 153 Q248 149 232 142Z',scarlet,'M235 130 L271 146','M243 127 Q242 121 250 130 Q248 133 245 129 M263 139 Q267 147 273 142')
        leaf(fore,'M234 134 Q251 147 279 150 Q295 154 302 164 L287 161 Q303 165 310 177 L268 165 L241 153Z',orange,'M239 145 Q259 157 295 162','M258 153 Q268 162 279 158 Q270 155 276 154 Q284 154 286 159')
        leaf(fore,'M232 138 L255 149 L279 175 Q255 176 232 138Z',scarlet,'M238 148 L263 164','M244 146 Q250 153 253 150')
        leaf(fingers,'M245 157 L275 171 C296 172 314 184 317 190 L309 189 Q316 192 321 201 C291 193 259 185 245 157Z',scarlet,'M257 170 Q277 181 311 191','M270 174 Q279 181 284 178 C286 172 294 178 294 181 Q297 188 301 181 Q307 181 305 185')
        bamboo(arm,'M222 111 Q240 119 233.4 140.7 M224 111 Q250 117 253 144')
        bamboo(fore,'M233.4 140.7 Q239 158 255 173 M253 145 L256 170')
        bamboo(fingers,'M255 173 Q276 192 305 198')
        pin(arm,222,111,3.11)
        pin(fore,233.4,140.7,3.11)
        pin(fingers,255,173,1.87)
    },

    vtsandbuggy(brush) {
        const {describe,part,patch,skin,paint,detail,line,oval}=brush
        describe('越野车跃过沙脊，后胎先着地。前后两组弹簧错开压缩再回弹，车手顺势低头，旗杆的弧度在余震里慢慢变小。','车轮腾空','后轴落地','弹簧回正',[.177,.436,.694])
        const sun='#fcc13e',blue='#184386',ink='#271422',red='#da3c04',white='#fff1cb',gold='#ffa40e'
        const panel=[246,104,255,129,'#486db5','#174393','#183473','#0e223c']
        patch('M174 136 L187 112 L217 100 L230 101 L243 84 L255 79 L293 72 L313 80 L333 34 L357 46 L351 52 L330 52 L315 87 L333 95 L318 115 L338 118 L341 148 L332 156 L310 154 L291 138 L235 135 L208 160 L174 159Z',sun,-172,0)
        patch('M171 143 L175 129 L187 119 L204 118 L216 137 L209 160 L174 159Z M289 132 L316 110 L339 126 L341 147 L331 155 L314 156 L293 147Z',sun,-171,0)
        patch('M305 106 L314 71 L330 30 L359 46 L354 53 L327 59 L316 91 L335 95 L330 112 L313 119Z',sun,-169,0)
        const rise=[0,-8,-13,-7,15,26.5,20,24,17,0,-4,0]
        const pitch=[0,4.2,3.8,-2,-8,-9,-11,-7,-7,-3,-2,0]
        const car=part('chassis',265,121,{x:[0,1,0,-3,-7,-9,-8,-7,-3,-2,0,0],y:rise,r:pitch})
        const helmet=part('helmet',280,97,{r:[0,-6,-12,4,9,-8,-4,3,-4,0]},car)
        const pennon=part('spring',313,96,{r:[0,-3,-5,-9,-2,7,4,-6,-3,0],delay:.04},car)
        const tip=part('tip',320,65,{r:[0,-7,4,-10,-1,12,6,-14,4,0],delay:.085},pennon)
        const flag=part('flag',330,44,{r:[0,-15,4,-18,-4,12,-7,15,0],sy:[1,.66,.97,.71,1.13,.83,1],delay:.123},tip)
        line(pennon,'M313 96 Q314 76 320 65',ink,.93)
        line(tip,'M320 65 L333 36',ink,.86)
        skin(flag,'M333 36 L354 46 Q348 48 343 47 L326 51Z',[331,39,340,47,'#fe6a05','#ed4001','#ba2f00'],red,.31)
        detail(flag,'M332 41 L342 44 L332 45 L338 46',null,'#fa7d08',.74)
        const pipes='M230 106 L252 83 L294 79 L321 100 M238 107 L259 83 M282 81 L292 95 L306 83 M293 81 L294 103'
        line(car,pipes,ink,3.12)
        line(car,pipes,blue,2.08)
        line(car,pipes,'#5576a7',.64)
        skin(car,'M244 87 L252 81 L294 74 L309 83 L293 80 L259 84Z',[280,76,280,83,white,'#ffe7b4','#a76b26'],ink,.39)
        detail(car,'M252 82 L294 76 L304 81',null,white,.56)
        paint(car,'M197 114 L234 106 L252 115 L282 107 L314 93 L332 97 L315 116 L300 120 L306 133 L268 136 L230 130Z',ink)
        paint(car,'M271 103 L277 94 L286 93 L288 103Z',ink)
        paint(car,'M188 114 L215 105 L205 121 L198 119Z',ink)
        line(car,'M188 114 L195 121',blue,2.7)
        skin(car,'M251 106 L260 106 L270 103 L284 97 L291 88 L292 109 L254 118Z',[264,101,273,111,ink,red,'#9c1b04'],ink,.41)
        detail(car,'M277 101 L266 108 L257 104 M255 99 L259 113',null,red,1.04)
        skin(helmet,'M269 89 L277 84 Q286 83 285 91 L274 99 L271 97 L273 94Z',[277,84,280,95,'#ffe7ad','#d2a773','#fff1dc',ink],ink,.38)
        detail(helmet,'M271 89 L284 88 L274 95Z',ink)
        detail(helmet,'M273 90 L278 90 L276 93 L273 93Z',red)
        line(helmet,'M273 97 L284 91',white,.52)
        skin(car,'M187 114 L215 102 L236 102 L250 114 L296 101 L305 98 L332 97 L323 103 L300 107 L281 132 L237 131 L222 105Z',panel,ink,.5)
        detail(car,'M188 114 L219 103 L235 104 L246 114 L238 127 L292 102 L328 98 L309 102 L285 128',null,'#5f94df',.82)
        detail(car,'M242 128 L287 110 L274 126Z',blue)
        const colors=['#211720','#725138','#d72f0c','#ff9c39','#2f1a15']
        for(const [j,[x,y,a,b,u,v,s]] of [[194.8,138.7,234,122,218.6,105.8,1],[321.5,135.7,282,123,299,106,-1]].entries()){
            const onset=j?.39:.445
            const damp=t=>{
                const k=(t-onset)*Math.PI*4.4
                return t<onset?0:s*(Math.sin(k*1.78)*Math.exp(-.42*k)*19.5+(1-Math.cos(2*Math.PI*t))*1.01)*Math.min(1,(1-t)*5)
            }
            const spot=t=>turn(a,b,x,y,damp(t))
            const hub=part('axle'+j,x,y,{x:t=>spot(t)[0]-x,y:t=>spot(t)[1]-y},car)
            const arm=part('wishbone'+j,a,b,{r:damp},car)
            const strut=link(part,'damper'+j,()=>[u,v],spot,car)
            const fork=`M${a} ${b} L${x} ${y} M${a} ${b+6} L${x} ${y+5.5}`
            line(arm,fork,ink,2.98)
            line(arm,fork,'#ecc78d',1.97)
            line(arm,fork,'#7e4928',.69)
            const rod=`M${u} ${v} L${x} ${y}`
            line(strut,rod,ink,3.74)
            line(strut,rod,'#ba6010',3.08)
            line(strut,rod,white,.73)
            const zig=Array.from({length:11},(_,k)=>{
                const z=(1+k)/17,p=u+(x-u)*z,q=v+(y-v)*z
                return `M${p-2.45} ${q-s} L${p+2.45} ${q+s}`
            }).join(' ')
            line(strut,zig,'#834321',1.55)
            line(strut,zig,gold,1)
            paint(car,oval(a,b,1.27)+oval(u,v,1.23),ink,gold,.47)
            const rotate=wheel(brush,'tire'+j,x,y,18.61,9.1,7,3,colors,hub)
            const point=(ang,r)=>[x+r*Math.cos(ang),y+r*Math.sin(ang)].join(' ')
            detail(rotate,Array.from({length:19},(_,k)=>`M${point(k*.3307,18.67)} L${point(k*.3307+.048,16.26)} L${point(k*.3307+.162,16.26)} L${point(k*.3307+.158,18.67)}`).join(' '),ink,'#ae7940',.23)
        }
        for(let i=0;i<2;i++){
            const x=i?305:211,y=i?162:191,p=(i?.381:.44)
            const cloud=part('sand'+i,x,y,{
                x:[[0,0],[p,0],[p+.18,17],[p+.37,24],[1,0]],
                y:[[0,0],[p,0],[p+.15,-10],[p+.36,-5],[1,0]],
                a:[[0,0],[p,0],[p+.12,.92],[p+.34,0],[1,0]],
                sx:[.56,.45,.91,1.07,1.46,.56]
            })
            paint(cloud,Array.from({length:16},(_,k)=>oval(x+(k%5)*4,y-((k*17)%13),.35+.41*(k%4))).join(' '),'#e75c09')
            line(cloud,`M${x} ${y} L${x+24} ${y-9} M${x+6} ${y} L${x+22} ${y-4}`,'#d96b04',.59)
        }
    },

    vtchariot({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('前蹄伸出，后蹄蹬开，两次腾身越过云纹。缰绳随着马首起伏，车盖下的小穗错开摆动，金轮滚向月色。','前蹄探出','后腿蹬地','腾空越云',[.134,.373,.732])
        const black='#0d0201',lineGold='#df963a',pale='#ffda83',amber='#c17232'
        const chestnut=[216,135,214,161,'#ce6727','#7c210c','#8a310b','#411107']
        const metal=[312,142,344,180,pale,'#a65015','#f3b946','#8a4013']
        const plume=[205,109,213,130,'#c5702d','#5f1c09','#af4d10','#451003']
        patch('M158 113 L174 104 L220 102 L236 119 L232 125 L252 136 L283 132 L283 154 L278 173 L283 185 L275 185 L254 167 L231 184 L218 187 L205 170 L178 188 L162 188 L155 169Z',black,-151,0)
        patch('M174 126 Q220 146 285 108 L290 111 Q233 149 173 134Z M224 148 L286 154 L286 158 L224 155Z',black,-102,-62)
        patch('M197 128 L219 122 L233 123 L286 108 L287 112 L254 126 L213 139 L188 139Z',black,-128,-48)
        const hop=[0,-3,-5,-5,-3,0,-1,-4,0]
        const nod=[0,-9,-3,1,-7,-11,-8,0,0]
        const sway=[0,-2,-1,2,4,2,-2,-3,0]
        const cycle=keys=>keys.concat(keys.slice(1))
        const horse=part('horse',217,148,{y:cycle(hop),r:cycle(sway)})
        const neck=part('neck',192,141,{r:cycle(nod)},horse)
        const forelock=part('forelock',192,116,{r:cycle([0,-6,4,8,-13,-6,9,-4,0]),delay:.075},neck)
        const tail=part('tail',248,139,{r:cycle([0,-12,-5,9,-6,4,9,2,0]),delay:.049},horse)
        const plumeTip=part('plume',265,142,{r:cycle([0,19,21,-17,4,-16,7,13,0]),delay:.078},tail)
        skin(plumeTip,'M263 137 Q271 136 275 143 L283 141 L280 146 L285 147 L280 148 L285 151 Q267 153 262 144Z',plume)
        skin(tail,'M246 138 C255 139 258 130 269 137 L270 145 Q257 146 246 138Z',plume)
        detail(plumeTip,'M263 137 Q273 151 282 142 M265 141 Q275 150 282 148 M265 143 Q273 151 280 151',null,amber,.47)
        detail(tail,'M249 138 Q261 133 268 138 M250 139 Q260 137 267 141',null,lineGold,.47)
        const shin=(id,p,angles,s)=>{
            const [x,y,u,v,a,b]=p
            const upper=part(id+'leg',x,y,{r:cycle(angles[0])},horse)
            const lower=part(id+'cannon',u,v,{r:cycle(angles[1].map((q,k)=>q-angles[0][k]))},upper)
            const hoof=part(id+'hoof',a,b,{r:cycle(angles[2].map((q,k)=>q-angles[1][k]))},lower)
            const shade=[x,y,u,v,'#97350e','#752008','#c25616']
            skin(upper,s[0],shade,amber,.38)
            skin(lower,s[1],[u,v,a,b,'#944519','#b35821','#eb9443'],lineGold,.35)
            skin(hoof,s[2],[a,b,a+1,b+6,'#d67b2d','#ffda81','#ac5a12'],pale,.39)
            line(hoof,`M${a-1.7} ${b+1} L${a+1.1} ${b+1.8}`,lineGold,.42)
        }
        // 股、管、蹄分别记绝对角差。两侧错拍，落蹄时靠关节折叠吸收冲击。
        shin('off',[193,155,171,155,162.7,167],[
            [0,-16,-43,-73,-101,-107,-64,-13,0],
            [0,9,-2,-30,-65,-97,-105,-79,0],
            [0,26,21,-6,-44,-87,-97,-62,0]
        ],['M196 152 L194 160 L172 156 L168 157 Q169 152 175 152Z','M169 154 Q174 152 171 159 L164 169 L161 167Z','M161 166 L165 167 L163 171 L160.5 175Z'])
        shin('hind',[235,152,242,169,225,178],[
            [0,-5,-33,-51,-37,-17,12,8,0],
            [0,-26,-66,-100,-85,-41,-16,-5,0],
            [0,-32,-52,-85,-76,-29,12,17,0]
        ],['M228 153 Q232 148 239 153 L246 169 Q242 173 238 169 L229 162Z','M242 167 L246 170 L225 181 L222 179Z','M222 177 L228 179 L222 185 L218.6 185Z'])
        skin(horse,'M188 134 Q202 127 221 137 Q234 135 241 136 Q256 136 257 155 Q241 151 227 159 Q205 167 191 159 Q180 151 188 134Z',chestnut,amber,.44)
        detail(horse,'M192 154 Q201 143 212 143 L218 157 M235 138 Q241 145 240 154 M199 159 Q215 165 224 157',null,'#d37735',.52)
        skin(forelock,'M178 112 C190 104 198 114 208 105 L205 111 Q216 103 221 108 L213 111 L226 113 L219 116 L235 116 L224 119 L230 123 L220 123 L232 124 Q217 133 199 128Z',plume)
        detail(forelock,'M184 112 Q202 109 213 111 M190 113 C204 117 209 113 223 116 M195 115 Q216 126 226 120 M204 125 Q216 129 225 126',null,amber,.54)
        skin(neck,'M166 131 L173 118 L174 110 L176 114 L177 111 L181 114 Q200 109 214 141 L187 151 L185 131 Q184 124 174 131 L169 135Z',[179,113,195,142,'#ce6829','#802b0a','#9a360c','#431005'],amber,.41)
        paint(neck,'M186 130 L207 129 L211 133 L191 136 L186 135Z',[187,128,209,135,'#812e0e','#ab4511','#802906'])
        detail(neck,'M169 127 L175 120 L178 120 M176 115 Q193 111 200 127 L205 129',null,'#e18534',.6)
        paint(neck,oval(175.4,121.7,.99)+oval(168,131,.68),black)
        line(neck,'M172 118 L179 119 L174 132 L168 126 M178 114 L182 127',lineGold,.79)
        paint(neck,oval(174,131,1.17),null,pale,.44)
        skin(horse,'M184 140 L210 128 L212 132 Q198 148 186 147Z M216 135 L224 135 L220 154 L214 155Z',metal,pale,.39)
        detail(horse,'M187 143 Q198 142 208 132 M218 137 L217 154',null,'#88330e',1.04)
        shin('near',[200,155,184,168,174,180],[
            [0,-32,-49,-75,-69,-31,14,26,0],
            [0,-19,-39,-68,-91,-98,-73,-10,0],
            [0,-29,-53,-92,-117,-120,-84,4,0]
        ],['M185 165 Q197 151 204 154 Q208 157 199 163 L184 170Z','M183 166 L188 168 L175 182 L172 181Z','M172 179 L176 181 L169 187 L165 186Z'])
        shin('back',[245,153,266,165,274,178],[
            [0,16,28,38,44,31,9,-11,0],
            [0,27,59,88,104,89,61,17,0],
            [0,39,92,117,134,112,55,16,0]
        ],['M240 148 Q254 149 256 157 L268 163 L268 168 L249 163 Q241 162 240 148Z','M264 164 L268 163 L277 179 L273 180Z','M273 178 L276 176 L281 181 L281 185Z'])
        const sample=(v,t)=>{
            const f=t*16,k=Math.min(15,Math.floor(f)),s=f-k
            return cycle(v)[k]*(1-s)+cycle(v)[k+1]*s
        }
        const tie=(p,t)=>{
            const [x,y]=turn(217,148,...p,sample(sway,t))
            return [x,y+sample(hop,t)]
        }
        const shaft=link(part,'hitch',()=>[286,156],t=>tie([193,142],t))
        line(shaft,'M193 142 L286 156','#934b10',2.73)
        line(shaft,'M193 142 L286 156',lineGold,1.07)
        const reins=link(part,'reins',()=>[287,110],t=>tie(turn(192,141,174,131,sample(nod,t)),t))
        line(reins,'M174 131 Q203 148 286 110 M174 131 Q218 148 290 111',lineGold,.72)
        for(const [i,[x,y]] of [[186,149],[217,151]].entries()){
            const fringe=part('tassel'+i,x,y,{r:cycle([0,-23,-36,-8,3,-21,-32,-6,0]),delay:.031*i},horse)
            skin(fringe,`M${x-1} ${y} L${x+2} ${y} L${x+3} ${y+10} L${x-2} ${y+9}Z`,'#921f08',lineGold,.41)
            paint(horse,oval(x,y,1.64),metal,pale,.41)
        }
        const wheel=part('carriage',330.3,160.8,{r:t=>-720*t*t*(3-2*t)})
        skin(wheel,oval(330.3,160.8,24.55),[309,143,347,179,'#321306','#5d2912','#291004'],lineGold,.82)
        detail(wheel,Array.from({length:16},(_,i)=>{
            const h=i*.392699
            return `M330.3 160.8 L${330.3+23.5*Math.cos(h)} ${160.8+23.5*Math.sin(h)}`
        }).join(' '),null,metal,1.34)
        detail(wheel,oval(330.3,160.8,6.94),metal,pale,.51)
        line(null,oval(330.3,160.8,24.36),metal,2.17)
        paint(null,oval(330.3,160.8,3.06),metal,pale,.54)
        skin(null,'M318 194 Q321 187 326 187 L333 186 L337 189 L344 188 L342 194 L338 199 L324 200Z',[322,188,337,199,'#99301b','#6e2008','#b03d0c'],lineGold,.3)
        detail(null,'M323 194 Q321 187 328 191 Q330 182 334 190 Q343 188 337 194 Q330 202 323 194Z M327 193 Q329 189 333 193 Q330 199 327 193',null,lineGold,.62)
        for(let i=0;i<3;i++){
            const x=[284.5,288.5,299][i],y=i===2?76:79
            patch(`M${x-1.6} ${y+1} L${x+1.67} ${y+1} L${x+1.6} ${y+12} L${x-1.6} ${y+12}Z`,black)
            const silk=part('silk'+i,x,y,{r:cycle([0,-15,-35,7,17,-16,-23,2,0]),delay:i*.043})
            line(silk,`M${x} ${y} L${x} ${y+9}`,'#c74619',1.36)
            paint(silk,oval(x,y+2,1.04),metal,pale,.31)
        }
    },

    vtricepilot({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('四副旋翼分成两对反向旋转。飞手压低机头，两臂舒展开来，六道水雾穿过低空，最先落下的几滴沿稻穗弹开。','旋翼提速','两臂展平','喷雾压低',[.185,.475,.751])
        const sky=[258,65,258,154,'#bfedd5','#c2efd6','#c3efd8']
        const dark='#142f1a',olive='#427245',gold='#ecaa1e',cream='#fff7c5'
        const alloy=[219,74,219,83,'#c0dfb6','#687466','#ecd896','#25442c','#643f1b']
        const ivory=[258,96,260,125,'#a9a57b','#fffee3','#f0d793','#c5aa65']
        patch('M164 94 L200 94 L178 77 L185 70 L257 61 L259 78 L286 86 L292 89 L300 69 L356 70 L357 92 L347 107 L319 119 L340 129 L341 148 L272 148 L216 161 L178 158Z',sky,-161,0)
        patch('M179 96 L201 91 L248 96 L245 119 L217 133 L201 151 L182 147Z M303 93 L348 96 L342 111 L315 119 L338 127 L339 145 L313 150Z',sky,-162,0)
        patch('M303 67 L360 68 L360 112 L320 111 L304 91Z M311 114 L340 126 L340 146 L311 146Z',sky,-218,0)
        const drone=part('tank',265,110,{x:[0,4,1,-1,1,3,0],y:[0,-7,-14,-8,1,-1,-8,0],r:[0,2,-1,1.6,-1.5,2,-1,0]})
        const pipe=(g,s)=>{
            line(g,s,dark,2.01)
            line(g,s,olive,1.33)
            line(g,s,'#c1ae65',.48)
        }
        const panels=[[193.6,98.5,241,104,27.1,4.6],[318,101,287,109,23.5,-1.9],[219.5,70.4,253,90,38.3,-9],[329,77.5,290,93,25.51,12.4]]
        for(const [i,[x,y,u,v,r,angle]] of panels.entries()){
            const plane=part('plane'+i,x,y,{sy:i<2?.175:.218,r:angle},drone)
            const spin=part('spin'+i,x,y,{r:t=>(i===1||i===2?-1:1)*1080*(.51*t+.49*t*t*(3-2*t))},plane)
            const wire=`M${x} ${y+7.3} L${u} ${v}`
            line(drone,wire,dark,i<2?3.6:4.7)
            line(drone,wire,olive,i<2?2.2:3.3)
            line(drone,wire,'#a69d5f',.68)
            const body=`M${x-4.1} ${y+2} L${x+4.3} ${y+2} L${x+4.1} ${y+9.3} L${x+1.4} ${y+10} L${x+1.5} ${y+12} L${x-1.4} ${y+12} L${x-1.6} ${y+9.5} L${x-4} ${y+8.6}Z`
            skin(drone,body,[x-4,y,x+4,y,'#57725b','#afb69c','#486849','#213518'],dark,.49)
            line(drone,`M${x-4} ${y+6} L${x+4} ${y+6}`,dark,.85)
            paint(plane,oval(x,y,r),'#1f8faf99')
            const blade=`M${x-r} ${y} Q${x-r*.76} ${y-6} ${x-3} ${y-5} L${x+2} ${y-1} L${x+r} ${y-2} Q${x+r*.89} ${y+4} ${x+3} ${y+5} L${x-1} ${y+1}Z`
            paint(spin,blade,[x-r,y,x+r,y,'#989577','#434b38','#31463a','#918b72'],dark,.73)
            line(spin,`M${x-r} ${y} L${x-r+4} ${y} M${x+r} ${y-2} L${x+r-3.8} ${y-1}`,gold,2.66)
            paint(drone,oval(x,y+1.1,2.65,1.65),[x,y-1,x,y+2,'#dfca83',dark],dark,.36)
        }
        const skid='M241 96 L228 141 M254 97 L246 137 M275 119 L282 143 M288 103 L298 138'
        pipe(drone,skid)
        const feet='M224 141 Q223 143 226 143 L251 136 M275 144 Q275 145 278 144 L303 137'
        line(drone,feet,dark,2.38)
        line(drone,feet,alloy,1.38)
        skin(drone,'M239 103 L249 93 L284 99 Q293 111 281 120 L260 125 Q238 121 239 103Z',ivory,dark,.4)
        detail(drone,'M250 100 Q244 118 259 121 M263 97 Q270 117 258 122 M276 98 Q280 113 273 119',null,'#e0cb9c',1.74)
        skin(drone,'M235 99 L246 89 Q259 76 288 88 L293 92 L289 100 L255 96 L235 107Z',[265,82,265,104,'#bbcb65','#789450','#1d4c2b','#152b1e'],dark,.49)
        detail(drone,'M248 90 L276 88 L290 94 M257 84 L265 90 L276 87',null,'#97c77a',.84)
        const leds=part('leds',278,92,{a:[.4,.84,1,.75,.39,.89,.45,.4]},drone)
        line(leds,'M272 92 L276 92 M284 93 L288 93',cream,1.58)
        for(let i=0;i<2;i++){
            const [x,y,u,v,spray,nozzles]=i?[293,112,310,125,'M310 125 L337 130',[[315,129],[326,130],[336.6,131.1]]]:[230,113,220,124,'M220 124 L189 128',[[214.5,127],[201.6,128],[189,129.5]]]
            const reach=[0,-26,-19,15,23,13,-10,-18,0].map(v=>i?v:-v)
            const elbow=part('arm'+i,x,y,{r:reach},drone)
            const boom=part('boom'+i,u,v,{r:reach.map(v=>-1.64*v)},elbow)
            pipe(drone,i?'M284 109 L293 112':'M249 114 L230 113')
            const linePath=i?'M293 112 L310 125':'M230 113 L220 124'
            pipe(elbow,linePath)
            line(elbow,i?'M295 114 Q295 126 309 126':'M231 113 Q228 125 220 124','#e3d6a3',.96)
            pipe(boom,spray)
            paint(boom,oval(u,v,2.49),dark,olive,.47)
            paint(boom,oval(u,v,.81),gold)
            for(const [j,[a,b]] of nozzles.entries()){
                const nozzle=part('nozzle'+i+j,a,b,{r:reach.map(v=>.64*v)},boom)
                line(nozzle,`M${a} ${b-1.7} L${a} ${b+1.18}`,dark,2.27)
                line(nozzle,`M${a} ${b+.52} L${a} ${b+2.24}`,gold,1.34)
                const dew=part('mist'+i+j,a,b+1.9,{sx:[.5,.76,.94,1.07,.82,1.23,.5],sy:[.84,.53,.92,1.26,.94,.67,.84],a:[.49,.29,.71,.83,.99,.46,.49],delay:.048*j},nozzle)
                paint(dew,`M${a} ${b+1.9} L${a-5.3} ${b+26} L${a+6.1} ${b+26}Z`,[a,b+2,a,b+26,'#f7fffdea','#adfffded','#00fffbc7'])
                paint(dew,Array.from({length:13},(_,k)=>oval(a+((k*67%19)-9)*.062*k,b+9+k*1.36,.22+.11*(k%3))).join(' '),'#c9fffde5')
            }
        }
        skin(null,'M305 152 Q323 150 338 176 L343 147 L352 139 L349 163 L337 183Z',[342,150,331,166,'#ffee60','#80a80b','#547e1a'])
        detail(null,'M315 155 Q326 154 338 176 M321 160 L330 167 M340 162 Q344 144 348 143',null,'#e4da55',1.18)
        const pearls=part('pearls',327,157,{y:[0,0,-8,-4,0],x:[0,0,-4,-10,0],a:[0,0,.9,.35,0]})
        paint(pearls,oval(322,161,.72)+oval(330,160,.91)+oval(328,157,.5),cream)
    },
}
