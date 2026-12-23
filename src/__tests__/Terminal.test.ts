import tty from 'tty';
import { describe, expect, it } from 'vitest';

import { WriteStream } from '../__mocks__/WriteStream.mock.js';
import { Terminal } from '../Terminal.js';

const stdout = new WriteStream() as unknown as WriteStream & tty.WriteStream;
const terminal = new Terminal(stdout);

describe('Terminal', (): void => {
  it('Size', (): void => {
    const isWin = process.platform === 'win32';

    expect(stdout).toBeInstanceOf(WriteStream);
    expect(terminal).toBeInstanceOf(Terminal);
    expect(terminal.width).toBe(isWin ? WriteStream.COLUMNS - 1 : WriteStream.COLUMNS);
    expect(terminal.height).toBe(isWin ? WriteStream.ROWS - 1 : WriteStream.ROWS);
  });
});
