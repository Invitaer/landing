import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RegisterForm from '@/components/RegisterForm';

const API = 'http://api.test';

function mockFetch(...statuses: number[]) {
  const fn = jest.fn();
  for (const status of statuses) {
    fn.mockResolvedValueOnce({ ok: status < 400, status, json: async () => ({}) });
  }
  global.fetch = fn as unknown as typeof fetch;
  return fn;
}

async function fillForm(password = 'secreta123', confirm = password) {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Nombre'), 'Ana López');
  await user.type(screen.getByLabelText('Correo electrónico'), 'ana@example.com');
  await user.type(screen.getByLabelText('Contraseña'), password);
  await user.type(screen.getByLabelText('Confirmar contraseña'), confirm);
  await user.click(screen.getByRole('button', { name: 'Crear mi cuenta' }));
  return user;
}

beforeEach(() => {
  process.env.NEXT_PUBLIC_API_URL = API;
});

it('registers through POST /auth/register and asks to confirm the email', async () => {
  const fetchMock = mockFetch(201);
  render(<RegisterForm />);

  await fillForm();

  await screen.findByRole('heading', { name: 'Confirma tu correo' });
  expect(screen.getByText('ana@example.com')).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledTimes(1);
  const [url, init] = fetchMock.mock.calls[0];
  expect(url).toBe(`${API}/auth/register`);
  expect(init.method).toBe('POST');
  expect(JSON.parse(init.body)).toEqual({
    name: 'Ana López',
    email: 'ana@example.com',
    password: 'secreta123',
  });
});

it('does not call the API when the passwords differ', async () => {
  const fetchMock = mockFetch();
  render(<RegisterForm />);

  await fillForm('secreta123', 'otra-cosa');

  expect(screen.getByRole('alert')).toHaveTextContent('Las contraseñas no coinciden.');
  expect(fetchMock).not.toHaveBeenCalled();
});

it('stays on the form and shows an error when the API rejects the signup', async () => {
  mockFetch(500);
  render(<RegisterForm />);

  await fillForm();

  expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos crear tu cuenta.');
  expect(screen.getByRole('button', { name: 'Crear mi cuenta' })).toBeEnabled();
  expect(screen.queryByRole('heading', { name: 'Confirma tu correo' })).not.toBeInTheDocument();
});

it('resends the confirmation email through POST /auth/resend-verification', async () => {
  const fetchMock = mockFetch(201, 202);
  render(<RegisterForm />);

  const user = await fillForm();
  await user.click(await screen.findByRole('button', { name: 'Reenviar correo' }));

  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
  const [url, init] = fetchMock.mock.calls[1];
  expect(url).toBe(`${API}/auth/resend-verification`);
  expect(JSON.parse(init.body)).toEqual({ email: 'ana@example.com' });
  expect(await screen.findByRole('status')).toHaveTextContent(
    'Si esa dirección tiene una cuenta pendiente, te enviamos un nuevo enlace.',
  );
});
