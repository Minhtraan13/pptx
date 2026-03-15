
let slidesData=[];

function updateProgress(p,msg){
document.getElementById("bar").style.width=p+"%";
document.getElementById("percent").innerText=p+"%";
document.getElementById("status").innerText=msg;
}

async function startAI(){

document.getElementById("form").style.display="none";
document.getElementById("loading").style.display="block";

let subject=document.getElementById("subject").value;
let topic=document.getElementById("topic").value;
let grade=document.getElementById("grade").value;
let slideCount=document.getElementById("slides").value;

let openai=document.getElementById("openai").value.trim();
let gemini=document.getElementById("gemini").value.trim();
let deepseek=document.getElementById("deepseek").value.trim();

let prompt=`Tạo ${slideCount} slide PowerPoint cho bài học.
Môn: ${subject}
Lớp: ${grade}
Chủ đề: ${topic}

Trả JSON:
[{"title":"Tiêu đề","content":"Nội dung bullet"}]`;

let text="";

updateProgress(20,"AI đang suy nghĩ...");

try{

if(openai){
text = await callOpenAI(openai,prompt);
}

else if(gemini){
text = await callGemini(gemini,prompt);
}

else if(deepseek){
text = await callDeepSeek(deepseek,prompt);
}

else{
alert("Bạn chưa nhập API key");
return;
}

}catch(e){
console.log(e);
alert("Lỗi gọi AI");
}

updateProgress(70,"AI đang tạo slide...");

try{
let clean=text.replace(/```json/g,"").replace(/```/g,"");
slidesData=JSON.parse(clean);
}catch{

slidesData=[
{title:"Bài học "+topic,content:"Giới thiệu"},
{title:"Nội dung chính",content:"Khái niệm"},
{title:"Ví dụ",content:"Minh họa"},
{title:"Kết luận",content:"Tóm tắt"}
];

}

showPreview();

updateProgress(100,"Hoàn tất");

setTimeout(()=>{
document.getElementById("loading").style.display="none";
document.getElementById("preview").style.display="block";
},600);

}

function showPreview(){

let box=document.getElementById("slidesPreview");
box.innerHTML="";

slidesData.forEach(s=>{

let d=document.createElement("div");
d.className="slide";
d.innerHTML="<b>"+s.title+"</b><br>"+s.content;

box.appendChild(d);

});

}

function downloadPPT(){

let pptx=new PptxGenJS();

slidesData.forEach(s=>{

let slide=pptx.addSlide();

slide.addText(s.title,{x:0.5,y:0.5,fontSize:28,bold:true});

slide.addText(s.content,{x:0.5,y:1.5,fontSize:18});

});

pptx.writeFile("baigiang_ai.pptx");

}
