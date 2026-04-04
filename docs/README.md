# Selenium Overview

This document provides a concise overview of Selenium, the open‑source suite used for automating web browsers.

## What is Selenium?
- **Selenium WebDriver** – Drives real browsers via native automation APIs (ChromeDriver, GeckoDriver, etc.).
- **Selenium Grid** – Executes tests in parallel across multiple browsers, OSes, and machines.
- **Selenium IDE** – Browser extension for recording and replaying tests; useful for quick prototyping.

## Core Concepts
| Concept | Description |
|---|---|
| **Driver** | Language‑specific object (e.g., `ChromeDriver`) that implements the WebDriver protocol. |
| **Locators** | `id`, `name`, `css selector`, `xpath`, `link text`, `partial link text`, `tag name`, `class name`. |
| **Synchronization** | Implicit/explicit waits (`WebDriverWait`), fluent waits to handle dynamic pages. |
| **Page Object Model (POM)** | Encapsulates page elements and actions in classes for maintainability. |
| **Test Framework Integration** | Combine with JUnit/TestNG (Java), pytest (Python), Mocha/Jest (JS) and reporting tools like Allure. |

## Sample Selenium Test (Java + TestNG)
```java
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import org.testng.annotations.*;

public class GoogleSearchTest {
    private WebDriver driver;
    private WebDriverWait wait;

    @BeforeClass
    public void setUp() {
        driver = new ChromeDriver();
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    @Test
    public void searchSelenium() {
        driver.get("https://www.google.com");
        WebElement searchBox = wait.until(
            ExpectedConditions.visibilityOfElementLocated(By.name("q")));
        searchBox.sendKeys("Selenium WebDriver");
        searchBox.sendKeys(Keys.ENTER);
        WebElement firstResult = wait.until(
            ExpectedConditions.visibilityOfElementLocated(By.cssSelector("h3")));
        assert firstResult.getText().contains("Selenium WebDriver");
    }

    @AfterClass
    public void tearDown() {
        if (driver != null) driver.quit();
    }
}
```

## CI/CD Integration (GitHub Actions Example)
```yaml
name: Selenium UI Tests
on: [push]
jobs:
  ui-tests:
    runs-on: ubuntu-latest
    services:
      selenium:
        image: selenium/standalone-chrome:124.0
        ports: ["4444:4444"]
    steps:
      - uses: actions/checkout@v4
      - name: Set up JDK 21
        uses: actions/setup-java@v4
        with:
          java-version: '21'
          distribution: 'temurin'
      - name: Run UI tests
        run: mvn clean verify -Dwebdriver.remote.url=http://localhost:4444/wd/hub
      - name: Upload reports
        uses: actions/upload-artifact@v4
        with:
          name: test-report
          path: target/surefire-reports/*.xml
```

## Best Practices
- Use **robust locators** (e.g., `data-test-id`).
- Keep WebDriver instances **thread‑local** for parallel execution.
- Prefer **explicit waits** over static sleeps.
- Store locators and actions in **Page Objects**.
- Integrate **Allure** or **ExtentReports** for rich reporting.

## When to Choose Selenium
| Scenario | Recommended Tool |
|---|---|
| Cross‑browser UI testing | **Selenium WebDriver** |
| Fast, modern SPA testing | Playwright / Cypress |
| Mobile app UI | Appium (shares WebDriver protocol) |
| API testing | Postman, RestAssured |

---

*This README is intended for QA engineers and automation developers looking for a quick reference to Selenium’s capabilities, typical usage patterns, and integration points.*
