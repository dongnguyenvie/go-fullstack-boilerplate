import { publicWebOrigin } from './public-web-url';

describe('publicWebOrigin', () => {
  it('ENG-78: defaults to the Nuxt dev origin when unset or blank', () => {
    expect(publicWebOrigin()).toBe('http://localhost:3001');
    expect(publicWebOrigin('   ')).toBe('http://localhost:3001');
  });

  it('ENG-78: returns the normalised origin (trailing slash dropped, case folded)', () => {
    expect(publicWebOrigin('https://example.com/')).toBe('https://example.com');
    expect(publicWebOrigin(' https://example.com:8443 ')).toBe('https://example.com:8443');
  });

  it.each([
    'not a url',
    'ftp://example.com',
    'https://example.com/app',
    'https://user:pass@example.com',
    'https://example.com/?x=1',
    'https://example.com/#top',
  ])('rejects %p, which is not a bare HTTP(S) origin', (value) => {
    expect(() => publicWebOrigin(value)).toThrow(/PUBLIC_WEB_URL must be an HTTP\(S\) origin/);
  });
});
