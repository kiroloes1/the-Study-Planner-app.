import { expect, test, type Page } from '@playwright/test';

const user = { id: 1, name: 'Test Student', email: 'student@example.org' };
const token = 'test-session';
const task = {
  id: 8, title: 'Review notes', description: 'Read chapter 4', due_date: '2026-05-25',
  category_id: 5, category_name: 'Study', priority: 'high', completed: false,
};

async function mockApi(page: Page, initial: (typeof task)[] = []) {
  const tasks = initial.map(item => ({ ...item }));
  await page.clock.setFixedTime(new Date('2026-05-25T13:00:00Z'));
  await page.route('https://web-production-2f6b.up.railway.app/**', async route => {
    const request = route.request();
    const path = new URL(request.url()).pathname;
    const method = request.method();
    if (path === '/auth/login') return route.fulfill({ json: { user, access_token: token, token_type: 'bearer' } });
    if (request.headers().authorization !== 'Bearer ' + token) {
      return route.fulfill({ status: 401, json: { detail: 'Unauthorized' } });
    }
    if (path === '/categories/' && method === 'GET') return route.fulfill({ json: [{ id: 5, name: 'Study' }] });
    if (path === '/tasks/' && method === 'GET') return route.fulfill({ json: tasks });
    if (path === '/tasks/' && method === 'POST') {
      const created = { ...request.postDataJSON(), id: 9, completed: false, category_name: 'Study' };
      tasks.push(created);
      return route.fulfill({ json: created });
    }
    const item = tasks.find(t => path.split('/')[2] === String(t.id));
    if (!item) return route.fulfill({ status: 404, json: { detail: 'Task not found' } });
    if (method === 'PUT') Object.assign(item, request.postDataJSON());
    if (method === 'PATCH') item.completed = path.endsWith('/complete');
    if (method === 'DELETE') tasks.splice(tasks.indexOf(item), 1);
    return route.fulfill({ json: item });
  });
  return tasks;
}

async function openTasks(page: Page) {
  await page.goto('/');
  await page.getByText('Let’s Start').click();
  await page.getByPlaceholder('Email Address').fill(user.email);
  await page.getByPlaceholder('Password').fill('test-password');
  await page.getByRole('button', { name: /Let’s Start/ }).click();
}

test('create, filter, complete, reopen, edit and delete a task', async ({ page }) => {
  const tasks = await mockApi(page);
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await openTasks(page);
  await expect(page.getByText('No tasks yet')).toBeVisible();
  await button('Add task').click();
  await button('Add Task').click();
  await expect(page.getByText('Enter a task name.')).toBeVisible();
  await page.getByLabel('Task Name', { exact: true }).fill('  Review notes  ');
  await page.getByLabel('Description', { exact: true }).fill(task.description);
  await button('Task Group, Uncategorized').click();
  await page.getByRole('radio', { name: 'Study' }).click();
  await button('Priority, Medium').click();
  await page.getByRole('radio', { name: 'High' }).click();
  await page.screenshot({ path: '.expo/new.png', animations: 'disabled' });
  await button('Add Task').click();
  await expect(button('Edit Review notes')).toBeVisible();
  expect(tasks).toEqual([{ ...task, id: 9 }]);
  await page.getByRole('checkbox', { name: 'Complete Review notes' }).click();
  await expect(page.getByRole('checkbox', { name: 'Reopen Review notes' })).toBeChecked();
  await button('To do').click();
  await expect(page.getByText('No matching tasks')).toBeVisible();
  await button('Completed').click();
  await page.getByRole('checkbox', { name: 'Reopen Review notes' }).click();
  await expect(page.getByText('No matching tasks')).toBeVisible();
  await button('All').click();
  await button('Edit Review notes').click();
  await page.getByLabel('Task Name', { exact: true }).fill('Quiz prep');
  await button('Due date, 25 May 2026').click();
  await button('26 May 2026').click();
  await page.screenshot({ path: '.expo/edit.png', animations: 'disabled' });
  await button('Edit Review notes').click();
  await expect(button('Delete Quiz prep')).toBeVisible();
  expect(tasks[0]).toMatchObject({ title: 'Quiz prep', due_date: '2026-05-26', completed: false });
  await button('25 May 2026').click();
  await expect(page.getByText('No tasks yet')).toBeVisible();
  await button('All dates').click();
  await button('Delete Quiz prep').click();
  await expect(page.getByRole('button', { name: 'Yes' })).toBeVisible();
  await button('No').click();
  expect(tasks).toHaveLength(1);
  await button('Delete Quiz prep').click();
  await button('Yes').click();
  await expect(page.getByText('No tasks yet')).toBeVisible();
  expect(tasks).toHaveLength(0);
});

