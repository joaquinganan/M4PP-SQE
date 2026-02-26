import { faker } from '@faker-js/faker';

export const createUser = (overrides = {}) => ({
  name: faker.person.fullName(),
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  email: faker.internet.email(),
  password: faker.internet.password({ length: 12 }),
  ...overrides,
});