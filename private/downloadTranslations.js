const {createGettextFiles} = require('./createGettextFiles');

/**
 * Downloads translations from Google Sheets and run createGettextFiles with the received data.
 *
 * @see https://docs.google.com/spreadsheets/d/1WSx25YNJRyOZpkuJZLLY6hrNufe25SJaGH4dgX_og4I/edit#gid=0
 */
async function downloadTranslations() {
  const documentId = '1WSx25YNJRyOZpkuJZLLY6hrNufe25SJaGH4dgX_og4I';
  const sheetId = '1837968392';

  const response = await fetch(
    `https://docs.google.com/spreadsheets/d/${documentId}/gviz/tq?tqx=out:csv&gid=${sheetId}`,
  );

  // fetch does not reject on an HTTP error, and an error page would end up in the .po files.
  if (!response.ok) {
    throw new Error(`Could not download translations: ${response.status} ${response.statusText}`);
  }

  createGettextFiles(await response.text());
}

module.exports = {downloadTranslations};