test('retry failed refresh and preserve the list after a failed delete', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await mockApi(page, [task]);
  await page.route('**/tasks/', route => route.fulfill({ status: 503, json: { detail: 'Try again later' } }), { times: 1 });
  await openTasks(page);
  await page.getByRole('button', { name: 'Retry' }).click();
  await page.getByRole('button', { name: 'Delete Review notes' }).click();
  await page.route('**/tasks/8', route => route.fulfill({ status: 409, json: { detail: 'Task changed' } }));
  await page.getByRole('button', { name: 'Yes' }).click();
  await expect(page.getByText('Task changed')).toBeVisible();
  await expect(page.getByText('Review notes', { exact: true })).toBeVisible();
});

test('show the selected day and keep completed tasks out of the due list', async ({ page }) => {
  await mockApi(page, [
    { ...task, title: 'Review lecture notes', category_name: 'Computer Science' },
    { ...task, id: 12, title: 'Submit lab report', priority: 'medium', category_name: 'Physics' },
    { ...task, id: 13, title: 'Read chapter 4', priority: 'low', category_name: 'English', completed: true },
    { ...task, id: 14, title: 'Revise formulas', due_date: '2026-05-26' },
  ]);
  await openTasks(page);
  await expect(page.getByRole('checkbox')).toHaveCount(3);
  await expect(page.getByText('Revise formulas')).toHaveCount(0);
  await page.screenshot({ path: '.expo/tasks.png', animations: 'disabled' });
  await page.getByRole('button', { name: 'Due and overdue tasks' }).click();
  await expect(page.getByText('Due and overdue', { exact: true })).toBeVisible();
  await expect(page.getByText('Review lecture notes', { exact: true })).toHaveCount(2);
  await expect(page.getByText('Read chapter 4', { exact: true })).toHaveCount(1);
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('button', { name: 'Delete Review lecture notes' }).click();
  await expect(page.getByRole('button', { name: 'No', exact: true })).toBeVisible();
  await page.screenshot({ path: '.expo/confirm.png', animations: 'disabled' });
});

test('a failed save keeps the form intact and a retry creates one task', async ({ page }) => {
  const tasks = await mockApi(page);
  await openTasks(page);
  await page.getByRole('button', { name: 'Add a task' }).click();
  await page.getByLabel('Task Name', { exact: true }).fill('Exam revision');
  await page.route('**/tasks/', route => route.fulfill({ status: 422, json: { detail: [{ msg: 'Try another title' }] } }), { times: 1 });
  const submit = page.getByRole('button', { name: 'Add Task', exact: true });
  await submit.click();
  await expect(page.getByText('Try another title')).toBeVisible();
  await expect(page.getByLabel('Task Name', { exact: true })).toHaveValue('Exam revision');
  expect(tasks).toHaveLength(0);
  await page.getByLabel('Task Name', { exact: true }).fill('Math revision');
  await submit.click();
  await expect(page.getByText('Math revision', { exact: true })).toBeVisible();
  expect(tasks).toHaveLength(1);
  expect(tasks[0]).toMatchObject({ title: 'Math revision', description: null, category_id: null });
});
