const fs = require('fs');
const csv = require('csv-parser');
const createCsvWriter = require('csv-writer').createObjectCsvWriter;

const results = [];
let rowCount = 0;

// Read and process the CSV
fs.createReadStream('google.csv')
  .pipe(csv({ headers: false }))
  .on('data', (row) => {
    // Skip the header row
    if (rowCount === 0) {
      rowCount++;
      return;
    }
    rowCount++;
    
    // Keep only columns 0 (name), 4 (location), 5 (phone), 7 (website)
    const filtered = {
      name: row[0],
      location: row[4],
      phone: row[5],
      website: row[7]
    };
    
    // Skip if name is empty, just a ".", phone is empty, or website contains "adservices"
    if (!filtered.name || filtered.name.trim() === '' || filtered.name.trim() === '.' || 
        !filtered.phone || filtered.phone.trim() === '' ||
        (filtered.website && filtered.website.toLowerCase().includes('adservices'))) {
      return;
    }
    
    // Skip if name is duplicate
    if (!results.some(r => r.name === filtered.name)) {
      results.push(filtered);
    }
  })
  .on('end', () => {
    // Write filtered data to new CSV
    const csvWriter = createCsvWriter({
      path: 'filtered.csv',
      header: [
        { id: 'name', title: 'name' },
        { id: 'location', title: 'location' },
        { id: 'phone', title: 'phone' },
        { id: 'website', title: 'website' }
      ]
    });

    csvWriter.writeRecords(results)
      .then(() => {
        console.log('Filtered CSV created successfully!');
        console.log(`Processed ${results.length} unique records`);
      });
  });