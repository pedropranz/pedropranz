import StyleDictionary from 'style-dictionary';

// Custom transform: flatten token path with dashes (no dots)
StyleDictionary.registerTransform({
  name: 'name/cti/kebab-flat',
  type: 'name',
  transform: (token) =>
    token.path.join('-').toLowerCase().replace(/\./g, '-'),
});

const sd = new StyleDictionary({
  source: ['tokens/**/*.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'dt',
      buildPath: 'build/css/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: { outputReferences: true },
        },
      ],
    },
    js: {
      transformGroup: 'js',
      buildPath: 'build/js/',
      files: [
        {
          destination: 'tokens.cjs.js',
          format: 'javascript/module',
        },
        {
          destination: 'tokens.esm.js',
          format: 'javascript/esm',
        },
      ],
    },
    json: {
      transformGroup: 'js',
      buildPath: 'build/json/',
      files: [
        {
          destination: 'tokens.json',
          format: 'json/flat',
        },
      ],
    },
  },
});

await sd.buildAllPlatforms();
