const { Given, When, Then } = require('cucumber');
const webdriver = require('selenium-webdriver');
const By = webdriver.By;
const until = webdriver.until;
const chai = require('chai');
const chaiAsPromised = require('chai-as-promised');
chai.use(chaiAsPromised);
const expect = chai.expect;

Given('que o usuário navegue até o site da Nimble Evolution', function () {
  return this.driver.get('https://br.nimbleevolution.com/');
});

When('o usuário acessar o link {string} do menu', async function (text) {
  // The menu item lives in a hover dropdown, so read its href and open it directly.
  const link = await this.driver.findElement(By.xpath(`//a[contains(normalize-space(.), "${text}")]`));
  const href = await link.getAttribute('href');
  await this.driver.get(href);
});

Then('o título da página deverá conter {string}', async function (text) {
  await this.driver.wait(until.titleContains(text), 10000);
  expect(await this.driver.getTitle()).to.contain(text);
});
