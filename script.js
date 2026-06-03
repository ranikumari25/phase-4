const output = document.getElementById("output");
let prompts = [];

const callGemini = async (prompt) => {

  prompts = [...prompts, prompt];
  output.innerHTML = "Loading...";

  try {

    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=AIzaSyC0vXkWIsr54mN3JKYzva9e4kXRVlxNPCU", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    const data = await response.json();

    const { candidates } = data;

const result = candidates[0].content.parts[0].text;

const cleanText = result.replace(/[#*]/g, "");

output.innerText = cleanText;
 
  } catch (error) {

    console.log(error);
    alert("Something went wrong!");
    output.innerHTML = "Error!";
  }
};

const askAnything = () => {

  const input = document.getElementById("userInput").value;

  if (!input.trim()) {
    alert("Please enter some text!");
    return;
  }

  callGemini(`Answer in simple words: ${input}`);
};

const summarizeText = () => {

  const input = document.getElementById("userInput").value;

  if (!input.trim()) {
    alert("Please enter some text!");
    return;
  }

  callGemini(`Summarize this: ${input}`);
};

const generateIdeas = () => {

  const input = document.getElementById("userInput").value;

  if (!input.trim()) {
    alert("Please enter some text!");
    return;
  }

  callGemini(`Give ideas about: ${input}`);
};

const findDefinition = () => {

  const input = document.getElementById("userInput").value;

  if (!input.trim()) {
    alert("Please enter some text!");
    return;
  }

  callGemini(`Define: ${input}`);
};





























// const  output = document.getElementById("output");

//     async function callGemini(prompt){

//       output.innerHTML = "Loading...";

//       try{

//         const response = await fetch(
//           "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=AIzaSyC0vXkWIsr54mN3JKYzva9e4kXRVlxNPCU",
//           {
//             method:"POST",

//             headers:{
//               "Content-Type":"application/json"
//             },

//             body:JSON.stringify({
//               contents:[
//                 {
//                   parts:[
//                     {
//                       text:prompt
//                     }
//                   ]
//                 }
//               ]
//             })
//           }
//         );

//       const data = await response.json();

//         console.log(data);

//         const result =
//           data.candidates[0].content.parts[0].text;

//         output.innerText = result;

//       }

//       catch(error){

//         console.log(error);

//         output.innerHTML =
//           "Something went wrong!";
//       }

//     }

//     function askAnything(){

//   const input =
//     document.getElementById("userInput").value;

//   const prompt =
//     `Answer this in simple and short words:
//      ${input}
     
//      Keep the answer clean and easy to understand.
//      Write in paragraphs.
//      Do not use ##, **, or markdown symbols.`;

//   callGemini(prompt);

// }

// function summarizeText() {

//   const input =
//     document.getElementById("userInput").value;

//   const prompt =
//     `Summarize this in 5-6 short lines:
//      ${input}

//      Use simple English.
//      Keep every line short and clean.
//      Do not use symbols like ## or **.`;

//   callGemini(prompt);

// }

// function generateIdeas() {

//   const input =
//     document.getElementById("userInput").value;

//   const prompt =
//     `Give only 7-8 short and clean ideas about ${input}.
//      Write in simple English.
//      Do not use symbols like ##, **, -, or numbering.
//      Keep every line short.`;

//   callGemini(prompt);

// }

// function findDefinition() {

//   const input =
//     document.getElementById("userInput").value;

//   const prompt =
//     `Define and explain ${input} in very simple words.

//      Give:
//      1 short definition
//      3-4 easy explanation lines
     
//      Do not use markdown symbols, headings, or long paragraphs.`;

//   callGemini(prompt);

// }