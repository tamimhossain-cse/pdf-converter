let pdfDoc=null,page=1,canvas=document.getElementById("pdfCanvas");
let ctx=canvas.getContext("2d");

pdfjsLib.GlobalWorkerOptions.workerSrc =
"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js";

document.getElementById("pdfFile").addEventListener("change",loadPDF);

function loadPDF(e){
const file=e.target.files[0];
const reader=new FileReader();

reader.onload=function(){
pdfjsLib.getDocument(reader.result).promise.then(pdf=>{
pdfDoc=pdf;
page=localStorage.getItem("lastPage")||1;
render();
});
};
reader.readAsArrayBuffer(file);
}

function render(){
pdfDoc.getPage(Number(page)).then(p=>{
let viewport=p.getViewport({scale:1.4});
canvas.height=viewport.height;
canvas.width=viewport.width;

p.render({canvasContext:ctx,viewport});
document.getElementById("pageInfo").innerText=
page+" / "+pdfDoc.numPages;

localStorage.setItem("lastPage",page);
});
}

function next(){ if(page<pdfDoc.numPages){page++;render();}}
function prev(){ if(page>1){page--;render();}}

function toggleDark(){
document.body.classList.toggle("dark");
}
function goPage(){

let p = document.getElementById("pageInput").value;

if(p>=1 && p<=pdfDoc.numPages){
page = Number(p);
render();
}
else{
alert("Invalid page number");
}

}


function exportEPUB(){

let zip=new JSZip();
zip.file("mimetype","application/epub+zip");
zip.file("book.html","<h1>Converted EPUB</h1>");

zip.generateAsync({type:"blob"}).then(b=>{
let a=document.createElement("a");
a.href=URL.createObjectURL(b);
a.download="book.epub";
a.click();
});
}
