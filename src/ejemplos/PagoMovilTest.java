import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.openqa.selenium.support.ui.ExpectedConditions.elementToBeClickable;
import static org.openqa.selenium.support.ui.ExpectedConditions.visibilityOfElementLocated;

import io.appium.java_client.AppiumBy;
import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.options.UiAutomator2Options;
import java.net.URI;
import java.time.Duration;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.support.ui.WebDriverWait;

class PagoMovilTest {
  private AndroidDriver driver;
  private WebDriverWait espera;

  @BeforeEach
  void abrir() throws Exception {
    var opciones = new UiAutomator2Options()
        .setApp(System.getenv("APK"))
        .setAppWaitActivity("*.InicioActivity") // espera la pantalla de inicio
        .setAutoGrantPermissions(true);         // acepta los permisos al instalar
    driver = new AndroidDriver(URI.create("http://127.0.0.1:4723").toURL(), opciones);
    espera = new WebDriverWait(driver, Duration.ofSeconds(15));
  }

  @Test
  void pagaDentroDelWebView() {
    espera.until(elementToBeClickable(AppiumBy.accessibilityId("Pagar"))).click();

    // Espera a que exista el contexto del WebView
    String web = espera.until(d -> driver.getContextHandles().stream()
        .filter(c -> c.startsWith("WEBVIEW")).findFirst().orElse(null));
    driver.context(web);
    espera.until(elementToBeClickable(By.cssSelector("[data-testid=confirmar]"))).click();

    driver.context("NATIVE_APP");
    var estado = espera.until(visibilityOfElementLocated(AppiumBy.accessibilityId("Estado del pago")));
    assertEquals("Aprobado", estado.getText());
  }

  @AfterEach
  void cerrar() {
    if (driver != null) driver.quit();
  }
}
