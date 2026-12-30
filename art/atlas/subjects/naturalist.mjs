// Shared brush marks for the fourth set of illustrated animal studies.
// Only used to author data. There are no per-frame loops in these helpers.
export function eye(s,j,x,y,r,iris='#764E26',ink='#201B1C') {
    s.detail(j,s.oval(x,y,r),[x,y-r,x,y+r,ink,ink,iris],'#FFF4D5',.36)
    s.detail(j,s.oval(x-.27*r,y-.28*r,r*.235),'#FFFBE8')
}
export function strokes(s,j,colour,width,...paths) {
    s.detail(j,paths.join(' '),null,colour,width)
}
export function flecks(s,j,colour,x,y,points) {
    let d=''
    for(const [u,v,r] of points)d+=s.oval(x+u,y+v,r,.71*r)
    s.detail(j,d,colour)
}
export function glint(s,j,x,y,size,tint) {
    let d=''
    for(let n=0;n<8;n++){
        const r=(n%2?.19:n%4?.7:1)*size
        d+=(n?'L':'M')+[x+r*Math.sin(n*Math.PI/4),y-r*Math.cos(n*Math.PI/4)]
    }
    s.paint(j,d+'Z',tint)
}

// Smooth, closed gait keys for the consecutive bounds of a running animal.
export function cycle(count,...poses) {
    return Array.from({length:poses.length*count+1},(_,i)=>poses[i%poses.length])
}
