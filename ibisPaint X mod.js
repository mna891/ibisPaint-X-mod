// N7[@m_na891] Telegram 
'use strict';
function log(){ console.log.apply(console, arguments); }

Java.perform(function () {
  log('[*] start Java hooks discovery');

  var targetNames = ['e1','f1','g1','h1','i1','j1','k1'];

  try {
    var R0 = Java.use('jp.ne.ibis.ibispaintx.app.purchase.r0');
    targetNames.forEach(function(m){
      try {
        if (R0[m]) {
          R0[m].implementation = function(){
            log('[quick-hook] r0.' + m + ' -> forced true (r0)');
            return (m === 'k1')? undefined : true;
          };
          log('[quick-hook] installed r0.'+m);
        }
      } catch(e){}
    });
  } catch(e){
    log('[quick-hook] r0 class not present or hook failed');
  }
// N7[@m_na891] Telegram 
  try {
    var classes = Java.enumerateLoadedClassesSync();
    classes.forEach(function(className){
      if (className.indexOf('jp.ne.ibis.ibispaintx.app.purchase') !== 0) return;

      try {
        var C = Java.use(className);
        targetNames.forEach(function(m){
          try {
            if (typeof C[m] !== 'undefined') {

              C[m].overloads.forEach(function(ov, idx){
                try {
                  ov.implementation = function(){
                    log('[hook] ' + className + '.' + m + ' (overload #' + idx + ') -> forced true');
// N7[@m_na891] Telegram 
                    return true;
                  };
                } catch(ovErr){
                  log('[hook-err] cannot hook overload', className, m, idx, ovErr.message || ovErr);
                }
              });
              log('[found] hooked methods on', className, m);
            }
          } catch(inner){}
        });
      } catch(euse){}
    });
    log('[*] discovery+hook pass done');
  } catch(e){
    log('[!] enumerateLoadedClassesSync failed:', e.message || e);
  }
// N7[@m_na891] Telegram 
  try {
    ['jp.ne.ibis.ibispaintx.app.purchase.s0$a','jp.ne.ibis.ibispaintx.app.purchase.s0'].forEach(function(name){
      try {
        var Cl = Java.use(name);
        targetNames.forEach(function(m){
          try {
            if (Cl[m]) {
              Cl[m].overloads.forEach(function(ov, idx){
                try {
                  ov.implementation = function(){
                    log('[fallback-hook] ' + name + '.' + m + ' -> forced true');
                    return true;
                  };
                } catch(err){}
              });
              log('[fallback] hooked', name + '.' + m);
            }
          } catch(e){}
        });
      } catch(err){ log('[fallback] class not found', name); }
    });
  } catch(e){}

  log('[*] done. Open premium UI and copy logs.');
});
// N7[@m_na891] Telegram 