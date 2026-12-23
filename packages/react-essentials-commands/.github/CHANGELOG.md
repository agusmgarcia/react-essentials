# Changelog

All notable changes to this project will be documented in this file.

## [v0.21.1](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.21.1)

> December 23, 2026

### Fixes 🎯

- **eslint**: allow azure functions index to import from the element itself

## [v0.21.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.21.0)

> December 23, 2026

### Features ✅

- **errors**: add getStack method
- **errors**: add getName method

### Fixes 🎯

- **eslint**: allow azure functions index to import from utils

## [v0.20.2](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.20.2)

> December 2, 2026

### Fixes 🎯

- adjust jsdom dependency

## [v0.20.1](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.20.1)

> December 1, 2026

### Fixes 🎯

- export webpack-cli and vitest packages

## [v0.20.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.20.0)

> November 24, 2026

### Features ✅

- **deploy**: add ability to update the dependent libraries
- **eslint**: add ignore plugins object
- stop using jest in favour of vitest
- **eslint**: allow createContext and lazy variable expressions

### Fixes 🎯

- **eslint**: adjust some import patterns

### Chores ⚙️

- bump vulnerable dependencies

## [v0.19.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.19.0)

> July 6, 2026

### Features ✅

- **eslint**: let index store to access utils
- **clients**: allow ConstructorOptions type
- **eslint**: let clients to specify error types in azure

### Chores ⚙️

- **createEslintConfig**: improve the usage

## [v0.18.1](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.18.1)

> July 2, 2026

### Fixes 🎯

- **createWebpackConfig**: adjust functions location
- **createLocalSettingsMiddleware**: uppercase the properties

## [v0.18.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.18.0)

> June 26, 2026

### Features ✅

- **eslint**: add ability to use redux-observable as store
- **eslint**: let clients to specify error types

## [v0.17.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.17.0)

> June 19, 2026

### Features ✅

- **createWebpackConfig**: allow outputs to be modules
- **createPrettierConfig**: use object instead of array for input
- **createPostCSSConfig**: use object instead of array for input
- **createNextConfig**: use object instead of array for input
- **createJestConfig**: use object instead of array for input
- **createEslintConfig**: use object instead of array for input
- **createWebpackConfig**: use object instead of array for input

### Chores ⚙️

- adjust typings
- **strings**: move it to the commands
- **folders**: move it to the commands
- **files**: move it to the commands
- **errors**: move it to the commands
- **properties**: move it to the commands
- **emptyFunction**: move it to the commands

## [v0.16.4](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.16.4)

> May 29, 2026

### Fixes 🎯

- **eslint**: allow functions in index_store
- **eslint**: allow global variables in types files

### Chores ⚙️

- **properties**: start using it across project

## [v0.16.3](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.16.3)

> May 14, 2026

### Fixes 🎯

- **createEslintConfig**: add support for getStaticProps and getStaticPaths

## [v0.16.2](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.16.2)

> April 27, 2026

### Fixes 🎯

- **createWebpackConfig**: expose back tsconfig.json

## [v0.16.1](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.16.1)

> April 27, 2026

### Fixes 🎯

- **release-lib**: install dependencies before publishing
- **properties**: add ability to sort to omit props

## [v0.16.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.16.0)

> April 27, 2026

### Features ✅

- **types.d.ts**: add middleware
- **createJestConfig**: include uuid inside the testing
- start creating dummy index files
- **createHttpMiddleware1**: add missing functions
- **tsconfig**: enable stricter configs
- mark react and react-dom as peer dependencies for lib
- start using eslint file-composition rules
- move base tsconfig.json to the root
- start using eslint independent-modules rules
- start using eslint project-structure rules
- **folders**: add isFolder method
- **createWebpackConfig**: remove binaries from alias
- **createWebpackConfig**: always import for node and web
- **createWebpackConfig**: stop finding dependencies automatically
- **createWebpackConfig**: stop discriminating externals
- rename _out by outputs
- rename _bin by binaries
- start using webpack.config.ts

### Fixes 🎯

- **npm**: adjust command's output
- **git**: handle ssh remote urls
- **execute**: handle single quotes
- **createJestConfig**: exclude test from pages folder

### Chores ⚙️

- adjust eslint errors
- move dependencies to peers
- separate eslint configurations into its module
- make typescript as peer
- **createWebpackConfig**: move into separated folders

## [v0.15.1](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.15.1)

> February 3, 2026

### Fixes 🎯

- **build**: remove --no-lint arg

## [v0.15.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.15.0)

> February 3, 2026

### Features ✅

- start using next 16

## [v0.14.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.14.0)

> January 19, 2026

### Features ✅

- start using the new NPM publish policy
- stop using peers dependencies
- **createWebpackConfig**: improve the way dependencies are detected

### Chores ⚙️

- bump vulnerable dependency

## [v0.13.1](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.13.1)

> November 17, 2025

### Chores ⚙️

- bump dependencies
- add missing return types

## [v0.13.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.13.0)

> October 29, 2025

### Features ✅

- stop using next-lint
- **createPrettierConfig**: add ability to disable tw plugin
- **createNextConfig**: add webpack

### Fixes 🎯

- **git**: clear existing tags on fetch

### Chores ⚙️

- disable tw plugin
- **createWebpackConfig**: adjust path calculation
- **createEslintConfig**: adjust output type
- start using GetPackageJSONTypes
- bump dependencies

## [v0.12.4](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.12.4)

> October 18, 2025

