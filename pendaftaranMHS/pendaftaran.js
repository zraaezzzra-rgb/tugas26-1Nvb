// Simple frontend-only registration app using localStorage
if(a.dokumen && a.dokumen.type && a.dokumen.dataUrl){
// show preview in new window/tab
const w = window.open('about:blank')
if(a.dokumen.type.startsWith('image/')){
w.document.write(`<h3>Preview - ${a.dokumen.name}</h3><img src="${a.dokumen.dataUrl}" style="max-width:100%"/>`)
} else if(a.dokumen.type === 'application/pdf'){
w.document.write(`<h3>Preview PDF - ${a.dokumen.name}</h3><embed src="${a.dokumen.dataUrl}" type="application/pdf" width="100%" height="600px">`)
} else {
w.document.write(`<pre>Dokumen: ${a.dokumen.name}</pre>`)
}
} else {
alert(msg)
}
}


window.deleteApplicant = function(id){
if(!confirm('Hapus data pendaftar ID ' + id + ' ?')) return
const list = loadApplicants().filter(x=>x.id!==id)
saveApplicants(list)
renderApplicantsTable(searchInput.value)
}


searchInput.addEventListener('input', ()=> renderApplicantsTable(searchInput.value))


exportBtn.addEventListener('click', ()=>{
const list = loadApplicants()
if(list.length===0) return alert('Tidak ada data untuk diekspor')
const csv = toCSV(list)
downloadFile(csv, 'unisbank_applicants.csv', 'text/csv')
})


clearAllBtn.addEventListener('click', ()=>{
if(!confirm('Hapus semua data pendaftar?')) return
localStorage.removeItem(LS_KEY)
renderApplicantsTable()
})


// Utilities
function toCSV(arr){
const head = ['id','nama','nisn','email','phone','tanggal_lahir','jurusan','alamat','created_at']
const rows = arr.map(a => head.map(k=>escapeCsv((a[k]||'').toString())).join(','))
return head.join(',') + '
' + rows.join('
')
}
function downloadFile(content, filename, type){
const blob = new Blob([content], {type})
const url = URL.createObjectURL(blob)
const a = document.createElement('a')
a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove()
setTimeout(()=> URL.revokeObjectURL(url), 1000)
}
function escapeCsv(s){
if(s.includes(',')||s.includes('
')||s.includes('"')){
return '"' + s.replace(/"/g,'""') + '"'
}
return s
}
function escapeHtml(s){
return (s||'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[c])
}


function init(){
showTab('register')
renderApplicantsTable()
}


init()