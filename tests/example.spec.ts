import { test, expect } from '@playwright/test';

test.describe('Pruebas automatizadas del sitio web de Playwright', () => {

  test.beforeEach(async ({ page }) => {
    // Navegar a la página principal antes de cada prueba
    await page.goto('https://playwright.dev/');
  });

  // 1. Verificar el título de la página principal
  test('01. Verificar el título de la página', async ({ page }) => {
    await expect(page).toHaveTitle(/Playwright/);
  });

  // 2. Verificar que el enlace principal de "Get started" sea visible
  test('02. Verificar visibilidad del botón Get started', async ({ page }) => {
    const getStartedButton = page.getByRole('link', { name: 'Get started' });
    await expect(getStartedButton).toBeVisible();
  });

  // 3. Navegar a la sección de documentación haciendo clic en "Get started"
  test('03. Navegar a la documentación', async ({ page }) => {
    await page.getByRole('link', { name: 'Get started' }).click();
    await expect(page).toHaveURL(/.*intro/);
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  });

  // 4. Verificar la presencia del menú de navegación superior
  test('04. Verificar elementos de la barra de navegación', async ({ page }) => {
    const docsLink = page.getByRole('link', { name: 'Docs' });
    const apiLink = page.getByRole('link', { name: 'API' });
    const communityLink = page.getByRole('link', { name: 'Community' });

    await expect(docsLink).toBeVisible();
    await expect(apiLink).toBeVisible();
    await expect(communityLink).toBeVisible();
  });

  // 5. Probar la funcionalidad de búsqueda (si está disponible el botón o atajo)
  test('05. Verificar barra o botón de búsqueda', async ({ page }) => {
    // Playwright usa Algolia DocSearch normalmente en su web
    const searchButton = page.getByRole('button', { name: /Search/i });
    await expect(searchButton).toBeVisible();
  });

  // 6. Cambiar el modo de color (Dark/Light mode toggle)
  test('06. Cambiar entre modo oscuro y claro', async ({ page }) => {
    const colorModeToggle = page.getByTitle(/Switch between dark and light mode/i);
    await expect(colorModeToggle).toBeVisible();
    
    // Hacer clic para cambiar el tema
    await colorModeToggle.click();
    // Validar que se aplicó el cambio (por ejemplo, verificando la clase en el HTML)
    const htmlTag = page.locator('html');
    await expect(htmlTag).toHaveAttribute('data-theme', /dark|light/);
  });

  // 7. Tomar una captura de pantalla de la página de inicio
  test('07. Tomar screenshot de la página principal', async ({ page }) => {
    await page.screenshot({ path: 'screenshots/homepage.png', fullPage: true });
    // La prueba pasa si el screenshot se genera correctamente sin errores
  });

  // 8. Validar enlaces externos en el pie de página (ej: GitHub)
  test('08. Verificar enlace al repositorio de GitHub', async ({ page }) => {
    const githubLink = page.getByRole('link', { name: 'GitHub repository' });
    await expect(githubLink).toBeVisible();
    await expect(githubLink).toHaveAttribute('href', /github\.com\/microsoft\/playwright/);
  });

  // 9. Simular un cambio de tamaño de pantalla (Viewport móvil) y verificar diseño responsivo
  test('09. Verificar menú hamburguesa en vista móvil', async ({ page }) => {
    // Cambiar a resolución de móvil
    await page.setViewportSize({ width: 375, height: 667 });
    
    // El botón del menú móvil (hamburguesa) debe aparecer
    const menuButton = page.getByRole('button', { name: /Navigation bar toggle/i });
    await expect(menuButton).toBeVisible();
  });

  // 10. Verificar el texto del eslogan principal en la página de inicio
  test('10. Verificar el eslogan principal', async ({ page }) => {
    const heroHeading = page.locator('.hero__title');
    await expect(heroHeading).toContainText('Playwright enables reliable end-to-end testing for modern web apps.');
  });

});