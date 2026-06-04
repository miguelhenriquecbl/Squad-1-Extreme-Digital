const puppeteer = require('puppeteer');

const URL = 'http://localhost:3000';
const MIN_DELAY = 2000;
const MAX_DELAY = 5000;

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const randomDelay = () => Math.floor(Math.random() * (MAX_DELAY - MIN_DELAY + 1)) + MIN_DELAY;

async function runSimulation() {
  console.log('💈 Iniciando simulador de tráfego BarberTime para o Dynatrace...');

  while (true) {
    let browser;
    try {
      console.log('\n--- Nova Sessão de Usuário Iniciada ---');
      browser = await puppeteer.launch({ headless: 'new' });
      const page = await browser.newPage();
      await page.setViewport({ width: 1280, height: 800 });

      console.log('Navegando para Home...');
      await page.goto(URL, { waitUntil: 'networkidle2' });
      await sleep(randomDelay());

      console.log('Navegando para Serviços...');
      await page.goto(`${URL}/servicos`, { waitUntil: 'networkidle2' });
      await sleep(randomDelay());

      console.log('Navegando para Barbeiros...');
      await page.goto(`${URL}/barbeiros`, { waitUntil: 'networkidle2' });
      await sleep(randomDelay());

      console.log('Acionando erro de JavaScript proposital...');
      try {
        await page.evaluate(() => {
          const errorBtn = document.querySelector('footer button');
          if (errorBtn) errorBtn.click();
        });
      } catch (e) {}
      await sleep(randomDelay());

      console.log('Navegando para Histórico...');
      await page.goto(`${URL}/historico`, { waitUntil: 'networkidle2' });
      await sleep(randomDelay());

      console.log('--- Sessão Concluída ---');
      await browser.close();

      const waitTime = Math.floor(Math.random() * 10000) + 5000;
      console.log(`Aguardando ${waitTime/1000}s para a próxima sessão...`);
      await sleep(waitTime);

    } catch (error) {
      console.error('Erro na simulação...', error.message);
      if (browser) await browser.close();
      await sleep(5000);
    }
  }
}

runSimulation();