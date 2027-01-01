const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
process.chdir(__dirname + '/public')
const read = path => fs.readFileSync(path,'utf8')
const html = read('index.html')
for (const [,path] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  assert.ok(fs.statSync(path).size, path)
  if (path.endsWith('.js')) new vm.Script(read(path), {filename:path})
}
for (const [,font] of read('style.css').matchAll(/url\(([^)]+)\)/g)) assert.ok(fs.statSync(font).size, font)
assert.equal(read('Aditya-Raj-Resume.pdf').slice(0,5),'%PDF-')
const classify = vm.runInNewContext(read('assistant.js') + '\n(q => topics.indexOf(answer(q)))')
const examples = ['Who is Aditya?', 'What has he built?', 'What are his skills?', 'What has Aditya built with AI?', 'report manager','employee enquiry','ais monitoring','experience with JDE','What is his experience?','education','What is he learning?', 'Why hire Aditya?', 'contact','resume','How does this assistant work?']
examples.forEach((q,i)=>assert.equal(classify(q),i,q))
for (const q of ['salary','weather']) assert.equal(classify(q),-1,q)
assert.equal(classify('what is the tech stack for debugai'),3)
console.log('Assets, script syntax and 18 assistant checks passed.')
