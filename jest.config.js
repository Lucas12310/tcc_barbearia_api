export default {
  testEnvironment: 'node',
  coverageDirectory: 'coverage',
  testTimeout: 70000,
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  transform: {
    '^.+\\.js$': 'babel-jest',
  },
  coveragePathIgnorePatterns: [
    "/node_modules/",
    "/src/utils/",  
    "/src/docs/",       
    "/src/config/",     
    "/src/models/",     
    "\\.config\\.js$",  
    "/src/routes/index.js"   
  ],
};