### Chores ⚙️

- adjust folder structure

## [v0.12.3](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.12.3)

> September 5, 2025

### Fixes 🎯

- **release**: adjust if conditions to create the artifact

## [v0.12.2](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.12.2)

> September 3, 2025

### Fixes 🎯

- **upsert-tags**: fetch the entire history

## [v0.12.1](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.12.1)

> September 3, 2025

### Fixes 🎯

- **upsert-tags**: fetch tags before creating new ones

## [v0.12.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.12.0)

> September 3, 2025

### Features ✅

- **release**: update tag when new lower version has created
- **release**: rename github-token by github-auth-token
- **deploy**: add ability to set custom version

## [v0.11.2](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.11.2)

> September 3, 2025

### Fixes 🎯

- **release**: adjust input parameters

## [v0.11.1](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.11.1)

> August 29, 2025

### Fixes 🎯

- **release**: execute scripts if present

### Chores ⚙️

- bump dependencies

## [v0.11.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.11.0)

> August 27, 2025

### Features ✅

- **createNextConfig**: start forwarding all the environments variables that starts with APP_
- **release-azure-func.yml**: add ability to upload all the env variables that starts with APP_

## [v0.10.1](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.10.1)

> August 20, 2025

### Fixes 🎯

- **release.yml**: include README and CHANGELOG files

### Chores ⚙️

- bump dependencies

## [v0.10.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.10.0)

> August 20, 2025

### Features ✅

- **release.yml**: separate jobs in ci and cd
- **createWebpackConfig**: export a library name per output
- **createNextConfig**: remove NEXT_PUBLIC_ prefix

### Chores ⚙️

- use tsconfig paths for ts-node
- **LoadEnvConfigLoader**: add doc
- **createPrettierConfig**: adjust doc
- **createPostCSSConfig**: adjust types
- start using emptyFunction

## [v0.9.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.9.0)

> August 9, 2025

### Features ✅

- **local.settings.json**: keep old values
- **env.local**: keep old values
- **changelog.md**: discriminate chore commits
- **release.yml**: reuse workflows
- **deploy**: add support for external paths
- **tsconfig.json**: use base configs from commands
- **createWebpackConfig**: start exporting json files from _out folder

## [v0.8.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.8.0)

> August 4, 2025

### Features ✅

- **release.yml**: add run-name
- **createNextConfig**: remove configs

### Chores ⚙️

- bump dependencies

## [v0.7.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.7.0)

> July 26, 2025

### Features ✅

- **createWebpackConfig**: prevent setting NODE_ENV for libs
- remove unused utilities
- **createWebpackConfig**: stop using MiniCSSExtractPlugin

### Fixes 🎯

- **createJestConfig**: adjust testMatch

### Chores ⚙️

- bump dependencies
- **createEslintConfig**: remove space

## [v0.6.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.6.0)

> July 26, 2025

### Features ✅

- **errors.getMessage**: send undefined when no error
- **createWebpackConfig**: make externals config as function for libs
- **createWebpackConfig**: add alias option
- **createWebpackConfig**: add react/jsx-runtime as external
- **args**: stop validating args
- adjust install process
- **createJestConfig**: add support for _bin folder for libs

### Fixes 🎯

- **release.yml**: adjust sorting options
- prevent deleting file when regenerating phase doesn't include it
- prevent regenerating files outside regenerate phase
- **createWebpackConfig**: adjust order of outputs
- **createWebpackConfig**: adjust css locator

### Chores ⚙️

- add documentation to the createConfigs functions
- **createPrettierConfig**: adjust output types

## [v0.5.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.5.0)

> July 26, 2025

### Features ✅

- **errors**: encapsulate it into a module
- **properties**: encapsulate into a module
- **sortProperties**: add types
- add ability to customize the error message when not found

### Fixes 🎯

- **createWebpackConfig**: limit the core option to lib, azure-func or node
- **createPostCSSConfig**: limit the core option to app or lib
- **createNextConfig**: limit the core option to app
- **check**: adjust typescript checks
- adjust getPackageJSON result type

## [v0.4.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.4.0)

> July 26, 2025

### Features ✅

- return non-zero exit code on error
- stop installing azure-functions-core-tools as peers
- **.eslintrc.js**: include scope dependencies
- make compatible with react 18

### Fixes 🎯

- **.gitignore**: stop sorting properties
- **.funcignore**: stop sorting properties
- adjust the logic to calculate the latest version of a package
- **.funcignore**: adjust WEBSITE_NODE_DEFAULT_VERSION

## [v0.3.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.3.0)

> July 26, 2025

### Features ✅

- stop using --ignore-scripts
- abort operation on error
- **hasProperty**: add utils
- **files**: send emtpy string instead of undefined

### Fixes 🎯

- exit with error when format not pass

## [v0.2.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.2.0)

> July 26, 2025

### Features ✅

- **package.json**: merge peers with devs for lib
- **.eslintrc.js**: exclude .next folder
- **.funcignore**: exclude .next folder
- **tsconfig.json**: exclude .next folder
- **.gitignore**: exclude .next folder
- **next.config.js**: add ability to customize props

### Fixes 🎯

- **release.yml**: stop using working-directory where not supported
- **release.yml**: adjust typo

### Chores ⚙️

- **release.yml**: set TODO's for the future

## [v0.1.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-commands@v0.1.0)

> July 26, 2025

### Features ✅

- **react-essentials-commands**: add project

### Chores ⚙️

- setup project
