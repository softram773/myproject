# Selenium Overview

This document provides a concise introduction to Selenium, the open‑source framework for automating web browsers.

## What is Selenium?
- **Selenium WebDriver** – drives real browsers via native automation APIs.
- **Selenium Grid** – runs tests in parallel across multiple browsers, OSes, and machines.
- **Selenium IDE** – a record‑and‑playback browser extension for quick prototyping.

## Core Concepts
- **Driver** – browser‑specific implementation (e.g., `ChromeDriver`).
- **Locators** – ways to find elements (`id`, `css selector`, `xpath`, etc.).
- **Synchronization** – implicit/explicit waits to handle dynamic pages.
- **Page Object Model (POM)** – design pattern for maintainable test code.

## Quick Start (Java + TestNG)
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
        driver.quit();
    }
}
```

## CI/CD Integration Example (GitHub Actions)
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
- Keep **WebDriver instances thread‑local** for parallel runs.
- Prefer **explicit waits** over `Thread.sleep`.
- Integrate **Allure** or **ExtentReports** for rich test reporting.
- Run tests on **Selenium Grid** or Docker containers for cross‑browser coverage.

## Further Reading
- Official docs: https://www.selenium.dev/documentation/
- Selenium Grid guide: https://www.selenium.dev/documentation/grid/
- Test Automation University Selenium courses.

---
*This file was generated automatically to give a quick reference for Selenium within the docs folder.*
