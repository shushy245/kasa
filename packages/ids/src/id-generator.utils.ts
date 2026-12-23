// base 62 in ascii order, so comparing ids byte by byte compares their times.
const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
// 8 base-62 digits hold milliseconds until the year 8888.
const timeWidth = 8;
// 12 base-62 digits are about 71 random bits.
const randomWidth = 12;

export type IdGeneratorDeps = {
    now: () => number;
    randomBytes: (size: number) => Uint8Array;
};

type IdParts = { ms: number; random: string };

// lowercase letters only, so the prefix reads as an entity name in logs and rows ("mem", "hh").
const prefixPattern = /^[a-z]{2,8}$/;
const isValidPrefix = (prefix: string): boolean => prefixPattern.test(prefix);

const encodeTime = (ms: number): string =>
    Array.from({ length: timeWidth }, (_, i) =>
        alphabet.charAt(Math.floor(ms / alphabet.length ** (timeWidth - 1 - i)) % alphabet.length),
    ).join('');

const randomDigits = (randomBytes: IdGeneratorDeps['randomBytes']): string =>
    Array.from(randomBytes(randomWidth), (byte) => alphabet.charAt(byte % alphabet.length)).join('');

const isLastDigit = (digit: string): boolean => digit === alphabet.charAt(alphabet.length - 1);

// adds one to a base-62 number written as digits, carrying left.
const incrementDigits = (digits: string): string => {
    if (digits === '') throw new Error('generateUniqueId: random part overflowed within one millisecond');
    const head = digits.slice(0, -1);
    const last = digits.slice(-1);

    return isLastDigit(last) ? `${incrementDigits(head)}0` : `${head}${alphabet.charAt(alphabet.indexOf(last) + 1)}`;
};

const isNotAfter = ({ previous, ms }: { previous: IdParts; ms: number }): boolean => ms <= previous.ms;

// the same millisecond, or a clock that moved backwards, counts up from the previous id instead of rolling new randomness.
const nextParts = ({
    previous,
    ms,
    fresh,
}: {
    previous: IdParts | undefined;
    ms: number;
    fresh: () => string;
}): IdParts => {
    if (previous === undefined || !isNotAfter({ previous, ms })) return { ms, random: fresh() };

    return { ms: previous.ms, random: incrementDigits(previous.random) };
};

export const makeIdGenerator = ({ now, randomBytes }: IdGeneratorDeps): ((prefix: string) => string) => {
    const state: { previous: IdParts | undefined } = { previous: undefined };

    return (prefix) => {
        if (!isValidPrefix(prefix)) {
            throw new Error(
                `generateUniqueId: invalid prefix — expected 2-8 lowercase letters, found ${JSON.stringify(prefix)}`,
            );
        }
        const parts = nextParts({ previous: state.previous, ms: now(), fresh: () => randomDigits(randomBytes) });
        state.previous = parts;

        return `${prefix}-${encodeTime(parts.ms)}${parts.random}`;
    };
};

const isIdDigit = (character: string): boolean => alphabet.includes(character);

// whether a value has the exact shape of an id made with this prefix. it lives beside the generator, so the format has
// one home and nobody writes it out again as a pattern.
export const isUniqueId = ({ prefix, value }: { prefix: string; value: string }): boolean => {
    const start = `${prefix}-`;
    if (!value.startsWith(start)) return false;
    const digits = [...value.slice(start.length)];

    return digits.length === timeWidth + randomWidth && digits.every(isIdDigit);
};
