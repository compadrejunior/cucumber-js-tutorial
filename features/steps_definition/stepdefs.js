const { Given, When, Then, Before } = require('cucumber');
const webdriver = require('selenium-webdriver');
const By = webdriver.By;
const chai = require('chai');
const chaiAsPromised = require('chai-as-promised');
chai.use(chaiAsPromised);
const expect = chai.expect;
const until = webdriver.until;
const Key = webdriver.Key;

Given('que o usuário navegue até o site duckduckgo.com', function () {
  return this.driver.get('https://duckduckgo.com');
});
When('o usuário clicar no campo de pesquisa', function () {
  return this.driver.findElement(By.name('q')).click();
});
When('digitar o valor {string}', function (string) {
  return this.driver.findElement(By.name('q')).sendKeys(string);
});
When('pressionar enter', function () {
  return this.driver.findElement(By.name('q')).sendKeys(Key.ENTER);
});

Then('o site da OAT deverá ser exibido na lista de resultados', async function () {
  const resultLinks = By.css('a[data-testid="result-title-a"]');
  await this.driver.wait(until.elementLocated(resultLinks), 15000);
  const links = await this.driver.findElements(resultLinks);
  const hrefs = await Promise.all(links.map((link) => link.getAttribute('href')));
  const found = hrefs.some((href) => /oat/i.test(href || ''));
  expect(found, 'no search result links to the OAT site').to.equal(true);
});
