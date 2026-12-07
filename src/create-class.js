import kity from './kity.js';

/** Keep Kity's public inheritance protocol without caller inspection in ESM constructors.
 * Constructors and overrides call the imported base explicitly. Kity creates the
 * prototype and tags methods, allowing existing editor extensions to use callBase.
 */
export default function createClass(name, definition) {
  const { constructor, ...members } = definition;
  const Class = kity.createClass(name, members);
  if (Object.prototype.hasOwnProperty.call(definition, 'constructor')) {
    Object.assign(constructor, {
      __KityClassName: name,
      __KityBaseClass: Class.__KityBaseClass,
      __KityMethodName: 'constructor',
      __KityMethodClass: Class,
    });
    Class.__KityConstructor = constructor;
  }
  return Class;
}
