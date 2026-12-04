module.exports = {
  default: {
    paths: ['tests/features/**/*.feature'],
    require: ['tests/features/steps/**/*.ts',
      'tests/features/config/hooks.ts',
    ],
    
    requireModule: ['ts-node/register'],
    format: ['progress-bar', 'html:cucumber-report.html'],
    publishQuiet: true
  }
};
