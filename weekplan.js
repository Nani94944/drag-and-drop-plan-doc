// weekplan.js — loads all week folder data
// This file is a combiner that loads the individual month files
// The actual data is in weekplan-m1-m3.js, weekplan-m4-m6.js, etc.
// They are loaded via separate script tags in index.html
// This file just validates the data is loaded

(function() {
  if (!window.weekFolders) {
    console.error('Week folder data not loaded!');
    return;
  }
  var count = Object.keys(window.weekFolders).length;
  console.log('Loaded folder structures for ' + count + ' weeks.');
})();
