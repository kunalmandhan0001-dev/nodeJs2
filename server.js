// demo.js - Quick demo of Card API functionality
const BASE_URL = 'http://localhost:3000';

async function makeRequest(method, url, body = null) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  
  if (body) {
    options.body = JSON.stringify(body);
  }
  
  try {
    const response = await fetch(url, options);
    const data = await response.json();
    return { status: response.status, data };
  } catch (error) {
    return { error: error.message };
  }
}

async function demo() {
  console.log('Playing Card API Demo');
  console.log('====================\n');
  
  // 1. Show initial cards
  console.log('1. Initial card collection:');
  let result = await makeRequest('GET', `${BASE_URL}/cards`);
  console.log(JSON.stringify(result.data, null, 2));
  
  // 2. Add a new card
  console.log('\n2. Adding Jack of Clubs:');
  result = await makeRequest('POST', `${BASE_URL}/cards`, {
    suit: 'Clubs',
    value: 'Jack'
  });
  console.log(`Added card ID ${result.data?.id}: ${result.data?.value} of ${result.data?.suit}`);
  
  // 3. Get specific card
  console.log('\n3. Getting card with ID 2:');
  result = await makeRequest('GET', `${BASE_URL}/cards/2`);
  console.log(`Found: ${result.data?.value} of ${result.data?.suit}`);
  
  // 4. Update a card
  console.log('\n4. Updating card ID 3 to 10 of Hearts:');
  result = await makeRequest('PUT', `${BASE_URL}/cards/3`, {
    suit: 'Hearts',
    value: '10'
  });
  console.log(`Updated: ${result.data?.value} of ${result.data?.suit}`);
  
  // 5. Get cards by suit
  console.log('\n5. Getting all Hearts:');
  result = await makeRequest('GET', `${BASE_URL}/cards/suit/Hearts`);
  result.data?.forEach(card => {
    console.log(`  ${card.value} of ${card.suit}`);
  });
  
  // 6. Delete a card
  console.log('\n6. Deleting card ID 1:');
  result = await makeRequest('DELETE', `${BASE_URL}/cards/1`);
  console.log(result.data?.message);
  
  // 7. Final collection
  console.log('\n7. Final card collection:');
  result = await makeRequest('GET', `${BASE_URL}/cards`);
  console.log(JSON.stringify(result.data, null, 2));
  
  console.log('\nDemo completed! ✅');
}

demo().catch(console.error);