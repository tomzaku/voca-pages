import{aI as i}from"./index-QjVecg9_.js";const p={us:"en-us",uk:"en-gb-x-rp"},a=new Map;async function m(n,e="uk"){const o=`${e}
${n}`,t=a.get(o);if(t)return t;const{phonemize:r}=await i(async()=>{const{phonemize:c}=await import("./phonemizer-idTbKLnS.js");return{phonemize:c}},[]),s=`/${(await r(n,p[e])).join(" ")}/`;return a.set(o,s),s}export{m as p};
