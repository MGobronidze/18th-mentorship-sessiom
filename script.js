// გლობალური ცვლადები DOM ელემენტების მისამართად
const cityInput = document.getElementById("city-input");
const apiKeyInput = document.getElementById("api-key-input");
const resultsDisplay = document.getElementById("results-display");
const fetchButton = document.getElementById("fetch-button");

/**
 * ქსელური მოთხოვნის შედეგის ჩვენება UI-ზე.
 * @param {string} type - 'success', 'error' ან 'info'.
 * @param {string} message - შეტყობინება.
 * @param {object|null} data - მონაცემთა ობიექტი.
 */
function displayResult(type, message, data = null) {
  // ვასუფთავებთ სტატუსის კლასებს
  resultsDisplay.classList.remove("success", "error", "info");

  let content = "";

  if (type === "success" && data) {
    resultsDisplay.classList.add("success");
    // JSON ობიექტის დამუშავება და სასურველი მონაცემების ამოღება
    const cityName = data.name || "უცნობი ქალაქი";
    const temp = data.main ? data.main.temp : "N/A";
    const description =
      data.weather && data.weather[0] ? data.weather[0].description : "N/A";
    const humidity = data.main ? data.main.humidity : "N/A";

    content = `წარმატებული ოპერაცია: ${message}\n\n`;
    content += `--- მიღებული მონაცემები ---\n`;
    content += `ქალაქი: ${cityName}\n`;
    content += `ტემპერატურა: ${temp} °C\n`;
    content += `აღწერა: ${description}\n`;
    content += `ტენიანობა: ${humidity} %\n\n`;

    // ვაჩვენებთ ნედლ JSON-ს, რათა სტუდენტმა დაინახოს მთელი სტრუქტურა
    content += `--- სრული JSON (JavaScript ობიექტი) ---\n`;
    content += JSON.stringify(data, null, 2);
  } else if (type === "error") {
    resultsDisplay.classList.add("error");
    content = `შეცდომა: ${message}\n\n`;
    if (data) {
      content += `დამატებითი დეტალები: ${JSON.stringify(data, null, 2)}`;
    }
  } else {
    // 'info' ან ნაგულისხმევი მდგომარეობა
    resultsDisplay.classList.add("info");
    content = message;
  }
  resultsDisplay.textContent = content;
}

/**
 * მონაცემების აღება Promise-ის ჯაჭვით (.then().catch())
 * აჩვენებს Promise-ის ძირითად სინტაქსს.
 */
