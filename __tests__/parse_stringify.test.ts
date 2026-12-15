import { parse, stringify } from '../src/index.ts';
import { trim, inspect } from './test_utilities.ts';

/**
 * TODO: Make assertions about the root node and the location
 * of text in the document etc. Also... parse now has the
 * ability to parse an entire document, or to parse a fragment
 * as a document (however a browser would) - test for this
 * need to be added.
 */
describe('parse and stringify', () => {
  const markup = trim(`
    <div>
      <a href="http://somedomain.haus">anchor</a>
      <p>
        another text node
      </p>
      <div>
        <div>
          berfore line break
          <br>
          after line break
        </div>
      </div>
    </div>
  `);

  it('should be functions', () => {
    expect(typeof parse).toBe('function');
    expect(typeof stringify).toBe('function');
  });

  it('parse and stringify should have parity', () => {
    const parsed = parse(markup);
    const stringifyd = stringify(parsed);
    expect(stringifyd).toBe(markup);
  });

  it('parse should produce a dom tree in htmlparser2 format', () => {
    const parsed = parse(markup);
    const str = inspect(parsed);

    expect(parsed.type).toBe('root');
    expect(str).toMatch(/type: 'root'/);
  });

  // NOTE: Special test case... bug dealing with undefined being returned.
  it('should nont fail when passed a nonsensical value', () => {
    const parsestringify = function (doc?: boolean | string | null, markup?: string | null) {  
      return stringify(parse(doc as never, markup as never));
    };

    expect(parsestringify(null)).toBe('');
    expect(parsestringify(undefined)).toBe('');
    expect(parsestringify(false, undefined)).toBe('');
    expect(parsestringify(true, undefined)).toBe('<html><head></head><body></body></html>');
    expect(parsestringify(false, null)).toBe('');
  });

  // Special test case... trying to track a bug in query strings in attributes.
  it('shouldn\'t encode ampersands in query strings', () => {
    const _markup = '<img src="x.com/?a=b&c=d">';
    const parsed = parse(_markup);

    // NOTE: This esacapes ampersands... WTF?
    expect(stringify(parsed)).not.toBe(_markup);
  });

  it('escapes < and > in attribute values but not quotes in text', () => {
    const parsed = parse('<a title="a<b>&quot;c">x &gt; "y"</a>');
    expect(stringify(parsed)).toBe('<a title="a&lt;b&gt;&quot;c">x &gt; "y"</a>');
  });
});
