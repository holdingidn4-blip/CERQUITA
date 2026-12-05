import { describe, expect, it } from 'vitest';
import {
  formatPeruMobileInput,
  homeRouteFor,
  initials,
  isValidOtp,
  maskPhone,
  normalizePeruMobile,
  staffRoleFrom,
} from './auth';

describe('normalizePeruMobile', () => {
  it.each([
    ['987654321', '+51987654321'],
    ['987 654 321', '+51987654321'],
    ['987-654-321', '+51987654321'],
    ['51987654321', '+51987654321'],
    ['+51 987 654 321', '+51987654321'],
    ['(+51) 987654321', '+51987654321'],
  ])('%s → %s', (input, expected) => expect(normalizePeruMobile(input)).toBe(expected));

  it.each(['', '12345678', '887654321', '98765432', '9876543210', '+52987654321', 'abc'])(
    '%s no es un celular peruano',
    (input) => expect(normalizePeruMobile(input)).toBeNull(),
  );
});

describe('maskPhone', () => {
  it('oculta los dígitos del medio', () => {
    expect(maskPhone('+51987654452')).toBe('+51 9** *** 452');
    expect(maskPhone('51987654452')).toBe('+51 9** *** 452');
  });
  it('devuelve vacío si no hay teléfono válido', () => {
    expect(maskPhone(null)).toBe('');
    expect(maskPhone('123')).toBe('');
  });
});

describe('isValidOtp', () => {
  it('exige 6 dígitos', () => {
    expect(isValidOtp('123456')).toBe(true);
    expect(isValidOtp('12345')).toBe(false);
    expect(isValidOtp('1234567')).toBe(false);
    expect(isValidOtp('12a456')).toBe(false);
  });
});

describe('staffRoleFrom', () => {
  it('lee roles válidos', () => {
    expect(staffRoleFrom({ staff_role: 'reviewer' })).toBe('reviewer');
    expect(staffRoleFrom({ staff_role: 'admin', provider: 'phone' })).toBe('admin');
  });
  it('ignora valores desconocidos', () => {
    expect(staffRoleFrom({ staff_role: 'superuser' })).toBeNull();
    expect(staffRoleFrom({})).toBeNull();
    expect(staffRoleFrom(null)).toBeNull();
    expect(staffRoleFrom('admin')).toBeNull();
  });
});

describe('homeRouteFor', () => {
  it('cliente va al inicio', () => expect(homeRouteFor('client', false)).toBe('/inicio'));
  it('pro sin oficios va al registro', () => expect(homeRouteFor('pro', false)).toBe('/registro'));
  it('pro con oficios va a solicitudes', () =>
    expect(homeRouteFor('pro', true)).toBe('/solicitudes'));
});

describe('initials', () => {
  it.each([
    ['Rosa Vargas', 'RV'],
    ['rosa maría vargas', 'RV'],
    ['Pedro', 'P'],
    ['  ', ''],
    [null, ''],
  ])('%s → %s', (input, expected) => expect(initials(input)).toBe(expected));
});

describe('campo de celular con formato', () => {
  it('agrupa 9XX XXX XXX y valida en vivo', () => {
    expect(formatPeruMobileInput('987654321')).toEqual({
      digits: '987654321',
      display: '987 654 321',
      valid: true,
      hint: null,
    });
    expect(formatPeruMobileInput('9876').hint).toBe('Faltan 5 dígitos.');
    expect(formatPeruMobileInput('98765432').hint).toBe('Falta 1 dígito.');
    expect(formatPeruMobileInput('8').hint).toBe('Los celulares en Perú empiezan con 9.');
  });
  it('acepta lo pegado con +51 o espacios y no pasa de 9 dígitos', () => {
    expect(formatPeruMobileInput('+51 987 654 321').display).toBe('987 654 321');
    expect(formatPeruMobileInput('9876543210').digits).toBe('987654321');
    expect(formatPeruMobileInput('').hint).toBeNull();
  });
});

describe('correo para ingresar', () => {
  it('normaliza y valida como el servidor', async () => {
    const { isValidEmail, normalizeEmail } = await import('./auth');
    expect(normalizeEmail('  Carla@Gmail.COM ')).toBe('carla@gmail.com');
    expect(isValidEmail('carla@gmail.com')).toBe(true);
    expect(isValidEmail('carla.ramos+cerquita@empresa.com.pe')).toBe(true);
    expect(isValidEmail('carla@gmail')).toBe(false);
    expect(isValidEmail('carla gmail.com')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });
  it('enmascara el correo al mostrar a dónde llegó el código', async () => {
    const { maskEmail } = await import('./auth');
    expect(maskEmail('carla.ramos@gmail.com')).toBe('ca•••@gmail.com');
    expect(maskEmail('a@b.pe')).toBe('a•••@b.pe');
    expect(maskEmail(null)).toBe('');
  });
});
