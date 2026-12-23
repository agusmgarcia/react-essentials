# Changelog

All notable changes to this project will be documented in this file.

## [v0.19.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.19.0)

> December 23, 2026

### Features ✅

- **errors**: add getStack method
- **errors**: add getName method

## [v0.18.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.18.0)

> November 24, 2026

### Features ✅

- stop using jest in favour of vitest

### Chores ⚙️

- bump vulnerable dependencies

## [v0.17.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.17.0)

> July 6, 2026

### Features ✅

- **useIntersectionObserver**: add function
- **useSynchronizedRef**: add function
- **StorageCache**: stop serializing error

### Chores ⚙️

- **createEslintConfig**: improve the usage

## [v0.16.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.16.0)

> June 19, 2026

### Features ✅

- **createPrettierConfig**: use object instead of array for input
- **createPostCSSConfig**: use object instead of array for input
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
- **execute**: remove it

## [v0.15.2](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.15.2)

> May 29, 2026

### Chores ⚙️

- **properties**: start using it across project

## [v0.15.1](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.15.1)

> April 27, 2026

### Fixes 🎯

- **properties**: add ability to sort to omit props

## [v0.15.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.15.0)

> April 27, 2026

### Features ✅

- **types.d.ts**: add middleware
- **createJestConfig**: include uuid inside the testing
- **groupBy**: add utility
- start creating dummy index files
- start using eslint file-composition rules
- start using eslint independent-modules rules
- start using eslint project-structure rules
- **folders**: add isFolder method
- start using webpack.config.ts

### Fixes 🎯

- **equals**: handle NaN scenarios
- **dates**: change the way current date is determined
- **delay**: return inmediatly if the signal is aborted
- **Cache**: set NOT_ENOUGH_SPACE_ERROR to protected
- **execute**: handle single quotes

### Chores ⚙️

- adjust eslint errors
- move dependencies to peers
- separate eslint configurations into its module
- bump dependencies

## [v0.14.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.14.0)

> February 3, 2026

### Features ✅

- start using next 16

## [v0.13.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.13.0)

> January 19, 2026

### Features ✅

- start using the new NPM publish policy
- stop using peers dependencies
- **isMethodOverridden**: add utility
- **files**: add isDirectory method
- **children**: remove getOfType method

## [v0.12.1](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.12.1)

> November 17, 2025

### Fixes 🎯

- **Cache**: return value when setting it

### Chores ⚙️

- add missing return types

## [v0.12.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.12.0)

> November 7, 2025

### Features ✅

- **Cache**: add ability to set values using functions

### Chores ⚙️

- **StorageCache**: restore tests

## [v0.11.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.11.0)

> November 3, 2025

### Features ✅

- **strings**: add uncapitalize feature
- **StorageCache**: adjust to the new API of the Cache
- **Cache**: handle NotEnoughSpaceError

## [v0.10.4](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.10.4)

> October 29, 2025

### Chores ⚙️

- disable tw plugin
- bump dependencies

## [v0.10.3](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.10.3)

> October 18, 2025

### Fixes 🎯

- **finds**: add support to ReadonlyArray
- **filters**: add support to ReadonlyArray
- **StorageCache**: use navigator.locks

### Chores ⚙️

- adjust folder structure

## [v0.10.2](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.10.2)

> August 29, 2025

### Fixes 🎯

- **StorageCache**: serialize error

### Chores ⚙️

- bump dependencies

## [v0.10.1](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.10.1)

> August 20, 2025

### Chores ⚙️

- bump dependencies

## [v0.10.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.10.0)

> August 20, 2025

### Features ✅

- **execute**: add utility
- **release.yml**: separate jobs in ci and cd

## [v0.9.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.9.0)

> August 9, 2025

### Features ✅

- **tsconfig.json**: use base configs from commands
- **OmitProperty**: remove type
- **aggregateResponse**: adjust generic type

## [v0.8.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.8.0)

> August 4, 2025

### Features ✅

- **UnionToTuple**: remove type
- **UnionToIntersection**: remove type
- **TupleToUnion**: remove type
- **OmitFuncs**: remove type
- **Merge**: remove type
- **AddArgumentToObject**: remove type
- **Serializable**: add type
- **Primitive**: add type

### Chores ⚙️

- adjust documentaiton
- bump dependencies

## [v0.7.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.7.0)

> July 26, 2025

### Features ✅

- **Cache**: forward signal over the set method
- remove unused utilities

### Fixes 🎯

- **StorageCache**: preserve mutex across caches

## [v0.6.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.6.0)

> July 26, 2025

### Features ✅

- **errors.getMessage**: send undefined when no error
- adjust install process

## [v0.5.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.5.0)

> July 26, 2025

### Features ✅

- **errors**: encapsulate it into a module
- **properties**: encapsulate into a module
- **sortProperties**: add types
- **merges**: stop using sort

### Chores ⚙️

- **README.md**: add missing utils

## [v0.4.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.4.0)

> July 26, 2025

### Features ✅

- **Cache**: improve the way is implemented
- make compatible with react 18

### Fixes 🎯

- **package.json**: adjust typo

### Chores ⚙️

- **Cache.test**: remove flaky test

## [v0.3.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.3.0)

> July 26, 2025

### Features ✅

- stop using --ignore-scripts
- **Cache**: add ability to customize the Mutex
- **folders**: add utils
- **files**: add utils
- **hasProperty**: add utils

### Fixes 🎯

- **StorageCache**: adjust the logic to load items using version

### Chores ⚙️

- **Cache.test**: adjust flaky test

## [v0.2.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.2.0)

> July 26, 2025

### Features ✅

- **tsconfig.json**: exclude .next folder
- **.gitignore**: exclude .next folder

## [v0.1.0](https://github.com/agusmgarcia/react-essentials/tree/@agusmgarcia/react-essentials-utils@v0.1.0)

> July 26, 2025

### Features ✅

- **react-essentials-utils**: add project
