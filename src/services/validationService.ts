export class ValidationService {
  static validateUsername(value: string): boolean {
    // Only letters allowed (including Cyrillic and Latin)
    const lettersRegex = /^[a-zA-Zа-яА-ЯёЁ]+$/;
    return lettersRegex.test(value);
  }

  static validatePhone(value: string): boolean {
    // Numbers, symbols, and 'x' allowed (e.g., +, -, space, parentheses, x)
    const phoneRegex = /^[0-9+\-\s()xX]+$/;
    return phoneRegex.test(value);
  }

  static sanitizeUsername(value: string): string {
    // Remove any characters that are not letters
    return value.replace(/[^a-zA-Zа-яА-ЯёЁ]/g, '');
  }

  static sanitizePhone(value: string): string {
    // Remove any characters that are not numbers, allowed symbols, or 'x'
    return value.replace(/[^0-9+\-\s()xX]/g, '');
  }
}
