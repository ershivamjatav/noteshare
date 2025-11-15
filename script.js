 
 
    (function(){
      const unitList = document.getElementById('unitList');
      const pdfViewer = document.getElementById('pdfViewer');
      const crumb = document.getElementById('crumb-title');
      const meta = document.getElementById('unitMeta');
      const downloadBtn = document.getElementById('downloadBtn');
      const openNew = document.getElementById('openNew');
      const printBtn = document.getElementById('printBtn');

      function setActive(li){
        Array.from(unitList.children).forEach(x => x.classList.remove('active'));
        li.classList.add('active');
      }

      function loadPdf(src, title){
        // set src with default params (hide native toolbar in many browsers)
        pdfViewer.src = src + '#toolbar=0&navpanes=0&scrollbar=0';
        crumb.textContent = title;
        meta.textContent = title;
        downloadBtn.href = src;
        openNew.href = src;
      }

      unitList.addEventListener('click', function(e){
        const li = e.target.closest('.unit');
        if(!li) return;
        const src = li.dataset.src;
        const title = li.dataset.title || li.textContent.trim();
        setActive(li);
        loadPdf(src, title);
      });

      // print current iframe document (best-effort)
      printBtn.addEventListener('click', function(){
        try{
          pdfViewer.contentWindow.focus();
          pdfViewer.contentWindow.print();
        }catch(err){
          // fallback: open pdf in new tab then print
          const url = pdfViewer.src.split('#')[0];
          const w = window.open(url, '_blank');
          if(w) w.print();
        }
      });

      // initial setup (first unit)
      const first = unitList.querySelector('.unit.active');
      if(first){ loadPdf(first.dataset.src, first.dataset.title); }
    })();
  