
async function callOpenAI(key,prompt){

let r = await fetch("https://api.openai.com/v1/chat/completions",{
method:"POST",
headers:{
"Content-Type":"application/json",
"Authorization":"Bearer "+key
},
body:JSON.stringify({
model:"gpt-4o-mini",
messages:[{role:"user",content:prompt}]
})
});

let data=await r.json();
return data.choices[0].message.content;

}

async function callGemini(key,prompt){

let r=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key="+key,{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
contents:[{parts:[{text:prompt}]}]
})
});

let data=await r.json();
return data.candidates[0].content.parts[0].text;

}

async function callDeepSeek(key,prompt){

let r=await fetch("https://api.deepseek.com/v1/chat/completions",{
method:"POST",
headers:{
"Content-Type":"application/json",
"Authorization":"Bearer "+key
},
body:JSON.stringify({
model:"deepseek-chat",
messages:[{role:"user",content:prompt}]
})
});

let data=await r.json();
return data.choices[0].message.content;

}
