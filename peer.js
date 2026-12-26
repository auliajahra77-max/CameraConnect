// Camera Connect: signaling via public PeerJS cloud broker.
// This service is third-party, may be unavailable, and does not guarantee TURN relay.
export const broker = 'https://unpkg.com/peerjs@1.5.5/dist/peerjs.min.js';
export function loadPeerJS(){return new Promise((resolve,reject)=>{if(window.Peer){resolve();return;}const s=document.createElement('script');s.src=broker;s.onload=resolve;s.onerror=()=>reject(new Error('Layanan PeerJS gagal dimuat. Periksa internet.'));document.head.append(s);});}
export function roomId(code){return 'camera-connect-rizky-v1-'+code.toUpperCase();}
export function makeCode(){const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',a=new Uint32Array(10);crypto.getRandomValues(a);return Array.from(a,x=>chars[x%chars.length]).join('');}
export function errorText(e){return e?.message||e?.type||String(e);}
