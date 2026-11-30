if(new URLSearchParams(location.search).get('mode')==='production')import('./main.js');
else import('./warehouse.js');
