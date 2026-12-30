// Where everything is. Positions are in metres: x to the right, y into the building, z up. eye = where the visitor stands.
export const PLACES={
 hall:{name:'Reception',eye:[6,3.75,1.58],look:[5.6,9,1.45],img:'hall'},
 tech:{name:'Technology',eye:[8.3,6.72,1.58],look:[8.3,15,1.75],img:'tech'},
 security:{name:'Security room',eye:[3.2,3,1.58],look:[2.45,5.35,1.40],img:'security'},
 holdings:{name:'Holdings',eye:[8,5.2,1.58],look:[7.6,12,1.4],img:'holdings'},
 media:{name:'Media & Promotion',eye:[8,5,1.58],look:[8,12,1.5],tall:[5.1,12,1.5],img:'media'}};
// kind: stop = close view with a panel, door = way into another place, detail = only a closer look
export const SPOTS={
 security:{at:'hall',kind:'door',to:'security',pos:[.05,1.15,1.35],label:'Security room',ic:'shield'},
 board:{at:'hall',kind:'stop',pos:[.1,4.25,2.02],label:'Our services',ic:'board'},
 updates:{at:'hall',kind:'stop',pos:[.05,7.55,1.75],label:'Work and updates',ic:'tv'},
 about:{at:'hall',kind:'stop',pos:[2.1,6.95,.50],label:'About Ruhvion',ic:'book'},
 enquire:{at:'hall',kind:'stop',pos:[6.48,6.69,1.36],label:'Front desk',ic:'talk'},
 products:{at:'hall',kind:'stop',pos:[10.15,8.95,1.95],label:'Products',ic:'box'},
 people:{at:'hall',kind:'stop',pos:[10.05,6.52,1.20],label:'The people',ic:'lap'},
 holdings:{at:'hall',kind:'door',to:'holdings',pos:[11.95,6.95,1.45],label:'Holdings',ic:'bld'},
 tech:{at:'hall',kind:'door',to:'tech',pos:[11.95,4.6,1.45],label:'Technology',ic:'chip'},
 media:{at:'hall',kind:'door',to:'media',pos:[11.95,2.25,1.45],label:'Media & Promotion',ic:'film'},
 tech1:{at:'tech',kind:'stop',pos:[8.3,14.9,.62],svc:0},
 tech2:{at:'tech',kind:'stop',pos:[6.4,4.65,1.05],svc:1},
 tech3:{at:'tech',kind:'stop',pos:[19.6,3.2,1.1],svc:2},
 tech4:{at:'tech',kind:'stop',pos:[11.75,8.2,1.05],svc:3},
 tech5:{at:'tech',kind:'stop',pos:[15.5,1,1.55],svc:4},
 tech6:{at:'tech',kind:'stop',pos:[10.3,4.7,1.12],svc:5},
 tech7:{at:'tech',kind:'stop',pos:[14.72,8.2,1.05],svc:6},
 security1:{at:'security',kind:'stop',pos:[1.32,5.32,.98],pol:0,label:'Privacy Policy',ic:'shield'},
 security2:{at:'security',kind:'stop',pos:[2.57,5.32,.98],pol:1,label:'Terms of Service',ic:'shield'},
 security3:{at:'security',kind:'stop',pos:[3.82,5.32,.98],pol:2,label:'Report a security problem',ic:'shield'},
 holdings1:{at:'holdings',kind:'stop',pos:[7.55,7.7,1.05],svc:0},
 holdings2:{at:'holdings',kind:'stop',pos:[12.5,6.1,1.5],svc:1},
 holdings3:{at:'holdings',kind:'stop',pos:[13.4,1.1,.95],svc:2},
 holdings4:{at:'holdings',kind:'stop',pos:[2.75,8.2,1.35],svc:3},
 media1:{at:'media',kind:'stop',pos:[3.2,12.85,1.9],svc:0},
 media2:{at:'media',kind:'stop',pos:[3.15,6.35,.95],svc:1},
 media3:{at:'media',kind:'stop',pos:[15.2,10.3,1.2],svc:2},
 media4:{at:'media',kind:'stop',pos:[13.2,4.25,1.1],svc:3},
 media5:{at:'media',kind:'stop',pos:[3.55,.05,1.75],svc:4},
 hallH:{at:'holdings',kind:'door',to:'hall',pos:[8,.05,1.5],label:'Back to reception',ic:'out'},
 hallM:{at:'media',kind:'door',to:'hall',pos:[8,.05,1.5],label:'Back to reception',ic:'out'},
 hallS:{at:'security',kind:'door',to:'hall',pos:[3.2,.05,1.4],label:'Back to reception',ic:'out'},
 hallT:{at:'tech',kind:'door',to:'hall',pos:[8.3,.05,1.5],label:'Back to reception',ic:'out'}};
// the scrolling flow. About, Products and the security room are not in it: they open from the header or by a click in the room
export const TOUR=['board','updates','enquire','people','tech','tech1','tech2','tech3','tech4','tech5','tech6','tech7','hallT','holdings','holdings1','holdings2','holdings3','holdings4','hallH','media','media1','media2','media3','media4','media5','hallM'];
