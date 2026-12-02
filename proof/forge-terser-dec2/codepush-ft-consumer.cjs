const assert = require('node:assert/strict');
const plugin = require('/tmp/codepush-ft-consumer/node_modules/react-native-code-push-plugin/app.plugin.js').default;
const config = plugin({name:'Proof',slug:'proof'}, {ios:{CodePushServerURL:'https://updates.example.com',CodePushDeploymentKey:'ios-proof'},android:{CodePushServerURL:'https://updates.example.com',CodePushDeploymentKey:'android-proof'}});
(async () => {
 const info = await config.mods.ios.infoPlist({modResults:{},modRequest:{platformProjectRoot:'/tmp/proof'},...config});
 assert.equal(info.modResults.CodePushServerURL,'https://updates.example.com');
 assert.equal(info.modResults.CodePushDeploymentKey,'ios-proof');
 const strings = await config.mods.android.strings({modResults:{resources:{string:[]}},modRequest:{platformProjectRoot:'/tmp/proof'},...config});
 assert.ok(strings.modResults.resources.string.some(x=>x.$.name==='CodePushDeploymentKey' && x._==='android-proof'));
 console.log('PASS: packed plugin entry registered Android and iOS mods');
 console.log('PASS: iOS Info.plist received server URL and deployment key');
 console.log('PASS: Android strings received deployment key');
})().catch(e=>{console.error(e);process.exit(1)});