function fetchWeatherWithPromises(city, apiKey) {
  fetchButton.disabled = true;
  displayResult(
    "info",
    "⌛ მონაცემები მოგროვდება Promises (.then()) გამოყენებით..."
  );

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ka`;

  // 1. Fetch API აბრუნებს Promise-ს
  fetch(url)
    // 2. .then() ამუშავებს პასუხს (Response ობიექტი)
    .then((response) => {
      // შევამოწმოთ, არის თუ არა პასუხი წარმატებული (მაგ. 200 OK)
      if (!response.ok) {
        // თუ არ არის, ვაგდებთ შეცდომას, რომელსაც .catch() დაიჭერს
        throw new Error(
          `ქსელური შეცდომა: HTTP ${response.status}. შესაძლოა არასწორი ქალაქი ან API გასაღები.`
        );
      }
      // 3. response.json() აბრუნებს მეორე Promise-ს, რომელიც გარდაქმნის მონაცემებს JSON-დან JavaScript ობიექტად
      return response.json();
    })
    // 4. მეორე .then() ამუშავებს უკვე გარდაქმნილ JavaScript ობიექტს
    .then((weatherData) => {
      displayResult(
        "success",
        `ამინდის მონაცემები წარმატებით მიღებულია ქალაქისთვის ${city}.`,
        weatherData
      );
    })
    // 5. .catch() იჭერს ნებისმიერ შეცდომას ჯაჭვის ნებისმიერი წერტილიდან (ქსელის, response.ok შემოწმების ან JSON-ის გარდაქმნის)
    .catch((error) => {
      console.error("Promise შეცდომა:", error);
      displayResult(
        "error",
        error.message ||
          "უცნობი შეცდომა მონაცემების მიღებისას. შეამოწმეთ API გასაღები და ქალაქის სახელი.",
        { message: error.message }
      );
    })
    // 6. .finally() სრულდება წარმატების ან შეცდომის მიუხედავად
    .finally(() => {
      fetchButton.disabled = false;
    });
}

/**
 * მონაცემების აღება Async/Await სინტაქსით
 * აჩვენებს უფრო "სინქრონულად" წაკითხვადი კოდის სტრუქტურას.
 */
async function fetchWeatherWithAsyncAwait(city, apiKey) {
  fetchButton.disabled = true;
  displayResult("info", "⏳ მონაცემები მოგროვდება Async/Await გამოყენებით...");

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ka`;

  try {
    // 1. await "ელოდება" Fetch Promise-ის დასრულებას და აბრუნებს Response ობიექტს
    const response = await fetch(url);

    // 2. შეცდომის დამუშავება (იგივე, რაც !response.ok)
    if (!response.ok) {
      // ვაგდებთ შეცდომას, რომელიც დაიჭერს try...catch ბლოკში
      throw new Error(
        `ქსელური შეცდომა: HTTP ${response.status}. შესაძლოა არასწორი ქალაქი ან API გასაღები.`
      );
    }

    // 3. await "ელოდება" response.json() Promise-ის დასრულებას და აბრუნებს JavaScript ობიექტს
    const weatherData = await response.json();

    // 4. წარმატებული შედეგის ჩვენება
    displayResult(
      "success",
      `ამინდის მონაცემები წარმატებით მიღებულია ქალაქისთვის ${city}.`,
      weatherData
    );
  } catch (error) {
    // 5. catch ბლოკი იჭერს ნებისმიერ შეცდომას try ბლოკიდან (ქსელის, Response-ის, JSON-ის გარდაქმნის)
    console.error("Async/Await შეცდომა:", error);
    displayResult(
      "error",
      error.message ||
        "უცნობი შეცდომა მონაცემების მიღებისას. შეამოწმეთ API გასაღები და ქალაქის სახელი.",
      { message: error.message }
    );
  } finally {
    // 6. finally სრულდება წარმატების ან შეცდომის მიუხედავად
    fetchButton.disabled = false;
  }
}

/**
 * მთავარი ფუნქცია, რომელიც განსაზღვრავს, რომელი მეთოდი გამოიყენოს
 */
function handleFetch() {
  const city = cityInput.value.trim();
  const apiKey = apiKeyInput.value.trim();
  const method = document.querySelector(
    'input[name="fetch-method"]:checked'
  ).value;

  if (!city || !apiKey) {
    return displayResult(
      "error",
      "ქალაქის სახელი და API გასაღები აუცილებელია!"
    );
  }

  if (apiKey === "YOUR_API_KEY_HERE") {
    return displayResult(
      "error",
      'გთხოვთ, შეცვალოთ "YOUR_API_KEY_HERE" თქვენი რეალური OpenWeatherMap API გასაღებით.'
    );
  }

  // ვკითხულობთ არჩეულ მეთოდს და ვიძახებთ შესაბამის ფუნქციას
  if (method === "promises") {
    fetchWeatherWithPromises(city, apiKey);
  } else if (method === "asyncawait") {
    fetchWeatherWithAsyncAwait(city, apiKey);
  }
}

// საწყისი შეტყობინება
window.onload = () => {
  displayResult(
    "info",
    "შეიყვანეთ ქალაქი და თქვენი OpenWeatherMap API გასაღები, შემდეგ აირჩიეთ მეთოდი და დააჭირეთ ღილაკს."
  );
};
