const { withAndroidManifest } = require('@expo/config-plugins');

module.exports = function disableWorkManagerInit(config) {
return withAndroidManifest(config, (cfg) => {
const manifest = cfg.modResults.manifest;
manifest.$ = manifest.$ || {};
manifest.$['xmlns:tools'] = 'http://schemas.android.com/tools';

const app = manifest.application?.[0];
if (!app) return cfg;

app.provider = app.provider || [];
const startupAuthority = `${cfg.android?.package}.androidx-startup`;

let startupProvider = app.provider.find(
  (p) => p.$?.['android:name'] === 'androidx.startup.InitializationProvider'
);

if (!startupProvider) {
  startupProvider = {
    $: {
      'android:name': 'androidx.startup.InitializationProvider',
      'android:authorities': startupAuthority,
      'android:exported': 'false',
      'tools:node': 'merge',
    },
    'meta-data': [],
  };
  app.provider.push(startupProvider);
}

startupProvider['meta-data'] = startupProvider['meta-data'] || [];
const wmInit = 'androidx.work.WorkManagerInitializer';

const existingMeta = startupProvider['meta-data'].find(
  (m) => m.$?.['android:name'] === wmInit
);

if (existingMeta) {
  existingMeta.$['tools:node'] = 'remove';
} else {
  startupProvider['meta-data'].push({
    $: {
      'android:name': wmInit,
      'android:value': 'androidx.startup',
      'tools:node': 'remove',
    },
  });
}

return cfg;
});
};
