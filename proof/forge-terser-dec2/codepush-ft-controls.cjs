const {createRequire}=require('node:module');
const assert=require('node:assert/strict');
const root=createRequire(process.argv[2]+'/package.json');
const expo=createRequire(root.resolve('expo/package.json'));
const signing=createRequire(expo.resolve('@expo/code-signing-certificates'));
const forge=signing('node-forge');
const key=forge.pki.rsa.generateKeyPair(512).privateKey;
const asn=forge.pki.privateKeyToAsn1(key);
asn.value[0].value=String.fromCodePoint(1);
let rejected=false;try{forge.pki.privateKeyFromAsn1(asn)}catch(e){assert.match(e.message,/two-prime/);rejected=true}
const config=createRequire(expo.resolve('@expo/metro-config/package.json'));
const metro=createRequire(config.resolve('metro/package.json'));
const minifier=createRequire(metro.resolve('metro-minify-terser/package.json'));
(async()=>{const result=await minifier('terser').minify({'input.js':'console.log(1);'},{sourceMap:{content:{version:3,sources:['original.js'],names:[],mappings:'AAAA',sourcesContent:['private source']},includeSources:false}});
const omitted=JSON.parse(result.map).sourcesContent===undefined;
console.log(JSON.stringify({root:process.argv[2],forge:signing('node-forge/package.json').version,rejected,terser:minifier('terser/package.json').version,omitted}));
assert.equal(rejected,process.argv[3]==='fixed');assert.equal(omitted,process.argv[3]==='fixed');})().catch(e=>{console.error(e);process.exitCode=1});
