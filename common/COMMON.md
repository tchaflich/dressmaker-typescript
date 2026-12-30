## Reference Data

Data for things external to this script - modloader specifications, vanilla types, etc

These should be mostly types and constants, with the occasional getter or tiny function.

These files should only import from other files in this folder.

## Utility Functions

Smaller functions that are broadly applicable to multiple mods.

Each of these should have at least 80% test coverage in all categories (100% preferred). Anything not testable (like image processing) is exempt from this but is on thin ice.

These may import from reference data and other files in this folder, but not from any build folders.
