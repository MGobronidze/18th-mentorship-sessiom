// setTimeout მაგალითი
console.log("პირველი");
setTimeout(function() {
  console.log("შესრულდა 2 წამის შემდეგ"); // ეს გამოვა ბოლოს
}, 2000); // 2000 მილიწამი = 2 წამი
console.log("მეორე");
// შედეგი: პირველი -> მეორე -> შესრულდა 2 წამის შემდეგ

// ქოლბექის მაგალითი
function printGreeting(name, callback) {
  console.log(`გამარჯობა, ${name}!`);
  callback(); // ქოლბექის გამოძახება
}

function sayDone() {
  console.log("მზადაა.");
}

printGreeting("ანა", sayDone);
// შედეგი: გამარჯობა, ანა! -> მზადაა.

// Promise მაგალითი
const myPromise = new Promise((resolve, reject) => {
  // ასინქრონული ოპერაცია
  const success = true;
  if (success) {
    resolve("მონაცემები წარმატებით მოვიდა!"); // ცვლის სტატუსს Fulfilled-ზე
  } else {
    reject("შეცდომა! მონაცემები ვერ მოვიდა."); // ცვლის სტატუსს Rejected-ზე
  }
});

myPromise
  .then((result) => {
    console.log("წარმატება:", result); // თუ Fulfilled
    return "გაგრძელება"; // ეს იქნება მომდევნო .then-ის მონაცემი
  })
  .then((nextData) => {
      console.log(nextData);
  })
  .catch((error) => {
    console.error("შეცდომა:", error); // თუ Rejected
  });

// Async/Await მაგალითი
function fetchData() {
    return new Promise(resolve => {
        setTimeout(() => resolve("მონაცემები მოვიდა!"), 1000);
    });
}

async function processData() {
    try {
        console.log("დაწყება...");
        // await აჩერებს აქ, სანამ Promise არ შესრულდება
        const data = await fetchData();
        console.log("შედეგი:", data);
        console.log("დასრულება.");
    } catch (error) {
        console.error("მოხდა შეცდომა:", error);
    }
}

processData();
// შედეგი: დაწყება... -> (1 წამის შემდეგ) -> შედეგი: მონაცემები მოვიდა! -> დასრულება.

// fetch API მაგალითი
fetch("https://jsonplaceholder.typicode.com/todos/1")
  .then(response => {
    // შევამოწმოთ HTTP შეცდომა
    if (!response.ok) {
        throw new Error(`HTTP შეცდომა! სტატუსი: ${response.status}`);
    }
    return response.json(); // აბრუნებს Promise-ს JSON მონაცემებით
  })
  .then(data => {
    console.log("მიღებული მონაცემები:", data);
  })
  .catch(error => {
    console.error("მოთხოვნის შეცდომა:", error);
  });

// იგივე მაგალითი Async/Await-ით
  async function loadData() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

        if (!response.ok) {
            throw new Error(`HTTP შეცდომა! სტატუსი: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}
loadData();