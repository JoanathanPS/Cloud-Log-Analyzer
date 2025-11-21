const { parseLog, normalizeSeverity } = require('../utils/logParser');

describe('log parser', () => {
  it('normalizes severity', () => {
    expect(normalizeSeverity('warn')).toBe('WARN');
    expect(normalizeSeverity('invalid')).toBe('INFO');
  });

  it('parses payload', () => {
    const payload = {
      timestamp: '2024-01-01T00:00:00Z',
      service: 'svc',
      severity: 'error',
      message: 'hello',
      metadata: { user: 1 },
    };
    const parsed = parseLog(payload);
    expect(parsed.service).toBe('svc');
    expect(parsed.severity).toBe('ERROR');
    expect(parsed.message).toBe('hello');
    expect(parsed.metadata.user).toBe(1);
  });
});


