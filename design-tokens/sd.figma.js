import StyleDictionary from 'style-dictionary';

const sd = new StyleDictionary({
  // tokens.json uses W3C DTCG format ($value / $type)
  usesDtcg: true,
  source: ['tokens.json'],

  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'ds',
      buildPath: 'build/figma/css/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: {
            outputReferences: true,
            selector: ':root',
          },
        },
      ],
    },

    js: {
      transformGroup: 'js',
      buildPath: 'build/figma/js/',
      files: [
        {
          destination: 'tokens.js',
          format: 'javascript/esm',
        },
      ],
    },

    json: {
      transformGroup: 'js',
      buildPath: 'build/figma/json/',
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
