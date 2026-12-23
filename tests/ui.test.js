const test=require("node:test"),assert=require("node:assert/strict");
const {createUI}=require("./dom-harness.cjs");
const root=require("node:path").join(__dirname,"..");
test("motion control pauses and resumes CSS scene",()=>{
 const {el,classEl}=createUI(root,"index.html","app.js"); const b=el("motion"); const s=classEl("scene");
 assert.equal(b.hidden,false); b.dispatch("click"); assert.equal(s.classList.contains("motion-paused"),true); assert.equal(b.getAttribute("aria-pressed"),"true");
 b.dispatch("click"); assert.equal(s.classList.contains("motion-paused"),false); assert.equal(b.textContent,"Pause animation");
});
test("reduced motion hides unnecessary toggle",()=>{
 const {el}=createUI(root,"index.html","app.js",{reduced:true});assert.equal(el("motion").hidden,true);
});
