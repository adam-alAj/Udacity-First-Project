export default {
  spec_dir: "tests",
  spec_files: [
    "**/*.spec.ts"
  ],
  helpers: [
    "helpers/**/*.ts"
  ],
  env: {
    stopSpecOnExpectationFailure: false,
    random: false,
    forbidDuplicateNames: true
  }
}
